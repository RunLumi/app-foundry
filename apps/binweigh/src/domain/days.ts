/**
 * Local calendar day keys (YYYY-MM-DD). The arithmetic runs on UTC dates built from the key, so a
 * clock change never adds or loses a day.
 */
import type { WeekStart } from './types.ts';

export type Range = Readonly<{ start: string; end: string }>;

const DAY_MS = 86_400_000;
const pad = (n: number): string => String(n).padStart(2, '0');

export const dayKey = (date: Date): string =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/** The local calendar day of an instant in epoch milliseconds. */
export const dayKeyAt = (instant: number): string => dayKey(new Date(instant));

const utc = (key: string): number => {
  const [y = 0, m = 1, d = 1] = key.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
};
const fromUtc = (ms: number): string => new Date(ms).toISOString().slice(0, 10);

export function isDayKey(value: unknown): value is string {
  return (
    typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && fromUtcSafe(value) === value
  );
}
function fromUtcSafe(key: string): string | null {
  const ms = utc(key);
  return Number.isFinite(ms) ? fromUtc(ms) : null;
}

export const addDays = (key: string, count: number): string => fromUtc(utc(key) + count * DAY_MS);
export const diffDays = (from: string, to: string): number => (utc(to) - utc(from)) / DAY_MS;
/** 0 is Sunday. */
export const weekdayOf = (key: string): number => new Date(utc(key)).getUTCDay();

export function weekRange(key: string, weekStart: WeekStart): Range {
  const first = weekStart === 'monday' ? 1 : 0;
  const start = addDays(key, -((weekdayOf(key) - first + 7) % 7));
  return { start, end: addDays(start, 6) };
}

export const previousWeek = (range: Range): Range => ({
  start: addDays(range.start, -7),
  end: addDays(range.end, -7),
});

export const inRange = (key: string, range: Range): boolean =>
  key >= range.start && key <= range.end;
