import { NUDGE_KINDS, type AppState, type Counter, type NudgeKind, type Prefs } from './types.ts';

/**
 * Return nudges, as pure planning. Local notifications only; see DESIGN.md "Return nudges".
 * A nudge always points at something true in the user's own counts: a count left running, a goal within reach, or
 * the weekday on which they usually count. At most one a day, at least GAP_DAYS apart, the gap doubling with every
 * nudge that was not followed by a visit; nothing after SILENCE_DAYS without a visit or STREAK_END ignored in a row.
 */
export const GAP_DAYS = 3;
export const SILENCE_DAYS = 21;
export const STREAK_END = 4;
/** A count untouched this long is "left running". */
const OPEN_DAYS = 2;
/** A goal is within reach at this share of it. */
const CLOSE_SHARE = 0.75;
/** A weekday is a habit with this many sessions on it in the last RHYTHM_WEEKS weeks. */
const RHYTHM_MIN = 3;
const RHYTHM_WEEKS = 5;
const DAY = 86_400_000;

export type Line = readonly [title: string, body: string];
export type Lines = Readonly<Record<NudgeKind, readonly Line[]>>;
export type Values = Readonly<Record<string, string>>;

export interface Planned { readonly kind: NudgeKind; readonly line: number; readonly at: number }
/** What was planned and what came of it. Kept apart from the counts and never part of a backup. */
export interface Memory {
  /** The answer to the in-app "Nudge me" offer. Null: not asked yet. */
  readonly answer: 'yes' | 'no' | null;
  readonly shownAt: number | null;
  /** Nudges in a row not followed by opening the app. */
  readonly streak: number;
  /** Last line used per kind, so a line never comes twice in a row. */
  readonly lines: Readonly<Partial<Record<NudgeKind, number>>>;
  readonly planned: readonly Planned[];
}
export const EMPTY_MEMORY: Memory = { answer: null, shownAt: null, streak: 0, lines: {}, planned: [] };

export interface Nudge extends Planned { readonly about: string; readonly title: string; readonly body: string }

/** How the planner turns numbers and days into words (the screen passes the device's formats). */
export interface Say {
  readonly num: (n: number) => string;
  readonly weekday: (ms: number) => string;
}

const ANSWER_MS = DAY;

/** The app was opened: planned nudges whose time has passed were shown; a visit within a day counts as an answer. */
export function arrive(memory: Memory, now: number): Memory {
  const shown = memory.planned.filter((n) => n.at <= now).sort((a, b) => a.at - b.at);
  const last = shown[shown.length - 1];
  if (!last) return memory.planned.length === 0 ? memory : { ...memory, planned: [] };
  const answered = now - last.at <= ANSWER_MS;
  return {
    ...memory,
    shownAt: last.at,
    streak: answered ? 0 : memory.streak + shown.length,
    lines: shown.reduce<Partial<Record<NudgeKind, number>>>((all, n) => ({ ...all, [n.kind]: n.line }), memory.lines),
    planned: [],
  };
}

/** The user touched the nudge settings: an ignored streak is forgiven. */
export function touched(memory: Memory): Memory {
  return memory.streak === 0 ? memory : { ...memory, streak: 0 };
}

/** Local midnight of the day holding `ms`. */
export function startOfDay(ms: number): number {
  const d = new Date(ms);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}
function addDays(dayStart: number, n: number): number {
  const d = new Date(dayStart);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n).getTime();
}
function at(dayStart: number, hour: number): number {
  const d = new Date(dayStart);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), hour).getTime();
}

function lastTap(c: Counter): number | null {
  return c.taps[c.taps.length - 1]?.at ?? c.startedAt;
}

interface Subject { readonly kind: NudgeKind; readonly about: string; readonly values: Values }

function open(state: AppState, day: number, say: Say): Subject[] {
  return state.counters.flatMap((c) => {
    const last = lastTap(c);
    if (c.count === 0 || last === null || day - startOfDay(last) < OPEN_DAYS * DAY) return [];
    if (c.goal !== null && c.count >= c.goal * CLOSE_SHARE) return [];
    return [{ kind: 'open', about: c.id, values: { name: c.name, count: say.num(c.count), day: say.weekday(last) } }];
  });
}

function close(state: AppState, day: number, say: Say): Subject[] {
  return state.counters.flatMap((c) => {
    const last = lastTap(c);
    if (c.goal === null || last === null || c.count >= c.goal || c.count < c.goal * CLOSE_SHARE) return [];
    if (day - startOfDay(last) < DAY) return [];
    return [{ kind: 'close', about: c.id, values: { name: c.name, count: say.num(c.count), goal: say.num(c.goal), left: say.num(c.goal - c.count) } }];
  });
}

/** Weekday habits: counters with RHYTHM_MIN sessions on one weekday in recent weeks, for that weekday only. */
export function rhythms(state: AppState, now: number): { counterId: string; weekday: number; last: number; lastAt: number }[] {
  const since = now - RHYTHM_WEEKS * 7 * DAY;
  const groups = new Map<string, { n: number; last: number; lastAt: number }>();
  for (const s of state.sessions) {
    if (s.endedAt < since || s.endedAt > now) continue;
    const key = `${s.counterId}|${new Date(s.endedAt).getDay()}`;
    const g = groups.get(key);
    if (!g) groups.set(key, { n: 1, last: s.count, lastAt: s.endedAt });
    else groups.set(key, { n: g.n + 1, last: s.endedAt > g.lastAt ? s.count : g.last, lastAt: Math.max(g.lastAt, s.endedAt) });
  }
  return [...groups.entries()]
    .filter(([id, g]) => g.n >= RHYTHM_MIN && state.counters.some((c) => c.id === id.split('|')[0]))
    .map(([key, g]) => ({ counterId: key.split('|')[0] ?? '', weekday: Number(key.split('|')[1]), last: g.last, lastAt: g.lastAt }));
}

function rhythm(state: AppState, day: number, now: number, say: Say): Subject[] {
  const weekday = new Date(day).getDay();
  return rhythms(state, now).flatMap((r) => {
    const c = state.counters.find((x) => x.id === r.counterId);
    if (!c || r.weekday !== weekday) return [];
    return [{ kind: 'rhythm', about: c.id, values: { name: c.name, day: say.weekday(day), last: say.num(r.last) } }];
  });
}

function subjects(state: AppState, prefs: Prefs, day: number, now: number, say: Say): Subject[] {
  const pools: Record<NudgeKind, Subject[]> = {
    rhythm: prefs.nudges.rhythm ? rhythm(state, day, now, say) : [],
    close: prefs.nudges.close ? close(state, day, say) : [],
    open: prefs.nudges.open ? open(state, day, say) : [],
  };
  return [...pools.rhythm, ...pools.close, ...pools.open];
}

function fill([title, body]: Line, values: Values): { title: string; body: string } {
  const put = (text: string) => text.replace(/\{(\w+)\}/g, (_, k: string) => values[k] ?? '');
  return { title: put(title), body: put(body) };
}

export interface PlanInput {
  readonly state: AppState;
  readonly prefs: Prefs;
  readonly memory: Memory;
  readonly now: number;
  readonly lines: Lines;
  readonly say: Say;
}

/** Everything that may come if the app is not opened again, in time order. Each visit throws it away and plans anew. */
export function planNudges({ state, prefs, memory, now, lines, say }: PlanInput): Nudge[] {
  if (memory.answer !== 'yes' || memory.streak >= STREAK_END) return [];
  if (!NUDGE_KINDS.some((k) => prefs.nudges[k])) return [];
  const today = startOfDay(now);
  const shownDay = memory.shownAt === null ? null : startOfDay(Math.min(memory.shownAt, now));
  let gap = GAP_DAYS * 2 ** memory.streak;
  let day = addDays(today, GAP_DAYS);
  if (shownDay !== null && addDays(shownDay, gap) > day) day = addDays(shownDay, gap);
  const used: Partial<Record<NudgeKind, number>> = { ...memory.lines };
  const out: Nudge[] = [];
  const seen = new Set<string>();
  // Look at each day from the earliest allowed one; the first day with something true gets the nudge.
  for (let d = day; d <= addDays(today, SILENCE_DAYS); d = addDays(d, 1)) {
    if (d < day) continue;
    const all = subjects(state, prefs, d, now, say).filter((s) => !seen.has(`${s.kind}|${s.about}`));
    const subject = all[0];
    if (!subject) continue;
    const when = at(d, prefs.nudgeHour);
    if (when <= now || d === shownDay) continue;
    const pool = lines[subject.kind];
    const line = ((used[subject.kind] ?? -1) + 1) % Math.max(1, pool.length);
    used[subject.kind] = line;
    seen.add(`${subject.kind}|${subject.about}`);
    out.push({ kind: subject.kind, about: subject.about, at: when, line, ...fill(pool[line] ?? ['', ''], subject.values) });
    gap *= 2;
    day = addDays(d, gap);
  }
  return out;
}

export function parseMemory(raw: string | null): Memory {
  if (!raw) return EMPTY_MEMORY;
  try {
    const x = JSON.parse(raw) as Record<string, unknown>;
    const answer = x.answer === 'yes' || x.answer === 'no' ? x.answer : null;
    const shownAt = typeof x.shownAt === 'number' && Number.isFinite(x.shownAt) ? x.shownAt : null;
    const streak = typeof x.streak === 'number' && Number.isInteger(x.streak) && x.streak >= 0 ? Math.min(x.streak, 99) : 0;
    const linesRaw = typeof x.lines === 'object' && x.lines !== null ? (x.lines as Record<string, unknown>) : {};
    const lines: Partial<Record<NudgeKind, number>> = {};
    for (const k of NUDGE_KINDS) { const v = linesRaw[k]; if (typeof v === 'number' && Number.isInteger(v) && v >= 0) lines[k] = v; }
    const planned = Array.isArray(x.planned)
      ? x.planned.flatMap((p: unknown) => {
        const o = p as Record<string, unknown>;
        return o && (NUDGE_KINDS as readonly unknown[]).includes(o.kind) && typeof o.at === 'number' && typeof o.line === 'number'
          ? [{ kind: o.kind as NudgeKind, at: o.at, line: o.line }] : [];
      })
      : [];
    return { answer, shownAt, streak, lines, planned };
  } catch {
    // Unreadable memory: ask again later rather than nudge without a yes.
    return EMPTY_MEMORY;
  }
}
