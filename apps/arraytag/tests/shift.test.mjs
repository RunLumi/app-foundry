import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  shiftBack,
  shiftBackCount,
  shiftCount,
  shiftOn,
  skipNext,
  startRun,
  walk,
} from '../src/model/run.ts';
import { markOkay, noteSpot, wire } from '../src/model/job.ts';
import { at, batch, must, NOW, put, roof, spot, string } from './kit.mjs';

const way = { pattern: 'rows', right: true, down: true };
const face = (job) => job.faces[0];
/** A 1x6 face with serials S1..S5 in places 0..4 and the run started from place 0. */
const filled = () => {
  let job = must(startRun(roof('xxxxxx'), 'S', at(0, 0), way, NOW));
  for (let c = 0; c < 5; c += 1) job = put(job, 0, c, batch(c + 1));
  return job;
};
const serials = (job) => face(job).spots.map((s) => s.serial);

test('Shift on moves the serial and the ones after it one place on, and leaves the place empty', () => {
  const job = filled();
  assert.equal(shiftCount(face(job), at(0, 2)), 3);
  const after = must(shiftOn(job, 'S', at(0, 2), NOW));
  assert.deepEqual(serials(after), [batch(1), batch(2), '', batch(3), batch(4), batch(5)]);
});

test('Shift on counts the moved serials and leaves the places before it alone', () => {
  const job = must(shiftOn(filled(), 'S', at(0, 2), NOW));
  assert.equal(spot(job, 0, 0).serial, batch(1));
  assert.equal(spot(job, 0, 1).serial, batch(2));
});

test('Shift on refuses when the run has not started', () => {
  const job = put(roof('xxxxxx'), 0, 0, batch(1));
  assert.equal(shiftCount(face(job), at(0, 0)), 'no-start');
  assert.equal(shiftOn(job, 'S', at(0, 0), NOW).why, 'no-start');
});

test('Shift on refuses an empty place', () => {
  const job = filled();
  assert.equal(shiftCount(face(job), at(0, 5)), 'no-serial');
  assert.equal(shiftOn(job, 'S', at(0, 5), NOW).why, 'no-serial');
});

test('Shift on refuses when no empty place follows on the walk', () => {
  let job = must(startRun(roof('xxxxxx'), 'S', at(0, 0), way, NOW));
  for (let c = 0; c < 6; c += 1) job = put(job, 0, c, batch(c + 1));
  assert.equal(shiftCount(face(job), at(0, 2)), 'full');
  assert.equal(shiftOn(job, 'S', at(0, 2), NOW).why, 'full');
});

test('Shift on refuses a place that is not on the walk', () => {
  let job = roof('x.xxxx');
  job = must(startRun(job, 'S', at(0, 0), way, NOW));
  assert.equal(shiftCount(face(job), at(0, 1)), 'gone');
  assert.equal(shiftOn(job, 'S', at(0, 1), NOW).why, 'gone');
  assert.equal(shiftOn(job, 'NOPE', at(0, 0), NOW).why, 'gone');
});

test('an off place in the middle of the walk is skipped and stays off', () => {
  let job = roof('x.xxxx');
  job = must(startRun(job, 'S', at(0, 0), way, NOW));
  job = put(job, 0, 0, batch(1));
  job = put(job, 0, 2, batch(2));
  job = put(job, 0, 3, batch(3));
  assert.equal(shiftCount(face(job), at(0, 0)), 3);
  const after = must(shiftOn(job, 'S', at(0, 0), NOW));
  assert.equal(spot(after, 0, 1).off, true);
  assert.equal(spot(after, 0, 1).serial, '');
  assert.deepEqual(
    walk(face(after)).map(({ row, col }) => spot(after, row, col).serial),
    ['', batch(1), batch(2), batch(3), ''],
  );
});

test('notes and swaps travel with their serial', () => {
  let job = must(noteSpot(filled(), 'S', at(0, 2), 'loose clip', NOW));
  const swap = { day: '2026-12-20', old: 'OLD1', fresh: batch(3), reason: 'fault', note: '' };
  job = {
    ...job,
    faces: job.faces.map((f) => ({
      ...f,
      spots: f.spots.map((s, i) => (i === 2 ? { ...s, swaps: [swap] } : s)),
    })),
  };
  const before = spot(job, 0, 2);
  const after = must(shiftOn(job, 'S', at(0, 2), NOW));
  assert.equal(spot(after, 0, 3).note, 'loose clip');
  assert.deepEqual(spot(after, 0, 3).swaps, before.swaps);
  assert.equal(spot(after, 0, 2).note, '');
  assert.deepEqual(spot(after, 0, 2).swaps, []);
});

test('strings are not touched by a shift', () => {
  let job = string(filled(), 'A');
  job = must(wire(job, 'A', 'S/0/2', NOW));
  job = must(wire(job, 'A', 'S/0/4', NOW));
  const after = must(shiftOn(job, 'S', at(0, 2), NOW));
  assert.deepEqual(after.strands, job.strands);
});

test('a place that was skipped is no longer skipped once it is the place to fill', () => {
  let job = must(startRun(roof('xxxxxx'), 'S', at(0, 0), way, NOW));
  job = put(job, 0, 1, batch(1));
  job = put(job, 0, 2, batch(2));
  job = must(skipNext(job, 'S', NOW));
  assert.deepEqual(face(job).run.skipped, [at(0, 0)]);
  job = must(shiftOn(job, 'S', at(0, 1), NOW));
  assert.deepEqual(face(job).run.skipped, [at(0, 0)]);
  const out = must(shiftOn(put(job, 0, 0, batch(9)), 'S', at(0, 0), NOW));
  assert.deepEqual(face(out).run.skipped, []);
});

test('Shift on marks the job changed, so an earlier hand-over is out of date', () => {
  const job = filled();
  const after = must(shiftOn(job, 'S', at(0, 2), NOW + 5000));
  assert.equal(after.changedAt, NOW + 5000);
});

test('Shift back removes the serial and moves the following ones one place back, leaving the last one empty', () => {
  const job = filled();
  assert.equal(shiftBackCount(face(job), at(0, 1)), 3);
  const after = must(shiftBack(job, 'S', at(0, 1), NOW));
  assert.deepEqual(serials(after), [batch(1), batch(3), batch(4), batch(5), '', '']);
});

test('Shift back stops at the first empty place after the serial', () => {
  let job = must(startRun(roof('xxxxxx'), 'S', at(0, 0), way, NOW));
  job = put(job, 0, 0, batch(1));
  job = put(job, 0, 1, batch(2));
  job = put(job, 0, 3, batch(4));
  job = put(job, 0, 4, batch(5));
  job = put(job, 0, 5, batch(6));
  assert.equal(shiftBackCount(face(job), at(0, 0)), 1);
  const after = must(shiftBack(job, 'S', at(0, 0), NOW));
  assert.deepEqual(serials(after), [batch(2), '', '', batch(4), batch(5), batch(6)]);
});

test('Shift back follows a snake walk, not the row order', () => {
  const snake = { pattern: 'snake', right: true, down: true };
  let job = must(startRun(roof('xxx xxx'), 'S', at(0, 0), snake, NOW));
  const order = walk(face(job));
  order.forEach((p, k) => {
    job = put(job, p.row, p.col, batch(k + 1));
  });
  assert.equal(shiftBackCount(face(job), order[1]), 4);
  const after = must(shiftBack(job, 'S', order[1], NOW));
  assert.deepEqual(
    walk(face(after)).map(({ row, col }) => spot(after, row, col).serial),
    [batch(1), batch(3), batch(4), batch(5), batch(6), ''],
  );
});

test('Shift back refuses an empty spot, a run not started, and a serial with nothing after it', () => {
  const full = filled();
  assert.equal(shiftBackCount(face(full), at(0, 5)), 'no-serial');
  assert.equal(shiftBack(full, 'S', at(0, 5), NOW).why, 'no-serial');
  const none = put(roof('xxxxxx'), 0, 0, batch(1));
  assert.equal(shiftBackCount(face(none), at(0, 0)), 'no-start');
  assert.equal(shiftBack(none, 'S', at(0, 0), NOW).why, 'no-start');
  assert.equal(shiftBackCount(face(full), at(0, 4)), 'nothing-left');
  assert.equal(shiftBack(full, 'S', at(0, 4), NOW).why, 'nothing-left');
  let off = must(startRun(roof('x.xxxx'), 'S', at(0, 0), way, NOW));
  off = put(off, 0, 0, batch(1));
  assert.equal(shiftBackCount(face(off), at(0, 1)), 'gone');
  assert.equal(shiftBack(off, 'S', at(0, 1), NOW).why, 'gone');
});

test('notes, swaps and okay flags travel with their serial on a shift back', () => {
  let job = must(startRun(roof('xxxxxx'), 'S', at(0, 0), way, NOW));
  for (let c = 0; c < 6; c += 1) job = put(job, 0, c, batch(c + 1));
  job = must(noteSpot(job, 'S', at(0, 1), 'removed one', NOW));
  job = must(noteSpot(job, 'S', at(0, 3), 'loose clip', NOW));
  job = must(markOkay(job, 'S', at(0, 3), NOW));
  const swap = { day: '2026-12-20', old: 'OLD1', fresh: batch(4), reason: 'fault', note: '' };
  job = {
    ...job,
    faces: job.faces.map((f) => ({
      ...f,
      spots: f.spots.map((s, i) => (i === 3 ? { ...s, swaps: [swap] } : s)),
    })),
  };
  const before = spot(job, 0, 3);
  const after = must(shiftBack(job, 'S', at(0, 1), NOW));
  assert.equal(spot(after, 0, 2).note, 'loose clip');
  assert.equal(spot(after, 0, 2).okay, true);
  assert.deepEqual(spot(after, 0, 2).swaps, before.swaps);
  assert.equal(spot(after, 0, 1).note, '');
  assert.equal(spot(after, 0, 1).okay, false);
});

test('shift on then shift back at the serial it moved restores every later place', () => {
  const moved = must(shiftOn(filled(), 'S', at(0, 2), NOW));
  assert.deepEqual(serials(moved), [batch(1), batch(2), '', batch(3), batch(4), batch(5)]);
  const back = must(shiftBack(moved, 'S', at(0, 3), NOW));
  // Only the serial that shift on moved away from place 2 is gone; the rest are where they were.
  assert.deepEqual(serials(back), [batch(1), batch(2), '', batch(4), batch(5), '']);
});
