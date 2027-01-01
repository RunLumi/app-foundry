import {
  COLOR_IDS,
  MAX_COUNT,
  MAX_COUNTERS,
  MAX_GOAL,
  MAX_NAME,
  MAX_SESSIONS,
  MAX_TAPS,
  type AppState,
  type ColorId,
  type Counter,
  type Session,
  type Step,
} from './types.ts';

/** Every change returns a new state; nothing is changed in place. A refused change returns the same object. */

export function cleanName(raw: string): string {
  return [...raw].map((ch) => ((ch.codePointAt(0) ?? 0) < 32 || ch === '\u007F' ? ' ' : ch)).join('').replace(/\s+/g, ' ').trim().slice(0, MAX_NAME);
}

/** "Counter 3": the lowest number not used by a counter called "<base> n". */
export function nextName(state: AppState, base: string): string {
  const used = new Set(state.counters.map((c) => c.name));
  for (let n = 1; ; n += 1) {
    const name = `${base} ${n}`;
    if (!used.has(name)) return name;
  }
}

export function findCounter(state: AppState, id: string): Counter | undefined {
  return state.counters.find((c) => c.id === id);
}

function replaceCounter(state: AppState, next: Counter): AppState {
  return { ...state, counters: state.counters.map((c) => (c.id === next.id ? next : c)) };
}

export function addCounter(state: AppState, id: string, name: string, now: number): AppState {
  if (state.counters.length >= MAX_COUNTERS || findCounter(state, id)) return state;
  const color: ColorId = COLOR_IDS[state.counters.length % COLOR_IDS.length] ?? 'brass';
  const counter: Counter = { id, name: cleanName(name) || 'Counter', color, step: 1, goal: null, count: 0, startedAt: null, taps: [], createdAt: now };
  return { ...state, counters: [...state.counters, counter] };
}

/** Adds `direction` × step. The count stays within 0…MAX_COUNT; a change that would leave it is refused. */
export function bump(state: AppState, id: string, direction: 1 | -1, now: number): AppState {
  const c = findCounter(state, id);
  if (!c) return state;
  const delta = direction * c.step;
  const count = c.count + delta;
  if (count < 0 || count > MAX_COUNT) return state;
  const taps = c.taps.length >= MAX_TAPS ? [...c.taps.slice(c.taps.length - MAX_TAPS + 1), { at: now, delta }] : [...c.taps, { at: now, delta }];
  return replaceCounter(state, { ...c, count, taps, startedAt: c.startedAt ?? now });
}

/** Whether undo has a tap to take back in this session. */
export function canUndo(c: Counter): boolean {
  return c.taps.length > 0;
}

/** Takes back the last tap of the running session. */
export function undo(state: AppState, id: string): AppState {
  const c = findCounter(state, id);
  const last = c?.taps[c.taps.length - 1];
  if (!c || !last) return state;
  const count = c.count - last.delta;
  if (count < 0 || count > MAX_COUNT) return state;
  const taps = c.taps.slice(0, -1);
  return replaceCounter(state, { ...c, count, taps, startedAt: taps.length === 0 && count === 0 ? null : c.startedAt });
}

/**
 * Ends the running session: files it in history (when anything was counted) and sets the count to 0.
 * Returns the new state and the filed session (null when the session was empty), so the caller can offer undo.
 */
export function reset(state: AppState, id: string, sessionId: string, now: number): { state: AppState; session: Session | null } {
  const c = findCounter(state, id);
  if (!c || (c.count === 0 && c.taps.length === 0)) return { state, session: null };
  const session: Session = {
    id: sessionId,
    counterId: c.id,
    count: c.count,
    startedAt: c.startedAt ?? c.taps[0]?.at ?? now,
    endedAt: now,
    taps: c.taps.length,
  };
  const mine = state.sessions.filter((s) => s.counterId === c.id);
  const drop = mine.length >= MAX_SESSIONS ? new Set(mine.slice(0, mine.length - MAX_SESSIONS + 1).map((s) => s.id)) : null;
  const sessions = [...(drop ? state.sessions.filter((s) => !drop.has(s.id)) : state.sessions), session];
  const cleared: Counter = { ...c, count: 0, taps: [], startedAt: null };
  return { state: { ...replaceCounter(state, cleared), sessions }, session };
}

/**
 * Undoes a reset: puts the filed session back on the counter and removes it from history. Refused if the counter
 * has been counted since (its running session is no longer empty) or either is gone. Taps are not restored.
 */
export function undoReset(state: AppState, session: Session): AppState {
  const c = findCounter(state, session.counterId);
  if (!c || c.count !== 0 || c.taps.length !== 0 || !state.sessions.some((s) => s.id === session.id)) return state;
  const restored: Counter = { ...c, count: session.count, startedAt: session.startedAt, taps: [] };
  return { ...replaceCounter(state, restored), sessions: state.sessions.filter((s) => s.id !== session.id) };
}

export interface CounterEdit {
  readonly name: string;
  readonly color: ColorId;
  readonly step: Step;
  readonly goal: number | null;
}

/** Applies an edit. A blank name keeps the old one; a goal outside 1…MAX_GOAL becomes no goal. */
export function editCounter(state: AppState, id: string, edit: CounterEdit): AppState {
  const c = findCounter(state, id);
  if (!c) return state;
  const name = cleanName(edit.name) || c.name;
  const goal = edit.goal !== null && Number.isInteger(edit.goal) && edit.goal >= 1 && edit.goal <= MAX_GOAL ? edit.goal : null;
  return replaceCounter(state, { ...c, name, color: edit.color, step: edit.step, goal });
}

/** Deletes a counter and its history. The screen asks first. */
export function deleteCounter(state: AppState, id: string): AppState {
  if (!findCounter(state, id)) return state;
  return {
    ...state,
    counters: state.counters.filter((c) => c.id !== id),
    sessions: state.sessions.filter((s) => s.counterId !== id),
  };
}

/** Sessions of one counter, newest first. */
export function sessionsOf(state: AppState, id: string): Session[] {
  return state.sessions.filter((s) => s.counterId === id).sort((a, b) => b.endedAt - a.endedAt);
}

/** 0…1 towards the goal; null when there is no goal. */
export function goalProgress(c: Counter): number | null {
  if (c.goal === null) return null;
  return Math.min(1, c.count / c.goal);
}

export function goalReached(c: Counter): boolean {
  return c.goal !== null && c.count >= c.goal;
}

/** True exactly when this bump crossed the goal (for one success haptic). */
export function crossedGoal(before: Counter | undefined, after: Counter | undefined): boolean {
  return !!before && !!after && after.goal !== null && before.count < after.goal && after.count >= after.goal;
}
