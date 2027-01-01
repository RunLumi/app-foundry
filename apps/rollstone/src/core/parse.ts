import { parseNotation, toNotation, totalOf } from './dice.ts';
import {
  DEFAULT_PREFS,
  EMPTY_STATE,
  MAX_FLAT,
  MAX_NAME,
  MAX_PRESETS,
  MAX_ROLLS,
  MAX_SIDES,
  MIN_SIDES,
  NUDGE_HOURS,
  NUDGE_KINDS,
  type AppState,
  type Keep,
  type NudgeHour,
  type NudgeKind,
  type Prefs,
  type Preset,
  type Roll,
  type RolledGroup,
} from './types.ts';

/**
 * Reads the saved state. `ok` is false when the text exists but cannot be trusted as a whole; the caller then keeps
 * the raw text aside and never writes over it. Single bad records inside an otherwise sound file are dropped, and
 * `dropped` says how many, so nothing is lost silently.
 */
export interface ParsedState {
  readonly state: AppState;
  readonly ok: boolean;
  readonly dropped: number;
}

type Obj = Record<string, unknown>;
const isObj = (x: unknown): x is Obj => typeof x === 'object' && x !== null && !Array.isArray(x);
const isTime = (x: unknown): x is number => typeof x === 'number' && Number.isInteger(x) && x > 0 && x < 8.64e15;
const isId = (x: unknown): x is string => typeof x === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(x);
const isInt = (x: unknown): x is number => typeof x === 'number' && Number.isInteger(x);

/** Canonical notation, or null when the text is not a formula. */
function notationOf(x: unknown): string | null {
  if (typeof x !== 'string') return null;
  const p = parseNotation(x);
  return p.ok ? toNotation(p.formula) : null;
}

function parseKeep(x: unknown, count: number): Keep | null | undefined {
  if (x === null) return null;
  if (!isObj(x) || typeof x.high !== 'boolean' || !isInt(x.n) || x.n < 1 || x.n >= count) return undefined;
  return { high: x.high, n: x.n };
}

function parseGroup(x: unknown): RolledGroup | null {
  if (!isObj(x) || (x.sign !== 1 && x.sign !== -1) || !isInt(x.sides) || x.sides < MIN_SIDES || x.sides > MAX_SIDES) return null;
  if (!Array.isArray(x.faces) || !Array.isArray(x.kept) || x.faces.length === 0 || x.faces.length !== x.kept.length) return null;
  const sides = x.sides;
  if (!x.faces.every((v) => isInt(v) && v >= 1 && v <= sides) || !x.kept.every((k) => typeof k === 'boolean')) return null;
  const keep = parseKeep(x.keep, x.faces.length);
  if (keep === undefined) return null;
  const faces = x.faces as number[];
  const kept = x.kept as boolean[];
  if (kept.filter(Boolean).length !== (keep === null ? faces.length : keep.n)) return null;
  return { sign: x.sign, sides, keep, faces, kept };
}

function parseRoll(x: unknown): Roll | null {
  if (!isObj(x) || !isId(x.id) || !isTime(x.at) || !Array.isArray(x.groups) || !isInt(x.flat) || Math.abs(x.flat) > MAX_FLAT * 12) return null;
  const notation = notationOf(x.notation);
  if (notation === null) return null;
  const groups = x.groups.map(parseGroup);
  if (groups.length === 0 || groups.some((g) => g === null)) return null;
  const sound = groups as RolledGroup[];
  const total = totalOf(sound, x.flat);
  // A total that does not match its own dice is not a roll we made.
  if (x.total !== total) return null;
  const label = typeof x.label === 'string' && x.label.trim() ? x.label.trim().slice(0, MAX_NAME) : null;
  return { id: x.id, at: x.at, notation, label, groups: sound, flat: x.flat, total };
}

function parsePreset(x: unknown): Preset | null {
  if (!isObj(x) || !isId(x.id) || typeof x.name !== 'string' || !isTime(x.createdAt)) return null;
  const name = x.name.replace(/\s+/g, ' ').trim().slice(0, MAX_NAME);
  const notation = notationOf(x.notation);
  if (!name || notation === null) return null;
  return { id: x.id, name, notation, createdAt: x.createdAt, lastRolledAt: isTime(x.lastRolledAt) ? x.lastRolledAt : null };
}

function parsePrefs(x: unknown): Prefs {
  if (!isObj(x)) return DEFAULT_PREFS;
  const n = isObj(x.nudges) ? x.nudges : {};
  const nudges = Object.fromEntries(
    NUDGE_KINDS.map((k) => [k, typeof n[k] === 'boolean' ? n[k] : DEFAULT_PREFS.nudges[k]]),
  ) as Record<NudgeKind, boolean>;
  const nudgeHour: NudgeHour = (NUDGE_HOURS as readonly unknown[]).includes(x.nudgeHour) ? (x.nudgeHour as NudgeHour) : DEFAULT_PREFS.nudgeHour;
  return { haptics: typeof x.haptics === 'boolean' ? x.haptics : DEFAULT_PREFS.haptics, nudges, nudgeHour };
}

export function parseState(raw: string | null): ParsedState {
  if (raw === null) return { state: EMPTY_STATE, ok: true, dropped: 0 };
  let x: unknown;
  try {
    x = JSON.parse(raw);
  } catch {
    return { state: EMPTY_STATE, ok: false, dropped: 0 };
  }
  if (!isObj(x) || x.v !== 1 || !Array.isArray(x.presets) || !Array.isArray(x.rolls)) return { state: EMPTY_STATE, ok: false, dropped: 0 };
  const presetIds = new Set<string>();
  const presets: Preset[] = [];
  for (const item of x.presets.slice(0, MAX_PRESETS)) {
    const p = parsePreset(item);
    if (p && !presetIds.has(p.id)) { presetIds.add(p.id); presets.push(p); }
  }
  const rollIds = new Set<string>();
  const rolls: Roll[] = [];
  for (const item of x.rolls.slice(-MAX_ROLLS)) {
    const r = parseRoll(item);
    if (r && !rollIds.has(r.id)) { rollIds.add(r.id); rolls.push(r); }
  }
  rolls.sort((a, b) => a.at - b.at);
  const tray = x.tray === '' ? '' : notationOf(x.tray) ?? EMPTY_STATE.tray;
  const dropped = Math.min(x.presets.length, MAX_PRESETS) - presets.length + (Math.min(x.rolls.length, MAX_ROLLS) - rolls.length);
  return { state: { tray, presets, rolls, prefs: parsePrefs(x.prefs) }, ok: true, dropped };
}

export function serialize(state: AppState): string {
  return JSON.stringify({ v: 1, tray: state.tray, presets: state.presets, rolls: state.rolls, prefs: state.prefs });
}
