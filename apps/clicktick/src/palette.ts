import type { ColorId } from './core/types';

/**
 * Brass counter: warm paper ground, dark digit windows with cream numerals (the same in both themes, like a real
 * clicker), one colour per counter. Every text pair is at least 4.5:1 (tested in tests/palette.test.mjs).
 */
export interface Ink {
  ground: string; card: string; cardPressed: string; ink: string; muted: string; rule: string;
  accent: string; onAccent: string; window: string; numeral: string; numeralDim: string; warn: string; ok: string;
}

export const light: Ink = {
  ground: '#F3EFE6', card: '#FFFDF8', cardPressed: '#E9E3D6', ink: '#1C1A16', muted: '#5C574D', rule: '#DDD6C8',
  accent: '#1C1A16', onAccent: '#FFFDF8', window: '#17140F', numeral: '#F6EEDC', numeralDim: '#7A7263', warn: '#8A3A00', ok: '#1E6B3A',
};

export const dark: Ink = {
  ground: '#121110', card: '#1E1C19', cardPressed: '#2A2723', ink: '#F3EFE6', muted: '#B3AC9F', rule: '#35312C',
  accent: '#F3EFE6', onAccent: '#121110', window: '#0A0907', numeral: '#F6EEDC', numeralDim: '#7A7263', warn: '#FFB27A', ok: '#7FD49B',
};

/** Plate colour, the colour of text on it, and the pressed shade. Same in both themes: the plate is an object. */
export interface Plate { face: string; on: string; pressed: string }

export const PLATES: Readonly<Record<ColorId, Plate>> = {
  brass: { face: '#C9A227', on: '#17140F', pressed: '#A8861C' },
  signal: { face: '#C8372D', on: '#FFFFFF', pressed: '#A32B22' },
  teal: { face: '#1F7A72', on: '#FFFFFF', pressed: '#175F59' },
  cobalt: { face: '#2F55B8', on: '#FFFFFF', pressed: '#24448F' },
  moss: { face: '#4E7A2C', on: '#FFFFFF', pressed: '#3D6022' },
  plum: { face: '#7A3B6E', on: '#FFFFFF', pressed: '#5F2D56' },
};
