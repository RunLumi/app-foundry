import assert from 'node:assert/strict';
import { test } from 'node:test';
import { en } from '../src/i18n/locales/en.ts';
import {
  backupMessage, cm, day, dayRelative, daysSince, decimalSeparator, eventText, formatInt, grams, groupSeparator,
  inputMessage, isoDay, lengthField, nextFeed, seriesSpoken, trend,
} from '../src/i18n/format.ts';
import {
  BackupError, InputError, makeAnimal, makeEvent, parseBackup, parseCount, parseGrams, parseLengthMm, weightTrend,
} from '../src/domain/roster.ts';

const weight = (id, date, g) => makeEvent({ id, animalId: 'a', date, loggedAt: 1, note: '', kind: 'weight', grams: g, lengthMm: null });

test('numbers follow the language and always use Western digits', () => {
  assert.equal(formatInt(1250, 'en'), '1,250');
  assert.equal(formatInt(1250, 'de'), '1.250');
  assert.match(formatInt(12500, 'ar'), /^[0-9]+[^0-9]?[0-9]{3}$/u);
  assert.equal(grams(1250, en, 'en'), '1,250 g');
  assert.equal(cm(925, en, 'en'), '92.5 cm');
  assert.equal(cm(920, en, 'en'), '92 cm');
  assert.equal(cm(925, en, 'de'), '92,5 cm');
});

test('separators come from the language', () => {
  assert.equal(groupSeparator('en'), ',');
  assert.equal(groupSeparator('de'), '.');
  assert.equal(decimalSeparator('en'), '.');
  assert.equal(decimalSeparator('fr'), ',');
  assert.equal(lengthField(925, 'de'), '92,5');
  assert.equal(lengthField(920, 'de'), '92');
  assert.equal(lengthField(null, 'de'), '');
});

test('a weight typed in the language grouping is read, other groupings are refused', () => {
  assert.equal(parseGrams('1.250', groupSeparator('de')), 1250);
  assert.equal(parseGrams('1,250'), 1250);
  assert.throws(() => parseGrams('1.250'), (e) => e instanceof InputError && e.code === 'grams-format');
  assert.equal(parseGrams('1\u202F250', groupSeparator('fr')), 1250);
  assert.equal(parseGrams('1 250', groupSeparator('fr')), 1250);
});

test('a length with a decimal comma is read; two decimals are refused', () => {
  assert.equal(parseLengthMm('92,5'), 925);
  assert.equal(parseLengthMm('92.5'), 925);
  assert.throws(() => parseLengthMm('92,55'), (e) => e instanceof InputError && e.code === 'length-format');
  assert.throws(() => parseLengthMm('0'), (e) => e.code === 'length-min');
});

test('refused values carry a code and keep their English message', () => {
  assert.throws(() => parseCount('0'), (e) => e instanceof RangeError && e.code === 'count' && e.limit === 99 && /from 1 to 99/.test(e.message));
  const base = { id: 'a', name: ' ', species: '', morph: '', sex: 'unknown', sinceDate: null, enclosure: '', feedIntervalDays: null, notes: '' };
  assert.throws(() => makeAnimal(base), (e) => e.code === 'name-required' && e.message === 'Name is required');
  assert.throws(() => makeAnimal({ ...base, name: 'x'.repeat(61) }), (e) => e.code === 'too-long' && e.limit === 61);
  assert.throws(() => makeAnimal({ ...base, name: 'M', feedIntervalDays: 400 }), (e) => e.code === 'interval' && e.limit === 365);
  assert.throws(() => makeEvent({ id: 'e', animalId: 'a', date: '2026-02-30', loggedAt: 1, note: '', kind: 'note' }), (e) => e.code === 'date');
  assert.throws(() => makeEvent({ id: 'e', animalId: 'a', date: '2026-02-03', loggedAt: 1, note: '', kind: 'note' }), (e) => e.code === 'note-required');
});

test('every input code has a message in the app language', () => {
  const codes = ['name-required', 'note-required', 'too-long', 'grams-format', 'grams-min', 'too-large', 'length-format', 'length-min', 'count', 'interval', 'date'];
  for (const code of codes) {
    const text = inputMessage(new InputError(code, 'x', 9), en, 'en');
    assert.ok(text && text.length > 3, code);
  }
  assert.equal(inputMessage(new InputError('grams-format', 'x'), en, 'de'), 'Enter weight in whole grams, like 1.250.');
  assert.equal(inputMessage(new InputError('length-format', 'x'), en, 'fr'), 'Enter length in cm with up to one decimal, like 92,5.');
  assert.equal(inputMessage(new Error('other'), en, 'en'), null);
});

test('backup errors map to messages; anything else reads as a damaged file', () => {
  const get = (json) => { try { parseBackup(json); } catch (e) { return e; } return null; };
  assert.equal(backupMessage(get('nope'), en), en.errNotBackup);
  assert.equal(backupMessage(get('{"format":"other"}'), en), en.errNotBackup);
  assert.equal(backupMessage(get('{"format":"scalerota-backup","version":9}'), en), en.errNewer);
  assert.equal(backupMessage(get('{"format":"scalerota-backup","version":0}'), en), en.errUnsupported);
  assert.equal(backupMessage(get('{"format":"scalerota-backup","version":1,"animals":{},"events":[]}'), en), en.errBackupInvalid);
  assert.ok(get('nope') instanceof BackupError);
  assert.equal(backupMessage(new BackupError('too-large', 'x'), en), en.errBackupTooLarge);
});

test('dates use the language, with the year only when it differs', () => {
  assert.equal(day('2026-12-04', '2026-12-27', 'en'), 'Dec 4');
  assert.match(day('2025-12-04', '2026-12-27', 'en'), /2025/);
  assert.match(day('2026-12-04', '2026-12-27', 'de'), /^4\. Dez/);
  assert.equal(day('nope', '2026-12-27', 'en'), 'nope');
  assert.equal(dayRelative('2026-12-17', '2026-12-27', en, 'en'), 'Dec 17 · 10 days ago');
});

test('descriptions are built from the table', () => {
  assert.equal(nextFeed({ feedStatus: 'upcoming', daysUntilFeed: 1 }, en), 'Next feeding tomorrow');
  assert.equal(nextFeed({ feedStatus: 'overdue', daysUntilFeed: -2 }, en), 'Feeding day was 2 days ago');
  const t = weightTrend([weight('a', '2026-10-01', 1200), weight('b', '2026-11-01', 1250)]);
  assert.equal(trend(t, '2026-12-27', en, 'en'), '1,250 g · +50 g (+4.2%) since Oct 1');
  assert.equal(trend(t, '2026-12-27', en, 'de'), '1.250 g · +50 g (+4,2%) since 1. Okt.');
  assert.equal(trend(null, '2026-12-27', en, 'en'), 'No weight logged');
  assert.equal(eventText(makeEvent({ id: 'w', animalId: 'a', date: '2026-01-01', loggedAt: 1, note: '', kind: 'weight', grams: 1250, lengthMm: 925 }), en, 'en'), '1,250 g · 92.5 cm');
  assert.equal(seriesSpoken({ points: [{ date: 'a', grams: 1180 }, { date: 'b', grams: 1250 }], min: 1180, max: 1250 }, en, 'en'),
    'Weight, 2 weigh-ins from 1,180 g to 1,250 g, latest 1,250 g');
});

test('backup age and day come from the export timestamp', () => {
  const now = new Date(2026, 11, 27, 9);
  assert.equal(daysSince(new Date(2026, 11, 27, 1).toISOString(), now), 0);
  assert.equal(daysSince(new Date(2026, 11, 24, 23).toISOString(), now), 3);
  assert.equal(daysSince('nope', now), null);
  assert.equal(isoDay(new Date(2026, 11, 4, 12).toISOString()), '2026-12-04');
  assert.equal(isoDay(''), null);
});
