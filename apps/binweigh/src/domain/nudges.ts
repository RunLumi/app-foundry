/**
 * Pure nudge scheduler. It plans at most one local notification from the ledger as it is now; the
 * app plans again after every change, which cancels a nudge that is no longer true.
 */
import { addDays, dayKey, diffDays, previousWeek, weekdayOf, weekRange } from './days.ts';
import { byReason, discardsIn, totals } from './ledger.ts';
import { formatMoney } from './money.ts';
import { pickLine, type LineContext } from './nudgeLines.ts';
import { TRIGGERS } from './settings.ts';
import type { Discard, Ledger, Trigger } from './types.ts';
import { formatWeight } from './units.ts';

export type Nudge = Readonly<{ at: number; trigger: Trigger; line: string }>;
export type Delivered = Nudge & Readonly<{ opened: boolean }>;
export type NudgeMemory = Readonly<{
  delivered: readonly Delivered[];
  waiting: Nudge | null;
  lastVisit: number | null;
}>;

export const EMPTY_MEMORY: NudgeMemory = { delivered: [], waiting: null, lastVisit: null };

const KEPT = 30;
const SILENCE_DAYS = 21;
const MIN_GAP_DAYS = 2;
const OPEN_WINDOW_MS = 24 * 3_600_000;
const HEAVY_FACTOR = 1.3;

const dayOf = (ms: number): string => dayKey(new Date(ms));

/** Moves a nudge whose time has passed into history. Returns the same object when nothing changed. */
export function settle(memory: NudgeMemory, now: number): NudgeMemory {
  const { waiting, delivered } = memory;
  if (!waiting || waiting.at > now) return memory;
  return {
    ...memory,
    waiting: null,
    delivered: [...delivered, { ...waiting, opened: false }].slice(-KEPT),
  };
}

/** The app is in front. A nudge delivered in the last day counts as opened. */
export function visit(memory: NudgeMemory, now: number): NudgeMemory {
  const settled = settle(memory, now);
  const delivered = settled.delivered.map((d) =>
    !d.opened && now >= d.at && now - d.at <= OPEN_WINDOW_MS ? { ...d, opened: true } : d,
  );
  return { ...settled, delivered, lastVisit: now };
}

export const remember = (memory: NudgeMemory, waiting: Nudge | null): NudgeMemory => ({
  ...memory,
  waiting,
});

function ignoredRun(delivered: readonly Delivered[]): number {
  let run = 0;
  for (let i = delivered.length - 1; i >= 0 && !delivered[i]?.opened; i -= 1) run += 1;
  return run;
}

/** Preferred hour, else the hour after the usual logging time, kept inside the day. */
function hourFor(ledger: Ledger): number {
  if (ledger.settings.nudgeHour !== null) return ledger.settings.nudgeHour;
  const hours = ledger.discards.map((d) => new Date(d.at).getHours()).sort((a, b) => a - b);
  const usual = hours[Math.floor(hours.length / 2)] ?? 14;
  return Math.min(19, Math.max(9, usual + 1));
}

function isHeavy(ledger: Ledger, day: string): boolean {
  const gramsOn = (key: string): number =>
    totals(ledger.discards.filter((d) => d.day === key)).grams;
  const before = [1, 2, 3, 4, 5, 6, 7].map((n) => gramsOn(addDays(day, -n))).filter((g) => g > 0);
  if (before.length < 3) return false;
  const average = before.reduce((a, b) => a + b, 0) / before.length;
  return gramsOn(day) > average * HEAVY_FACTOR;
}

/** The last complete week: the one before the week that holds `day`. */
const recapWeek = (ledger: Ledger, day: string): readonly Discard[] =>
  discardsIn(ledger.discards, previousWeek(weekRange(day, ledger.settings.weekStart)));

/** The most discards of any one item in the week that holds `day`. */
function repeats(ledger: Ledger, day: string): number {
  const week = discardsIn(ledger.discards, weekRange(day, ledger.settings.weekStart));
  return Math.max(0, ...week.map((d) => week.filter((o) => o.itemId === d.itemId).length));
}

function context(ledger: Ledger, day: string): LineContext {
  const { currency, unit } = ledger.settings;
  const week = recapWeek(ledger, day);
  const sum = totals(week);
  // A cost that leaves out unpriced discards would understate the week, so weight is told then.
  const priced = sum.unpriced === 0 && sum.costMinor > 0;
  const biggest = [...byReason(week)].sort((a, b) =>
    priced ? b.costMinor - a.costMinor || b.grams - a.grams : b.grams - a.grams,
  )[0];
  const before = ledger.discards.filter((d) => d.day === addDays(day, -1));
  return {
    count: repeats(ledger, day),
    reason: biggest?.reason ?? 'trim',
    amount: priced ? formatMoney(sum.costMinor, currency) : formatWeight(sum.grams, unit),
    weight: formatWeight(totals(before).grams, unit),
  };
}

type Spot = Readonly<{ day: string; offset: number; today: string }>;

function onceThisWeek(ledger: Ledger, memory: NudgeMemory, trigger: Trigger, day: string): boolean {
  const week = weekRange(day, ledger.settings.weekStart);
  return !memory.delivered.some(
    (d) => d.trigger === trigger && dayOf(d.at) >= week.start && dayOf(d.at) <= week.end,
  );
}

const TRUE_ON: Readonly<Record<Trigger, (l: Ledger, m: NudgeMemory, s: Spot) => boolean>> = {
  recap: (l, m, { day }) =>
    weekdayOf(day) === 0 && recapWeek(l, day).length > 0 && onceThisWeek(l, m, 'recap', day),
  heavy: (l, _m, { day, offset }) => offset <= 1 && isHeavy(l, addDays(day, -1)),
  repeat: (l, m, { day }) => repeats(l, day) >= 3 && onceThisWeek(l, m, 'repeat', day),
  quiet: (l, _m, { day, offset }) =>
    offset <= 1 &&
    [1, 2, 3].every((n) => l.discards.some((d) => d.day === addDays(day, -n))) &&
    !l.discards.some((d) => d.day === day),
};

export type PlanInput = Readonly<{ ledger: Ledger; memory: NudgeMemory; now: Date }>;

function farEnough(memory: NudgeMemory, day: string): boolean {
  const last = memory.delivered.at(-1);
  if (!last) return true;
  const gap = ignoredRun(memory.delivered) >= 2 ? MIN_GAP_DAYS * 2 : MIN_GAP_DAYS;
  return diffDays(dayOf(last.at), day) >= gap;
}

/** The soonest true nudge within a week, or null. */
export function planNudge({ ledger, memory, now }: PlanInput): Nudge | null {
  const { settings, discards } = ledger;
  if (!settings.reminders || discards.length === 0) return null;
  const today = dayKey(now);
  const lastVisit = memory.lastVisit ?? now.getTime();
  const hour = hourFor(ledger);
  for (let offset = 0; offset < 7; offset += 1) {
    const day = addDays(today, offset);
    const [y = 0, m = 1, d = 1] = day.split('-').map(Number);
    const at = new Date(y, m - 1, d, hour).getTime();
    if (at <= now.getTime() || !farEnough(memory, day)) continue;
    if (diffDays(dayOf(lastVisit), day) > SILENCE_DAYS) return null;
    const spot = { day, offset, today };
    const trigger = TRIGGERS.find((t) => settings.kinds[t] && TRUE_ON[t](ledger, memory, spot));
    if (trigger)
      return { at, trigger, line: pickLine(trigger, context(ledger, day), memory.delivered) };
  }
  return null;
}
