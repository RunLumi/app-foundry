import assert from 'node:assert/strict';
import test from 'node:test';
import {
  addDays,
  dayKey,
  diffDays,
  inRange,
  isDayKey,
  previousWeek,
  weekdayOf,
  weekRange,
} from '../src/domain/days.ts';

test('day keys are local calendar days', () => {
  assert.equal(dayKey(new Date(2027, 0, 2, 0, 0)), '2027-01-02');
  assert.equal(dayKey(new Date(2027, 0, 2, 23, 59)), '2027-01-02');
});

test('day arithmetic crosses months, years, leap days and clock changes', () => {
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(addDays('2028-02-28', 1), '2028-02-29');
  assert.equal(addDays('2027-03-01', -1), '2027-02-28');
  for (const day of ['2027-03-14', '2027-03-28', '2027-10-31', '2027-11-07'])
    assert.equal(diffDays(addDays(day, -1), addDays(day, 1)), 2);
});

test('weeks start on Monday or Sunday', () => {
  assert.equal(weekdayOf('2027-01-03'), 0);
  assert.deepEqual(weekRange('2027-01-02', 'monday'), { start: '2026-12-28', end: '2027-01-03' });
  assert.deepEqual(weekRange('2027-01-02', 'sunday'), { start: '2026-12-27', end: '2027-01-02' });
  assert.deepEqual(weekRange('2027-01-03', 'sunday'), { start: '2027-01-03', end: '2027-01-09' });
  assert.deepEqual(previousWeek(weekRange('2027-01-02', 'monday')), {
    start: '2026-12-21',
    end: '2026-12-27',
  });
});

test('ranges include both ends and keys are validated', () => {
  const range = { start: '2027-01-04', end: '2027-01-10' };
  assert.ok(inRange('2027-01-04', range) && inRange('2027-01-10', range));
  assert.ok(!inRange('2027-01-11', range));
  assert.ok(isDayKey('2028-02-29'));
  for (const bad of ['2027-02-29', '2027-13-01', '2027-1-1', '', 20270101])
    assert.ok(!isDayKey(bad));
});
