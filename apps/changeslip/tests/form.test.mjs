import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  approveChangeOrder, copyFields, createChangeOrder, parseChangeOrderFields, previewLineTotal, previewTotals, sendChangeOrder, totalsOf,
} from '../src/domain/index.ts';
import { project, TODAY } from './helpers.mjs';

const fields = (extra = {}) => ({
  title: 'Add outlet', description: '', reason: 'clientRequest', isCredit: false, timeDays: '2', taxPercent: '8.25',
  lines: [
    { key: 'a', description: 'Labour', qty: '2.5', unit: 'hr', price: '120.00' },
    { key: 'b', description: 'Cable', qty: '1.5', unit: 'm', price: '3.33' },
  ],
  ...extra,
});

test('form text becomes integer change order input', () => {
  const input = parseChangeOrderFields(fields());
  assert.equal(input.timeImpactDays, 2);
  assert.equal(input.taxBps, 825);
  assert.deepEqual(input.lines.map((l) => [l.qtyHundredths, l.unitPriceMinor]), [[250, 12_000], [150, 333]]);
  assert.equal(createChangeOrder(project(), { id: 'x', ...input }, TODAY).co.lines.length, 2);
});

test('blank lines are skipped, partial lines are rejected with the line number', () => {
  const blank = { key: 'c', description: '', qty: '', unit: '', price: '' };
  assert.equal(parseChangeOrderFields(fields({ lines: [...fields().lines, blank] })).lines.length, 2);
  const partial = { key: 'c', description: 'Tile', qty: '', unit: '', price: '10' };
  assert.throws(() => parseChangeOrderFields(fields({ lines: [...fields().lines, partial] })), /Line 3: Enter a quantity/);
  const noPrice = { key: 'c', description: 'Tile', qty: '1', unit: '', price: '' };
  assert.throws(() => parseChangeOrderFields(fields({ lines: [noPrice] })), /Line 1: Enter a unit price/);
  assert.throws(() => parseChangeOrderFields(fields({ lines: [{ ...noPrice, price: '-5' }] })), /Line 1: Enter an amount/);
});

test('days and tax rate are strict', () => {
  assert.equal(parseChangeOrderFields(fields({ timeDays: '' })).timeImpactDays, 0);
  assert.throws(() => parseChangeOrderFields(fields({ timeDays: '1.5' })), /whole number of days/);
  assert.throws(() => parseChangeOrderFields(fields({ timeDays: '-2' })), RangeError);
  assert.equal(parseChangeOrderFields(fields({ taxPercent: '' })).taxBps, 0);
  assert.throws(() => parseChangeOrderFields(fields({ taxPercent: '101' })), RangeError);
});

test('live preview matches the stored totals and is null until valid', () => {
  assert.equal(previewLineTotal(fields().lines[1]), 500);
  assert.equal(previewLineTotal({ key: 'z', description: '', qty: '', unit: '', price: '' }), null);
  const t = previewTotals(fields());
  assert.deepEqual([t.subtotal, t.tax, t.total, t.signed], [30_500, 2_516, 33_016, 33_016]);
  assert.equal(previewTotals(fields({ isCredit: true })).signed, -33_016);
  assert.equal(previewTotals(fields({ lines: [] })), null);
  assert.equal(previewTotals(fields({ taxPercent: 'x' })), null);
});

test('copying a slip gives new-draft fields with fresh line keys and the same totals', () => {
  const made = createChangeOrder(project(), { id: 'src', ...parseChangeOrderFields(fields({ isCredit: true })) }, TODAY);
  const source = Object.freeze({ ...made.co, lines: Object.freeze(made.co.lines.map((l) => Object.freeze({ ...l }))) });
  let n = 0;
  const copy = copyFields(source, () => `k${++n}`);
  assert.deepEqual(copy.lines.map((l) => l.key), ['k1', 'k2']);
  assert.equal(copy.title, source.title);
  assert.equal(copy.isCredit, true);
  assert.equal(copy.timeDays, '2');
  assert.equal(copy.taxPercent, '8.25');
  const reparsed = parseChangeOrderFields(copy);
  assert.deepEqual(totalsOf(reparsed), totalsOf(source));
  assert.deepEqual(reparsed.lines.map((l) => [l.description, l.qtyHundredths, l.unit, l.unitPriceMinor]),
    source.lines.map((l) => [l.description, l.qtyHundredths, l.unit, l.unitPriceMinor]));
});

test('copying uses the device decimal separator and leaves an untaxed slip untaxed', () => {
  const made = createChangeOrder(project(), { id: 'src', ...parseChangeOrderFields(fields({ taxPercent: '' })) }, TODAY);
  const copy = copyFields(made.co, () => 'k', ',');
  assert.equal(copy.taxPercent, '');
  assert.deepEqual(copy.lines.map((l) => [l.qty, l.price]), [['2,5', '120,00'], ['1,5', '3,33']]);
});

test('an approved slip copies only its content: no number, status or records', () => {
  const made = createChangeOrder(project(), { id: 'src', ...parseChangeOrderFields(fields()) }, TODAY);
  const approved = approveChangeOrder(sendChangeOrder(made.co, TODAY), { approverName: 'Dana', approvedOn: TODAY, method: 'inPerson', note: '' });
  let n = 0;
  const copy = copyFields(approved, () => `k${++n}`);
  assert.deepEqual(Object.keys(copy).sort(), ['description', 'isCredit', 'lines', 'reason', 'taxPercent', 'timeDays', 'title']);
  const next = createChangeOrder(made.project, { id: 'copy', ...parseChangeOrderFields(copy) }, TODAY);
  assert.equal(next.co.number, approved.number + 1);
  assert.equal(next.co.status, 'draft');
  assert.equal(approved.status, 'approved');
});
