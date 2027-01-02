import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { LINES, pickLine, render, TRIGGERS } from '../src/domain/nudgeLines.ts';
import { EMPTY_MEMORY, planNudge, remember, settle, visit } from '../src/domain/nudges.ts';
import { dayKey } from '../src/domain/days.ts';
import { discard, ledger, noon } from './kit.mjs';

const on = (book) => ({ ...book, settings: { ...book.settings, reminders: true, nudgeHour: 14 } });
const plan = (discards, now, memory = EMPTY_MEMORY, over = {}) => {
  const book = on(ledger(discards));
  return planNudge({
    ledger: { ...book, settings: { ...book.settings, ...over } },
    memory: visit(memory, now.getTime()),
    now,
  });
};
const day = (nudge) => dayKey(new Date(nudge.at));

// 2027-01-04 is a Monday.
const heavy = [
  discard('2027-01-04', { grams: 200 }),
  discard('2027-01-05', { grams: 200, itemId: 'milk' }),
  discard('2027-01-06', { grams: 200 }),
  discard('2027-01-08', { grams: 2000, itemId: 'milk' }),
];
const sent = (at, over = {}) => ({
  at: at.getTime(),
  trigger: 'heavy',
  line: 'x',
  opened: false,
  ...over,
});

test('a heavy day is mentioned the next day at the chosen hour', () => {
  const nudge = plan(heavy, noon('2027-01-08', 20));
  assert.equal(nudge.trigger, 'heavy');
  assert.equal(day(nudge), '2027-01-09');
  assert.equal(new Date(nudge.at).getHours(), 14);
});

test('a quiet day needs three days of logging first', () => {
  const logged = ['2027-01-05', '2027-01-06', '2027-01-07'].map((d, i) =>
    discard(d, { grams: 100, itemId: i === 1 ? 'milk' : 'bread' }),
  );
  const nudge = plan(logged, noon('2027-01-08', 8));
  assert.equal(nudge.trigger, 'quiet');
  assert.equal(day(nudge), '2027-01-08');
  assert.equal(plan(logged.slice(1), noon('2027-01-08', 8))?.trigger === 'quiet', false);
});

test('the same item three times in a week is pointed out', () => {
  const list = ['2027-01-04', '2027-01-04', '2027-01-05'].map((d) => discard(d, { grams: 100 }));
  assert.equal(plan(list, noon('2027-01-05', 9)).trigger, 'repeat');
});

test('the recap fires on Sunday, about the week that ended, once a week', () => {
  const list = [discard('2027-01-09', { reason: 'trim', costMinor: 900 })];
  const sunday = { weekStart: 'sunday' };
  const nudge = plan(list, noon('2027-01-09', 20), EMPTY_MEMORY, sunday);
  assert.equal(nudge.trigger, 'recap');
  assert.equal(day(nudge), '2027-01-10');
  assert.match(nudge.line, /\$9\.00/);
  assert.match(nudge.line, /trim/i);
  const done = { ...EMPTY_MEMORY, delivered: [sent(noon('2027-01-10', 14), { trigger: 'recap' })] };
  assert.equal(plan(list, noon('2027-01-10', 15), done, sunday), null);
});

test('a Sunday recap does not mix in the week that is still open', () => {
  const list = [
    discard('2027-01-05', { reason: 'trim', costMinor: 900 }),
    discard('2027-01-10', { reason: 'plate', costMinor: 5000, itemId: 'milk' }),
    discard('2027-01-12', { reason: 'plate', costMinor: 7000, itemId: 'milk' }),
  ];
  // Monday weeks on 17 January: 4 to 10 January. Sunday weeks on 10 January: 3 to 9 January.
  const monday = plan(list, noon('2027-01-17', 9), EMPTY_MEMORY, { weekStart: 'monday' });
  assert.equal(monday.trigger, 'recap');
  assert.match(monday.line, /\$59\.00/);
  const sunday = plan(list.slice(0, 2), noon('2027-01-10', 9), EMPTY_MEMORY, {
    weekStart: 'sunday',
  });
  assert.equal(sunday.trigger, 'recap');
  assert.match(sunday.line, /\$9\.00/);
});

test('a recap with an unpriced discard gives weight, never a partial cost', () => {
  const list = [
    discard('2027-01-08', { costMinor: 900 }),
    discard('2027-01-09', { costMinor: null, grams: 1500 }),
  ];
  const nudge = plan(list, noon('2027-01-10', 9), EMPTY_MEMORY, { weekStart: 'sunday' });
  assert.match(nudge.line, /2 kg/);
  assert.doesNotMatch(nudge.line, /\$/);
});

test('nothing without permission, switch, kind or data', () => {
  assert.equal(plan(heavy, noon('2027-01-08', 20), EMPTY_MEMORY, { reminders: false }), null);
  const kinds = { heavy: false, quiet: false, repeat: false, recap: false };
  assert.equal(plan(heavy, noon('2027-01-08', 20), EMPTY_MEMORY, { kinds }), null);
  assert.equal(plan([], noon('2027-01-08', 20)), null);
});

test('never inside quiet hours', () => {
  for (const nudgeHour of [9, 14, 18, null]) {
    const nudge = plan(heavy, noon('2027-01-08', 22), EMPTY_MEMORY, { nudgeHour });
    const hour = new Date(nudge.at).getHours();
    assert.ok(hour >= 8 && hour < 21);
  }
});

test('two days apart, and doubled after two ignored nudges', () => {
  const recent = { ...EMPTY_MEMORY, delivered: [sent(noon('2027-01-08', 14))] };
  const next = plan(heavy, noon('2027-01-08', 20), recent);
  assert.ok(!next || day(next) >= '2027-01-10');
  const ignored = {
    ...EMPTY_MEMORY,
    delivered: [sent(noon('2027-01-04', 14)), sent(noon('2027-01-06', 14))],
  };
  const slow = plan(heavy, noon('2027-01-08', 20), ignored);
  assert.ok(!slow || day(slow) >= '2027-01-10');
  const opened = { ...ignored, delivered: ignored.delivered.map((d) => ({ ...d, opened: true })) };
  assert.equal(day(plan(heavy, noon('2027-01-08', 20), opened)), '2027-01-09');
});

test('three weeks of silence stop every nudge', () => {
  const book = on(ledger([discard('2027-01-05', { reason: 'trim' })]));
  const memory = { ...EMPTY_MEMORY, lastVisit: noon('2027-01-07').getTime() };
  assert.equal(planNudge({ ledger: book, memory, now: noon('2027-01-31') }), null);
});

test('a nudge is cancelled once it is no longer true', () => {
  assert.equal(plan(heavy, noon('2027-01-08', 20)).trigger, 'heavy');
  assert.notEqual(plan(heavy.slice(0, 3), noon('2027-01-08', 20))?.trigger, 'heavy');
});

test('delivered and opened nudges are remembered', () => {
  const waiting = remember(EMPTY_MEMORY, {
    at: noon('2027-01-09', 14).getTime(),
    trigger: 'heavy',
    line: 'a',
  });
  assert.equal(settle(waiting, noon('2027-01-09', 13).getTime()), waiting);
  const done = settle(waiting, noon('2027-01-09', 15).getTime());
  assert.equal(done.waiting, null);
  assert.equal(done.delivered[0].opened, false);
  assert.equal(visit(done, noon('2027-01-09', 16).getTime()).delivered[0].opened, true);
  assert.equal(visit(done, noon('2027-01-12').getTime()).delivered[0].opened, false);
  assert.equal(remember(done, null).waiting, null);
});

const context = { count: 3, reason: 'trim', amount: '$9.00', weight: '2 kg' };
const NEEDS = { heavy: ['weight'], quiet: [], repeat: ['count'], recap: ['amount', 'reason'] };
const BANNED =
  /\boils?\b|\btrays?\b|\bbak(e|es|ed|ing)\b|longer than usual|streak|we miss you|hurry|last chance|\p{Extended_Pictographic}/iu;

test('every template is honest, short and has its placeholders', () => {
  for (const trigger of TRIGGERS) {
    assert.ok(new Set(LINES[trigger]).size >= 6, trigger);
    for (const template of LINES[trigger]) {
      assert.doesNotMatch(template, BANNED);
      for (const key of NEEDS[trigger]) assert.ok(template.includes(`{${key}}`), template);
      const text = render(template, context);
      assert.doesNotMatch(text, /[{}]|bread|milk/i);
      assert.ok(text.length <= 120, text);
    }
  }
});

test('the sample lines in DESIGN.md are real templates', () => {
  const design = readFileSync(new URL('../DESIGN.md', import.meta.url), 'utf8');
  for (const trigger of TRIGGERS) assert.ok(design.includes(`"${LINES[trigger][0]}"`), trigger);
});

test('rotation never repeats the previous line, even when the figures change', () => {
  for (const trigger of TRIGGERS) {
    let delivered = [];
    let previous = -1;
    for (let i = 0; i < 40; i += 1) {
      const now = { ...context, count: 3 + (i % 4), amount: `$${i}.00`, weight: `${i} kg` };
      const line = pickLine(trigger, now, delivered);
      const index = LINES[trigger].findIndex((t) => render(t, now) === line);
      assert.ok(index >= 0 && index !== previous, `${trigger} ${i}`);
      previous = index;
      // A short history makes the fallback position stand still, the worst case.
      delivered = [sent(noon('2027-01-01'), { line, trigger })];
    }
  }
});
