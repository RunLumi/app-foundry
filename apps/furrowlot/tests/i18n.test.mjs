import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { LOCALES, RTL_LOCALES, dateTag, matchLocale, pickLocale } from '../src/i18n/pick.ts';
import { en } from '../src/i18n/locales/en.ts';

const DIR = new URL('../src/i18n/locales/', import.meta.url);
/** Every locale file there is, so a language added later is checked without touching this test. */
const FILES = readdirSync(DIR).filter((f) => f.endsWith('.ts'));
const TABLES = await Promise.all(
  FILES.map(async (file) => {
    const mod = await import(new URL(file, DIR).href);
    return [file.replace(/\.ts$/, ''), mod.default ?? Object.values(mod)[0]];
  }),
);
const SAMPLES = [0, 1, 2, 5, 21, '11.2 kg'];

function check(value, model, where) {
  assert.equal(typeof value, typeof model, where);
  if (typeof value === 'string') {
    assert.ok(value.trim().length > 0, `${where} is empty`);
    assert.ok(value.includes('{') || !/\bTODO\b/.test(value), `${where}: ${value}`);
  } else if (typeof value === 'function') {
    assert.equal(value.length, model.length, `${where} takes the same values as in English`);
    for (const sample of SAMPLES) {
      const out = value(...Array.from({ length: value.length }, () => sample));
      assert.equal(typeof out, 'string', where);
      assert.ok(out.trim().length > 0, `${where}(${sample}) is empty`);
      assert.ok(!/undefined|NaN|\[object|\bTODO\b/.test(out), `${where}(${sample}): ${out}`);
    }
  } else {
    assert.deepEqual(Object.keys(value).sort(), Object.keys(model).sort(), `${where} keys`);
    for (const key of Object.keys(model)) check(value[key], model[key], `${where}.${key}`);
  }
}

test('every locale file is a listed language with every string English has', () => {
  assert.ok(FILES.includes('en.ts'));
  for (const [id, table] of TABLES) {
    assert.ok(LOCALES.includes(id), `${id} is not in LOCALES`);
    check(table, en, id);
  }
});

test('English counts and destinations read correctly', () => {
  assert.equal(en.netSummary(1, 2), 'net · 1 crate · 2 lots');
  assert.equal(en.loadedBody(1, 2), '1 crate entry on 2 beds.');
  assert.equal(en.sentSheetNote(2), '2 entries · CSV, every season');
  assert.equal(en.fromBeds(1), 'From this bed');
  assert.equal(en.item.outlet.tooMany(100), 'That is the most destinations Furrowlot keeps (100).');
});

test('pickLocale follows the preference order and falls back to English', () => {
  assert.equal(pickLocale(['de-AT']), 'de');
  assert.equal(pickLocale(['xx', 'fr-CA']), 'fr');
  assert.equal(pickLocale(['zh-Hant-TW']), 'zh-Hant');
  assert.equal(pickLocale(['zh-TW']), 'zh-Hant');
  assert.equal(pickLocale(['zh-CN']), 'zh-Hans');
  assert.equal(pickLocale(['pt-PT']), 'pt-PT');
  assert.equal(pickLocale(['pt']), 'pt-BR');
  assert.equal(pickLocale(['iw']), 'he');
  assert.equal(pickLocale(['no']), 'nb');
  assert.equal(pickLocale(['xx']), 'en');
  assert.equal(pickLocale([]), 'en');
  assert.equal(matchLocale('EN-us'), 'en');
});

test('dates use the app language in the phone region', () => {
  assert.equal(dateTag('en', 'US'), 'en-US');
  assert.equal(dateTag('en', null), 'en');
  assert.equal(dateTag('zh-Hant', 'TW'), 'zh-Hant-TW');
  assert.equal(dateTag('pt-PT', 'BR'), 'pt-PT');
});

test('right-to-left languages are marked, and iOS lists every app language', () => {
  assert.deepEqual([...RTL_LOCALES].sort(), ['ar', 'he']);
  const app = JSON.parse(readFileSync(new URL('../app.json', import.meta.url), 'utf8'));
  assert.deepEqual([...app.expo.ios.infoPlist.CFBundleLocalizations].sort(), [...LOCALES].sort());
});
