import { addDays, daysBetween } from './dates.ts';

/** Harvest day choices: today and the six days before it, newest first, then the chosen day if it is older. Never a future day. */
export function harvestDays(today: string, chosen: string, back = 6): readonly string[] {
  const days = Array.from({ length: back + 1 }, (_, i) => addDays(today, -i));
  if (!days.includes(chosen) && daysBetween(today, chosen) <= 0) days.push(chosen);
  return days;
}

/**
 * Harvest day choices on one page. Page 0 is today and the six days before it (as harvestDays). Page n is the seven
 * days n weeks further back, newest first. The chosen day is appended only if it is older than the page, so a newer
 * choice (usually today) is not tacked onto the end of an older week. Negative, fractional or non-numeric pages count
 * as 0. Never a future day.
 */
export function harvestWeek(today: string, chosen: string, weeksBack: number): readonly string[] {
  const page = Number.isFinite(weeksBack) ? Math.max(0, Math.floor(weeksBack)) : 0;
  if (page === 0) return harvestDays(today, chosen);
  const first = addDays(today, -7 * page);
  const days = Array.from({ length: 7 }, (_, i) => addDays(first, -i));
  const oldest = days[days.length - 1] ?? first;
  if (!days.includes(chosen) && daysBetween(oldest, chosen) < 0) days.push(chosen);
  return days;
}

/** Which harvest page a day lives on: 0 for today and the six days before it, 1 for the week before, and so on. Future days are 0. */
export function weekOf(today: string, day: string): number {
  const ago = daysBetween(day, today);
  if (ago <= 6) return 0;
  return Math.floor((ago - 7) / 7) + 1;
}
