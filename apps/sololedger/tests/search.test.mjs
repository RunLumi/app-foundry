import test from 'node:test';
import assert from 'node:assert/strict';
import * as d from '../src/domain/index.ts';
import { categories, entry, ledger } from './fixtures.mjs';

const names = new Map(categories.map((c) => [c.id, c.name]));
const tape = (entries) => d.buildTape(entries, 1, '2026-10-01', []);
const ids = (results) => results.map((item) => item.entry.id);

test('an empty or blank query returns nothing', () => {
  assert.deepEqual(d.searchTape(tape(ledger()), '', names), []);
  assert.deepEqual(d.searchTape(tape(ledger()), '   ', names), []);
});

test('description matches ignore case', () => {
  assert.deepEqual(ids(d.searchTape(tape(ledger()), 'TUTORING', names)), ['eE', 'eC', 'eA']);
});

test('description matches ignore accents', () => {
  const extra = [...ledger(), entry({ id: 'eG', number: 7, date: '2026-10-10', description: 'Café supplies', amountMinor: 2500 })];
  assert.deepEqual(ids(d.searchTape(tape(extra), 'cafe', names)), ['eG']);
  assert.deepEqual(ids(d.searchTape(tape(extra), 'CAFÉ', names)), ['eG']);
});

test('category names match', () => {
  assert.deepEqual(ids(d.searchTape(tape(ledger()), 'supplies', names)), ['eD', 'eB', 'eF']);
});

test('an E-number matches its entry, however it is written', () => {
  for (const query of ['E-0002', 'e2', '2', ' e-2 ']) {
    assert.ok(ids(d.searchTape(tape(ledger()), query, names)).includes('eB'), query);
  }
  assert.deepEqual(ids(d.searchTape(tape(ledger()), 'E-0002', names)), ['eB']);
});

test('an amount matches the entry in minor units, with dot or decimal comma', () => {
  assert.deepEqual(ids(d.searchTape(tape(ledger()), '60.00', names)), ['eB']);
  assert.deepEqual(ids(d.searchTape(tape(ledger()), '60,00', names)), ['eB']);
  assert.deepEqual(ids(d.searchTape(tape(ledger()), '33,00', names)), ['eD']);
});

test('thousands separators are read as grouping', () => {
  const big = [entry({ id: 'eBig', number: 9, date: '2026-10-11', amountMinor: 123450 })];
  assert.deepEqual(ids(d.searchTape(tape(big), '1,234.50', names)), ['eBig']);
  assert.deepEqual(ids(d.searchTape(tape(big), '1234.5', names)), ['eBig']);
});

test('a void entry is included', () => {
  assert.deepEqual(ids(d.searchTape(tape(ledger()), 'E-0005', names)), ['eE']);
});

test('results are newest first and tear lines never match', () => {
  const lines = [
    entry({ id: 'older', number: 1, date: '2026-07-02', description: 'Line' }),
    entry({ id: 'first', number: 2, date: '2026-10-01', description: 'Line' }),
    entry({ id: 'late', number: 3, date: '2026-10-03', description: 'Line' }),
    entry({ id: 'middle', number: 4, date: '2026-10-02', description: 'Line' }),
  ];
  const items = tape(lines);
  assert.ok(items.some((item) => item.type === 'tear'), 'the fixture has a tear line');
  const results = d.searchTape(items, 'line', names);
  assert.ok(results.every((item) => item.type === 'entry'));
  assert.deepEqual(ids(results), ['late', 'middle', 'first', 'older']);
});

test('results are capped at MAX_RESULTS', () => {
  const many = Array.from({ length: d.MAX_RESULTS + 25 }, (_, i) => entry({ id: `m${i}`, number: i + 1, date: '2026-10-05', description: 'bulk' }));
  const results = d.searchTape(tape(many), 'bulk', names);
  assert.equal(results.length, d.MAX_RESULTS);
  assert.equal(results[0].entry.number, d.MAX_RESULTS + 25);
});

test('an amount that excludes tax is also found by the gross the tape shows', () => {
  // eB: expense 60.00 excluding 20 % tax → gross 72.00
  assert.ok(ids(d.searchTape(tape(ledger()), '72.00', names)).includes('eB'));
});
