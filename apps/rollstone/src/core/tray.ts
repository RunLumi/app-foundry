import { diceCount, parseNotation, rollFormula, toNotation, type Random } from './dice.ts';
import {
  MAX_DICE,
  MAX_FLAT,
  MAX_NAME,
  MAX_PRESETS,
  MAX_ROLLS,
  MAX_TERMS,
  type AppState,
  type DiceTerm,
  type Formula,
  type Preset,
  type Roll,
  type Term,
} from './types.ts';

/**
 * The tray builder: chips add dice, the stepper moves the flat number, the segment sets advantage. Every edit reads the
 * tray's notation, changes the formula and writes canonical notation back, so typed and tapped formulas are one thing.
 */

export type Mode = 'normal' | 'advantage' | 'disadvantage';

export function trayFormula(tray: string): Formula {
  const p = parseNotation(tray);
  return p.ok ? p.formula : { terms: [] };
}

function write(terms: readonly Term[]): string {
  return terms.length === 0 ? '' : toNotation({ terms });
}

/** A plain added group of this size (no keep), the one chips add to. */
function plainIndex(terms: readonly Term[], sides: number): number {
  return terms.findIndex((t) => t.kind === 'dice' && t.sign === 1 && t.sides === sides && t.keep === null);
}

export function canAdd(tray: string): boolean {
  const f = trayFormula(tray);
  return diceCount(f) < MAX_DICE && (f.terms.length < MAX_TERMS || f.terms.some((t) => t.kind === 'dice'));
}

/** One more die of this size. Advantage on a lone d20 is dropped first: 2d20kh1 plus a d20 becomes 2d20. */
export function addDie(tray: string, sides: number): string {
  const f = trayFormula(tray);
  if (diceCount(f) >= MAX_DICE) return tray;
  const terms = [...f.terms];
  const i = plainIndex(terms, sides);
  const at = terms[i];
  if (at && at.kind === 'dice') {
    terms[i] = { ...at, count: at.count + 1 };
    return write(terms);
  }
  const adv = terms.findIndex((t) => t.kind === 'dice' && t.sides === sides && t.sign === 1 && t.keep !== null);
  const advTerm = terms[adv];
  if (advTerm && advTerm.kind === 'dice') {
    terms[adv] = { ...advTerm, keep: null };
    return write(terms);
  }
  if (terms.length >= MAX_TERMS) return tray;
  const die: DiceTerm = { kind: 'dice', sign: 1, count: 1, sides, keep: null };
  const flatAt = terms.findIndex((t) => t.kind === 'flat');
  if (flatAt === -1) terms.push(die);
  else terms.splice(flatAt, 0, die);
  return write(terms);
}

/** One die fewer of this size (from a plain group first, then a keep group, which then loses its keep). */
export function removeDie(tray: string, sides: number): string {
  const f = trayFormula(tray);
  const terms = [...f.terms];
  let i = plainIndex(terms, sides);
  if (i === -1) i = terms.findIndex((t) => t.kind === 'dice' && t.sides === sides && t.sign === 1);
  const at = terms[i];
  if (!at || at.kind !== 'dice') return tray;
  if (at.count <= 1) terms.splice(i, 1);
  else terms[i] = { ...at, count: at.count - 1, keep: at.keep !== null && at.keep.n < at.count - 1 ? at.keep : null };
  return write(terms.some((t) => t.kind === 'dice') ? terms : []);
}

/** How many dice of this size the tray adds (for the chip badges). */
export function countOf(tray: string, sides: number): number {
  return trayFormula(tray).terms.reduce((n, t) => n + (t.kind === 'dice' && t.sign === 1 && t.sides === sides ? t.count : 0), 0);
}

export function flatOf(tray: string): number {
  return trayFormula(tray).terms.reduce((n, t) => n + (t.kind === 'flat' ? t.value : 0), 0);
}

/** Moves the flat number by `delta`, folding all flat parts into one at the end. */
export function stepFlat(tray: string, delta: number): string {
  const f = trayFormula(tray);
  if (diceCount(f) === 0) return tray;
  const value = Math.max(-MAX_FLAT, Math.min(MAX_FLAT, flatOf(tray) + delta));
  const terms: Term[] = f.terms.filter((t) => t.kind !== 'flat');
  if (value !== 0) terms.push({ kind: 'flat', value });
  return write(terms);
}

/** Advantage and disadvantage apply to a tray whose only d20s are one die (or an existing 2d20 keep-one). */
export function modeOf(tray: string): Mode | null {
  const d20 = trayFormula(tray).terms.filter((t): t is DiceTerm => t.kind === 'dice' && t.sides === 20);
  if (d20.length !== 1) return null;
  const [t] = d20;
  if (!t || t.sign !== 1) return null;
  if (t.count === 1 && t.keep === null) return 'normal';
  if (t.count === 2 && t.keep !== null && t.keep.n === 1) return t.keep.high ? 'advantage' : 'disadvantage';
  return null;
}

export function setMode(tray: string, mode: Mode): string {
  if (modeOf(tray) === null) return tray;
  const terms = trayFormula(tray).terms.map((t): Term => {
    if (t.kind !== 'dice' || t.sides !== 20) return t;
    return mode === 'normal' ? { ...t, count: 1, keep: null } : { ...t, count: 2, keep: { high: mode === 'advantage', n: 1 } };
  });
  return write(terms);
}

/** Rolls a formula into history (newest last, at most MAX_ROLLS) and marks the preset it came from. */
export function roll(state: AppState, formula: Formula, random: Random, id: string, now: number, from: Preset | null = null): { state: AppState; roll: Roll } {
  const out = rollFormula(formula, random);
  const made: Roll = { id, at: now, notation: toNotation(formula), label: from?.name ?? null, groups: out.groups, flat: out.flat, total: out.total };
  const rolls = [...state.rolls, made].slice(-MAX_ROLLS);
  const presets = from === null ? state.presets : state.presets.map((p) => (p.id === from.id ? { ...p, lastRolledAt: now } : p));
  return { state: { ...state, rolls, presets }, roll: made };
}

export function setTray(state: AppState, tray: string): AppState {
  return tray === state.tray ? state : { ...state, tray };
}

export function cleanName(name: string): string {
  return name.replace(/\s+/g, ' ').trim().slice(0, MAX_NAME);
}

/** Adds or replaces a saved roll. Refuses (returns the same state) an empty name, bad notation or a full list. */
export function savePreset(state: AppState, p: { id: string; name: string; notation: string }, now: number): AppState {
  const name = cleanName(p.name);
  const parsed = parseNotation(p.notation);
  if (!name || !parsed.ok) return state;
  const notation = toNotation(parsed.formula);
  const existing = state.presets.find((x) => x.id === p.id);
  if (existing) return { ...state, presets: state.presets.map((x) => (x.id === p.id ? { ...x, name, notation } : x)) };
  if (state.presets.length >= MAX_PRESETS) return state;
  return { ...state, presets: [...state.presets, { id: p.id, name, notation, createdAt: now, lastRolledAt: null }] };
}

export function deletePreset(state: AppState, id: string): AppState {
  return state.presets.some((p) => p.id === id) ? { ...state, presets: state.presets.filter((p) => p.id !== id) } : state;
}

export function clearHistory(state: AppState): AppState {
  return state.rolls.length === 0 ? state : { ...state, rolls: [] };
}

/** Puts a roll back so an undone clear loses nothing. */
export function restoreRolls(state: AppState, rolls: readonly Roll[]): AppState {
  return { ...state, rolls: [...rolls, ...state.rolls].slice(-MAX_ROLLS) };
}
