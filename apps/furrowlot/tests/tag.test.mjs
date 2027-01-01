import assert from 'node:assert/strict';
import { test } from 'node:test';
import { tagFontSize } from '../src/domain/tagSize.ts';

test('a short code on a wide window is set at the largest size', () => {
  assert.equal(tagFontSize(1000, 8), 120);
});

test('a long code on a phone-width window is set smaller than the largest size', () => {
  const size = tagFontSize(390, 'CAR-0715'.length);
  assert.ok(size > 40 && size < 120, `expected between 40 and 120, got ${size}`);
  assert.equal(size, Math.floor((390 - 96) / (8 * 0.62)));
});

test('a very long code on a narrow window clamps to the smallest size', () => {
  assert.equal(tagFontSize(320, 40), 40);
});

test('a tiny window clamps to the smallest size', () => {
  assert.equal(tagFontSize(10, 8), 40);
});

test('a huge window clamps to the largest size', () => {
  assert.equal(tagFontSize(100000, 1), 120);
});

test('an empty code takes the largest size', () => {
  assert.equal(tagFontSize(390, 0), 120);
});
