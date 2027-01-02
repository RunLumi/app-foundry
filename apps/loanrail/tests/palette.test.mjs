import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dark, light } from '../src/palette.ts';

function lum(hex) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function ratio(a, b) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

for (const [name, ink] of Object.entries({ light, dark })) {
  test(`${name}: text pairs reach 4.5:1`, () => {
    const pairs = [
      ['ink', 'ground'], ['ink', 'card'], ['muted', 'ground'], ['muted', 'card'], ['onAccent', 'accent'], ['warn', 'ground'], ['warn', 'card'],
      ['ok', 'card'], ['ok', 'ground'], ['interestText', 'ground'], ['onRail', 'rail'], ['onRailMuted', 'rail'], ['interestText', 'card'], ['ink', 'cardPressed'], ['accent', 'card'],
    ];
    for (const [fg, bg] of pairs) assert.ok(ratio(ink[fg], ink[bg]) >= 4.5, `${fg} on ${bg}: ${ratio(ink[fg], ink[bg]).toFixed(2)}`);
  });
  test(`${name}: bar segments stand out (3:1)`, () => {
    assert.ok(ratio(ink.principal, ink.rail) >= 3, 'principal on the rail');
    assert.ok(ratio(ink.interest, ink.rail) >= 3, 'interest on the rail');
    assert.ok(ratio(ink.accent, ink.ground) >= 3, 'action against the ground');
  });
}
