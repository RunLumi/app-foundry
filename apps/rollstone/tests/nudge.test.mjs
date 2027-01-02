import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EMPTY_MEMORY, GAP_DAYS, SILENCE_DAYS, STREAK_END, arrive, parseMemory, planNudges, rhythms, sittings, startOfDay } from '../src/core/nudge.ts';
import { roll, savePreset, trayFormula } from '../src/core/tray.ts';
import { DEFAULT_PREFS, EMPTY_STATE } from '../src/core/types.ts';
import { en } from '../src/i18n/locales/en.ts';

const DAY = 86_400_000;
const say = { num: (n) => String(n), weekday: (ms) => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date(ms).getDay()] };
const yes = { ...EMPTY_MEMORY, answer: 'yes' };
const now = new Date(2027, 0, 8, 21, 0).getTime(); // a Friday evening
const face = (v) => () => v - 1;

function rolled(state, at, notation = '1d20+5', value = 10) {
  return roll(state, trayFormula(notation), face(value), `r${at}`, at).state;
}

/** Sittings on the last four Fridays, one roll each, the last with a natural 20. */
function fridays() {
  let s = EMPTY_STATE;
  for (let w = 4; w >= 1; w -= 1) s = rolled(s, now - w * 7 * DAY, '1d20+5', w === 1 ? 20 : 11);
  return s;
}

const plan = (state, memory = yes, prefs = DEFAULT_PREFS, at = now) => planNudges({ state, prefs, memory, now: at, lines: en.lines, say });

test('every kind has at least six distinct lines with its placeholders', () => {
  const need = { rhythm: ['{day}'], recap: ['{crits}'], preset: ['{name}'] };
  for (const [kind, lines] of Object.entries(en.lines)) {
    assert.ok(lines.length >= 6, kind);
    assert.equal(new Set(lines.map((l) => l.join('|'))).size, lines.length);
    for (const l of lines) for (const p of need[kind]) assert.ok(l.join(' ').includes(p), `${kind}: ${l}`);
  }
});

test('nothing without a yes, or after the ignored streak ends', () => {
  const s = fridays();
  assert.deepEqual(plan(s, EMPTY_MEMORY), []);
  assert.deepEqual(plan(s, { ...yes, answer: 'no' }), []);
  assert.deepEqual(plan(s, { ...yes, streak: STREAK_END }), []);
  assert.deepEqual(plan(s, yes, { ...DEFAULT_PREFS, nudges: { rhythm: false, recap: false, preset: false } }), []);
});

test('sittings split at a three-hour gap', () => {
  let s = EMPTY_STATE;
  s = rolled(s, now - 5 * 3600_000); s = rolled(s, now - 4 * 3600_000); s = rolled(s, now);
  assert.deepEqual(sittings(s.rolls).map((x) => x.length), [2, 1]);
});

test('game night: a weekday with sittings in three of the last five weeks', () => {
  const s = fridays();
  const r = rhythms(s, now);
  assert.deepEqual(r, [{ weekday: 5, sittings: 4 }]);
  const out = plan(s, yes, { ...DEFAULT_PREFS, nudges: { rhythm: true, recap: false, preset: false } });
  assert.ok(out.length >= 1);
  assert.equal(out[0].kind, 'rhythm');
  assert.equal(new Date(out[0].at).getDay(), 5, 'on a Friday');
  assert.equal(new Date(out[0].at).getHours(), 18);
  assert.ok(out[0].at >= startOfDay(now) + GAP_DAYS * DAY, 'not sooner than the gap');
  assert.ok(!out[0].body.includes('{'), 'placeholders filled');
});

test('recap needs a natural 20 in the last sitting', () => {
  const only = { ...DEFAULT_PREFS, nudges: { rhythm: false, recap: true, preset: false } };
  const s = rolled(EMPTY_STATE, now - DAY, '1d20', 20);
  const out = plan(s, yes, only);
  assert.equal(out[0]?.kind, 'recap');
  assert.match(out[0].title + out[0].body, /1/);
  assert.deepEqual(plan(rolled(EMPTY_STATE, now - DAY, '1d20', 19), yes, only), []);
});

test('unrolled saved roll, once, after two days', () => {
  const only = { ...DEFAULT_PREFS, nudges: { rhythm: false, recap: false, preset: true } };
  const s = savePreset(EMPTY_STATE, { id: 'fb', name: 'Fireball', notation: '8d6' }, now - DAY);
  const out = plan(s, yes, only);
  assert.equal(out.length, 1);
  assert.equal(out[0].kind, 'preset');
  assert.ok(out[0].body.includes('Fireball') || out[0].title.includes('Fireball'));
  const used = roll(s, trayFormula('8d6'), face(3), 'x', now - 1000, s.presets[0]).state;
  assert.deepEqual(plan(used, yes, only), [], 'rolled once: no longer true, so no nudge');
});

test('spacing doubles, at most one a day, never past the silence window', () => {
  let s = fridays();
  s = savePreset(s, { id: 'a', name: 'A', notation: '1d6' }, now - 10 * DAY);
  s = savePreset(s, { id: 'b', name: 'B', notation: '1d8' }, now - 10 * DAY);
  const out = plan(s);
  const days = out.map((n) => startOfDay(n.at));
  assert.equal(new Set(days).size, days.length);
  for (let i = 1; i < out.length; i += 1) assert.ok(out[i].at - out[i - 1].at >= GAP_DAYS * 2 ** i * DAY - 2 * 3600_000);
  assert.ok(out.every((n) => n.at <= startOfDay(now) + SILENCE_DAYS * DAY + DAY));
});

test('lines rotate and never repeat back to back', () => {
  const s = savePreset(EMPTY_STATE, { id: 'fb', name: 'Fireball', notation: '8d6' }, now - 5 * DAY);
  const only = { ...DEFAULT_PREFS, nudges: { rhythm: false, recap: false, preset: true } };
  const first = plan(s, yes, only)[0];
  const second = plan(s, { ...yes, lines: { preset: first.line } }, only)[0];
  assert.notEqual(first.line, second.line);
});

test('arriving after a nudge answers it; missing one grows the streak', () => {
  const planned = [{ kind: 'rhythm', line: 2, at: now - 2 * 3600_000 }];
  assert.equal(arrive({ ...yes, planned }, now).streak, 0);
  assert.equal(arrive({ ...yes, planned: [{ ...planned[0], at: now - 3 * DAY }] }, now).streak, 1);
  assert.deepEqual(parseMemory('garbage'), EMPTY_MEMORY);
  assert.deepEqual(parseMemory(JSON.stringify({ answer: 'yes', streak: 2, lines: { recap: 3 }, planned })).lines, { recap: 3 });
});
