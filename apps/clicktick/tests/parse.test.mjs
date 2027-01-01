import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseState, serialize } from '../src/core/parse.ts';
import { addCounter, bump, reset } from '../src/core/counters.ts';
import { EMPTY_STATE } from '../src/core/types.ts';

const T = 1_700_000_000_000;

test('round trip keeps everything', () => {
  let s = addCounter(EMPTY_STATE, 'a', 'Laps', T);
  s = bump(s, 'a', 1, T + 1);
  s = reset(s, 'a', 's1', T + 2).state;
  s = bump(s, 'a', 1, T + 3);
  s = { ...s, prefs: { haptics: false, keepAwake: true, nudges: { open: false, close: true, rhythm: true }, nudgeHour: 9 } };
  const p = parseState(serialize(s));
  assert.equal(p.ok, true);
  assert.equal(p.dropped, 0);
  assert.deepEqual(p.state, s);
});

test('nothing saved opens empty and is fine', () => {
  assert.deepEqual(parseState(null), { state: EMPTY_STATE, ok: true, dropped: 0 });
});

test('unreadable text is reported, never trusted', () => {
  for (const raw of ['{', '[]', '{"v":2,"counters":[],"sessions":[]}', '{"counters":[]}', 'null']) {
    assert.equal(parseState(raw).ok, false, raw);
  }
});

test('bad records are dropped and counted, orphans and duplicates too', () => {
  const raw = JSON.stringify({
    v: 1,
    counters: [
      { id: 'a', name: 'Laps', color: 'teal', step: 1, goal: null, count: 3, startedAt: T, taps: [{ at: T, delta: 1 }, { at: 'x', delta: 1 }], createdAt: T },
      { id: 'a', name: 'Dup', count: 1, createdAt: T },
      { id: 'b', name: '', count: 1, createdAt: T },
      { id: 'c', name: 'Neg', count: -1, createdAt: T },
      { id: 'd', name: 'Odd', color: 'pink', step: 3, goal: 0, count: 2, createdAt: T },
    ],
    sessions: [
      { id: 's1', counterId: 'a', count: 2, startedAt: T, endedAt: T + 1, taps: 2 },
      { id: 's2', counterId: 'zzz', count: 2, startedAt: T, endedAt: T + 1, taps: 2 },
      { id: 's3', counterId: 'a', count: 2, startedAt: T + 5, endedAt: T, taps: 2 },
    ],
  });
  const p = parseState(raw);
  assert.equal(p.ok, true);
  assert.deepEqual(p.state.counters.map((c) => c.id), ['a', 'd']);
  assert.equal(p.state.counters[0].taps.length, 1);
  const d = p.state.counters[1];
  assert.equal(d.color, 'brass');
  assert.equal(d.step, 1);
  assert.equal(d.goal, null);
  assert.deepEqual(p.state.sessions.map((s) => s.id), ['s1']);
  assert.equal(p.dropped, 3 + 2);
});

import { readBackup, toBackup } from '../src/core/backup.ts';

test('a backup round-trips, and a damaged or foreign file is refused whole', () => {
  let s = addCounter(EMPTY_STATE, 'a', 'Laps', T);
  s = bump(s, 'a', 1, T + 1);
  s = reset(s, 'a', 's1', T + 2).state;
  const text = toBackup(s, T + 3);
  const back = readBackup(text);
  assert.equal(back.ok, true);
  assert.deepEqual(back.state, s);
  assert.equal(readBackup('nope').ok, false);
  assert.equal(readBackup(JSON.stringify({ app: 'other', backup: 1, state: {} })).ok, false);
  const broken = JSON.parse(text);
  broken.state.sessions.push({ id: 'bad', counterId: 'missing', count: 1, startedAt: T, endedAt: T + 1, taps: 1 });
  assert.equal(readBackup(JSON.stringify(broken)).ok, false, 'an orphan session refuses the whole file');
});
