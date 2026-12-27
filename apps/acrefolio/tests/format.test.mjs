import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BackupError, InputError, parseBackup, parseMoney } from '../src/domain/property.ts';
import { en } from '../src/i18n/locales/en.ts';
import {
  backupHolds, backupMessage, day, dueLine, inputMessage, isoDay, money, moneyField, moneySeparators, spokenDay,
} from '../src/i18n/format.ts';

const SEP = (locale) => moneySeparators(locale);

test('separators follow the language', () => {
  assert.deepEqual(SEP('en'), { decimal: '.', group: ',' });
  assert.deepEqual(SEP('de'), { decimal: ',', group: '.' });
  assert.equal(SEP('fr').decimal, ',');
  assert.equal(SEP('fr').group, ' ');
  assert.equal(SEP('ja').decimal, '.');
});

test('English money parsing is unchanged', () => {
  assert.equal(parseMoney('1,250.00'), 125_000);
  assert.equal(parseMoney('120.5'), 12_050);
  assert.equal(parseMoney(''), null);
  assert.throws(() => parseMoney('12,5'), InputError);
  assert.throws(() => parseMoney('1.250,00'), (e) => e instanceof InputError && e.code === 'cost-format');
});

test('a decimal comma and dot or space grouping are read in those languages, to the cent', () => {
  assert.equal(parseMoney('425,5', SEP('de')), 42_550);
  assert.equal(parseMoney('1.250,00', SEP('de')), 125_000);
  assert.equal(parseMoney('1250', SEP('de')), 125_000);
  assert.equal(parseMoney('1 250,75', SEP('fr')), 125_075);
  assert.equal(parseMoney('1\u202F250,75', SEP('fr')), 125_075);
  assert.throws(() => parseMoney('1,250.00', SEP('de')), InputError);
  assert.throws(() => parseMoney('12.5', SEP('de')), InputError, 'a dot is grouping in German, never a decimal');
  assert.throws(() => parseMoney('1,234', SEP('de')), InputError, 'three decimals refused');
  assert.throws(() => parseMoney('99999999999', SEP('de')), (e) => e instanceof InputError && e.code === 'cost-large');
});

test('the edit field reads back to the same cents in every style', () => {
  for (const locale of ['en', 'de', 'fr', 'ja', 'hi', 'ar', 'pt-BR', 'sv']) {
    for (const minor of [0, 5, 42_550, 125_000, 9_999_999]) {
      assert.equal(parseMoney(moneyField(minor, locale), SEP(locale)), minor, `${locale} ${minor}`);
    }
  }
  assert.equal(moneyField(null, 'en'), '');
  assert.equal(moneyField(42_550, 'de'), '425,50');
});

test('display money and dates use the language with Western digits', () => {
  assert.equal(money(125_000, 'en'), '1,250.00');
  assert.equal(money(125_000, 'de'), '1.250,00');
  assert.match(money(125_000, 'ar'), /1.?250/);
  assert.match(day('2026-12-04', 'en'), /Dec 4, 2026/);
  assert.match(day('2026-12-04', 'de'), /4\. Dez\. 2026/);
  assert.match(spokenDay('2029-12-04', 'en'), /December 4, 2029/);
  assert.match(day('2026-12-04', 'ar'), /2026/);
  assert.equal(day('not-a-date', 'en'), 'not-a-date');
});

test('due lines', () => {
  assert.equal(dueLine({ status: 'overdue', daysUntilDue: -1 }, en), 'Overdue by 1 day');
  assert.equal(dueLine({ status: 'overdue', daysUntilDue: -5 }, en), 'Overdue by 5 days');
  assert.equal(dueLine({ status: 'soon', daysUntilDue: 0 }, en), 'Due today');
  assert.equal(dueLine({ status: 'soon', daysUntilDue: 1 }, en), 'Due tomorrow');
  assert.equal(dueLine({ status: 'scheduled', daysUntilDue: 90 }, en), 'Due in 90 days');
  assert.equal(dueLine({ status: 'unscheduled', daysUntilDue: null }, en), 'No due date set');
});

test('coded errors map to the table; others are not guessed', () => {
  const caught = (fn) => { try { fn(); } catch (e) { return e; } return null; };
  assert.equal(inputMessage(caught(() => parseMoney('abc')), en, 'en'), 'Enter a cost like 350 or 1,250.00.');
  assert.equal(inputMessage(caught(() => parseMoney('abc', SEP('de'))), en, 'de'), 'Enter a cost like 350 or 1.250,00.');
  assert.equal(inputMessage(new Error('x'), en, 'en'), null);
  assert.equal(inputMessage(new InputError('too-long', 'x', 60), en, 'en'), 'Keep this to 60 characters or fewer.');
  assert.equal(backupMessage(caught(() => parseBackup('{')), en), en.errNotBackup);
  assert.equal(backupMessage(caught(() => parseBackup('{"format":"acrefolio-backup","version":9}')), en), en.errNewer);
  assert.equal(backupMessage(new BackupError('orphan', 'x'), en), en.errBackupOrphan);
  assert.equal(backupMessage(new RangeError('Backup field name is missing'), en), en.errBackupInvalid);
});

test('restore confirm names what the backup holds and its day', () => {
  const local = new Date(2026, 11, 4, 15, 30);
  assert.equal(isoDay(local.toISOString()), '2026-12-04');
  assert.equal(isoDay('nope'), null);
  assert.equal(backupHolds({ systems: [1, 2], entries: [1], exportedAt: local.toISOString() }, en, 'en'), '2 systems and 1 service, saved Dec 4, 2026');
  assert.equal(backupHolds({ systems: [1], entries: [], exportedAt: '' }, en, 'en'), '1 system and 0 services');
});
