import assert from 'node:assert/strict';
import { test } from 'node:test';
import { savedSentence } from '../src/domain/spoken.ts';

test('the saved announcement names the weight and the lot code', () => {
  assert.equal(savedSentence('CAR-0715', '11.2 kg'), 'Saved 11.2 kg. Write CAR-0715 on the crate.');
});

test('the announcement keeps pound weights as given', () => {
  assert.equal(savedSentence('CAR-0715', '24.7 lb'), 'Saved 24.7 lb. Write CAR-0715 on the crate.');
});
