import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { TABLE, LOCALES } from '../src/i18n/index.ts';
import { matchLocale } from '../src/i18n/pick.ts';

const en = TABLE.en;
const holes = (s) => (s.match(/\{\w+\}/g) ?? []).sort().join(',');
const BUTTONS = ['roll', 'saveTray', 'useDice', 'save', 'cancel', 'deletePreset', 'shareCsv', 'clearHistory', 'exportAll', 'backup', 'restore', 'restoreConfirm', 'offerYes', 'offerNo', 'turnOn'];
const SPACED = (l) => !['ja', 'ko', 'zh-Hans', 'zh-Hant', 'th'].includes(l);

test('34 languages, all listed for iOS', () => {
  assert.equal(LOCALES.length, 34);
  const app = JSON.parse(readFileSync(new URL('../app.json', import.meta.url), 'utf8'));
  assert.deepEqual([...app.expo.ios.infoPlist.CFBundleLocalizations].sort(), [...LOCALES].sort());
});

for (const l of LOCALES) {
  const s = TABLE[l];
  test(`${l}: functions use their arguments`, () => {
    assert.ok(s.rollSpoken('2d6 + 3').includes('2d6 + 3'));
    assert.ok(s.chipSpoken('d8', 3).includes('d8') && s.chipSpoken('d8', 3).includes('3'));
    assert.ok(s.takeOne('d12').includes('d12'));
    const r = s.rangeLine('5', '15', '10');
    assert.ok(r.includes('5') && r.includes('15') && r.includes('10'));
    assert.ok(!s.rangeLine('5', '15', null).includes('null'));
    assert.ok(s.resultSpoken('17', '4d6kh3').includes('17'));
    assert.ok(s.faceSpoken('6', false).includes('6'));
    assert.ok(s.presetSpoken('Zap', '8d6').includes('Zap'));
    assert.ok(s.deleteTitle('Zap').includes('Zap'));
    const row = s.rollRow('8:15', 'Zap', '8d6', '31');
    for (const part of ['8:15', 'Zap', '8d6', '31']) assert.ok(row.includes(part), `rollRow ${part}`);
    assert.ok(!s.rollRow('8:15', null, '8d6', '31').includes('null'));
    for (const n of [5, 11, 22]) {
      assert.ok(s.clearTitle(n).includes(String(n)), `clearTitle ${n}`);
    }
    // One and two may be words, not digits, in some languages (Arabic, Hebrew duals).
    for (const n of [3, 5, 11, 22]) assert.ok(s.restoreTitle(n, n + 10).includes(String(n + 10)) && s.restoreTitle(n, n + 10).includes(String(n)), `restoreTitle ${n}`);
    for (const n of [5, 21]) assert.ok(s.backupAge(n).includes(String(n)), `backupAge ${n}`);
    assert.notEqual(s.backupAge(0), s.backupAge(1));
  });
  test(`${l}: nudge lines keep their placeholders`, () => {
    for (const kind of ['rhythm', 'recap', 'preset']) {
      const lines = s.lines[kind];
      assert.ok(lines.length >= 6, `${kind} has ${lines.length}`);
      assert.equal(new Set(lines.map((x) => x.join('|'))).size, lines.length, `${kind} lines repeat`);
      lines.forEach(([title, body], i) => {
        const want = holes(en.lines[kind][i]?.[1] ?? '');
        for (const h of want.split(',').filter(Boolean)) assert.ok(body.includes(h), `${kind}[${i}] body lacks ${h}`);
        const allowed = { rhythm: ['{day}', '{count}'], recap: ['{day}', '{crits}', '{rolls}', '{best}'], preset: ['{name}', '{dice}'] }[kind];
        for (const h of (title + body).match(/\{\w+\}/g) ?? []) assert.ok(allowed.includes(h), `${kind}[${i}] unknown ${h}`);
      });
    }
  });
  test(`${l}: short buttons, no empty strings`, () => {
    for (const k of BUTTONS) {
      assert.ok(s[k].trim().length > 0, k);
      if (SPACED(l)) assert.ok(s[k].trim().split(/\s+/).length <= 3, `${k}: "${s[k]}"`);
    }
    for (const k of Object.keys(s.parseError)) assert.ok(s.parseError[k].length > 0);
  });
}

test('device tags map to a language', () => {
  assert.equal(matchLocale('pt-PT'), 'pt-PT');
  assert.equal(matchLocale('zh-Hant-TW'), 'zh-Hant');
  assert.equal(matchLocale('nn'), 'nb');
  assert.equal(matchLocale('xx'), null);
});
