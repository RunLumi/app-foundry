import assert from 'node:assert/strict';
import { test } from 'node:test';
import { en } from '../src/i18n/locales/en.ts';
import { localizeError } from '../src/i18n/errors.ts';

const SAMPLES = [0, 1, 2, 5, 21];
const SAMPLE_TEXT = 'Kitchen';

/** Every leaf of the table: plain strings and phrase functions, with the path for error messages. */
function leaves(value, path = 'en') {
  if (typeof value === 'string' || typeof value === 'function') return [[path, value]];
  return Object.entries(value).flatMap(([key, child]) => leaves(child, `${path}.${key}`));
}

/** Calls a phrase function with every sample in three argument patterns: all numbers, all text, and mixed. */
function phraseOutputs(fn) {
  const outputs = [];
  for (const n of SAMPLES) {
    outputs.push(fn(n, n, n, n, n));
    outputs.push(fn(SAMPLE_TEXT, SAMPLE_TEXT, SAMPLE_TEXT, SAMPLE_TEXT, SAMPLE_TEXT));
    outputs.push(fn(n, SAMPLE_TEXT, n, SAMPLE_TEXT, true));
  }
  return outputs;
}

test('every string in the English table is non-empty', () => {
  for (const [path, value] of leaves(en)) {
    if (typeof value === 'string') assert.ok(value.trim().length > 0, `${path} is empty`);
  }
});

test('every phrase function returns a clean, non-empty sentence for sample values', () => {
  let checked = 0;
  for (const [path, value] of leaves(en)) {
    // joinSentences takes a list; it is checked with real lists in the helper test below.
    if (typeof value !== 'function' || path === 'en.joinSentences') continue;
    for (const out of phraseOutputs(value)) {
      checked += 1;
      assert.equal(typeof out, 'string', `${path} must return text`);
      assert.ok(out.trim().length > 0, `${path} returned empty text`);
      for (const bad of ['undefined', 'NaN', '[object']) {
        assert.ok(!out.includes(bad), `${path} returned "${out}" containing ${bad}`);
      }
    }
  }
  assert.ok(checked > 0);
});

test('the jobs and entry helpers produce the sentences the screens show', () => {
  assert.equal(en.jobProgress(1, 4), '1 of 4 points at goal');
  assert.equal(en.jobProgress(1, 1), '1 of 1 point at goal');
  assert.equal(en.pointOf(3, 15, '2027-01-02'), 'Point 3 of 15 · 2027-01-02');
  assert.equal(en.atGoalCount(4, 11), '4 of 11 at goal');
  assert.equal(en.lossDaysAgo(1), 'Loss 1 day ago');
  assert.equal(en.joinSentences(['Loss today', 'Drying not started']), 'Loss today. Drying not started.');
});

test('known domain messages round-trip unchanged in English', () => {
  const known = [
    'A reading cannot be dated in the future', 'This job is already closed',
    'Some points are not at goal. Confirm closing early to continue', 'A job cannot close before the loss date',
    'Dates must look like 2026-12-05', 'That date does not exist',
    'Enter a number with at most one decimal place, like 12.5', 'Order is not valid',
    'An edited reading needs both its edit time and original value', 'Equipment type is not valid',
    'A unit cannot be removed before it was placed', 'Room belongs to another job',
    'File sharing is not available on this device.', 'That file is too large to be a DryTrace backup.',
    'This file is not a DryTrace backup', 'This backup was made by a newer version of DryTrace',
    'This backup version is not supported', 'Backup is incomplete', 'Backup is too large',
    'Backup has rooms for a missing job', 'Backup has points in a missing room',
    'Backup has points linked to the wrong job', 'Backup has readings for a missing point',
    'Backup has readings linked to the wrong job', 'Backup has two readings for one point on one day',
    'Backup has equipment for a missing job', 'Backup has equipment in a room of another job',
    'This job is no longer in your records.', 'Your records could not be opened.',
    'Job name is required', 'Category label is required', 'Room name is required', 'Material is required',
    'Meter mode is required', 'Notes must be 500 characters or fewer', 'Address must be 160 characters or fewer',
    'Reading must be between 0 and 9999.9', 'Dry goal must be between 0 and 9999.9',
    'Original reading must be between 0 and 9999.9', 'Job id is not valid', 'Reading id is not valid',
    'Equipment id is not valid', 'Edit time is not a valid time', 'Recorded time is not a valid time',
    'Unit ID must be 40 characters or fewer', 'Job is not valid', 'Backup is not valid',
    'Backup has duplicate jobs', 'Backup has duplicate readings', 'Backup has duplicate equipment',
    'Backup field lossDate is missing', 'Backup field notes is not text',
    'Backup field tenths is not a number', 'Backup field closedEarly is not true or false',
  ];
  for (const message of known) {
    assert.equal(localizeError(message, en), message, `round trip failed for "${message}"`);
  }
});

test('unknown messages come back unchanged', () => {
  for (const message of ['Network request failed', 'database is locked', 'Something odd happened', '']) {
    assert.equal(localizeError(message, en), message);
  }
});

test('a known template with an unknown field name is left alone', () => {
  assert.equal(localizeError('Cabinet is required', en), 'Cabinet is required');
});

// ---- Every shipping language (the 34-locale table) ----
import { LOCALES, TABLE, pickLocale } from '../src/i18n/index.ts';
import { matchLocale, RTL_LOCALES } from '../src/i18n/pick.ts';
import { readFileSync } from 'node:fs';

const shape = (value) =>
  typeof value === 'object' && value !== null
    ? Object.fromEntries(Object.keys(value).sort().map((k) => [k, shape(value[k])]))
    : typeof value;

test('every app language has a complete table with the same keys as English, and there are more than 30', () => {
  assert.deepEqual(Object.keys(TABLE).sort(), [...LOCALES].sort());
  assert.ok(LOCALES.length > 30);
  const english = shape(en);
  for (const id of LOCALES) assert.deepEqual(shape(TABLE[id]), english, `${id} differs from the English shape`);
});

test('every language has non-empty strings and clean phrase sentences', () => {
  for (const id of LOCALES) {
    for (const [path, value] of leaves(TABLE[id], id)) {
      if (typeof value === 'string') { assert.ok(value.trim().length > 0, `${path} is empty`); continue; }
      if (path.endsWith('.joinSentences')) { assert.ok(value(['a', 'b']).length > 0, path); continue; }
      // Sample arguments are untyped; a pattern whose types a translation cannot take (text where a number goes, or
      // the reverse) throws a TypeError and is skipped, but at least one pattern must give a clean sentence.
      let clean = 0;
      for (const args of [[3, 3, 3, 3, 3], [SAMPLE_TEXT, SAMPLE_TEXT, SAMPLE_TEXT, SAMPLE_TEXT, SAMPLE_TEXT], [3, SAMPLE_TEXT, 3, SAMPLE_TEXT, true], [SAMPLE_TEXT, 3, SAMPLE_TEXT, 3, true]]) {
        let out;
        try { out = value(...args); } catch (e) { if (e instanceof TypeError) continue; throw e; }
        assert.equal(typeof out, 'string', `${path} must return text`);
        assert.ok(out.trim().length > 0, `${path} returned empty text`);
        for (const bad of ['undefined', 'NaN', '[object']) assert.ok(!out.includes(bad), `${path}: "${out}"`);
        clean += 1;
      }
      assert.ok(clean > 0, `${path} gave no sentence for any sample`);
    }
  }
});

test('phrases keep the numbers they are given in every language', () => {
  for (const id of LOCALES) {
    const s = TABLE[id];
    const progress = s.pointOf(7, 15, '2027-01-02');
    for (const part of ['7', '15', '2027-01-02']) assert.ok(progress.includes(part), `${id}.pointOf: ${progress}`);
    const count = s.atGoalCount(4, 11);
    for (const part of ['4', '11']) assert.ok(count.includes(part), `${id}.atGoalCount: ${count}`);
  }
});

test('known validation messages are translated in every language except English', () => {
  for (const id of LOCALES) {
    const out = localizeError('Job name is required', TABLE[id]);
    assert.ok(out.trim().length > 0, id);
    if (id !== 'en') assert.notEqual(out, 'Job name is required', `${id} left the message in English`);
  }
});

test('device languages map to the supported table, English otherwise', () => {
  assert.equal(pickLocale(['de-AT']), 'de');
  assert.equal(pickLocale(['zh-Hant-TW']), 'zh-Hant');
  assert.equal(pickLocale(['zh-CN']), 'zh-Hans');
  assert.equal(pickLocale(['pt-PT']), 'pt-PT');
  assert.equal(pickLocale(['pt']), 'pt-BR');
  assert.equal(pickLocale(['iw-IL']), 'he');
  assert.equal(pickLocale(['no']), 'nb');
  assert.equal(pickLocale(['xx', 'fr-CA']), 'fr');
  assert.equal(pickLocale(['xx']), 'en');
  assert.equal(matchLocale(''), null);
  assert.ok(RTL_LOCALES.has('ar') && RTL_LOCALES.has('he') && !RTL_LOCALES.has('en'));
});

test('iOS lists exactly the app languages', () => {
  const app = JSON.parse(readFileSync(new URL('../app.json', import.meta.url), 'utf8'));
  assert.deepEqual([...app.expo.ios.infoPlist.CFBundleLocalizations].sort(), [...LOCALES].sort());
});
