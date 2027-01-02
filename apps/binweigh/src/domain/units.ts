import type { Unit } from './types.ts';

export type InputUnit = Unit | 'kg' | 'lb';

/** One discard above 200 kg is a typing mistake, not a bin. */
export const MAX_GRAMS = 200_000;
const GRAMS_PER: Readonly<Record<InputUnit, number>> = {
  g: 1,
  kg: 1000,
  oz: 28.349523125,
  lb: 453.59237,
};
const TYPED = /^(\d{1,6}([.,]\d{0,3})?|[.,]\d{1,3})$/;

/** Integer grams, or null for a weight that cannot be stored. */
export function toGrams(value: number, unit: InputUnit): number | null {
  if (!Number.isFinite(value) || value <= 0) return null;
  const grams = Math.round(value * GRAMS_PER[unit]);
  return grams >= 1 && grams <= MAX_GRAMS ? grams : null;
}

/** What to tell the user about a typed weight that is refused for its form, or null. */
export const weightProblem = (text: string, unit: InputUnit): string | null =>
  unit === 'g' && /[.,]\d*[1-9]/.test(text) ? 'Type whole grams' : null;

export function parseWeight(text: string, unit: InputUnit): number | null {
  const typed = text.trim();
  if (weightProblem(typed, unit) || !TYPED.test(typed)) return null;
  return toGrams(Number(typed.replace(',', '.')), unit);
}

const trim = (value: number, places: number): string => String(Number(value.toFixed(places)));

/** Grams below one kilogram or ounces below one pound, then the larger unit. */
export function formatWeight(grams: number, unit: Unit): string {
  if (unit === 'g') return grams < 1000 ? `${grams} g` : `${trim(grams / 1000, 2)} kg`;
  const ounces = grams / GRAMS_PER.oz;
  return ounces < 16 ? `${trim(ounces, 1)} oz` : `${trim(grams / GRAMS_PER.lb, 2)} lb`;
}
