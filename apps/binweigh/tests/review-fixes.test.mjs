/** Behaviour added after the independent review: recent items, history, totals, picker, midnight. */
import assert from 'node:assert/strict';
import test from 'node:test';
import { dayKeyAt } from '../src/domain/days.ts';
import { byLocalDay } from '../src/domain/history.ts';
import { pricedCost, totals } from '../src/domain/ledger.ts';
import { matchItems } from '../src/domain/match.ts';
import { costLabel } from '../src/domain/money.ts';
import { defaultReason, recentUsed, startingItem } from '../src/domain/recent.ts';
import { parseWeight, weightProblem } from '../src/domain/units.ts';
import { discard, item, ledger } from './kit.mjs';

const ids = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const many = (over = {}) =>
  ledger(
    ids.map((id, i) => discard('2027-01-02', { itemId: id, at: i + 1, reason: 'trim' })),
    { items: ids.map((id) => item(id)), ...over },
  );

test('recent chips are up to six distinct used items, newest first', () => {
  assert.deepEqual(
    recentUsed(many(), 6).map((i) => i.id),
    ['h', 'g', 'f', 'e', 'd', 'c'],
  );
  const book = ledger([
    discard('2027-01-01', { itemId: 'bread', at: 1 }),
    discard('2027-01-01', { itemId: 'milk', at: 2 }),
    discard('2027-01-02', { itemId: 'bread', at: 3 }),
  ]);
  assert.deepEqual(
    recentUsed(book, 6).map((i) => i.id),
    ['bread', 'milk'],
  );
});

test('deleted and never used items are not recent', () => {
  const book = ledger([discard('2027-01-01', { itemId: 'milk' })], {
    items: [item('bread'), item('milk', 'Milk', 1, { archived: true })],
  });
  assert.deepEqual(recentUsed(book, 6), []);
});

test('the sheet starts on the tapped item with the last reason used for it', () => {
  const book = ledger([
    discard('2027-01-01', { itemId: 'milk', reason: 'expired', at: 1 }),
    discard('2027-01-02', { itemId: 'bread', reason: 'plate', at: 2 }),
  ]);
  assert.equal(startingItem(book, 'milk'), 'milk');
  assert.equal(defaultReason(book, 'milk'), 'expired');
  assert.equal(startingItem(book), 'bread');
  assert.equal(startingItem(book, 'gone'), 'bread');
  assert.equal(startingItem(ledger()), null);
  assert.equal(defaultReason(book, null), 'overmade');
});

test('discards are grouped by local day, newest first, with their cost snapshot', () => {
  const list = [
    discard('2027-01-01', { id: 'old', at: 1, costMinor: 111 }),
    discard('2027-01-02', { id: 'early', at: 2, costMinor: null }),
    discard('2027-01-02', { id: 'late', at: 3, costMinor: 333 }),
  ];
  const groups = byLocalDay(list);
  assert.deepEqual(
    groups.map((g) => g.day),
    ['2027-01-02', '2027-01-01'],
  );
  assert.deepEqual(
    groups[0].rows.map((r) => [r.id, r.costMinor]),
    [
      ['late', 333],
      ['early', null],
    ],
  );
  assert.deepEqual(
    groups[1].rows.map((r) => [r.id, r.costMinor]),
    [['old', 111]],
  );
  assert.equal(list[0].id, 'old');
});

test('a total of only unpriced discards has no cost, a mix adds the priced ones', () => {
  const priced = discard('2027-01-01', { costMinor: 500 });
  const bare = discard('2027-01-01', { costMinor: null });
  const mix = totals([priced, bare]);
  assert.equal(pricedCost(mix), 500);
  assert.equal(mix.unpriced, 1);
  assert.equal(pricedCost(totals([bare])), null);
  assert.equal(pricedCost(totals([])), 0);
  assert.equal(costLabel(null, 'USD'), 'No price');
  assert.equal(costLabel(0, 'USD'), '$0.00');
});

test('the picker returns every match and offers Add only without an exact one', () => {
  const list = Array.from({ length: 12 }, (_, i) => item(`i${i}`, `Bun ${i}`));
  const all = matchItems([...list, item('plain', 'Bun')], '  bUN ');
  assert.equal(all.matches.length, 13);
  assert.equal(all.exactId, 'plain');
  assert.equal(all.matches[0].id, 'plain');
  assert.equal(all.addName, null);
  const partial = matchItems(list, ' Bun ');
  assert.equal(partial.matches.length, 12);
  assert.equal(partial.exactId, null);
  assert.equal(partial.addName, 'Bun');
  assert.deepEqual(matchItems(list, '  '), { matches: [], exactId: null, addName: null });
});

test('the day key of an instant follows local midnight', () => {
  assert.equal(dayKeyAt(new Date(2027, 0, 2, 23, 59, 59, 999).getTime()), '2027-01-02');
  assert.equal(dayKeyAt(new Date(2027, 0, 3, 0, 0, 0, 0).getTime()), '2027-01-03');
});

test('a fraction of a gram is refused, ounces and kilograms keep a decimal', () => {
  assert.equal(parseWeight('1.5', 'g'), null);
  assert.equal(parseWeight('0,5', 'g'), null);
  assert.equal(parseWeight('2.0', 'g'), 2);
  assert.equal(parseWeight('2.', 'g'), 2);
  assert.equal(parseWeight('1.5', 'kg'), 1500);
  assert.equal(parseWeight('1.5', 'oz'), 43);
  assert.equal(weightProblem('1.5', 'g'), 'Type whole grams');
  assert.equal(weightProblem('15', 'g'), null);
  assert.equal(weightProblem('1.5', 'oz'), null);
});
