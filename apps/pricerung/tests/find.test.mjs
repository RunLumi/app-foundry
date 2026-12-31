import assert from 'node:assert/strict';
import { test } from 'node:test';
import { findItems, fold } from '../src/domain/find.ts';

const q = (id, supplier) => ({ id, supplier, priceMinor: 100, pack: { count: 1, size: 1, unit: 'lb' }, yieldPct: 100, at: 0, history: [] });
const item = (id, name, suppliers = []) => ({ id, name, dim: 'weight', basis: 'lb', need: null, serving: null, quotes: suppliers.map((s, i) => q(`${id}-${i}`, s)), createdAt: 0 });
const items = [
  item('1', 'Onions', ['North Farm']),
  item('2', 'Jalapeño', ['Harbor Foods']),
  item('3', 'Butter', ['North Farm', 'Harbor Foods']),
  item('4', 'Sea salt', ['Mill Co']),
];
const names = (list) => list.map((i) => i.name);

test('empty or blank query returns all items in order', () => {
  assert.deepEqual(names(findItems(items, '')), ['Onions', 'Jalapeño', 'Butter', 'Sea salt']);
  assert.deepEqual(names(findItems(items, '   ')), ['Onions', 'Jalapeño', 'Butter', 'Sea salt']);
});

test('matching is case-insensitive', () => {
  assert.deepEqual(names(findItems(items, 'BUTTER')), ['Butter']);
  assert.equal(fold('  Sea   SALT '), 'sea salt');
});

test('accents are ignored in both directions', () => {
  assert.deepEqual(names(findItems(items, 'jalapeno')), ['Jalapeño']);
  assert.deepEqual(names(findItems(items, 'JALAPEÑO')), ['Jalapeño']);
});

test('supplier names are searched too, keeping original order', () => {
  assert.deepEqual(names(findItems(items, 'north')), ['Onions', 'Butter']);
  assert.deepEqual(names(findItems(items, 'harbor')), ['Jalapeño', 'Butter']);
});

test('every word must match, in the name or a supplier', () => {
  assert.deepEqual(names(findItems(items, 'butter harbor')), ['Butter']);
  assert.deepEqual(names(findItems(items, 'sea north')), []);
  assert.deepEqual(names(findItems(items, 'sea mill')), ['Sea salt']);
});

test('extra spaces between words are ignored', () => {
  assert.deepEqual(names(findItems(items, '  sea   salt  ')), ['Sea salt']);
  assert.deepEqual(names(findItems(items, 'mill     co')), ['Sea salt']);
});

test('no match returns an empty list', () => {
  assert.deepEqual(findItems(items, 'saffron'), []);
});

test('input is not mutated', () => {
  const before = JSON.stringify(items);
  const result = findItems(items, 'north');
  assert.equal(JSON.stringify(items), before);
  assert.notEqual(findItems(items, ''), items);
  assert.notEqual(result, items);
});
