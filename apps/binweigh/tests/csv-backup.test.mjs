import assert from 'node:assert/strict';
import test from 'node:test';
import { MAX_BACKUP_CHARS, readBackup, writeBackup } from '../src/domain/backup.ts';
import { csvCell, toCsv } from '../src/domain/csv.ts';
import { discard, item, ledger, noon } from './kit.mjs';

const book = ledger([discard('2027-01-01'), discard('2027-01-02', { costMinor: null })]);

test('formulas are neutralised and fields quoted', () => {
  for (const lead of ['=', '+', '-', '@', '\t', '\r'])
    assert.ok(csvCell(`${lead}SUM(A1)`).startsWith(`"'${lead}`));
  assert.equal(csvCell('say "hi", ok'), '"say ""hi"", ok"');
  assert.equal(csvCell(-5), '"-5"');
});

test('the export has a header and one row per discard', () => {
  const evil = ledger([discard('2027-01-02')], { items: [item('bread', '=1+1')] });
  const rows = toCsv(evil, evil.discards).split('\r\n');
  assert.equal(rows[0], '"date","time","item","reason","grams","cost","currency"');
  assert.equal(rows[1], `"2027-01-02","12:00","'=1+1","Overmade","500","5.00","USD"`);
  assert.equal(rows.length, 2);
  assert.match(toCsv(book, book.discards), /"500","","USD"/);
});

test('a backup makes the round trip', () => {
  const read = readBackup(writeBackup(book, noon('2027-01-02')));
  assert.equal(read.ok, true);
  assert.deepEqual(read.ledger, book);
});

const broken = (change) => {
  const file = JSON.parse(writeBackup(book, noon('2027-01-02')));
  change(file);
  return readBackup(JSON.stringify(file));
};

test('malformed input is rejected with a reason and no ledger', () => {
  const cases = [
    (f) => (f.format = 'other'),
    (f) => (f.version = 2),
    (f) => delete f.items,
    (f) => delete f.discards[0].grams,
    (f) => (f.discards[0].grams = -5),
    (f) => (f.discards[0].grams = 1.5),
    (f) => (f.discards[0].reason = 'melted'),
    (f) => (f.discards[0].itemId = 'gone'),
    (f) => (f.discards[0].day = '2027-02-30'),
    (f) => (f.discards[0].costMinor = 1.5),
    (f) => (f.discards[0].at = 'yesterday'),
    (f) => (f.discards[1].id = f.discards[0].id),
    (f) => (f.items[1].id = f.items[0].id),
    (f) => (f.items[0].name = ''),
    (f) => (f.items[0].pricePerKgMinor = -1),
    (f) => (f.settings.currency = 'XXX'),
    (f) => (f.settings.unit = 'stone'),
    (f) => (f.settings.kinds = {}),
    (f) => (f.settings.nudgeHour = 3),
  ];
  for (const change of cases) {
    const read = broken(change);
    assert.equal(read.ok, false, change.toString());
    assert.ok(read.why.length > 0);
    assert.equal(read.ledger, undefined);
  }
});

test('non-JSON and oversized input is rejected', () => {
  for (const text of ['nope', 'null', '[]', ' '.repeat(MAX_BACKUP_CHARS + 1)])
    assert.equal(readBackup(text).ok, false);
});
