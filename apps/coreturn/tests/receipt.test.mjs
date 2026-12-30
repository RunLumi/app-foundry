import assert from 'node:assert/strict';
import { test } from 'node:test';
import { nextOnReceipt } from '../src/logic/receipt.ts';

const saved = {
  supplierId: 'new-supplier',
  name: 'Eastgate Parts',
  windowDays: 30,
  part: 'Alternator',
  charge: '45',
  start: 'van',
  bought: '2026-12-30',
  by: 'typed',
  typed: '2027-01-20',
  receipt: 'R-1188',
  job: 'Blue van',
};

test('the next core keeps what the receipt shares', () => {
  const next = nextOnReceipt(saved, 'sup-9');
  assert.equal(next.start, 'van');
  assert.equal(next.bought, '2026-12-30');
  assert.equal(next.by, 'typed');
  assert.equal(next.typed, '2027-01-20');
  assert.equal(next.receipt, 'R-1188');
});

test('the next core empties what belongs to one part', () => {
  const next = nextOnReceipt(saved, 'sup-9');
  assert.equal(next.part, '');
  assert.equal(next.charge, '');
  assert.equal(next.job, '');
});

test('a supplier created with the first tag is picked, not created again', () => {
  const next = nextOnReceipt(saved, 'sup-9');
  assert.equal(next.supplierId, 'sup-9');
  assert.equal(next.name, '');
  assert.equal(next.windowDays, null);
});

test('a known supplier stays chosen', () => {
  const next = nextOnReceipt({ ...saved, supplierId: 'sup-2' }, undefined);
  assert.equal(next.supplierId, 'sup-2');
});

test('the saved form is not changed', () => {
  const copy = { ...saved };
  nextOnReceipt(saved, 'sup-9');
  assert.deepEqual(saved, copy);
});
