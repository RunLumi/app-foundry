/**
 * Reading what people type into the number fields. People type "20000", "20,000", "20.000", "20 000", "6,5" or
 * "6.5"; this turns each into an exact whole number of the field's smallest unit, or null when it cannot be read.
 */

export type DecimalMark = '.' | ',';

const SPACES = /[\s\u00A0\u202F\u2009'’]/g;

/**
 * Reads a non-negative decimal with at most `places` decimals, scaled to a whole number (places 2: "12.5" → 1250).
 * `mark` is the device's decimal mark. The other mark is a thousands separator, except when it appears once and is
 * followed by one or two digits at the end ("6.5" on a comma phone still means six and a half).
 */
export function readDecimal(text: string, mark: DecimalMark, places: number): number | null {
  let s = text.replace(SPACES, '');
  if (s === '') return null;
  const other: DecimalMark = mark === '.' ? ',' : '.';
  const hasMark = s.includes(mark);
  const hasOther = s.includes(other);
  let decimal: DecimalMark | null = null;
  if (hasMark && hasOther) {
    decimal = s.lastIndexOf(mark) > s.lastIndexOf(other) ? mark : other;
  } else if (hasMark) {
    decimal = mark;
  } else if (hasOther) {
    const count = s.split(other).length - 1;
    decimal = count === 1 && new RegExp(`\\${other}\\d{1,2}$`).test(s) ? other : null;
  }
  const grouping = decimal === null ? [mark, other] : [decimal === '.' ? ',' : '.'];
  for (const g of grouping) s = s.split(g).join('');
  if (decimal !== null) {
    if (s.split(decimal).length !== 2) return null;
    s = s.replace(decimal, '.');
  }
  if (!/^\d*\.?\d*$/.test(s) || s === '.' ) return null;
  const [whole = '', frac = ''] = s.split('.');
  if (frac.length > places) return null;
  if (whole.replace(/^0+/, '').length > 13) return null;
  return Number(whole || '0') * 10 ** places + Number((frac + '0'.repeat(places)).slice(0, places) || '0');
}

/** A whole number of the field's unit back as text for editing, without grouping: 1250 (places 2) → "12.5". */
export function editText(value: number, mark: DecimalMark, places: number): string {
  const scale = 10 ** places;
  const whole = Math.floor(value / scale);
  const frac = String(value % scale).padStart(places, '0').replace(/0+$/, '');
  return frac === '' ? String(whole) : `${whole}${mark}${frac}`;
}

/** Term text to a number of months, for the chosen unit. Whole years or months only. */
export function readTerm(text: string, unit: 'years' | 'months'): number | null {
  const s = text.replace(SPACES, '');
  if (!/^\d{1,4}$/.test(s)) return null;
  const n = Number(s);
  return unit === 'years' ? n * 12 : n;
}
