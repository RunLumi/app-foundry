import { test } from 'node:test';
import assert from 'node:assert/strict';
import { editText, readDecimal, readTerm } from '../src/core/input.ts';

test('money as people type it, point phones', () => {
  const r = (s) => readDecimal(s, '.', 2);
  assert.equal(r('20000'), 2_000_000);
  assert.equal(r('20,000'), 2_000_000);
  assert.equal(r('20,000.50'), 2_000_050);
  assert.equal(r('20 000'), 2_000_000);
  assert.equal(r('1,234,567.8'), 123_456_780);
  assert.equal(r('12.5'), 1_250);
  assert.equal(r('.5'), 50);
  assert.equal(r('0'), 0);
  assert.equal(r('12,5'), 1_250, 'a lone comma with one or two digits is a decimal');
  assert.equal(r(''), null);
  assert.equal(r('abc'), null);
  assert.equal(r('1.234'), null, 'three decimals is too many for money');
  assert.equal(r('-5'), null);
  assert.equal(r('1.2.3'), null);
  assert.equal(r('.'), null);
});

test('money on comma phones', () => {
  const r = (s) => readDecimal(s, ',', 2);
  assert.equal(r('20.000'), 2_000_000);
  assert.equal(r('20.000,50'), 2_000_050);
  assert.equal(r('12,5'), 1_250);
  assert.equal(r('12.5'), 1_250);
  assert.equal(r('20\u202F000'), 2_000_000);
  assert.equal(r("20'000"), 2_000_000);
});

test('rates with three decimals', () => {
  assert.equal(readDecimal('6.5', '.', 3), 6_500);
  assert.equal(readDecimal('6,125', ',', 3), 6_125);
  assert.equal(readDecimal('0', '.', 3), 0);
  assert.equal(readDecimal('6.1255', '.', 3), null);
});

test('edit text round-trips', () => {
  for (const [v, p, m] of [[1_250, 2, '.'], [2_000_000, 2, ','], [6_500, 3, ','], [7, 2, '.'], [0, 3, '.']]) {
    assert.equal(readDecimal(editText(v, m, p), m, p), v);
  }
  assert.equal(editText(1_250, '.', 2), '12.5');
  assert.equal(editText(6_500, ',', 3), '6,5');
  assert.equal(editText(2_000_000, '.', 2), '20000');
});

test('terms', () => {
  assert.equal(readTerm('5', 'years'), 60);
  assert.equal(readTerm('18', 'months'), 18);
  assert.equal(readTerm('5.5', 'years'), null);
  assert.equal(readTerm('', 'years'), null);
});
