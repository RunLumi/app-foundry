import { natural, prettyNotation } from './dice.ts';
import { NUDGE_KINDS, type AppState, type NudgeKind, type Prefs, type Roll } from './types.ts';

/**
 * Return nudges, as pure planning. Local notifications only; see DESIGN.md "Return nudges".
 * A nudge always points at something true in the user's own rolls: the weekday they usually sit down to play, a
 * natural 20 from their last sitting, or a saved roll they made and never rolled. At most one a day, at least GAP_DAYS apart, the gap doubling with every
 * nudge that was not followed by a visit; nothing after SILENCE_DAYS without a visit or STREAK_END ignored in a row.
 */
export const GAP_DAYS = 3;
export const SILENCE_DAYS = 21;
export const STREAK_END = 4;
/** A recap comes at least this many days after the sitting it is about. */
const RECAP_DAYS = 2;
/** A weekday is a habit with sittings on it in this many of the last RHYTHM_WEEKS weeks. */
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

/** Rolls closer together than this belong to one sitting. */
const SITTING_GAP = 3 * 60 * 60 * 1000;
/** A saved roll never rolled is worth a word once it is this old. */
const PRESET_DAYS = 2;

interface Subject { readonly kind: NudgeKind; readonly about: string; readonly values: Values }

/** Sittings: runs of rolls with no gap longer than SITTING_GAP, oldest first. */
export function sittings(rolls: readonly Roll[]): Roll[][] {
  const out: Roll[][] = [];
  for (const r of rolls) {
    const cur = out[out.length - 1];
    const last = cur?.[cur.length - 1];
    if (cur && last && r.at - last.at <= SITTING_GAP) cur.push(r);
    else out.push([r]);
  }
  return out;
}

/** Weekdays on which the user sat down to roll in at least RHYTHM_MIN of the last RHYTHM_WEEKS weeks. */
export function rhythms(state: AppState, now: number): { weekday: number; sittings: number }[] {
  const since = now - RHYTHM_WEEKS * 7 * DAY;
  const days = new Map<number, Set<number>>();
  for (const s of sittings(state.rolls)) {
    const first = s[0];
    if (!first || first.at < since || first.at > now) continue;
    const weekday = new Date(first.at).getDay();
    const set = days.get(weekday) ?? new Set<number>();
    set.add(startOfDay(first.at));
    days.set(weekday, set);
  }
  return [...days.entries()].filter(([, d]) => d.size >= RHYTHM_MIN).map(([weekday, d]) => ({ weekday, sittings: d.size }));
}

function rhythm(state: AppState, day: number, now: number, say: Say): Subject[] {
  const weekday = new Date(day).getDay();
  return rhythms(state, now).filter((r) => r.weekday === weekday).map((r) => ({ kind: 'rhythm' as const, about: `w${weekday}`, values: { day: say.weekday(day), count: say.num(r.sittings) } }));
}

/** The last sitting, when it had a natural 20 in it, a few days on: the dice remember. */
function recap(state: AppState, day: number, say: Say): Subject[] {
  const all = sittings(state.rolls);
  const last = all[all.length - 1];
  const first = last?.[0];
  if (!last || !first) return [];
  const end = last[last.length - 1]?.at ?? first.at;
  if (day - startOfDay(end) < RECAP_DAYS * DAY) return [];
  const crits = last.filter((r) => natural(r.groups) === 'crit').length;
  if (crits === 0) return [];
  const best = Math.max(...last.map((r) => r.total));
  return [{ kind: 'recap', about: `s${first.at}`, values: { day: say.weekday(first.at), crits: say.num(crits), rolls: say.num(last.length), best: say.num(best) } }];
}

/** A saved roll that was made and never rolled. */
function preset(state: AppState, day: number): Subject[] {
  return state.presets
    .filter((p) => p.lastRolledAt === null && day - startOfDay(p.createdAt) >= PRESET_DAYS * DAY)
    .map((p) => ({ kind: 'preset' as const, about: p.id, values: { name: p.name, dice: prettyNotation(p.notation) } }));
}

function subjects(state: AppState, prefs: Prefs, day: number, now: number, say: Say): Subject[] {
  return [
    ...(prefs.nudges.rhythm ? rhythm(state, day, now, say) : []),
    ...(prefs.nudges.recap ? recap(state, day, say) : []),
    ...(prefs.nudges.preset ? preset(state, day) : []),
  ];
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
