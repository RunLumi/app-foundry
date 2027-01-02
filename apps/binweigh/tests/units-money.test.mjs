import assert from 'node:assert/strict';
import test from 'node:test';
import { costMinor, formatMoney, parsePrice, priceText } from '../src/domain/money.ts';
import { formatWeight, MAX_GRAMS, parseWeight, toGrams } from '../src/domain/units.ts';

test('weights convert to integer grams', () => {
  assert.equal(toGrams(250, 'g'), 250);
  assert.equal(toGrams(1.25, 'kg'), 1250);
  assert.equal(toGrams(1, 'oz'), 28);
  assert.equal(toGrams(1, 'lb'), 454);
});

test('non-positive, non-finite and absurd weights are refused', () => {
  for (const bad of [0, -1, NaN, Infinity, 0.2]) assert.equal(toGrams(bad, 'g'), null);
  assert.equal(toGrams(MAX_GRAMS + 1, 'g'), null);
  assert.equal(toGrams(MAX_GRAMS, 'g'), MAX_GRAMS);
});

test('typed weights are parsed strictly', () => {
  assert.equal(parseWeight('12.5', 'oz'), 354);
  assert.equal(parseWeight(' 300 ', 'g'), 300);
  assert.equal(parseWeight('1,5', 'oz'), 43);
  for (const bad of ['', '.', '1e3', '-5', '1.2.3', 'abc'])
    assert.equal(parseWeight(bad, 'g'), null);
});

test('weights are written in the chosen unit', () => {
  assert.equal(formatWeight(0, 'g'), '0 g');
  assert.equal(formatWeight(850, 'g'), '850 g');
  assert.equal(formatWeight(1250, 'g'), '1.25 kg');
  assert.equal(formatWeight(2000, 'g'), '2 kg');
  assert.equal(formatWeight(100, 'oz'), '3.5 oz');
  assert.equal(formatWeight(908, 'oz'), '2 lb');
});

test('cost is rounded once with integer math', () => {
  assert.equal(costMinor(1000, 500), 500);
  assert.equal(costMinor(333, 500), 167);
  assert.equal(costMinor(1, 499), 0);
  assert.equal(costMinor(1, 500), 1);
  assert.equal(costMinor(null, 500), null);
  assert.equal(costMinor(100_000_000, MAX_GRAMS), 20_000_000_000);
});

test('money follows the currency minor units', () => {
  assert.equal(parsePrice('12.50', 'USD'), 1250);
  assert.equal(parsePrice('12,5', 'EUR'), 1250);
  assert.equal(parsePrice('80000', 'VND'), 80000);
  assert.equal(parsePrice('1.5', 'JPY'), null);
  assert.equal(parsePrice('1.234', 'USD'), null);
  assert.equal(parsePrice('0', 'USD'), null);
  assert.equal(parsePrice('999999999', 'USD'), null);
  assert.equal(parsePrice('', 'USD'), null);
  assert.equal(formatMoney(1234567, 'USD'), '$12,345.67');
  assert.equal(formatMoney(5, 'GBP'), '£0.05');
  assert.equal(formatMoney(80000, 'VND'), '₫80,000');
  assert.equal(priceText(1250, 'USD'), '12.50');
  assert.equal(priceText(null, 'USD'), '');
});
