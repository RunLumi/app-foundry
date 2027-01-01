import {
  MAX_DICE,
  MAX_FLAT,
  MAX_NOTATION,
  MAX_SIDES,
  MAX_TERMS,
  MIN_SIDES,
  type DiceTerm,
  type Formula,
  type Keep,
  type RolledGroup,
  type Term,
} from './types.ts';

/**
 * Dice notation, the way tabletop players write it. A formula is groups and flat numbers joined by + and −:
 *   2d6+3   d20   4d6kh3 (keep highest 3)   2d20kl1 (keep lowest 1, disadvantage)   4d6dl1 (drop lowest 1)   d%
 * Case and spaces do not matter; "−" (U+2212) works as minus. A count of 1 may be left out.
 */

/** Why a notation could not be read. The screen turns each reason into one short line. */
export type ParseError = 'empty' | 'syntax' | 'sides' | 'count' | 'keep' | 'flat' | 'terms' | 'long';
export type Parsed = { readonly ok: true; readonly formula: Formula } | { readonly ok: false; readonly error: ParseError };

const TERM = /^(\d*)d(\d+|%)(?:(kh|kl|k|dh|dl)(\d+))?$/;

function parseTerm(body: string, sign: 1 | -1): Term | ParseError {
  if (/^\d+$/.test(body)) {
    const value = Number(body);
    return value > MAX_FLAT ? 'flat' : { kind: 'flat', value: sign * value };
  }
  const m = TERM.exec(body);
  if (!m) return 'syntax';
  const count = m[1] === '' || m[1] === undefined ? 1 : Number(m[1]);
  const sides = m[2] === '%' ? 100 : Number(m[2]);
  if (count < 1 || count > MAX_DICE) return 'count';
  if (sides < MIN_SIDES || sides > MAX_SIDES) return 'sides';
  let keep: Keep | null = null;
  if (m[3] !== undefined) {
    const n = Number(m[4]);
    // Drop n is keep (count − n) from the other end.
    const high = m[3] === 'kh' || m[3] === 'k' || m[3] === 'dl';
    const kept = m[3].startsWith('d') ? count - n : n;
    if (!Number.isInteger(n) || n < 1 || kept < 1 || kept > count) return 'keep';
    keep = kept === count ? null : { high, n: kept };
  }
  return { kind: 'dice', sign, count, sides, keep };
}

export function parseNotation(input: string): Parsed {
  const text = input.replace(/\u2212/g, '-').replace(/\s+/g, '').toLowerCase();
  if (text === '') return { ok: false, error: 'empty' };
  if (text.length > MAX_NOTATION) return { ok: false, error: 'long' };
  const parts = text.match(/[+-]?[^+-]+/g);
  if (!parts || parts.join('') !== text) return { ok: false, error: 'syntax' };
  if (parts.length > MAX_TERMS) return { ok: false, error: 'terms' };
  const terms: Term[] = [];
  let dice = 0;
  for (const part of parts) {
    const sign: 1 | -1 = part.startsWith('-') ? -1 : 1;
    const body = part.replace(/^[+-]/, '');
    const term = parseTerm(body, sign);
    if (typeof term === 'string') return { ok: false, error: term };
    if (term.kind === 'dice') dice += term.count;
    terms.push(term);
  }
  if (dice > MAX_DICE) return { ok: false, error: 'count' };
  if (dice === 0) return { ok: false, error: 'syntax' };
  return { ok: true, formula: { terms } };
}

function termText(t: Term): string {
  if (t.kind === 'flat') return String(Math.abs(t.value));
  const keep = t.keep === null ? '' : `${t.keep.high ? 'kh' : 'kl'}${t.keep.n}`;
  return `${t.count}d${t.sides}${keep}`;
}

function negative(t: Term): boolean {
  return t.kind === 'flat' ? t.value < 0 : t.sign === -1;
}

/** Canonical ASCII notation, the form that is saved: "2d6+1d8-1". */
export function toNotation(f: Formula): string {
  return f.terms.map((t, i) => `${negative(t) ? '-' : i === 0 ? '' : '+'}${termText(t)}`).join('');
}

/** Notation for reading: spaces around the operators and a true minus sign ("2d6 + 1d8 − 1"). */
export function prettyNotation(notation: string): string {
  return notation.replace(/(?!^)([+-])/g, (_, op: string) => (op === '-' ? ' \u2212 ' : ' + ')).replace(/^-/, '\u2212');
}

/** Dice in a formula. */
export function diceCount(f: Formula): number {
  return f.terms.reduce((n, t) => n + (t.kind === 'dice' ? t.count : 0), 0);
}

/** A die face from 1 to `sides`, fair. `random(n)` must give a whole number in [0, n). */
export type Random = (n: number) => number;

function pickKept(faces: readonly number[], keep: Keep | null): boolean[] {
  if (keep === null) return faces.map(() => true);
  // Ties: the earlier die is kept, so the same faces always keep the same dice.
  const order = faces.map((v, i) => ({ v, i })).sort((a, b) => (keep.high ? b.v - a.v : a.v - b.v) || a.i - b.i);
  const chosen = new Set(order.slice(0, keep.n).map((x) => x.i));
  return faces.map((_, i) => chosen.has(i));
}

export interface Outcome {
  readonly groups: readonly RolledGroup[];
  readonly flat: number;
  readonly total: number;
}

export function rollFormula(f: Formula, random: Random): Outcome {
  const groups: RolledGroup[] = [];
  let flat = 0;
  for (const t of f.terms) {
    if (t.kind === 'flat') { flat += t.value; continue; }
    const faces = Array.from({ length: t.count }, () => 1 + random(t.sides));
    groups.push({ sign: t.sign, sides: t.sides, keep: t.keep, faces, kept: pickKept(faces, t.keep) });
  }
  return { groups, flat, total: totalOf(groups, flat) };
}

export function totalOf(groups: readonly RolledGroup[], flat: number): number {
  return groups.reduce((sum, g) => sum + g.sign * g.faces.reduce((s, v, i) => s + (g.kept[i] ? v : 0), 0), flat);
}

/**
 * A natural 20 or natural 1: only when the formula counts exactly one d20 (plain, advantage or disadvantage; other
 * dice and numbers may ride along, as in 1d20+1d4+5), because with more d20s the words would not say which die.
 */
export function natural(groups: readonly RolledGroup[]): 'crit' | 'fumble' | null {
  const d20 = groups.filter((g) => g.sides === 20 && g.sign === 1);
  const keptFaces = d20.flatMap((g) => g.faces.filter((_, i) => g.kept[i]));
  if (d20.length !== 1 || keptFaces.length !== 1 || groups.some((g) => g.sides === 20 && g.sign === -1)) return null;
  return keptFaces[0] === 20 ? 'crit' : keptFaces[0] === 1 ? 'fumble' : null;
}

/**
 * Unbiased whole number in [0, n) from a source of random 32-bit words (rejection sampling, so no face is favoured).
 * The app passes crypto.getRandomValues; tests pass a fixed sequence.
 */
export function fairFrom(words: () => number): Random {
  return (n: number) => {
    const limit = Math.floor(0x1_0000_0000 / n) * n;
    for (;;) {
      const w = words() >>> 0;
      if (w < limit) return w % n;
    }
  };
}

export interface Range {
  readonly min: number;
  readonly max: number;
  /** Expected total, or null when it is too costly to work out exactly on a phone. */
  readonly mean: number | null;
}

function kept(t: DiceTerm): number {
  return t.keep === null ? t.count : t.keep.n;
}

function binomial(n: number): number[][] {
  const c: number[][] = [[1]];
  for (let i = 1; i <= n; i += 1) {
    const prev = c[i - 1] ?? [1];
    c.push(Array.from({ length: i + 1 }, (_, k) => (k === 0 || k === i ? 1 : (prev[k - 1] ?? 0) + (prev[k] ?? 0))));
  }
  return c;
}

/** Expected sum of the kept dice of one group, exact, from order statistics. */
function keptMean(t: DiceTerm): number {
  if (t.keep === null) return (t.count * (t.sides + 1)) / 2;
  const { count: n, sides: s } = t;
  const c = binomial(n);
  let sum = 0;
  // E[j-th smallest] = Σ_v P(X_(j) ≥ v); X_(j) ≥ v when at least n − j + 1 dice show v or more.
  const ranks = t.keep.high ? [n - t.keep.n + 1, n] : [1, t.keep.n];
  for (let j = ranks[0] ?? 1; j <= (ranks[1] ?? n); j += 1) {
    for (let v = 1; v <= s; v += 1) {
      const p = (s - v + 1) / s;
      let atLeast = 0;
      for (let i = n - j + 1; i <= n; i += 1) atLeast += (c[n]?.[i] ?? 0) * p ** i * (1 - p) ** (n - i);
      sum += atLeast;
    }
  }
  return sum;
}

const MEAN_BUDGET = 3_000_000;

export function rangeOf(f: Formula): Range {
  let min = 0;
  let max = 0;
  let mean: number | null = 0;
  for (const t of f.terms) {
    if (t.kind === 'flat') { min += t.value; max += t.value; if (mean !== null) mean += t.value; continue; }
    const lo = kept(t);
    const hi = kept(t) * t.sides;
    if (t.sign === 1) { min += lo; max += hi; } else { min -= hi; max -= lo; }
    const cost = t.keep === null ? 0 : t.keep.n * t.sides * t.count;
    if (mean !== null) mean = cost > MEAN_BUDGET ? null : mean + t.sign * keptMean(t);
  }
  return { min, max, mean: mean === null ? null : Math.round(mean * 10) / 10 };
}

/** Where a total sits between the formula's lowest and highest (0–1); 0.5 when they are equal. */
export function placeOf(total: number, r: Range): number {
  return r.max === r.min ? 0.5 : Math.min(1, Math.max(0, (total - r.min) / (r.max - r.min)));
}
