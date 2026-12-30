import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import {
  LOCALES,
  TABLE,
  pickLocale,
  cueText,
  moveText,
  clock,
  weekdayName,
} from '../src/i18n/index.ts';
import { CUE_KEYS } from '../src/i18n/types.ts';
import { matchLocale, RTL_LOCALES } from '../src/i18n/pick.ts';
import { moves } from '../src/core.ts';

const COUNTS = [0, 1, 2, 3, 4, 5, 11, 12, 21, 22, 25, 101, 500];
const ok = (s, where) => {
  assert.equal(typeof s, 'string', where);
  assert.ok(s.trim().length > 0, `${where} is empty`);
  assert.ok(!/(?<!\p{L})(undefined|NaN|null)(?!\p{L})|\[object/u.test(s), `${where}: ${s}`);
};
// Visible button labels: at most three words in languages that separate words with spaces.
const BUTTONS = [
  'reminders',
  'cancel',
  'home',
  'systemSettings',
  'startBreak',
  'rotate',
  'resumeSchedule',
  'doneForToday',
  'setWorkHours',
  'browseGuides',
  'resume',
  'pause',
  'swapMove',
  'endEarly',
  'done',
  'remindersOn',
  'off',
  'later',
  'earlier',
  'saveSchedule',
  'privacyPolicy',
  'shareHistory',
  'clearHistory',
  'undoClear',
  'clearConfirm',
  'tapsOn',
  'tapsOff',
  'sec30',
  'min1',
  'min3',
];
const NO_SPACES = new Set(['ja', 'zh-Hans', 'zh-Hant', 'th']);

test('more than 30 languages, each with a complete table', () => {
  assert.ok(LOCALES.length > 30);
  assert.deepEqual(Object.keys(TABLE).sort(), [...LOCALES].sort());
  const keys = Object.keys(TABLE.en).sort();
  for (const id of LOCALES) assert.deepEqual(Object.keys(TABLE[id]).sort(), keys, id);
});

test('every string, phrase, area, move and cue is filled in every language', () => {
  for (const id of LOCALES) {
    const s = TABLE[id];
    for (const [key, value] of Object.entries(s))
      if (typeof value === 'string') ok(value, `${id}.${key}`);
    assert.equal(s.areas.length, 6, `${id}.areas`);
    s.areas.forEach((a, i) => {
      ok(a, `${id}.areas[${i}]`);
      ok(s.chooseArea(a), `${id}.chooseArea`);
      ok(s.chooseAreaSpoken(a), `${id}.chooseAreaSpoken`);
    });
    assert.equal(s.moves.length, moves.length, `${id}.moves`);
    s.moves.forEach((m, i) => {
      ok(m.title, `${id}.moves[${i}].title`);
      ok(m.detail, `${id}.moves[${i}].detail`);
    });
    assert.deepEqual(Object.keys(s.cues).sort(), [...CUE_KEYS].sort(), `${id}.cues`);
    for (const k of CUE_KEYS) ok(s.cues[k], `${id}.cues.${k}`);
    for (const n of COUNTS) {
      for (const f of [
        'breaksTodayMicro',
        'secondsLeft',
        'daysWithABreak',
        'clearMessage',
        'breaksTodayCount',
      ])
        ok(s[f](n), `${id}.${f}(${n})`);
      for (const f of ['breaksTodayMicro', 'secondsLeft', 'daysWithABreak', 'clearMessage'])
        // Hebrew writes "one" as a word after a singular noun (הפסקה אחת); every other count shows the digit.
        if (!(id === 'he' && n === 1))
          assert.ok(s[f](n).includes(String(n)), `${id}.${f}(${n}) names the number: ${s[f](n)}`);
      if (!(id === 'he' && n === 1))
        assert.ok(s.dayBreaks('X', n).includes(String(n)), `${id}.dayBreaks`);
    }
    for (const m of [30, 60]) {
      assert.ok(s.pauseMinutes(m).includes(String(m)), `${id}.pauseMinutes`);
      assert.ok(s.pauseMinutesSpoken(m).includes(String(m)), `${id}.pauseMinutesSpoken`);
    }
    for (const n of [1, 2, 6]) assert.ok(s.movesCount(n).includes(String(n)), `${id}.movesCount`);
    const a = s.moveAnnouncement(2, 6, 'TITLE');
    assert.ok(
      a.includes('2') && a.includes('6') && a.includes('TITLE'),
      `${id}.moveAnnouncement: ${a}`,
    );
    assert.ok(s.moveOf(2, 6).includes('2') && s.moveOf(2, 6).includes('6'), `${id}.moveOf`);
    for (const f of ['nextBreak', 'quietUntil', 'from', 'until'])
      assert.ok(s[f]('09:30').includes('09:30'), `${id}.${f}`);
    assert.ok(s.nextMove('TITLE').includes('TITLE'), `${id}.nextMove`);
    assert.ok(s.dayBreaks('DAY', 1).includes('DAY'), `${id}.dayBreaks`);
    if (!NO_SPACES.has(id))
      for (const b of BUTTONS) {
        const words = s[b]
          .trim()
          .split(/\s+/)
          .filter((w) => /\p{L}|\d/u.test(w));
        assert.ok(words.length <= 3, `${id}.${b} has ${words.length} words: ${s[b]}`);
      }
    for (const m of [30, 60])
      if (!NO_SPACES.has(id))
        assert.ok(s.pauseMinutes(m).trim().split(/\s+/).length <= 3, `${id}.pauseMinutes`);
  }
});

test('every cue used by a move has a translation key', () => {
  for (const m of moves)
    for (const p of m.phases) assert.ok(CUE_KEYS.includes(p.cue), `missing cue key: ${p.cue}`);
  assert.equal(cueText('Hold', TABLE.de), TABLE.de.cues.Hold);
  assert.equal(cueText('Unknown cue', TABLE.de), 'Unknown cue');
  assert.equal(moveText(2, TABLE.fr).title, TABLE.fr.moves[2].title);
  assert.equal(moveText(99, TABLE.en).title, TABLE.en.moves[0].title);
});

test('English table matches the move data in core.ts', () => {
  moves.forEach((m, i) => {
    assert.equal(TABLE.en.moves[i].title, m.title);
    assert.equal(TABLE.en.moves[i].detail, m.detail);
  });
});

test('device language maps to a supported table', () => {
  assert.equal(pickLocale(['de-AT']), 'de');
  assert.equal(pickLocale(['pt-PT']), 'pt-PT');
  assert.equal(pickLocale(['pt']), 'pt-BR');
  assert.equal(pickLocale(['zh-TW']), 'zh-Hant');
  assert.equal(pickLocale(['zh-Hant-HK']), 'zh-Hant');
  assert.equal(pickLocale(['zh-CN']), 'zh-Hans');
  assert.equal(pickLocale(['iw-IL']), 'he');
  assert.equal(pickLocale(['no']), 'nb');
  assert.equal(pickLocale(['xx', 'fr_CA']), 'fr');
  assert.equal(pickLocale(['xx']), 'en');
  assert.equal(pickLocale([]), 'en');
  assert.equal(matchLocale(''), null);
  assert.deepEqual([...RTL_LOCALES].sort(), ['ar', 'he']);
});

test('clock is 24-hour with Western digits and weekday names are localized', () => {
  const t = new Date(2026, 11, 28, 9, 5).getTime();
  for (const id of LOCALES) assert.match(clock(t, id), /09.05/, `${id}: ${clock(t, id)}`);
  assert.equal(weekdayName(1, 'long', 'en'), 'Monday');
  assert.notEqual(weekdayName(1, 'long', 'de'), 'Monday');
});

test('iOS declares exactly the app languages', () => {
  const app = JSON.parse(readFileSync(new URL('../app.json', import.meta.url), 'utf8'));
  assert.deepEqual([...app.expo.ios.infoPlist.CFBundleLocalizations].sort(), [...LOCALES].sort());
});
