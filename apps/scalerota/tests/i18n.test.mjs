import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { LOCALES, TABLE } from '../src/i18n/table.ts';
import { matchLocale, pickLocale, RTL_LOCALES } from '../src/i18n/pick.ts';
import { CARE_KINDS, EVENT_KINDS, FEED_OUTCOMES, SEXES, SHED_KINDS } from '../src/domain/roster.ts';

const NUMBERS = [0, 1, 2, 3, 4, 5, 11, 12, 21, 22, 25, 99, 101, 365];
const ok = (s, where) => {
  assert.equal(typeof s, 'string', where);
  assert.ok(s.trim().length > 0, `${where} is empty`);
  assert.ok(!/(?<!\p{L})(undefined|NaN|null)(?!\p{L})|\[object/u.test(s), `${where}: ${s}`);
};
// Visible button and chip labels: at most three space-separated words (`npm run ui:copy` rule).
const BUTTONS = [
  'save', 'cancel', 'delete', 'close', 'back', 'undo', 'settings', 'addAnimal', 'all', 'logEntry', 'deleteAnimal',
  'deleteEntry', 'replace', 'deleteEverything', 'putBack', 'discard', 'seePro', 'restorePurchases', 'exportCsv',
  'saveBackup', 'restoreBackup', 'deleteAll', 'privacy', 'support', 'manageSub', 'terms',
];
const NO_SPACES = new Set(['ja', 'zh-Hans', 'zh-Hant', 'th']);
const NAME = (n) => [`Mango ${n}`];
const NUM = (n) => [n];
const TXT = () => ['4 Dec'];
const ARGS = {
  grams: () => ['1,250'],
  cm: () => ['92.5'],
  feedItems: (n) => [n, 'Small rat'],
  feedCount: (n) => [n + 2],
  relDays: (n) => [n - 3],
  logFedSpoken: NAME,
  logRefusedSpoken: NAME,
  logShedSpoken: NAME,
  logWeightSpoken: NAME,
  fedLogged: NAME,
  refusedLogged: NAME,
  shedLogged: NAME,
  refusedLast: (n) => [n + 1],
  lastShedWhen: TXT,
  lastWeightIs: () => ['1,250 g'],
  animalsCount: NUM,
  feedingToday: (n) => [n + 1],
  pastFeeding: (n) => [n + 1],
  rosterKicker: TXT,
  recordsOpenFailed: () => ['disk I/O error'],
  mealFigure: NUM,
  sinceMeal: (n) => [n - 1],
  feedOverdue: (n) => [n + 1],
  feedIn: (n) => [n + 2],
  weightOn: () => ['1,250 g', '4 Dec'],
  weightSame: () => ['80 g'],
  weightChange: () => ['1,250 g', '+50 g (+4.2%)', '1 Oct'],
  chartSpoken: (n) => [n + 2, '1,180 g', '1,250 g', '1,250 g'],
  chartSameSpoken: (n) => [n + 2, '1,250 g'],
  chartMin: () => ['1,180 g'],
  chartMax: () => ['1,250 g'],
  sinceDate: TXT,
  everyDays: (n) => [n + 1],
  editName: NAME,
  careLogCount: NUM,
  eatenWhen: TXT,
  lastShedOn: TXT,
  shedGaps: () => ['31 · 28'],
  lastWeighIns: (n) => [n + 2],
  showAll: NUM,
  showKind: (n) => ['Feeding', n],
  entrySpoken: () => ['Feeding', '4 Dec · 10 days ago', 'Eaten · 1 × Small rat'],
  errInterval: NUM,
  deleteAnimalTitle: NAME,
  deleteAnimalBody: NUM,
  deleteEntryBody: () => ['Feeding', '4 Dec 2026', 'Eaten'],
  weightPh: () => ['1250'],
  lengthPh: () => ['92.5'],
  errTooLong: (n) => [n + 1],
  errGramsFormat: () => ['1,250'],
  errLengthFormat: () => ['92.5'],
  errCount: NUM,
  clearField: () => ['Date'],
  undoSpoken: () => ['Fed logged for Mango'],
  undoAvailable: () => ['Fed logged for Mango'],
  backupHas: (n) => [n, n + 3],
  backupMade: () => ['4 Dec 2026'],
  recoveryLine: (n) => [n, n + 3, n === 0 ? null : n - 1],
  proOnly: () => ['Export CSV'],
  exported: NUM,
  version: () => ['1.0.2'],
  remindTitle: NAME,
  remindBody: (n) => [n + 1],
  perYear: () => ['$19.99'],
  perMonth: () => ['$1.99'],
  legal: () => ['Apple Account'],
};
const words = (s) => s.trim().split(/\s+/).length;
const RECORDS = [
  ['sex', SEXES],
  ['eventKind', EVENT_KINDS],
  ['outcome', FEED_OUTCOMES],
  ['shedKind', SHED_KINDS],
  ['careKind', CARE_KINDS],
  ['logKind', EVENT_KINDS],
  ['feedWord', ['overdue', 'today', 'upcoming', 'unlogged', 'no-interval']],
  ['quick', ['fed', 'refused', 'shed', 'weigh']],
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
    for (const [group, keys] of RECORDS) for (const k of keys) ok(s[group][k], `${id}.${group}.${k}`);
    for (const perk of ['animals', 'reminders', 'csv', 'backup']) {
      ok(s.perks[perk][0], `${id}.perks.${perk}[0]`);
      ok(s.perks[perk][1], `${id}.perks.${perk}[1]`);
    }
    ok(s.sinceMeal(null), `${id}.sinceMeal(null)`);
    ok(s.recoveryLine(1, 1, null), `${id}.recoveryLine(null)`);
  }
});

test('names, numbers, prices and the product name are kept as given', () => {
  for (const id of LOCALES) {
    const s = TABLE[id];
    for (const fn of ['logFedSpoken', 'logRefusedSpoken', 'logShedSpoken', 'logWeightSpoken', 'fedLogged',
      'refusedLogged', 'shedLogged', 'editName', 'deleteAnimalTitle', 'remindTitle'])
      assert.ok(s[fn]('Mango Q').includes('Mango Q'), `${id}.${fn}`);
    assert.ok(s.feedItems(3, 'Small rat').includes('Small rat') && s.feedItems(3, 'Small rat').includes('3'), `${id}.feedItems`);
    assert.ok(s.weightChange('1,250 g', '+50 g', '1 Oct').includes('+50 g'), `${id}.weightChange`);
    for (const [fn, n] of [['animalsCount', 23], ['feedOverdue', 23], ['feedIn', 23], ['mealFigure', 23], ['everyDays', 23],
      ['careLogCount', 23], ['lastWeighIns', 23], ['exported', 23], ['remindBody', 23], ['errCount', 99], ['errInterval', 365],
      ['refusedLast', 23], ['pastFeeding', 23], ['feedingToday', 23]])
      assert.ok(s[fn](n).includes(String(n)), `${id}.${fn}(${n}): ${s[fn](n)}`);
    assert.ok(s.relDays(23).includes('23') && s.relDays(-23).includes('23'), `${id}.relDays`);
    assert.ok(s.sinceMeal(23).includes('23'), `${id}.sinceMeal`);
    assert.ok(s.perYear('$19.99').includes('$19.99') && s.perMonth('$1.99').includes('$1.99'), `${id}.prices`);
    assert.ok(s.legal('ACCT').includes('ACCT') && /24/.test(s.legal('ACCT')), `${id}.legal`);
    assert.ok(s.version('1.0.2').includes('1.0.2'), `${id}.version`);
    assert.ok(s.proKicker.includes('ScaleRota'), `${id}.proKicker`);
  }
});

test('button labels stay within three words, tile buttons and tags stay short', () => {
  for (const id of LOCALES) {
    const s = TABLE[id];
    for (const k of ['fed', 'refused', 'shed', 'weigh']) assert.ok(s.quick[k].length <= 12, `${id}.quick.${k}: ${s.quick[k]}`);
    for (const k of Object.keys(s.feedWord)) assert.ok(s.feedWord[k].length <= 22, `${id}.feedWord.${k}: ${s.feedWord[k]}`);
    assert.ok(s.mealFigure(23).length <= 8, `${id}.mealFigure: ${s.mealFigure(23)}`);
    if (NO_SPACES.has(id)) continue;
    for (const key of BUTTONS) assert.ok(words(s[key]) <= 3, `${id}.${key}: ${s[key]}`);
    for (const k of EVENT_KINDS) assert.ok(words(s.logKind[k]) <= 3, `${id}.logKind.${k}: ${s.logKind[k]}`);
    assert.ok(words(s.proOnly(s.exportCsv)) <= 3, `${id}.proOnly(exportCsv): ${s.proOnly(s.exportCsv)}`);
    assert.ok(words(s.perYear('$19.99')) <= 3, `${id}.perYear`);
    assert.ok(words(s.perMonth('$1.99')) <= 3, `${id}.perMonth`);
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
