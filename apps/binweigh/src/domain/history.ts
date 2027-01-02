/** Past discards, grouped for reading. Rows are the stored records, so each keeps its own cost. */
import { newestFirst } from './ledger.ts';
import type { Discard } from './types.ts';

export type DayGroup = Readonly<{ day: string; rows: readonly Discard[] }>;

/** Newest local day first, and newest discard first inside a day. */
export function byLocalDay(list: readonly Discard[]): readonly DayGroup[] {
  const days = [...new Set(list.map((d) => d.day))].sort().reverse();
  return days.map((day) => ({ day, rows: newestFirst(list.filter((d) => d.day === day)) }));
}
