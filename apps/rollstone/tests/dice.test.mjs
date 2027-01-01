import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fairFrom, natural, parseNotation, prettyNotation, rangeOf, rollFormula, toNotation, placeOf } from '../src/core/dice.ts';

const canon = (s) => {
  const p = parseNotation(s);
  assert.ok(p.ok, `${s} should parse`);
  return toNotation(p.formula);
};
const seq = (...values) => { let i = 0; return () => values[i++ % values.length]; };
/** random(n) that returns the listed faces minus one, in order. */
const faces = (...f) => { let i = 0; return () => (f[i++] ?? 1) - 1; };

test('reads common notation into canonical form', () => {
  assert.equal(canon('d20'), '1d20');
  assert.equal(canon(' 2D6 + 3 '), '2d6+3');
  assert.equal(canon('d%'), '1d100');
  assert.equal(canon('4d6kh3'), '4d6kh3');
  assert.equal(canon('4d6k3'), '4d6kh3');
  assert.equal(canon('4d6dl1'), '4d6kh3');
  assert.equal(canon('2d20dh1'), '2d20kl1');
  assert.equal(canon('2d6\u22121'), '2d6-1');
  assert.equal(canon('1d8-1d4+2-1'), '1d8-1d4+2-1');
  assert.equal(canon('-1d4+5'), '-1d4+5');
  assert.equal(canon('3d6kh3'), '3d6');
});

test('refuses bad notation with a reason', () => {
  const reason = (s) => { const p = parseNotation(s); assert.equal(p.ok, false, s); return p.error; };
  assert.equal(reason(''), 'empty');
  assert.equal(reason('   '), 'empty');
  assert.equal(reason('hello'), 'syntax');
  assert.equal(reason('2d'), 'syntax');
  assert.equal(reason('5'), 'syntax');
  assert.equal(reason('2d6++3'), 'syntax');
  assert.equal(reason('1d1'), 'sides');
  assert.equal(reason('1d1001'), 'sides');
  assert.equal(reason('0d6'), 'count');
  assert.equal(reason('101d6'), 'count');
  assert.equal(reason('60d6+60d8'), 'count');
  assert.equal(reason('2d20kh3'), 'keep');
  assert.equal(reason('2d20kh0'), 'keep');
  assert.equal(reason('4d6dl4'), 'keep');
  assert.equal(reason('1d6+1001'), 'flat');
  assert.equal(reason('1d4+'.repeat(13) + '1'), 'terms');
  assert.equal(reason('1d4+'.repeat(20) + '1'), 'long');
});

test('pretty notation uses spaces and a true minus', () => {
  assert.equal(prettyNotation('2d6+1d8-1'), '2d6 + 1d8 \u2212 1');
  assert.equal(prettyNotation('-1d4+5'), '\u22121d4 + 5');
  assert.equal(prettyNotation('1d20'), '1d20');
});

test('rolls keep the right dice and add up', () => {
  const p = parseNotation('4d6kh3+2');
  const out = rollFormula(p.formula, faces(3, 6, 1, 6));
  assert.deepEqual(out.groups[0].faces, [3, 6, 1, 6]);
  assert.deepEqual(out.groups[0].kept, [true, true, false, true]);
  assert.equal(out.total, 17);
  const dis = rollFormula(parseNotation('2d20kl1').formula, faces(14, 14));
  assert.deepEqual(dis.groups[0].kept, [true, false], 'ties keep the earlier die');
  assert.equal(dis.total, 14);
  const minus = rollFormula(parseNotation('1d8-1d4-1').formula, faces(5, 3));
  assert.equal(minus.total, 1);
});

test('natural 20 and natural 1 only for a single counted d20', () => {
  const nat = (n, ...f) => natural(rollFormula(parseNotation(n).formula, faces(...f)).groups);
  assert.equal(nat('1d20+5', 20), 'crit');
  assert.equal(nat('1d20', 1), 'fumble');
  assert.equal(nat('2d20kh1', 20, 3), 'crit');
  assert.equal(nat('2d20kh1', 1, 3), null, 'advantage kept the 3');
  assert.equal(nat('2d20kl1', 1, 20), 'fumble');
  assert.equal(nat('1d20+1d4', 20, 4), 'crit');
  assert.equal(nat('2d20', 20, 20), null);
  assert.equal(nat('1d20-1d20', 20, 1), null);
  assert.equal(nat('3d6', 6, 6, 6), null);
});

test('fair picks reject the biased top of the range', () => {
  const r = fairFrom(seq(0xffffffff, 7));
  assert.equal(r(6), 1, 'the top word is thrown away, 7 % 6 = 1');
  const spread = new Map();
  let w = 0;
  const even = fairFrom(() => (w++ * 2654435761) >>> 0);
  for (let i = 0; i < 6000; i += 1) { const v = even(6); spread.set(v, (spread.get(v) ?? 0) + 1); }
  assert.equal(spread.size, 6);
  for (const v of spread.keys()) assert.ok(v >= 0 && v < 6);
});

test('range and expected total', () => {
  const r = (s) => rangeOf(parseNotation(s).formula);
  assert.deepEqual(r('2d6+3'), { min: 5, max: 15, mean: 10 });
  assert.deepEqual(r('1d8-1d4'), { min: -3, max: 7, mean: 2 });
  assert.equal(r('2d20kh1').mean, 13.8);
  assert.equal(r('2d20kl1').mean, 7.2);
  assert.equal(r('4d6kh3').mean, 12.2);
  assert.deepEqual([r('4d6kh3').min, r('4d6kh3').max], [3, 18]);
  assert.equal(r('100d1000kh50').mean, null, 'too costly: no average shown');
  assert.equal(placeOf(10, r('2d6+3')), 0.5);
  assert.equal(placeOf(99, r('2d6+3')), 1);
});
