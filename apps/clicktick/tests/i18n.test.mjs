import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { LOCALES, TABLE, pickLocale } from '../src/i18n/index.ts';
import { RTL_LOCALES } from '../src/i18n/pick.ts';
import { COLOR_IDS } from '../src/core/types.ts';
import { DEMO_NAMES } from '../src/demoNames.ts';

const ok = (s, where) => {
  assert.equal(typeof s, 'string', where);
  assert.ok(s.trim().length > 0, `${where} is empty`);
  assert.ok(!/(?<!\p{L})(undefined|NaN)(?!\p{L})|\[object/u.test(s), `${where}: ${s}`);
};

test('more than 30 languages, each complete, no Vietnamese rule conflict for an app', () => {
  assert.ok(LOCALES.length > 30);
  assert.deepEqual(Object.keys(TABLE).sort(), [...LOCALES].sort());
  const keys = Object.keys(TABLE.en).sort();
  for (const id of LOCALES) {
    assert.deepEqual(Object.keys(TABLE[id]).sort(), keys, id);
    assert.deepEqual(Object.keys(TABLE[id].color).sort(), [...COLOR_IDS].sort(), `${id} colours`);
    assert.deepEqual(Object.keys(TABLE[id].csv).sort(), Object.keys(TABLE.en.csv).sort(), `${id} csv`);
    assert.equal(DEMO_NAMES[id]?.length, 4, `${id} demo names`);
  }
});

test('strings are non-empty and phrases keep their arguments', () => {
  for (const id of LOCALES) {
    const s = TABLE[id];
    for (const [k, v] of Object.entries(s)) if (typeof v === 'string') ok(v, `${id}.${k}`);
    for (const c of COLOR_IDS) ok(s.color[c], `${id}.color.${c}`);
    for (const [k, v] of Object.entries(s.csv)) ok(v, `${id}.csv.${k}`);
    const a = s.cardSpoken('Laps', '42', null);
    const b = s.cardSpoken('Laps', '42', '100');
    assert.ok(a.includes('Laps') && a.includes('42'), `${id}.cardSpoken ${a}`);
    assert.ok(b.includes('100') && b !== a, `${id}.cardSpoken goal ${b}`);
    for (const [fn, arg] of [['goalShort', '250'], ['plateHint', '5'], ['minus', '5'], ['pace', '12.5'], ['lastMinute', '8'],
      ['sinceLast', '0:42'], ['sessionTime', '4:07'], ['goalValue', '100'], ['deleteTitle', 'Laps']]) {
      const out = s[fn](arg);
      ok(out, `${id}.${fn}`);
      assert.ok(out.includes(arg), `${id}.${fn}: ${out}`);
    }
    for (const n of [1, 2, 5, 10]) assert.ok(s.stepSpoken(n).includes(String(n)), `${id}.stepSpoken`);
    for (const n of [0, 1, 2, 3, 5, 11, 21, 100]) {
      const m = s.deleteMessage('42', n);
      ok(m, `${id}.deleteMessage(${n})`);
      assert.ok(m.includes('42'), `${id}.deleteMessage count`);
      if (n > 0) assert.ok(m.includes(String(n)), `${id}.deleteMessage(${n}): ${m}`);
    }
    const row = s.sessionRow('Jan 1', '42', '4:07');
    assert.ok(row.includes('Jan 1') && row.includes('42') && row.includes('4:07'), `${id}.sessionRow`);
  }
});

test('button labels stay short', () => {
  for (const id of LOCALES) {
    const s = TABLE[id];
    for (const k of ['addCounter', 'reset', 'undoReset', 'save', 'cancel', 'deleteCounter', 'shareCsv', 'exportAll']) {
      assert.ok([...s[k]].length <= 24, `${id}.${k} too long: ${s[k]}`);
      assert.ok(s[k].trim().split(/\s+/).length <= 3, `${id}.${k} more than three words: ${s[k]}`);
    }
  }
});

test('locale matching and RTL', () => {
  assert.equal(pickLocale(['de-AT']), 'de');
  assert.equal(pickLocale(['zh-Hant-TW']), 'zh-Hant');
  assert.equal(pickLocale(['pt-PT']), 'pt-PT');
  assert.equal(pickLocale(['xx']), 'en');
  assert.deepEqual([...RTL_LOCALES].sort(), ['ar', 'he']);
});

test('iOS lists exactly the app languages', () => {
  const app = JSON.parse(readFileSync(new URL('../app.json', import.meta.url), 'utf8'));
  assert.deepEqual([...app.expo.ios.infoPlist.CFBundleLocalizations].sort(), [...LOCALES].sort());
});

import { NUDGES, DATA } from '../src/i18n/extra.ts';

const holes = (line) => (line.join(' ').match(/\{\w+\}/g) ?? []).sort().join();

test('nudge copy: every language, six lines a kind, the same placeholders as English, short buttons', () => {
  assert.deepEqual(Object.keys(NUDGES).sort(), [...LOCALES].sort());
  for (const id of LOCALES) {
    const n = NUDGES[id];
    for (const k of ['offerTitle', 'offerBody', 'offerYes', 'offerNo', 'section', 'turnOn', 'hour']) ok(n[k], `${id}.nudge.${k}`);
    for (const k of ['offerYes', 'offerNo', 'turnOn']) assert.ok(n[k].trim().split(/\s+/).length <= 3, `${id}.${k}: ${n[k]}`);
    for (const kind of ['open', 'close', 'rhythm']) {
      ok(n.kind[kind], `${id}.kind.${kind}`);
      ok(n.kindHint[kind], `${id}.kindHint.${kind}`);
      assert.ok(n.lines[kind].length >= 6, `${id} ${kind} has six lines`);
      n.lines[kind].forEach((line, i) => {
        ok(line[0], `${id}.${kind}[${i}].title`);
        ok(line[1], `${id}.${kind}[${i}].body`);
        assert.equal(holes(line), holes(NUDGES.en.lines[kind][i]), `${id}.${kind}[${i}] placeholders`);
      });
      assert.equal(new Set(n.lines[kind].map((l) => l.join('|'))).size, n.lines[kind].length, `${id}.${kind} lines differ`);
    }
    for (const h of [9, 13, 18]) ok(n.hours[h], `${id}.hours.${h}`);
  }
});

test('backup copy: every language, titles keep both numbers', () => {
  assert.deepEqual(Object.keys(DATA).sort(), [...LOCALES].sort());
  for (const id of LOCALES) {
    const d = DATA[id];
    for (const [k, v] of Object.entries(d)) if (typeof v === 'string') ok(v, `${id}.data.${k}`);
    for (const k of ['backup', 'restore', 'restoreConfirm']) assert.ok(d[k].trim().split(/\s+/).length <= 3, `${id}.${k}: ${d[k]}`);
    for (const [a, b] of [[1, 1], [2, 5], [4, 22], [11, 100]]) {
      const title = d.restoreTitle(a, b);
      assert.ok(title.includes(String(a)) && title.includes(String(b)), `${id}.restoreTitle(${a},${b}): ${title}`);
    }
  }
});
