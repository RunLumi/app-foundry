import assert from 'node:assert/strict';
import test from 'node:test';
import { parseMemory } from '../src/domain/nudgeMemory.ts';
import { EMPTY_MEMORY } from '../src/domain/nudges.ts';

const nudge = { at: 5, trigger: 'heavy', line: 'a' };

test('stored history is read back', () => {
  const memory = { delivered: [{ ...nudge, opened: true }], waiting: nudge, lastVisit: 9 };
  assert.deepEqual(parseMemory(JSON.stringify(memory)), memory);
  assert.deepEqual(parseMemory(JSON.stringify(EMPTY_MEMORY)), EMPTY_MEMORY);
});

test('damaged history is not used', () => {
  for (const raw of [
    null,
    'x',
    '[]',
    '{}',
    JSON.stringify({ ...EMPTY_MEMORY, delivered: [nudge] }),
    JSON.stringify({ ...EMPTY_MEMORY, waiting: { ...nudge, trigger: 'other' } }),
    JSON.stringify({ ...EMPTY_MEMORY, lastVisit: 'today' }),
  ])
    assert.equal(parseMemory(raw), null, String(raw));
});
