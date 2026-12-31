import { addDays, daysBetween } from './dates.ts';

/** Harvest day choices: today and the six days before it, newest first, then the chosen day if it is older. Never a future day. */
export function harvestDays(today: string, chosen: string, back = 6): readonly string[] {
  const days = Array.from({ length: back + 1 }, (_, i) => addDays(today, -i));
  if (!days.includes(chosen) && daysBetween(today, chosen) <= 0) days.push(chosen);
  return days;
}
