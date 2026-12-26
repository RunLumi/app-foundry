import assert from 'node:assert/strict';
import { test } from 'node:test';
import { placeSerial } from '../src/model/job.ts';
import { landNext, startRun } from '../src/model/run.ts';
import { at, batch, must, NOW, roof, spot } from './kit.mjs';

const way = { pattern: 'rows', right: true, down: true };

test('A serial used anyway is marked right; a later correction asks again', () => {
  const job = must(placeSerial(roof('xx'), 'S', at(0, 0), batch(1), NOW, true));
  assert.equal(spot(job, 0, 0).okay, true);
  const fixed = must(placeSerial(job, 'S', at(0, 0), batch(2), NOW));
  assert.equal(spot(fixed, 0, 0).okay, false);
});

test('A plain placement is not marked right', () => {
  const job = must(placeSerial(roof('xx'), 'S', at(0, 0), batch(1), NOW));
  assert.equal(spot(job, 0, 0).okay, false);
});

test('A fill run passes the answer on to the place it lands on', () => {
  const started = must(startRun(roof('xx'), 'S', at(0, 0), way, NOW));
  const done = landNext(started, 'S', batch(1), NOW, true);
  assert.equal(done.ok, true);
  assert.equal(spot(done.job, 0, 0).okay, true);
});
