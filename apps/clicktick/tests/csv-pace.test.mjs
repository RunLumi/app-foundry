import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cell, fileName, isoLocal, toCsv } from '../src/core/csv.ts';
import { clock, lastMinute, perMinute, runningPace } from '../src/core/pace.ts';
import { windows } from '../src/core/digits.ts';
import { addCounter, bump, reset } from '../src/core/counters.ts';
import { EMPTY_STATE } from '../src/core/types.ts';
import { en } from '../src/i18n/locales/en.ts';

const T = 1_700_000_000_000;

test('cells are quoted and formula-safe', () => {
  assert.equal(cell('plain'), 'plain');
  assert.equal(cell('a,b'), '"a,b"');
  assert.equal(cell('say "hi"'), '"say ""hi"""');
  assert.equal(cell('=SUM(A1)'), "'=SUM(A1)");
  assert.equal(cell('+1'), "'+1");
  assert.equal(cell('@x'), "'@x");
  assert.equal(cell(-5), '-5', 'numbers are numbers');
});

test('CSV lists saved sessions oldest first, then running counts', () => {
  let s = addCounter(EMPTY_STATE, 'a', '=Laps', T);
  s = addCounter(s, 'b', 'Reps', T);
  s = bump(s, 'a', 1, T);
  s = reset(s, 'a', 's1', T + 120_000).state;
  s = bump(s, 'a', 1, T + 200_000);
  s = bump(s, 'b', 1, T + 300_000);
  const csv = toCsv(s, en.csv);
  assert.ok(csv.startsWith('\uFEFFCounter,Started,Ended,Count,Taps,Per minute,Status\r\n'));
  const lines = csv.trim().split('\r\n');
  assert.equal(lines.length, 4);
  assert.ok(lines[1].startsWith("'=Laps,"));
  assert.ok(lines[1].endsWith(',saved'));
  assert.ok(lines[2].endsWith(',running'));
  const onlyB = toCsv(s, en.csv, 'b').trim().split('\r\n');
  assert.equal(onlyB.length, 2);
  assert.ok(onlyB[1].startsWith('Reps,'));
});

test('iso local time carries an offset', () => {
  assert.match(isoLocal(T), /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/);
});

test('file names are safe', () => {
  assert.equal(fileName('Laps / pool', '2027-01-01'), 'Laps-pool-2027-01-01.csv');
  assert.equal(fileName('///', '2027-01-01'), 'clicktick-2027-01-01.csv');
});

test('pace and clock', () => {
  assert.equal(perMinute(10, T, T + 5_000), null, 'too short');
  assert.equal(perMinute(30, T, T + 120_000), 15);
  assert.equal(clock(65_000), '1:05');
  assert.equal(clock(3_725_000), '1:02:05');
  assert.equal(clock(-5), '0:00');
  const taps = [{ at: T, delta: 1 }, { at: T + 50_000, delta: 1 }, { at: T + 70_000, delta: 1 }, { at: T + 80_000, delta: -1 }];
  assert.equal(lastMinute(taps, T + 90_000), 1);
  let s = addCounter(EMPTY_STATE, 'a', 'L', T);
  for (let i = 0; i < 20; i += 1) s = bump(s, 'a', 1, T + i * 3_000);
  assert.equal(runningPace(s.counters[0]), Math.round((20 / 57_000) * 60_000 * 10) / 10);
});

test('digit windows pad with dim zeros', () => {
  assert.deepEqual(windows(42).map((w) => w.digit).join(''), '0042');
  assert.deepEqual(windows(42).map((w) => w.dim), [true, true, false, false]);
  assert.equal(windows(123456).length, 6);
  assert.equal(windows(-3).map((w) => w.digit).join(''), '0000');
});
