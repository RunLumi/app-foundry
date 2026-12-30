import test from 'node:test';
import assert from 'node:assert/strict';
import { makeBackup, restoreSummary } from '../src/domain/index.ts';
import { fullData } from './fixtures.mjs';

const at = new Date('2026-12-05T10:00:00Z');

test('the restore summary states the save date, entry span, rates and closed quarters', () => {
  const text = restoreSummary(makeBackup(fullData(), at));
  assert.ok(text.includes('Saved on 2026-12-05.'), text);
  assert.ok(text.includes('6 entries from 2026-09-30 to 2026-10-09'), text);
  assert.ok(text.includes('2 rates'), text);
  assert.ok(text.includes('1 quarter closed.'), text);
});

test('a backup with no entries and no quarter history says so', () => {
  const text = restoreSummary(makeBackup({ ...fullData(), entries: [], quarterEvents: [] }, at));
  assert.ok(text.includes('No entries, 2 rates.'), text);
  assert.ok(!text.includes('closed'), text);
});

test('a quarter that was closed and then reopened is not counted as closed', () => {
  const quarterEvents = [
    { id: 'q1', quarterStart: '2026-07-01', kind: 'closed', on: '2026-10-02', reason: '' },
    { id: 'q2', quarterStart: '2026-07-01', kind: 'reopened', on: '2026-10-03', reason: 'Late invoice' },
  ];
  const text = restoreSummary(makeBackup({ ...fullData(), quarterEvents }, at));
  assert.ok(!text.includes('closed'), text);
});
