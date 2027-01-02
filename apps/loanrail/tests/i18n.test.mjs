import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TABLE, LOCALES } from '../src/i18n/index.ts';
import { matchLocale } from '../src/i18n/pick.ts';

const en = TABLE.en;
const BUTTONS = ['schedule', 'saveLoan', 'savedLoans', 'save', 'cancel', 'delete', 'compare', 'shareCsv', 'exportAll', 'backup', 'restore', 'restoreConfirm', 'startOver', 'years', 'months'];
const SPACED = (l) => !['ja', 'ko', 'zh-Hans', 'zh-Hant', 'th'].includes(l);
const strings = (o) => Object.entries(o).flatMap(([k, v]) => (typeof v === 'string' ? [[k, v]] : typeof v === 'object' ? strings(v).map(([kk, vv]) => [`${k}.${kk}`, vv]) : []));

test('34 languages, all listed for iOS', () => {
  assert.equal(LOCALES.length, 34);
  const app = JSON.parse(readFileSync(new URL('../app.json', import.meta.url), 'utf8'));
  assert.deepEqual([...app.expo.ios.infoPlist.CFBundleLocalizations].sort(), [...LOCALES].sort());
});

for (const l of LOCALES) {
  const s = TABLE[l];
  test(`${l}: functions use their arguments`, () => {
    assert.ok(s.plusExtra('100.00').includes('100.00'));
    for (const n of [1, 2, 5, 11, 22, 60, 360]) {
      assert.ok(s.payments(n).includes(String(n)), `payments ${n}`);
      assert.ok(s.saves('1,234.56', n).includes('1,234.56') && s.saves('1,234.56', n).includes(String(n)), `saves ${n}`);
      assert.ok(s.termYears(n).includes(String(n)), `termYears ${n}`);
      assert.ok(s.termMonths(n).includes(String(n)), `termMonths ${n}`);
      assert.ok(s.restoreTitle(n).includes(String(n)), `restoreTitle ${n}`);
      assert.ok(s.lumpAt(n).includes(String(n)), `lumpAt ${n}`);
      assert.ok(s.paymentNo(n).includes(String(n)), `paymentNo ${n}`);
    }
    assert.ok(s.savesInterestOnly('9.99').includes('9.99'));
    const split = s.splitSpoken(83, 17);
    assert.ok(split.includes('83') && split.includes('17'));
    assert.ok(s.savedAs('Boat').includes('Boat'));
    const spoken = s.loanSpoken('Boat', '396.02', '7 %', '5 y');
    for (const p of ['Boat', '396.02', '7 %', '5 y']) assert.ok(spoken.includes(p), `loanSpoken ${p}`);
    assert.ok(s.ratePerYear('6.5').includes('6.5'));
    assert.ok(s.perMonth('396.02').includes('396.02'));
    assert.ok(s.pickSpoken('Boat').includes('Boat'));
    assert.ok(s.deleteTitle('Boat').includes('Boat'));
    assert.ok(s.yearRow('2027').includes('2027'));
    const row = s.rowSpoken(7, 'Aug 2027', '396.02', '101.10', '294.92', '18,000.00');
    for (const p of ['7', 'Aug 2027', '396.02', '101.10', '294.92', '18,000.00']) assert.ok(row.includes(p), `rowSpoken ${p}`);
    assert.ok(s.cheaper('Boat', '12.00').includes('Boat') && s.cheaper('Boat', '12.00').includes('12.00'));
    assert.ok(s.lowerPayment('Boat', '12.00').includes('Boat') && s.lowerPayment('Boat', '12.00').includes('12.00'));
    for (const n of [5, 21]) assert.ok(s.backupAge(n).includes(String(n)), `backupAge ${n}`);
    assert.notEqual(s.backupAge(0), s.backupAge(1));
  });
  test(`${l}: short buttons, no empty strings, no leftovers`, () => {
    for (const k of BUTTONS) {
      assert.ok(s[k].trim().length > 0, k);
      if (SPACED(l)) assert.ok(s[k].trim().split(/\s+/).length <= 3, `${k}: "${s[k]}"`);
    }
    for (const [k, v] of strings(s)) assert.ok(v.trim().length > 0, `${k} is empty`);
    if (l !== 'en') {
      const same = strings(s).filter(([k, v]) => v === strings(en).find(([kk]) => kk === k)?.[1] && v.length > 12);
      assert.ok(same.length <= 2, `looks untranslated: ${same.map(([k]) => k).join(', ')}`);
    }
  });
}

test('device tags map to a language', () => {
  assert.equal(matchLocale('pt-PT'), 'pt-PT');
  assert.equal(matchLocale('zh-Hant-TW'), 'zh-Hant');
  assert.equal(matchLocale('nn'), 'nb');
  assert.equal(matchLocale('xx'), null);
});
