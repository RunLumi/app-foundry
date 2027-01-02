import assert from 'node:assert/strict';
import test from 'node:test';
import {
  addDiscard,
  archiveItem,
  byReason,
  canUseCurrency,
  discardsIn,
  lastDiscardedDay,
  lastReason,
  recentItems,
  removeDiscard,
  shares,
  topItems,
  totals,
  upsertItem,
} from '../src/domain/ledger.ts';
import { discard, ledger, noon } from './kit.mjs';

const now = noon('2027-01-02');
const add = (book, over = {}) =>
  addDiscard(book, { id: 'n1', itemId: 'bread', grams: 300, reason: 'spoiled', ...over }, now);

test('a discard keeps the cost it was logged at', () => {
  const book = add(ledger());
  assert.equal(book.discards[0].costMinor, 300);
  assert.equal(book.discards[0].day, '2027-01-02');
  const dearer = upsertItem(book, { id: 'bread', name: 'Bread', pricePerKgMinor: 9000 }, 2);
  assert.equal(dearer.discards[0].costMinor, 300);
});

test('adding does not change the input ledger and bad input is refused', () => {
  const book = ledger();
  add(book);
  assert.equal(book.discards.length, 0);
  for (const over of [{ itemId: 'gone' }, { grams: 0 }, { grams: 1.5 }, { reason: 'other' }])
    assert.throws(() => add(book, over), RangeError);
});

test('discards can be removed', () => {
  assert.equal(removeDiscard(add(ledger()), 'n1').discards.length, 0);
});

test('items are added, renamed, revived and archived without losing discards', () => {
  const book = upsertItem(
    ledger([discard('2027-01-02')]),
    { id: 'x', name: ' Soup ', pricePerKgMinor: null },
    5,
  );
  assert.equal(book.items.at(-1).name, 'Soup');
  const gone = archiveItem(book, 'bread');
  assert.equal(gone.discards.length, 1);
  assert.equal(gone.items.find((i) => i.id === 'bread').archived, true);
  assert.throws(() => add(gone), RangeError);
  const back = upsertItem(gone, { id: 'new', name: 'BREAD', pricePerKgMinor: 100 }, 9);
  assert.equal(back.items.filter((i) => i.name.toLowerCase() === 'bread').length, 1);
  assert.equal(back.items.find((i) => i.id === 'bread').archived, false);
  assert.throws(
    () => upsertItem(book, { id: 'y', name: '  ', pricePerKgMinor: null }, 1),
    RangeError,
  );
  assert.throws(
    () => upsertItem(book, { id: 'milk', name: 'bread', pricePerKgMinor: 1 }, 1),
    RangeError,
  );
});

test('totals count unpriced discards', () => {
  const list = [discard('2027-01-01'), discard('2027-01-02', { costMinor: null, grams: 100 })];
  assert.deepEqual(totals(list), { grams: 600, costMinor: 500, unpriced: 1, count: 2 });
  assert.equal(discardsIn(list, { start: '2027-01-02', end: '2027-01-02' }).length, 1);
});

test('reasons and items are ranked', () => {
  const list = [
    discard('2027-01-01', { reason: 'trim', grams: 100, costMinor: 900, itemId: 'milk' }),
    discard('2027-01-01', { grams: 700, costMinor: 100 }),
  ];
  assert.deepEqual(
    byReason(list).map((r) => [r.reason, r.grams, r.percent]),
    [
      ['overmade', 700, 88],
      ['trim', 100, 12],
    ],
  );
  assert.deepEqual(
    topItems(list, 3).map((t) => t.itemId),
    ['milk', 'bread'],
  );
});

test('shares always sum to 100', () => {
  assert.deepEqual(shares([1, 1, 1]), [34, 33, 33]);
  assert.deepEqual(shares([0, 0]), [0, 0]);
  assert.equal(
    shares([7, 11, 13, 17, 19, 23]).reduce((a, b) => a + b, 0),
    100,
  );
});

test('the last reason, last day and recent items come from history', () => {
  const book = ledger([
    discard('2027-01-01', { itemId: 'milk', reason: 'expired', at: 10 }),
    discard('2027-01-02', { itemId: 'bread', reason: 'plate', at: 20 }),
  ]);
  assert.equal(lastReason(book, 'milk'), 'expired');
  assert.equal(lastReason(book, 'none'), null);
  assert.equal(lastDiscardedDay(book, 'bread'), '2027-01-02');
  assert.deepEqual(
    recentItems(book, 5).map((i) => i.id),
    ['bread', 'milk'],
  );
});

test('currency can only change decimals while nothing is priced', () => {
  assert.ok(canUseCurrency(ledger([discard('2027-01-01')]), 'EUR'));
  assert.ok(!canUseCurrency(ledger([discard('2027-01-01')]), 'JPY'));
  assert.ok(canUseCurrency(ledger([], { items: [] }), 'JPY'));
});
