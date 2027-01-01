import { en } from '../i18n/locales/en.ts';
import type { Strings } from '../i18n/types.ts';
import { addDays, atHour, dayOf, daysBetween, weekStart, weekdayOf } from './dates.ts';
import { overdueBeds } from './habits.ts';
import { lotCode, pickNet, unsentLots } from './lots.ts';
import type { Farm, Units } from './types.ts';
import { formatWeight } from './weight.ts';

export type NudgeKind = 'unsent' | 'bed' | 'week';
export const NUDGE_KINDS: readonly NudgeKind[] = ['unsent', 'bed', 'week'];

export interface NudgePrefs {
  readonly unsent: boolean;
  readonly bed: boolean;
  readonly week: boolean;
  /** Hour of the day, 6 to 20. */
  readonly hour: number;
}
/** A note that went out: enough to space the next one and to vary its wording. */
export interface Sent {
  readonly kind: NudgeKind;
  readonly line: number;
  readonly at: number;
}
export interface Planned extends Sent {
  readonly title: string;
  readonly body: string;
}
export interface NudgeLog {
  readonly planned: Planned | null;
  readonly history: readonly Sent[];
  /** Notes delivered in a row without the app being opened soon after. */
  readonly ignored: number;
}
export const EMPTY_LOG: NudgeLog = { planned: null, history: [], ignored: 0 };

export const FIRST_HOUR = 6;
export const LAST_HOUR = 20;
const HISTORY = 12;
const BASE_GAP_DAYS = 2;
/** Ignored notes double the wait, up to this many doublings (16 days). They never switch the notes off. */
const MAX_BACKOFF = 3;
const SILENT_AFTER_DAYS = 21;
const LOOK_AHEAD_DAYS = 14;
const STALE_AFTER_DAYS = 14;
const ANSWERED_WITHIN_MS = 48 * 3_600_000;

/** The English lines with sample values filled in; every language has as many lines per trigger. */
export const LINES: Readonly<Record<NudgeKind, readonly string[]>> = {
  unsent: en.nudgeLines.unsent.map((line) => line('{code}', '{left}')),
  bed: en.nudgeLines.bed.map((line) => line('{bed}', 7, 3, '{last}')),
  week: en.nudgeLines.week.map((line) => line('{total}', '{crop}', '{cropTotal}')),
};

/** The hour notes go out: whatever was saved, never in the quiet hours. */
export const clampHour = (hour: number): number =>
  Number.isFinite(hour)
    ? Math.min(LAST_HOUR, Math.max(FIRST_HOUR, Math.round(hour)))
    : FIRST_HOUR + 1;

interface Input {
  readonly farm: Farm;
  readonly prefs: NudgePrefs;
  readonly now: number;
  /** When the app was last opened. */
  readonly lastOpenAt: number;
  readonly log: NudgeLog;
  readonly units: Units;
  /** The words of the note; English when left out. */
  readonly strings?: Strings;
}
interface Candidate {
  readonly kind: NudgeKind;
  readonly day: string;
  readonly title: string;
  readonly body: (line: number) => string;
}

function nextLine(kind: NudgeKind, history: readonly Sent[]): number {
  const last = [...history].reverse().find((s) => s.kind === kind);
  return last ? (last.line + 1) % LINES[kind].length : 0;
}

function unsentOn(input: Input, first: string): Candidate | null {
  const s = input.strings ?? en;
  // Past two weeks a lot is history: whatever happened to it, a note would only nag.
  const lot = unsentLots(input.farm).find((l) => daysBetween(l.day, first) <= STALE_AFTER_DAYS);
  if (!lot) return null;
  const crop = input.farm.crops.find((c) => c.id === lot.cropId);
  if (!crop) return null;
  // The morning after the harvest at the earliest: the same evening is still packing time.
  const day = lot.day >= first ? addDays(lot.day, 1) : first;
  const code = lotCode(crop.code, lot.day);
  const left = formatWeight(lot.leftG, input.units.weight);
  return {
    kind: 'unsent',
    day,
    title: s.nudgeUnsentTitle(code),
    body: (line) => s.nudgeLines.unsent[line]!(code, left),
  };
}

function bedOn(input: Input, first: string): Candidate | null {
  const s = input.strings ?? en;
  for (let i = 0; i <= LOOK_AHEAD_DAYS; i += 1) {
    const day = addDays(first, i);
    const late = overdueBeds(input.farm, day)[0];
    if (!late) continue;
    const bed = input.farm.beds.find((b) => b.id === late.bedId);
    if (!bed) return null;
    const last = formatWeight(late.lastG, input.units.weight);
    return {
      kind: 'bed',
      day,
      title: s.nudgeBedTitle(bed.name),
      body: (line) => s.nudgeLines.bed[line]!(bed.name, late.days, late.usual, last),
    };
  }
  return null;
}

function weekOn(input: Input, first: string): Candidate | null {
  const day = addDays(first, (8 - weekdayOf(first)) % 7);
  const from = addDays(weekStart(day), -7);
  const crops = new Map<string, number>();
  for (const p of input.farm.picks) {
    if (p.day >= from && daysBetween(from, p.day) < 7)
      crops.set(p.cropId, (crops.get(p.cropId) ?? 0) + pickNet(p));
  }
  const lead = [...crops.entries()].sort((a, b) => b[1] - a[1])[0];
  const crop = lead && input.farm.crops.find((c) => c.id === lead[0]);
  if (!lead || !crop) return null;
  const total = [...crops.values()].reduce((sum, g) => sum + g, 0);
  const s = input.strings ?? en;
  const all = formatWeight(total, input.units.weight);
  const most = formatWeight(lead[1], input.units.weight);
  return {
    kind: 'week',
    day,
    title: s.nudgeWeekTitle,
    body: (line) => s.nudgeLines.week[line]!(all, crop.name, most),
  };
}

/**
 * The one note to schedule, or null. It is always about something in the log as it stands, so it is planned
 * again after every change and whenever the app opens.
 */
export function planNudge(input: Input): Planned | null {
  const { prefs, now, lastOpenAt, log } = input;
  const hour = clampHour(prefs.hour);
  const today = dayOf(now);
  let first = atHour(today, hour) > now ? today : addDays(today, 1);
  const last = log.history.at(-1);
  if (last) {
    const spaced = addDays(dayOf(last.at), BASE_GAP_DAYS * 2 ** Math.min(MAX_BACKOFF, log.ignored));
    if (spaced > first) first = spaced;
  }
  const order: readonly (Candidate | null)[] = [
    prefs.unsent ? unsentOn(input, first) : null,
    prefs.bed ? bedOn(input, first) : null,
    prefs.week ? weekOn(input, first) : null,
  ];
  // The earliest wins; on the same day the order above decides.
  const pick = order.reduce<Candidate | null>(
    (best, c) => (c && (!best || c.day < best.day) ? c : best),
    null,
  );
  if (!pick) return null;
  const at = atHour(pick.day, hour);
  if (at > lastOpenAt + SILENT_AFTER_DAYS * 86_400_000) return null;
  const line = nextLine(pick.kind, log.history);
  return {
    kind: pick.kind,
    line,
    at,
    title: pick.title,
    body: pick.body(line),
  };
}

/**
 * Brings the log up to date. A planned note whose time has passed was delivered and counts as ignored until the
 * app is opened soon after one. An opening days later takes one off the count. `held`: it fell due over the open app, was not shown and is forgotten.
 */
export function settleNudges(
  log: NudgeLog,
  now: number,
  { opened, held }: { opened: boolean; held: boolean },
): NudgeLog {
  let next = log;
  if (log.planned && log.planned.at <= now) {
    const { kind, line, at } = log.planned;
    next = held
      ? { ...log, planned: null }
      : {
          planned: null,
          history: [...log.history, { kind, line, at }].slice(-HISTORY),
          ignored: log.ignored + 1,
        };
  }
  const last = next.history.at(-1);
  if (opened && last && next.ignored > 0) {
    // Opened soon after a note: it worked. Opened later: not because of the note, but the grower is back, so the
    // wait eases one step instead of staying stuck at its longest.
    const answered = now - last.at <= ANSWERED_WITHIN_MS;
    next = { ...next, ignored: answered ? 0 : next.ignored - 1 };
  }
  return next;
}

/** Turning a note on in Settings is asking for notes: any back-off from earlier silence is forgotten. */
export const wakeNudges = (log: NudgeLog): NudgeLog => ({ ...log, ignored: 0 });
