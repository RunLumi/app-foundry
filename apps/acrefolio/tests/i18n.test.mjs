import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { LOCALES, TABLE } from '../src/i18n/table.ts';
import { matchLocale, pickLocale, RTL_LOCALES } from '../src/i18n/pick.ts';
import { SYSTEM_KINDS, WORK_KINDS } from '../src/domain/property.ts';

const NUMBERS = [0, 1, 2, 3, 4, 5, 11, 12, 21, 22, 25, 99, 101, 240];
const ok = (s, where) => {
  assert.equal(typeof s, 'string', where);
  assert.ok(s.trim().length > 0, `${where} is empty`);
  assert.ok(!/(?<!\p{L})(undefined|NaN|null)(?!\p{L})|\[object/u.test(s), `${where}: ${s}`);
};
// Visible button, link, chip and alert-button labels: at most three words (`npm run ui:copy` rule).
const BUTTONS = [
  'save', 'cancel', 'delete', 'close', 'back', 'keepEditing', 'discard', 'addSystem', 'logService', 'deleteSystem',
  'deleteService', 'useContractor', 'seePro', 'restorePurchases', 'exportCsv', 'saveBackup', 'restoreBackup',
  'deleteAll', 'backUpFirst', 'replace', 'deleteEverything', 'privacy', 'support', 'manageSub', 'terms',
];
const NO_SPACES = new Set(['ja', 'zh-Hans', 'zh-Hant', 'th']);
const NAME = (n) => [`Back field tank ${n}`];
const NUM = (n) => [n];
const DATE = () => ['4 Dec 2026'];
const ARGS = {
  overdueBy: NUM,
  dueIn: (n) => [n + 2],
  parcelKicker: DATE,
  recordsOpenFailed: () => ['disk I/O error'],
  tallySystems: NUM,
  tallyOverdue: NUM,
  tallySoon: NUM,
  tallySystemsSpoken: NUM,
  tallyOverdueSpoken: NUM,
  tallySoonSpoken: NUM,
  lastService: () => ['Pumped', '4 Dec 2026'],
  editSystem: NAME,
  planRepeats: (n) => [n + 1],
  dueSpoken: (n) => [n % 2 ? null : '4 December 2029', 'On track', 'Due in 300 days', 'Repeats every 36 months'],
  historyCount: NUM,
  recordedSpend: () => ['1,250.00'],
  entrySpoken: (n) => n % 2
    ? ['Pumped', '4 December 2026', '', '', '']
    : ['Pumped', '4 December 2026', "Joe's Septic", '425.00', 'Lid cracked'],
  deleteSystemTitle: NAME,
  deleteSystemWithServices: (n) => [n + 1],
  costPlaceholder: () => ['425.00'],
  deleteServiceBody: () => ['Pumped', '4 Dec 2026'],
  serviceSaved: (n) => [n % 2 ? null : '4 December 2029'],
  serviceDeleted: (n) => [n % 2 ? null : '4 December 2029'],
  dateFieldSpoken: (n) => ['Date of work', n % 2 ? null : '4 December 2026'],
  clearField: () => ['Next due date'],
  errTooLong: (n) => [n + 1],
  errInterval: NUM,
  errCostFormat: () => ['350', '1,250.00'],
  proOnly: () => ['Export CSV'],
  exported: NUM,
  replaceBody: () => ['2 systems and 14 services'],
  backupHolds: (n) => [n, n + 3],
  backupHoldsDated: (n) => [n, n + 3, '4 Dec 2026'],
  version: () => ['1.0.1'],
  reminderToday: NAME,
  reminderWeek: NAME,
  reminderBody: () => ['Septic', '4 Dec 2026'],
  perYear: () => ['$19.99'],
  perMonth: () => ['$2.99'],
  legal: () => ['Apple Account'],
};
const words = (s) => s.trim().split(/\s+/).length;
const RECORDS = [
  ['systemKind', SYSTEM_KINDS],
  ['workKind', WORK_KINDS],
  ['status', ['overdue', 'soon', 'scheduled', 'unscheduled']],
];

test('more than 30 languages, each with a complete table', () => {
  assert.ok(LOCALES.length > 30);
  assert.deepEqual(Object.keys(TABLE).sort(), [...LOCALES].sort());
  const keys = Object.keys(TABLE.en).sort();
  for (const id of LOCALES) assert.deepEqual(Object.keys(TABLE[id]).sort(), keys, id);
});

test('every string, record label and number form is filled in every language', () => {
  for (const id of LOCALES) {
    const s = TABLE[id];
    for (const [key, value] of Object.entries(s)) {
      if (typeof value === 'string') ok(value, `${id}.${key}`);
      else if (typeof value === 'function') {
        assert.ok(key in ARGS, `test needs ARGS for ${key}`);
        for (const n of NUMBERS) {
          const args = ARGS[key](n);
          ok(String(value(...args)), `${id}.${key}(${args.join(', ')})`);
        }
      }
    }
    for (const [group, keys] of RECORDS) {
      assert.deepEqual(Object.keys(s[group]).sort(), [...keys].sort(), `${id}.${group} keys`);
      for (const k of keys) ok(s[group][k], `${id}.${group}.${k}`);
    }
  }
});

test('names, numbers, dates, prices and the product name are kept as given', () => {
  for (const id of LOCALES) {
    const s = TABLE[id];
    for (const fn of ['editSystem', 'deleteSystemTitle', 'reminderToday', 'reminderWeek'])
      assert.ok(s[fn]('Back field Q').includes('Back field Q'), `${id}.${fn}`);
    for (const [fn, n] of [['overdueBy', 23], ['dueIn', 23], ['tallySystemsSpoken', 23], ['tallyOverdueSpoken', 23],
      ['tallySoonSpoken', 23], ['planRepeats', 23], ['historyCount', 23], ['deleteSystemWithServices', 23],
      ['exported', 23], ['errTooLong', 60], ['errInterval', 240]])
      assert.ok(s[fn](n).includes(String(n)), `${id}.${fn}(${n}): ${s[fn](n)}`);
    assert.ok(s.tallySoonSpoken(2).includes('30'), `${id}.tallySoonSpoken mentions 30`);
    assert.ok(s.tallySoon(2).includes('30'), `${id}.tallySoon mentions 30`);
    const entry = s.entrySpoken('Pumped', '4 December 2026', 'Joe Q', '425.00', 'Lid Q');
    for (const part of ['Pumped', '4 December 2026', 'Joe Q', '425.00', 'Lid Q']) assert.ok(entry.includes(part), `${id}.entrySpoken ${part}`);
    const bare = s.entrySpoken('Pumped', '4 December 2026', '', '', '');
    assert.ok(bare.includes('Pumped') && bare.includes('4 December 2026'), `${id}.entrySpoken bare`);
    assert.ok(s.dueSpoken('DATE Q', 'ST Q', 'DUE Q', 'PLAN Q').includes('DATE Q') && s.dueSpoken(null, 'ST Q', 'DUE Q', 'PLAN Q').includes('PLAN Q'), `${id}.dueSpoken`);
    assert.ok(s.serviceSaved('DATE Q').includes('DATE Q') && s.serviceDeleted('DATE Q').includes('DATE Q'), `${id}.announcements`);
    assert.notEqual(s.serviceSaved('DATE Q'), s.serviceDeleted('DATE Q'), `${id}: saved and deleted differ`);
    assert.ok(s.backupHoldsDated(2, 14, 'D Q').includes('D Q') && s.backupHoldsDated(2, 14, 'D Q').includes('14'), `${id}.backupHoldsDated`);
    assert.ok(s.replaceBody('HOLDS Q').includes('HOLDS Q'), `${id}.replaceBody`);
    assert.ok(s.reminderBody('KIND Q', 'D Q').includes('KIND Q') && s.reminderBody('KIND Q', 'D Q').includes('D Q'), `${id}.reminderBody`);
    assert.ok(s.errCostFormat('350', '1.250,00').includes('1.250,00'), `${id}.errCostFormat`);
    assert.ok(s.costPlaceholder('425,00').includes('425,00'), `${id}.costPlaceholder`);
    assert.ok(s.recordedSpend('9 Q').includes('9 Q') && s.recordsOpenFailed('E Q').includes('E Q'), `${id}.passthrough`);
    assert.ok(s.perYear('$19.99').includes('$19.99') && s.perMonth('$2.99').includes('$2.99'), `${id}.prices`);
    assert.ok(s.legal('ACCT').includes('ACCT') && /24/.test(s.legal('ACCT')), `${id}.legal`);
    assert.ok(s.version('1.0.1').includes('1.0.1'), `${id}.version`);
    assert.ok(s.proKicker.includes('Acrefolio'), `${id}.proKicker`);
    assert.ok(s.proActive.includes('Acrefolio'), `${id}.proActive`);
  }
});

test('button labels stay within three words, small labels stay short', () => {
  for (const id of LOCALES) {
    const s = TABLE[id];
    assert.ok(s.tallySoon(3).length <= 18, `${id}.tallySoon: ${s.tallySoon(3)}`);
    for (const k of Object.keys(s.status)) assert.ok(s.status[k].length <= 22, `${id}.status.${k}: ${s.status[k]}`);
    if (NO_SPACES.has(id)) continue;
    for (const key of BUTTONS) assert.ok(words(s[key]) <= 3, `${id}.${key}: ${s[key]}`);
    assert.ok(words(s.proOnly(s.exportCsv)) <= 3, `${id}.proOnly(exportCsv): ${s.proOnly(s.exportCsv)}`);
    assert.ok(words(s.perYear('$19.99')) <= 3, `${id}.perYear`);
    assert.ok(words(s.perMonth('$2.99')) <= 3, `${id}.perMonth`);
  }
});

test('the device language picks the table, English otherwise', () => {
  assert.equal(pickLocale(['de-AT']), 'de');
  assert.equal(pickLocale(['zh-Hant-TW']), 'zh-Hant');
  assert.equal(pickLocale(['zh-CN']), 'zh-Hans');
  assert.equal(pickLocale(['pt-PT']), 'pt-PT');
  assert.equal(pickLocale(['pt']), 'pt-BR');
  assert.equal(pickLocale(['no-NO']), 'nb');
  assert.equal(pickLocale(['xx', 'fr-CA']), 'fr');
  assert.equal(pickLocale(['xx']), 'en');
  assert.equal(matchLocale(''), null);
  assert.ok(RTL_LOCALES.has('ar') && RTL_LOCALES.has('he'));
});

test('iOS declares exactly the app languages', () => {
  const app = JSON.parse(readFileSync(new URL('../app.json', import.meta.url), 'utf8'));
  assert.deepEqual([...app.expo.ios.infoPlist.CFBundleLocalizations].sort(), [...LOCALES].sort());
});
