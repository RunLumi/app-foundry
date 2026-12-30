import assert from 'node:assert/strict';
import { test } from 'node:test';
import { addFace, editJob, newJob, stamp, withFace } from '../src/model/job.ts';
import { must, NOW, roof, TODAY } from './kit.mjs';

const LATER = NOW + 3_600_000;
const EARLIER = NOW - 3_600_000;
const sent = (job, sentAt) => ({ ...job, sentAt });

test('an edit after a hand-over from a clock ahead is later than that hand-over', () => {
  const job = sent(roof('x'), LATER);
  const out = must(editJob(job, { note: 'moved' }, EARLIER));
  assert.ok(out.changedAt > LATER);
  assert.equal(out.changedAt, LATER + 1);
});

test('stamp uses now when the job was never handed over', () => {
  const job = newJob({ id: 'j', name: 'Mill', day: TODAY }, NOW);
  assert.equal(stamp(job, NOW), NOW);
});

test('stamp uses now on a normal clock', () => {
  const job = sent(roof('x'), EARLIER);
  assert.equal(stamp(job, NOW), NOW);
});

test('a quiet face change keeps changedAt', () => {
  const job = sent({ ...roof('x'), changedAt: NOW }, LATER);
  const out = withFace(job, 'S', (f) => f, EARLIER, true);
  assert.equal(out.ok && out.job.changedAt, NOW);
});

test('editJob and addFace honour a hand-over from a clock ahead', () => {
  const job = sent(roof('x'), LATER);
  const edited = must(editJob(job, { name: 'Oak Road' }, EARLIER));
  assert.equal(edited.changedAt, LATER + 1);
  const added = must(
    addFace(job, { id: 'N', name: 'North', rows: 1, cols: 1, lay: 'portrait' }, EARLIER),
  );
  assert.equal(added.changedAt, LATER + 1);
});
