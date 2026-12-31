/** The jobs find field: folded, every word must match, the order and the input are kept. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FIND_FROM, findJobs, fold } from '../src/core/find.ts';
import { fabric, job } from './shop.mjs';

const jobs = [
  job({ id: 'a', name: 'Chaise café', note: '' }),
  job({
    id: 'b',
    name: 'Armchair, blue',
    note: 'Velvet, for the study',
    fabric: fabric({ name: 'Velvet Teal' }),
  }),
  job({ id: 'c', name: 'Sofa', note: 'Pick up Friday', fabric: fabric({ name: 'Linen' }) }),
  job({ id: 'd', name: 'Blue stool', note: '', fabric: fabric({ name: 'Wool' }) }),
];
const ids = (list) => list.map((j) => j.id);

test('an empty or blank query returns every job in order', () => {
  assert.deepEqual(ids(findJobs(jobs, '')), ['a', 'b', 'c', 'd']);
  assert.deepEqual(ids(findJobs(jobs, '   ')), ['a', 'b', 'c', 'd']);
});

test('matching ignores case', () => {
  assert.deepEqual(ids(findJobs(jobs, 'ARMCHAIR')), ['b']);
});

test('accents are folded both ways: cafe finds café', () => {
  assert.deepEqual(ids(findJobs(jobs, 'cafe')), ['a']);
  assert.deepEqual(ids(findJobs(jobs, 'CAFÉ')), ['a']);
  assert.equal(fold('  Café   Noir '), 'cafe noir');
});

test('every word must match, across the name and the cloth name', () => {
  assert.deepEqual(ids(findJobs(jobs, 'blue velvet')), ['b']);
  assert.deepEqual(ids(findJobs(jobs, 'blue teal')), ['b']);
  assert.deepEqual(ids(findJobs(jobs, 'blue sofa')), []);
});

test('a word in the note is found', () => {
  assert.deepEqual(ids(findJobs(jobs, 'friday')), ['c']);
  assert.deepEqual(ids(findJobs(jobs, 'study velvet')), ['b']);
});

test('a word in the cloth name is found', () => {
  assert.deepEqual(ids(findJobs(jobs, 'linen')), ['c']);
  assert.deepEqual(ids(findJobs(jobs, 'wool blue')), ['d']);
});

test('a query with no match returns an empty list', () => {
  assert.deepEqual(findJobs(jobs, 'walnut'), []);
});

test('the original order is kept when several jobs match', () => {
  assert.deepEqual(ids(findJobs(jobs, 'blue')), ['b', 'd']);
});

test('the input array is not mutated', () => {
  const before = ids(jobs);
  const found = findJobs(jobs, '');
  findJobs(jobs, 'blue');
  assert.deepEqual(ids(jobs), before);
  assert.notEqual(found, jobs);
});

test('the field shows from eight jobs', () => {
  assert.equal(FIND_FROM, 8);
});
