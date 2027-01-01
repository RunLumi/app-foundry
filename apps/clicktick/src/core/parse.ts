import {
  COLOR_IDS,
  DEFAULT_PREFS,
  EMPTY_STATE,
  MAX_COUNT,
  MAX_COUNTERS,
  MAX_GOAL,
  MAX_NAME,
  MAX_SESSIONS,
  MAX_TAPS,
  NUDGE_HOURS,
  NUDGE_KINDS,
  STEPS,
  type AppState,
  type ColorId,
  type Counter,
  type NudgeHour,
  type NudgeKind,
  type Prefs,
  type Session,
  type Step,
  type Tap,
} from './types.ts';

/**
 * Reads the saved state. `ok` is false when the text exists but cannot be trusted as a whole; the caller then keeps
 * the raw text aside and never writes over it. Single bad records inside an otherwise sound file are dropped, and
 * `dropped` says how many, so nothing is lost silently.
 */
export interface Parsed {
  readonly state: AppState;
  readonly ok: boolean;
  readonly dropped: number;
}

type Obj = Record<string, unknown>;
const isObj = (x: unknown): x is Obj => typeof x === 'object' && x !== null && !Array.isArray(x);
const isTime = (x: unknown): x is number => typeof x === 'number' && Number.isInteger(x) && x > 0 && x < 8.64e15;
const isId = (x: unknown): x is string => typeof x === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(x);
const isCount = (x: unknown): x is number => typeof x === 'number' && Number.isInteger(x) && x >= 0 && x <= MAX_COUNT;

function parseTap(x: unknown): Tap | null {
  if (!isObj(x) || !isTime(x.at) || typeof x.delta !== 'number' || !Number.isInteger(x.delta)) return null;
  if (x.delta === 0 || Math.abs(x.delta) > 10) return null;
  return { at: x.at, delta: x.delta };
}

function parseCounter(x: unknown): Counter | null {
  if (!isObj(x) || !isId(x.id) || typeof x.name !== 'string' || !isCount(x.count) || !isTime(x.createdAt)) return null;
  const name = x.name.trim().slice(0, MAX_NAME);
  if (!name) return null;
  const color: ColorId = (COLOR_IDS as readonly unknown[]).includes(x.color) ? (x.color as ColorId) : 'brass';
  const step: Step = (STEPS as readonly unknown[]).includes(x.step) ? (x.step as Step) : 1;
  const goal = typeof x.goal === 'number' && Number.isInteger(x.goal) && x.goal >= 1 && x.goal <= MAX_GOAL ? x.goal : null;
  const taps = Array.isArray(x.taps) ? x.taps.map(parseTap).filter((t): t is Tap => t !== null).slice(-MAX_TAPS) : [];
  const startedAt = isTime(x.startedAt) ? x.startedAt : null;
  return { id: x.id, name, color, step, goal, count: x.count, startedAt, taps, createdAt: x.createdAt };
}

function parseSession(x: unknown): Session | null {
  if (!isObj(x) || !isId(x.id) || !isId(x.counterId) || !isCount(x.count) || !isTime(x.startedAt) || !isTime(x.endedAt)) return null;
  if (x.endedAt < x.startedAt) return null;
  const taps = typeof x.taps === 'number' && Number.isInteger(x.taps) && x.taps >= 0 ? x.taps : 0;
  return { id: x.id, counterId: x.counterId, count: x.count, startedAt: x.startedAt, endedAt: x.endedAt, taps };
}

function parsePrefs(x: unknown): Prefs {
  if (!isObj(x)) return DEFAULT_PREFS;
  const n = isObj(x.nudges) ? x.nudges : {};
  const nudges = Object.fromEntries(
    NUDGE_KINDS.map((k) => [k, typeof n[k] === 'boolean' ? n[k] : DEFAULT_PREFS.nudges[k]]),
  ) as Record<NudgeKind, boolean>;
  const nudgeHour: NudgeHour = (NUDGE_HOURS as readonly unknown[]).includes(x.nudgeHour) ? (x.nudgeHour as NudgeHour) : DEFAULT_PREFS.nudgeHour;
  return {
    haptics: typeof x.haptics === 'boolean' ? x.haptics : DEFAULT_PREFS.haptics,
    keepAwake: typeof x.keepAwake === 'boolean' ? x.keepAwake : DEFAULT_PREFS.keepAwake,
    nudges,
    nudgeHour,
  };
}

export function parseState(raw: string | null): Parsed {
  if (raw === null) return { state: EMPTY_STATE, ok: true, dropped: 0 };
  let x: unknown;
  try {
    x = JSON.parse(raw);
  } catch {
    return { state: EMPTY_STATE, ok: false, dropped: 0 };
  }
  if (!isObj(x) || x.v !== 1 || !Array.isArray(x.counters) || !Array.isArray(x.sessions)) return { state: EMPTY_STATE, ok: false, dropped: 0 };
  const seen = new Set<string>();
  const counters: Counter[] = [];
  for (const item of x.counters.slice(0, MAX_COUNTERS)) {
    const c = parseCounter(item);
    if (c && !seen.has(c.id)) { seen.add(c.id); counters.push(c); }
  }
  const sessionIds = new Set<string>();
  const sessions: Session[] = [];
  for (const item of x.sessions) {
    const s = parseSession(item);
    if (s && seen.has(s.counterId) && !sessionIds.has(s.id)) { sessionIds.add(s.id); sessions.push(s); }
  }
  // Keep at most MAX_SESSIONS per counter, newest kept.
  const perCounter = new Map<string, number>();
  const kept: Session[] = [];
  for (let i = sessions.length - 1; i >= 0; i -= 1) {
    const s = sessions[i];
    if (!s) continue;
    const n = perCounter.get(s.counterId) ?? 0;
    if (n < MAX_SESSIONS) { perCounter.set(s.counterId, n + 1); kept.unshift(s); }
  }
  const dropped = x.counters.length - counters.length + (x.sessions.length - kept.length);
  return { state: { counters, sessions: kept, prefs: parsePrefs(x.prefs) }, ok: true, dropped };
}

export function serialize(state: AppState): string {
  return JSON.stringify({ v: 1, counters: state.counters, sessions: state.sessions, prefs: state.prefs });
}
