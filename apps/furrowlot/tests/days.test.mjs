import assert from 'node:assert/strict';
import { test } from 'node:test';
import { harvestDays, harvestWeek, weekOf } from '../src/domain/days.ts';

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

test('page zero of the week window is the same as harvestDays', () => {
  assert.deepEqual(
    harvestWeek('2026-12-31', '2026-12-31', 0),
    harvestDays('2026-12-31', '2026-12-31'),
  );
  assert.deepEqual(
    harvestWeek('2026-12-31', '2026-12-11', 0),
    harvestDays('2026-12-31', '2026-12-11'),
  );
});

test('one week back is the seven days before the first page, newest first', () => {
  assert.deepEqual(harvestWeek('2026-12-31', '2026-12-24', 1), [
    '2026-12-24',
    '2026-12-23',
    '2026-12-22',
    '2026-12-21',
    '2026-12-20',
    '2026-12-19',
    '2026-12-18',
  ]);
});

test('the week window crosses month and year boundaries', () => {
  assert.deepEqual(harvestWeek('2027-01-03', '2026-12-27', 1), [
    '2026-12-27',
    '2026-12-26',
    '2026-12-25',
    '2026-12-24',
    '2026-12-23',
    '2026-12-22',
    '2026-12-21',
  ]);
  assert.deepEqual(harvestWeek('2027-01-03', '2026-12-20', 2), [
    '2026-12-20',
    '2026-12-19',
    '2026-12-18',
    '2026-12-17',
    '2026-12-16',
    '2026-12-15',
    '2026-12-14',
  ]);
  assert.equal(harvestWeek('2027-01-03', '2026-12-20', 2).at(-1), '2026-12-14');
  assert.equal(harvestWeek('2027-01-03', '2026-12-13', 3)[0], '2026-12-13');
});

test('a newer choice is not tacked onto an older page', () => {
  const days = harvestWeek('2027-01-03', '2027-01-03', 1);
  assert.equal(days.length, 7);
  assert.ok(!days.includes('2027-01-03'));
  assert.ok(!harvestWeek('2027-01-03', '2026-12-30', 2).includes('2026-12-30'));
});

test('a chosen day older than the week page is appended once', () => {
  const days = harvestWeek('2026-12-31', '2026-11-02', 1);
  assert.equal(days.length, 8);
  assert.equal(days.at(-1), '2026-11-02');
  assert.equal(days.filter((d) => d === '2026-11-02').length, 1);
});

test('a chosen day already on the week page is not duplicated', () => {
  const days = harvestWeek('2026-12-31', '2026-12-20', 1);
  assert.equal(days.filter((d) => d === '2026-12-20').length, 1);
  assert.equal(days.length, 7);
  assert.equal(new Set(days).size, 7);
});

test('a future chosen day is never appended to a week page', () => {
  const days = harvestWeek('2026-12-31', '2027-01-01', 1);
  assert.equal(days.length, 7);
  assert.equal(days.includes('2027-01-01'), false);
});

test('negative, fractional and non-numeric pages count as page zero', () => {
  const zero = harvestDays('2026-12-31', '2026-12-31');
  assert.deepEqual(harvestWeek('2026-12-31', '2026-12-31', -1), zero);
  assert.deepEqual(harvestWeek('2026-12-31', '2026-12-31', -3.5), zero);
  assert.deepEqual(harvestWeek('2026-12-31', '2026-12-31', Number.NaN), zero);
  assert.deepEqual(harvestWeek('2026-12-31', '2026-12-31', 0.9), zero);
  assert.deepEqual(
    harvestWeek('2026-12-31', '2026-12-31', 1.9),
    harvestWeek('2026-12-31', '2026-12-31', 1),
  );
});

test('weekOf places days on their harvest page', () => {
  assert.equal(weekOf('2026-12-31', '2026-12-31'), 0);
  assert.equal(weekOf('2026-12-31', '2026-12-25'), 0);
  assert.equal(weekOf('2026-12-31', '2026-12-24'), 1);
  assert.equal(weekOf('2026-12-31', '2026-12-18'), 1);
  assert.equal(weekOf('2026-12-31', '2026-12-17'), 2);
  assert.equal(weekOf('2026-12-31', '2027-01-01'), 0);
});

test('weekOf agrees with harvestWeek for every day it lists', () => {
  for (const page of [0, 1, 2, 5]) {
    // Today is the chosen day here, so on an older page it is the one appended day that is not of that page.
    const days = harvestWeek('2027-01-03', '2027-01-03', page).filter((d) => d !== '2027-01-03');
    for (const day of days) assert.equal(weekOf('2027-01-03', day), page);
  }
});
