import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sessionChart, CHART_SESSIONS } from '../src/core/chart.ts';
import { announcement } from '../src/core/announce.ts';
import { backupState, STALE_DAYS } from '../src/core/backupAge.ts';
import { addCounter, bump, editCounter, findCounter } from '../src/core/counters.ts';
import { EMPTY_STATE, MAX_COUNT } from '../src/core/types.ts';
import { LOCALES } from '../src/i18n/index.ts';
import { MORE } from '../src/i18n/extra.ts';

const T = 1_700_000_000_000;
const s = (id, count, endedAt) => ({ id, counterId: 'a', count, startedAt: endedAt - 60_000, endedAt, taps: count });

test('chart: null below two sessions, newest fourteen oldest first, best and rounded average', () => {
  assert.equal(sessionChart([]), null);
  assert.equal(sessionChart([s('x', 5, T)]), null);
  const many = Array.from({ length: 20 }, (_, i) => s(`s${i}`, i * 3, T + i * 1000)).reverse();
  const c = sessionChart(many);
  assert.equal(c.bars.length, CHART_SESSIONS);
  assert.deepEqual(c.bars.map((b) => b.id), Array.from({ length: 14 }, (_, i) => `s${i + 6}`));
  assert.equal(c.best, 57);
  assert.equal(c.average, Math.round((18 + 57) * 14 / 2 / 14));
  assert.equal(c.bars.at(-1).ratio, 1);
});

test('chart: tiny counts stay visible, zero stays zero, all-zero does not divide by zero', () => {
  const c = sessionChart([s('a', 1000, T), s('b', 1, T + 1), s('c', 0, T + 2)]);
  assert.deepEqual(c.bars.map((b) => b.ratio), [1, 0.04, 0]);
  const z = sessionChart([s('a', 0, T), s('b', 0, T + 1)]);
  assert.deepEqual(z.bars.map((b) => b.ratio), [0, 0]);
  assert.equal(z.best, 0);
  assert.equal(z.average, 0);
});

test('announcement: goal once when crossed, limit when reached, nothing otherwise', () => {
  let st = addCounter(EMPTY_STATE, 'a', 'Laps', T);
  st = editCounter(st, 'a', { name: 'Laps', color: 'brass', step: 1, goal: 2 });
  const c0 = findCounter(st, 'a');
  const s1 = bump(st, 'a', 1, T + 1);
  assert.equal(announcement(c0, findCounter(s1, 'a')), null);
  const s2 = bump(s1, 'a', 1, T + 2);
  assert.equal(announcement(findCounter(s1, 'a'), findCounter(s2, 'a')), 'goal');
  const s3 = bump(s2, 'a', 1, T + 3);
  assert.equal(announcement(findCounter(s2, 'a'), findCounter(s3, 'a')), null, 'past the goal: silent');
  assert.equal(announcement(findCounter(s2, 'a'), findCounter(s2, 'a')), null, 'no change');
  assert.equal(announcement(undefined, findCounter(s2, 'a')), null);
  const high = { ...findCounter(st, 'a'), goal: null, count: MAX_COUNT - 2, step: 2 };
  assert.equal(announcement(high, { ...high, count: MAX_COUNT - 1 }), 'limit');
  assert.equal(announcement({ ...high, count: MAX_COUNT - 1 }, { ...high, count: MAX_COUNT - 3 }), null, 'going down from the limit');
});

test('backup state: nothing, never, fresh, stale by calendar day, future clock', () => {
  const noon = new Date(2027, 0, 20, 12, 0).getTime();
  assert.deepEqual(backupState(null, noon, false), { kind: 'nothing' });
  assert.deepEqual(backupState(null, noon, true), { kind: 'never' });
  assert.deepEqual(backupState(new Date(2027, 0, 20, 0, 5).getTime(), noon, true), { kind: 'fresh', days: 0 });
  assert.deepEqual(backupState(new Date(2027, 0, 19, 23, 55).getTime(), noon, true), { kind: 'fresh', days: 1 });
  assert.deepEqual(backupState(new Date(2027, 0, 20 - STALE_DAYS, 9).getTime(), noon, true), { kind: 'fresh', days: STALE_DAYS });
  assert.deepEqual(backupState(new Date(2027, 0, 19 - STALE_DAYS, 9).getTime(), noon, true), { kind: 'stale', days: STALE_DAYS + 1 });
  assert.deepEqual(backupState(noon + 86_400_000 * 3, noon, true), { kind: 'fresh', days: 0 });
  assert.deepEqual(backupState(Number.NaN, noon, true), { kind: 'never' });
});

test('more copy: every language, arguments kept, numbers in plural phrases', () => {
  assert.deepEqual(Object.keys(MORE).sort(), [...LOCALES].sort());
  for (const id of LOCALES) {
    const m = MORE[id];
    const q = m.quickAdd('5', 'Laps');
    assert.ok(q.includes('5') && q.includes('Laps'), `${id}.quickAdd: ${q}`);
    assert.ok(m.best('64').includes('64'), `${id}.best`);
    assert.ok(m.average('41').includes('41'), `${id}.average`);
    assert.ok(m.backupNever.trim().length > 0, `${id}.backupNever`);
    for (const n of [1, 2, 3, 5, 11, 14, 21, 22, 101]) {
      const sp = m.chartSpoken(n, '64', '41');
      assert.ok(sp.includes(String(n)) && sp.includes('64') && sp.includes('41'), `${id}.chartSpoken(${n}): ${sp}`);
      assert.ok(!/undefined|NaN/.test(sp), `${id}.chartSpoken(${n})`);
    }
    const ages = [0, 1, 2, 3, 5, 11, 15, 21, 22, 30, 101].map((d) => m.backupAge(d));
    ages.forEach((a) => assert.ok(a.trim().length > 0 && !/undefined|NaN/.test(a), `${id}.backupAge ${a}`));
    for (const [i, d] of [[2, 2], [3, 3], [4, 5], [5, 11], [6, 15], [8, 22], [10, 101]]) assert.ok(ages[i].includes(String(d)), `${id}.backupAge(${d}): ${ages[i]}`);
    assert.notEqual(ages[0], ages[1], `${id}: today and yesterday differ`);
    assert.notEqual(ages[1], ages[2], `${id}: yesterday and 2 days differ`);
  }
});
