import assert from 'node:assert/strict';
import test from 'node:test';
import { pressKey } from '../src/ui/typing.ts';

const type = (keys) => keys.reduce(pressKey, '');

test('the keypad builds a decimal number', () => {
  assert.equal(type(['0', '5']), '5');
  assert.equal(type(['.', '5']), '0.5');
  assert.equal(type(['1', '.', '2', '.', '5', '9']), '1.25');
  assert.equal(type(['1', '2', 'erase']), '1');
  assert.equal(type(['1', '2', '3', '4', '5', '6', '7']), '123456');
});
