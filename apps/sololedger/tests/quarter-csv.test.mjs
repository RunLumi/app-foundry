import test from 'node:test';
import assert from 'node:assert/strict';
import * as d from '../src/domain/index.ts';
import { categories, entry, ledger, settings } from './fixtures.mjs';

const data = () => ({ fiscalStartMonth: 1, categories, entries: ledger() });

test('quarter csv keeps only the entries dated inside the quarter, voids included', () => {
  const csv = d.quarterCSV(data(), '2026-10-01');
  const rows = csv.trim().split('\r\n');
  const full = d.toCSV(data()).trim().split('\r\n');
  assert.equal(rows[0], full[0]);
  assert.equal(rows.length, 1 + 5);
  assert.ok(rows.some((r) => r.startsWith('E-0005,2026-10-09,') && r.includes(',Void,')));
  assert.ok(!rows.some((r) => r.includes('2026-09-30')));
  assert.ok(csv.endsWith('\r\n'));
});

test('quarter csv still escapes formula-like descriptions', () => {
  const evil = entry({ id: 'eZ', number: 9, date: '2026-11-15', description: '=HYPERLINK("x")' });
  const csv = d.quarterCSV({ ...data(), entries: [...ledger(), evil] }, '2026-10-01');
  assert.ok(csv.includes(`"'=HYPERLINK(""x"")"`));
});

test('quarter csv of an empty quarter is the header alone', () => {
  const csv = d.quarterCSV(data(), '2027-01-01');
  assert.equal(csv.trim().split('\r\n').length, 1);
});

test('quarter file stem is lowercase, safe and dated', () => {
  const stem = d.quarterFileStem('2026-10-01', 1);
  assert.match(stem, /^[a-z0-9-]+$/);
  assert.ok(stem.includes('2026-10-01'));
  assert.equal(stem, 'sololedger-q4-2026-2026-10-01');
  assert.match(d.quarterFileStem('2026-07-01', settings.fiscalStartMonth + 6), /^[a-z0-9-]+$/);
});
