import { test } from 'node:test';
import assert from 'node:assert/strict';
import { demoPath } from '../src/demoPath.ts';

test('a store build never opens a demo screen', () => {
  assert.equal(demoPath(undefined, 'ios', '/roof?id=sample'), null);
  assert.equal(demoPath('0', 'ios', '/roof?id=sample'), null);
});

test('a screenshot build opens the named screen on iOS only', () => {
  assert.equal(demoPath('1', 'ios', '/roof?id=sample'), '/roof?id=sample');
  assert.equal(demoPath('1', 'android', '/roof?id=sample'), null);
});

test('odd launch values are ignored', () => {
  for (const v of [undefined, null, 3, '', '/', 'roof', 'https://example.com']) {
    assert.equal(demoPath('1', 'ios', v), null);
  }
});
