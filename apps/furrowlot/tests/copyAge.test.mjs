import assert from 'node:assert/strict';
import { test } from 'node:test';
import { STALE_AFTER_DAYS, copyAge, copyAgeWords } from '../src/domain/copyAge.ts';

const DAY = 86_400_000;
const NOW = Date.parse('2027-01-01T12:00:00');

test('no copy ever kept is never, zero days', () => {
  assert.deepEqual(copyAge(null, NOW), { state: 'never', days: 0 });
  assert.equal(copyAgeWords(copyAge(null, NOW)), 'No copy made yet');
});

test('a copy kept at this moment is fresh, today', () => {
  const a = copyAge(NOW, NOW);
  assert.deepEqual(a, { state: 'fresh', days: 0 });
  assert.equal(copyAgeWords(a), 'Last copy made today');
});

test('one day ago is fresh, yesterday', () => {
  const a = copyAge(NOW - DAY, NOW);
  assert.deepEqual(a, { state: 'fresh', days: 1 });
  assert.equal(copyAgeWords(a), 'Last copy made yesterday');
});

test('two days ago reads in days', () => {
  assert.equal(copyAgeWords(copyAge(NOW - 2 * DAY, NOW)), 'Last copy made 2 days ago');
});

test('exactly the stale limit is still fresh', () => {
  assert.equal(STALE_AFTER_DAYS, 14);
  assert.deepEqual(copyAge(NOW - 14 * DAY, NOW), { state: 'fresh', days: 14 });
});

test('past the stale limit is stale', () => {
  assert.deepEqual(copyAge(NOW - 15 * DAY, NOW), { state: 'stale', days: 15 });
});

test('a copy stamped in the future is fresh, zero days', () => {
  assert.deepEqual(copyAge(NOW + 3 * DAY, NOW), { state: 'fresh', days: 0 });
});
