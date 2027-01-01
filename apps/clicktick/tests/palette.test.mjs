import assert from 'node:assert/strict';
import { test } from 'node:test';
import { dark, light, PLATES } from '../src/palette.ts';

const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

test('text pairs reach 4.5:1 in both themes', () => {
  for (const [name, ink] of [['light', light], ['dark', dark]]) {
    for (const bg of [ink.ground, ink.card]) {
      for (const fg of [ink.ink, ink.muted, ink.warn, ink.ok]) assert.ok(ratio(fg, bg) >= 4.5, `${name} ${fg} on ${bg}: ${ratio(fg, bg).toFixed(2)}`);
    }
    assert.ok(ratio(ink.onAccent, ink.accent) >= 4.5, `${name} accent`);
    assert.ok(ratio(ink.numeral, ink.window) >= 7, `${name} numerals`);
    assert.ok(ratio(ink.numeralDim, ink.window) >= 3, `${name} dim numerals are still visible`);
  }
});

test('text on every counter plate reaches 4.5:1, pressed too', () => {
  for (const [id, p] of Object.entries(PLATES)) {
    assert.ok(ratio(p.on, p.face) >= 4.5, `${id}: ${ratio(p.on, p.face).toFixed(2)}`);
    assert.ok(ratio(p.on, p.pressed) >= 4.5, `${id} pressed: ${ratio(p.on, p.pressed).toFixed(2)}`);
  }
});
