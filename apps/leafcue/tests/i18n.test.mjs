import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { LOCALES, TABLE } from '../src/i18n/table.ts';
import { matchLocale, pickLocale, RTL_LOCALES } from '../src/i18n/pick.ts';
import { SPOTS } from '../src/domain.ts';

const NUMBERS = [0, 1, 2, 3, 4, 5, 11, 12, 21, 22, 25, 90, 101, 200];
const ok = (s, where) => {
  assert.equal(typeof s, 'string', where);
  assert.ok(s.trim().length > 0, `${where} is empty`);
  assert.ok(!/(?<!\p{L})(undefined|NaN|null)(?!\p{L})|\[object/u.test(s), `${where}: ${s}`);
};
// Visible button and chip labels: at most three words where words are separated by spaces (`npm run ui:copy` rule).
const BUTTONS = [
  'addPlant',
  'waterAll',
  'snoozeDay',
  'undo',
  'save',
  'removePlant',
  'keep',
  'remove',
  'notNow',
  'openSettings',
  'saveBackup',
  'restoreBackup',
  'cancel',
  'deleteAll',
  'restore',
  'water',
  'privacy',
  'support',
  'deleteAllPlants',
];
const NO_SPACES = new Set(['ja', 'zh-Hans', 'zh-Hant', 'th']);
// Arguments for each function in the table, given a sample number.
const NAME = (n) => [`Plant ${n}`];
const NUM = (n) => [n];
const ARGS = {
  nextUp: (n) => ['Basil', `in ${n}`],
  allWateredSpoken: (n) => ['Basil', `In ${n}`],
  needWater: NUM,
  needWaterSpoken: NUM,
  waterOneSpoken: NAME,
  waterAllSpoken: NUM,
  due: (n) => [n - 3],
  everyShort: NUM,
  rowSpoken: (n) => ['Basil', 'Tomorrow', n],
  wateredTodaySpoken: NAME,
  wateredOne: NAME,
  wateredMany: NUM,
  snoozedOne: NAME,
  days: NUM,
  daysShort: NUM,
  ago: NUM,
  less: () => ['Days'],
  more: () => ['Days'],
  wateredOnSpoken: () => ['3 Dec, 10 Dec'],
  habit: NUM,
  useHabit: NUM,
  removeTitle: NAME,
  maxPlants: NUM,
  errNameLong: NUM,
  errInterval: (n) => [1, n],
  deleteAllBody: NUM,
  restoreTitle: NUM,
  backupFrom: () => ['16 Dec'],
  restoreReplaces: NUM,
  errTooManyInBackup: NUM,
  footer: () => ['1.0.2'],
  remindOneTitle: NAME,
  remindOneDue: NUM,
  remindManyTitle: NUM,
  remindManyBody: (n) => ['Basil, Fern, Ivy', n],
};
const words = (s) => s.trim().split(/\s+/).length;

test('more than 30 languages, each with a complete table', () => {
  assert.ok(LOCALES.length > 30);
  assert.deepEqual(Object.keys(TABLE).sort(), [...LOCALES].sort());
  const keys = Object.keys(TABLE.en).sort();
  for (const id of LOCALES) assert.deepEqual(Object.keys(TABLE[id]).sort(), keys, id);
});

test('every string and every number form is filled in every language', () => {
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
    for (const spot of SPOTS) ok(s.spots[spot], `${id}.spots.${spot}`);
    for (const d of [-21, -5, -2, -1, 0, 1, 2, 5, 22]) ok(s.due(d), `${id}.due(${d})`);
    ok(s.nextUp('Basil', s.due(3)), `${id}.nextUp`);
    ok(s.remindManyBody('Basil, Fern, Ivy', 2), `${id}.remindManyBody`);
    ok(s.backupFrom('16 Dec'), `${id}.backupFrom`);
  }
});

test('plant names and numbers are kept as given', () => {
  for (const id of LOCALES) {
    const s = TABLE[id];
    for (const fn of [
      'waterOneSpoken',
      'wateredOne',
      'snoozedOne',
      'removeTitle',
      'remindOneTitle',
      'wateredTodaySpoken',
    ])
      assert.ok(s[fn]('Ficus Q').includes('Ficus Q'), `${id}.${fn}`);
    assert.ok(s.rowSpoken('Ficus Q', s.due(2), 7).includes('Ficus Q'), `${id}.rowSpoken`);
    assert.ok(s.everyShort(7).includes('7'), `${id}.everyShort`);
    assert.ok(s.daysShort(14).includes('14'), `${id}.daysShort`);
    assert.ok(s.days(23).includes('23'), `${id}.days`);
    assert.ok(s.ago(23).includes('23'), `${id}.ago`);
    assert.ok(s.due(-23).includes('23') && s.due(23).includes('23'), `${id}.due`);
    assert.ok(s.remindManyTitle(23).includes('23'), `${id}.remindManyTitle`);
    assert.ok(
      s.remindManyBody('Basil, Fern, Ivy', 4).includes('Basil, Fern, Ivy') &&
        s.remindManyBody('Basil, Fern, Ivy', 4).includes('4'),
      `${id}.remindManyBody`,
    );
    assert.ok(
      s.footer('1.0.2').includes('1.0.2') && s.footer('1.0.2').includes('Leafcue'),
      `${id}.footer`,
    );
    assert.ok(s.errInterval(1, 90).includes('90'), `${id}.errInterval`);
    assert.ok(s.maxPlants(200).includes('200'), `${id}.maxPlants`);
  }
});

test('button labels stay within three words', () => {
  for (const id of LOCALES) {
    if (NO_SPACES.has(id)) continue;
    const s = TABLE[id];
    for (const key of BUTTONS) assert.ok(words(s[key]) <= 3, `${id}.${key}: ${s[key]}`);
    for (const n of [1, 6, 21])
      assert.ok(words(s.useHabit(n)) <= 3, `${id}.useHabit(${n}): ${s.useHabit(n)}`);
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
