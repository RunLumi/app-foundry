import assert from 'node:assert/strict';
import { test } from 'node:test';
import { EMPTY_MEMORY, GAP_DAYS, SILENCE_DAYS, STREAK_END, arrive, parseMemory, planNudges, rhythms, startOfDay, touched } from '../src/core/nudge.ts';
import { DEFAULT_PREFS, EMPTY_STATE } from '../src/core/types.ts';
import en from '../src/i18n/nudges/en.ts';

const DAY = 86_400_000;
// A Wednesday, 10:00 local time.
const NOW = new Date(2027, 0, 6, 10, 0).getTime();
const say = { num: (n) => String(n), weekday: (ms) => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date(ms).getDay()] };
const yes = { ...EMPTY_MEMORY, answer: 'yes' };
const counter = (over) => ({ id: 'a', name: 'Laps', color: 'teal', step: 1, goal: null, count: 26, startedAt: NOW - 3 * DAY, taps: [{ at: NOW - 3 * DAY, delta: 1 }], createdAt: NOW - 30 * DAY, ...over });
const plan = (state, memory = yes, prefs = DEFAULT_PREFS, now = NOW) => planNudges({ state, prefs, memory, now, lines: en.lines, say });

test('nothing without a yes, and nothing for an empty app', () => {
  const state = { ...EMPTY_STATE, counters: [counter()] };
  assert.deepEqual(plan(state, EMPTY_MEMORY), []);
  assert.deepEqual(plan(state, { ...yes, answer: 'no' }), []);
  assert.deepEqual(plan(EMPTY_STATE), []);
});

test('a count left running is named, with its weekday, at the chosen hour, not before GAP_DAYS', () => {
  const state = { ...EMPTY_STATE, counters: [counter()] };
  const out = plan(state);
  assert.ok(out.length >= 1);
  const first = out[0];
  assert.equal(first.kind, 'open');
  assert.equal(new Date(first.at).getHours(), DEFAULT_PREFS.nudgeHour);
  assert.ok(first.at >= startOfDay(NOW) + GAP_DAYS * DAY - 2 * 3_600_000);
  assert.ok(`${first.title} ${first.body}`.includes('Laps') || first.title.includes('26'));
  assert.ok(!/\{\w+\}/.test(first.title + first.body), 'every placeholder is filled');
});

test('at most one a day, spaced, doubling, and nothing after the silence', () => {
  const state = { ...EMPTY_STATE, counters: [counter(), counter({ id: 'b', name: 'Reps' }), counter({ id: 'c', name: 'Rows' })] };
  const out = plan(state);
  const days = out.map((n) => startOfDay(n.at));
  assert.equal(new Set(days).size, days.length);
  for (let i = 1; i < days.length; i += 1) assert.ok(days[i] - days[i - 1] >= GAP_DAYS * DAY * 2 ** (i - 1) - 2 * 3_600_000);
  for (const n of out) assert.ok(n.at <= startOfDay(NOW) + (SILENCE_DAYS + 1) * DAY);
});

test('a goal within reach becomes a close nudge; a reached goal says nothing', () => {
  const near = { ...EMPTY_STATE, counters: [counter({ goal: 30, count: 26 })] };
  const out = plan(near);
  assert.equal(out[0].kind, 'close');
  assert.ok(`${out[0].title} ${out[0].body}`.includes('4'));
  const done = { ...EMPTY_STATE, counters: [counter({ goal: 20, count: 26 })] };
  assert.ok(plan(done).every((n) => n.kind !== 'close'));
});

test('a weekday habit is found and nudged on that weekday', () => {
  const sessions = [1, 2, 3].map((w) => {
    const endedAt = NOW - w * 7 * DAY + DAY; // Thursdays
    return { id: `s${w}`, counterId: 'a', count: 40 + w, startedAt: endedAt - 3_600_000, endedAt, taps: 40 };
  });
  const state = { ...EMPTY_STATE, counters: [counter({ count: 0, taps: [], startedAt: null })], sessions };
  assert.equal(rhythms(state, NOW).length, 1);
  const out = plan(state);
  assert.ok(out.length >= 1);
  assert.equal(out[0].kind, 'rhythm');
  assert.equal(new Date(out[0].at).getDay(), 4);
  assert.ok(out[0].body.includes('41') || out[0].title.includes('41'));
});

test('switches, ignored streaks and visits', () => {
  const state = { ...EMPTY_STATE, counters: [counter()] };
  const off = { ...DEFAULT_PREFS, nudges: { open: false, close: false, rhythm: false } };
  assert.deepEqual(plan(state, yes, off), []);
  assert.deepEqual(plan(state, { ...yes, streak: STREAK_END }), []);
  const planned = plan(state);
  const m = { ...yes, planned: planned.map(({ kind, line, at }) => ({ kind, line, at })) };
  const ignored = arrive(m, planned[0].at + 3 * DAY);
  assert.equal(ignored.streak, 1);
  assert.equal(ignored.lines.open, planned[0].line);
  const answered = arrive(m, planned[0].at + 3_600_000);
  assert.equal(answered.streak, 0);
  assert.equal(touched({ ...yes, streak: 3 }).streak, 0);
  const again = plan(state, ignored, DEFAULT_PREFS, planned[0].at + 3 * DAY);
  assert.notEqual(again[0]?.line, planned[0].line, 'the same line never comes twice in a row');
});

test('memory parsing is forgiving but never says yes by itself', () => {
  assert.deepEqual(parseMemory('{'), EMPTY_MEMORY);
  assert.equal(parseMemory(JSON.stringify({ answer: 'maybe' })).answer, null);
  const m = parseMemory(JSON.stringify({ answer: 'yes', streak: 2, lines: { open: 3 }, planned: [{ kind: 'open', at: 5, line: 1 }, { kind: 'x' }] }));
  assert.equal(m.answer, 'yes');
  assert.equal(m.planned.length, 1);
});

test('every English kind has six lines', () => {
  for (const k of ['open', 'close', 'rhythm']) assert.ok(en.lines[k].length >= 6);
});
