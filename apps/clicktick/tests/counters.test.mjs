import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  addCounter, bump, canUndo, cleanName, crossedGoal, deleteCounter, editCounter, findCounter, goalProgress, goalReached,
  nextName, reset, sessionsOf, undo, undoReset,
} from '../src/core/counters.ts';
import { EMPTY_STATE, MAX_COUNT, MAX_SESSIONS, MAX_TAPS } from '../src/core/types.ts';

const T = 1_700_000_000_000;
const one = () => addCounter(EMPTY_STATE, 'a', 'Laps', T);

test('a new counter starts at zero with step 1 and no goal', () => {
  const s = one();
  const c = findCounter(s, 'a');
  assert.equal(c.count, 0);
  assert.equal(c.step, 1);
  assert.equal(c.goal, null);
  assert.equal(c.startedAt, null);
  assert.equal(EMPTY_STATE.counters.length, 0, 'the old state is not changed');
});

test('names: cleaned, capped, numbered', () => {
  assert.equal(cleanName('  Laps\n\tpool  '), 'Laps pool');
  assert.equal(cleanName('x'.repeat(80)).length, 40);
  let s = addCounter(EMPTY_STATE, 'a', 'Counter 1', T);
  assert.equal(nextName(s, 'Counter'), 'Counter 2');
  s = addCounter(s, 'b', 'Counter 3', T);
  assert.equal(nextName(s, 'Counter'), 'Counter 2');
  assert.equal(addCounter(s, 'a', 'dup', T), s, 'a duplicate id is refused');
});

test('every tap adds the step, is logged, and the count equals the sum of taps', () => {
  let s = one();
  for (let i = 0; i < 25; i += 1) s = bump(s, 'a', 1, T + i * 1000);
  s = bump(s, 'a', -1, T + 30_000);
  const c = findCounter(s, 'a');
  assert.equal(c.count, 24);
  assert.equal(c.taps.reduce((n, t) => n + t.delta, 0), 24);
  assert.equal(c.startedAt, T);
});

test('count never goes below 0 or above the limit', () => {
  const s = one();
  assert.equal(bump(s, 'a', -1, T), s);
  const big = { ...s, counters: [{ ...s.counters[0], count: MAX_COUNT }] };
  assert.equal(bump(big, 'a', 1, T), big);
});

test('steps of 5 and undo takes back exactly the last tap', () => {
  let s = editCounter(one(), 'a', { name: 'Laps', color: 'teal', step: 5, goal: null });
  s = bump(s, 'a', 1, T);
  s = bump(s, 'a', 1, T + 1);
  assert.equal(findCounter(s, 'a').count, 10);
  s = undo(s, 'a');
  assert.equal(findCounter(s, 'a').count, 5);
  s = undo(s, 'a');
  const c = findCounter(s, 'a');
  assert.equal(c.count, 0);
  assert.equal(canUndo(c), false);
  assert.equal(c.startedAt, null);
  assert.equal(undo(s, 'a'), s);
});

test('taps are capped but the count stays exact', () => {
  let s = one();
  const c0 = s.counters[0];
  const taps = Array.from({ length: MAX_TAPS }, (_, i) => ({ at: T + i, delta: 1 }));
  s = { ...s, counters: [{ ...c0, count: MAX_TAPS, taps, startedAt: T }] };
  s = bump(s, 'a', 1, T + MAX_TAPS + 5);
  const c = findCounter(s, 'a');
  assert.equal(c.count, MAX_TAPS + 1);
  assert.equal(c.taps.length, MAX_TAPS);
});

test('reset files the session in history, and undo brings it back', () => {
  let s = one();
  for (let i = 0; i < 7; i += 1) s = bump(s, 'a', 1, T + i * 60_000);
  const out = reset(s, 'a', 's1', T + 10 * 60_000);
  assert.ok(out.session);
  assert.equal(out.session.count, 7);
  assert.equal(out.session.taps, 7);
  assert.equal(out.session.startedAt, T);
  assert.equal(findCounter(out.state, 'a').count, 0);
  assert.deepEqual(sessionsOf(out.state, 'a').map((x) => x.id), ['s1']);
  const back = undoReset(out.state, out.session);
  assert.equal(findCounter(back, 'a').count, 7);
  assert.equal(sessionsOf(back, 'a').length, 0);
});

test('an empty session is not filed; undo of a reset is refused after new counting', () => {
  const s = one();
  assert.equal(reset(s, 'a', 'x', T).session, null);
  let t = bump(s, 'a', 1, T);
  const out = reset(t, 'a', 's1', T + 5);
  t = bump(out.state, 'a', 1, T + 10);
  assert.equal(undoReset(t, out.session), t);
});

test('history keeps the newest sessions per counter', () => {
  let s = one();
  const old = Array.from({ length: MAX_SESSIONS }, (_, i) => ({ id: `o${i}`, counterId: 'a', count: 1, startedAt: T, endedAt: T + i, taps: 1 }));
  s = { ...s, sessions: old };
  s = bump(s, 'a', 1, T + 1e6);
  const out = reset(s, 'a', 'new', T + 2e6);
  const mine = sessionsOf(out.state, 'a');
  assert.equal(mine.length, MAX_SESSIONS);
  assert.equal(mine[0].id, 'new');
  assert.ok(!mine.some((x) => x.id === 'o0'));
});

test('edit validates the goal and keeps a name when blank', () => {
  let s = editCounter(one(), 'a', { name: '   ', color: 'plum', step: 2, goal: 0 });
  let c = findCounter(s, 'a');
  assert.equal(c.name, 'Laps');
  assert.equal(c.goal, null);
  assert.equal(c.color, 'plum');
  s = editCounter(s, 'a', { name: 'Reps', color: 'plum', step: 2, goal: 10 });
  s = bump(s, 'a', 1, T);
  c = findCounter(s, 'a');
  assert.equal(goalProgress(c), 0.2);
  assert.equal(goalReached(c), false);
  const before = c;
  for (let i = 0; i < 4; i += 1) s = bump(s, 'a', 1, T + i + 1);
  assert.equal(goalReached(findCounter(s, 'a')), true);
  assert.equal(crossedGoal(before, findCounter(s, 'a')), true);
  assert.equal(crossedGoal(findCounter(s, 'a'), findCounter(bump(s, 'a', 1, T + 9), 'a')), false);
});

test('delete removes the counter and its sessions only', () => {
  let s = addCounter(one(), 'b', 'Other', T);
  s = bump(s, 'a', 1, T);
  s = bump(s, 'b', 1, T);
  s = reset(s, 'a', 'sa', T + 1).state;
  s = reset(s, 'b', 'sb', T + 1).state;
  s = deleteCounter(s, 'a');
  assert.deepEqual(s.counters.map((c) => c.id), ['b']);
  assert.deepEqual(s.sessions.map((x) => x.id), ['sb']);
});
