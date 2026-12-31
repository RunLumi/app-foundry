import assert from 'node:assert/strict';
import { test } from 'node:test';
import { harvestDays } from '../src/domain/days.ts';

test('harvest days are today and the six days before, newest first', () => {
  assert.deepEqual(harvestDays('2026-12-31', '2026-12-31'), [
    '2026-12-31',
    '2026-12-30',
    '2026-12-29',
    '2026-12-28',
    '2026-12-27',
    '2026-12-26',
    '2026-12-25',
  ]);
});

test('the window crosses month and year boundaries', () => {
  const days = harvestDays('2027-01-03', '2027-01-03');
  assert.equal(days.length, 7);
  assert.equal(days.at(-1), '2026-12-28');
  assert.ok(days.includes('2026-12-31'));
});

test('a chosen day before the window is appended last', () => {
  const days = harvestDays('2026-12-31', '2026-12-11');
  assert.equal(days.length, 8);
  assert.equal(days.at(-1), '2026-12-11');
  assert.equal(days[0], '2026-12-31');
});

test('a chosen day inside the window is not duplicated', () => {
  const days = harvestDays('2026-12-31', '2026-12-28');
  assert.equal(days.length, 7);
  assert.equal(new Set(days).size, 7);
});

test('a future chosen day is ignored', () => {
  const days = harvestDays('2026-12-31', '2027-01-01');
  assert.equal(days.length, 7);
  assert.equal(days.includes('2027-01-01'), false);
});

test('the window size can be changed', () => {
  assert.deepEqual(harvestDays('2026-12-31', '2026-12-31', 1), ['2026-12-31', '2026-12-30']);
  assert.deepEqual(harvestDays('2026-12-31', '2026-12-20', 1), [
    '2026-12-31',
    '2026-12-30',
    '2026-12-20',
  ]);
});
