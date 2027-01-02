import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addDie, canAdd, clearHistory, countOf, deletePreset, flatOf, modeOf, removeDie, roll, savePreset, setMode, stepFlat, trayFormula } from '../src/core/tray.ts';
import { parseNotation } from '../src/core/dice.ts';
import { EMPTY_STATE, MAX_ROLLS } from '../src/core/types.ts';
import { parseState, serialize } from '../src/core/parse.ts';
import { readBackup, toBackup } from '../src/core/backup.ts';
import { facesText, toCsv, cell } from '../src/core/csv.ts';

const six = () => 5;

test('chips add and remove dice, flats stay last', () => {
  let t = '';
  t = addDie(t, 6); t = addDie(t, 6); t = stepFlat(t, 3); t = addDie(t, 8);
  assert.equal(t, '2d6+1d8+3');
  assert.equal(countOf(t, 6), 2);
  assert.equal(flatOf(t), 3);
  t = removeDie(t, 6); t = removeDie(t, 6);
  assert.equal(t, '1d8+3');
  t = removeDie(t, 8);
  assert.equal(t, '', 'no dice left: the tray empties, flat and all');
  assert.equal(stepFlat('', 2), '', 'a flat number needs a die');
  assert.equal(stepFlat('1d6+1', -1), '1d6');
  assert.equal(stepFlat('1d6', -2), '1d6-2');
});

test('advantage and disadvantage on one d20', () => {
  assert.equal(modeOf('1d20+5'), 'normal');
  assert.equal(setMode('1d20+5', 'advantage'), '2d20kh1+5');
  assert.equal(modeOf('2d20kh1+5'), 'advantage');
  assert.equal(setMode('2d20kh1+5', 'disadvantage'), '2d20kl1+5');
  assert.equal(setMode('2d20kl1+5', 'normal'), '1d20+5');
  assert.equal(modeOf('2d20'), null);
  assert.equal(modeOf('1d6'), null);
  assert.equal(setMode('2d20', 'advantage'), '2d20');
  assert.equal(addDie('2d20kh1', 20), '2d20', 'a second d20 ends advantage');
  assert.equal(removeDie('2d20kh1', 20), '1d20');
});

test('the tray caps at 100 dice', () => {
  let t = '100d6';
  assert.equal(canAdd(t), false);
  assert.equal(addDie(t, 6), t);
  assert.equal(addDie('99d6', 6), '100d6');
});

test('a roll goes into history and marks its preset', () => {
  let s = savePreset(EMPTY_STATE, { id: 'fb', name: '  Fire  ball ', notation: '8D6' }, 1000);
  assert.equal(s.presets[0].name, 'Fire ball');
  assert.equal(s.presets[0].notation, '8d6');
  assert.equal(savePreset(s, { id: 'x', name: '', notation: '1d6' }, 1), s);
  assert.equal(savePreset(s, { id: 'x', name: 'Bad', notation: 'nope' }, 1), s);
  const out = roll(s, parseNotation('8d6').formula, six, 'r1', 2000, s.presets[0]);
  assert.equal(out.roll.total, 48);
  assert.equal(out.roll.label, 'Fire ball');
  assert.equal(out.state.presets[0].lastRolledAt, 2000);
  assert.equal(out.state.rolls.length, 1);
  s = deletePreset(out.state, 'fb');
  assert.equal(s.presets.length, 0);
  assert.equal(clearHistory(s).rolls.length, 0);
});

test('history keeps the newest rolls only', () => {
  let s = EMPTY_STATE;
  const f = trayFormula('1d4');
  for (let i = 0; i < MAX_ROLLS + 5; i += 1) s = roll(s, f, six, `r${i}`, 1000 + i).state;
  assert.equal(s.rolls.length, MAX_ROLLS);
  assert.equal(s.rolls[0].id, 'r5');
});

test('state survives a save and a load; damage is kept aside or dropped', () => {
  let s = savePreset(EMPTY_STATE, { id: 'a', name: 'Sneak', notation: '3d6+4' }, 5);
  s = roll(s, trayFormula('4d6kh3+1'), six, 'r1', 10).state;
  s = { ...s, tray: '2d20kh1+5' };
  const back = parseState(serialize(s));
  assert.equal(back.ok, true);
  assert.equal(back.dropped, 0);
  assert.deepEqual(back.state, s);
  assert.equal(parseState('{oops').ok, false);
  assert.equal(parseState(JSON.stringify({ v: 2, presets: [], rolls: [] })).ok, false);
  const raw = JSON.parse(serialize(s));
  raw.rolls[0].total = 99;
  raw.presets.push({ id: 'b', name: 'x', notation: 'zz', createdAt: 5 });
  const hurt = parseState(JSON.stringify(raw));
  assert.equal(hurt.ok, true);
  assert.equal(hurt.dropped, 2, 'a roll whose total does not match its dice, and a preset with bad dice');
});

test('backups restore whole or not at all', () => {
  const s = roll(savePreset(EMPTY_STATE, { id: 'a', name: 'Hit', notation: '1d20+5' }, 5), trayFormula('1d20+5'), six, 'r1', 10).state;
  const opened = readBackup(toBackup(s, 20));
  assert.equal(opened.ok, true);
  assert.deepEqual(opened.state, s);
  const bad = JSON.parse(toBackup(s, 20));
  bad.state.rolls[0].groups[0].faces = [21];
  assert.equal(readBackup(JSON.stringify(bad)).ok, false);
  assert.equal(readBackup(JSON.stringify({ ...JSON.parse(toBackup(s, 20)), app: 'clicktick' })).ok, false);
  assert.equal(readBackup('not json').ok, false);
});

test('CSV lists every roll with faces, dropped dice in brackets', () => {
  const s = roll(EMPTY_STATE, trayFormula('4d6kh3-1d4+2'), (() => { const f = [2, 6, 6, 1, 3]; let i = 0; return () => f[i++] - 1; })(), 'r1', Date.UTC(2027, 0, 2, 13)).state;
  assert.equal(facesText(s.rolls[0]), '2 6 6 [1] | -3 | +2');
  const csv = toCsv(s, { time: 'Time', name: 'Name', dice: 'Dice', faces: 'Faces', total: 'Total' });
  const lines = csv.replace('\uFEFF', '').trim().split('\r\n');
  assert.equal(lines[0], 'Time,Name,Dice,Faces,Total');
  assert.match(lines[1], /,,4d6kh3-1d4\+2,2 6 6 \[1\] \| -3 \| \+2,13$/);
  assert.equal(cell('=SUM(A1)'), "'=SUM(A1)");
});
