/** A backup file older than this many days is shown as a warning. */
export const STALE_DAYS = 14;

export type BackupState =
  | { readonly kind: 'nothing' } // nothing to back up yet: show no status
  | { readonly kind: 'never' } // data exists, no backup file made on this phone
  | { readonly kind: 'fresh' | 'stale'; readonly days: number }; // days since the last backup file, by calendar day

const DAY = 86_400_000;

/** Local calendar-day number of a moment (daylight-saving safe: uses the local date, not elapsed hours). */
function dayNumber(ms: number): number {
  const d = new Date(ms);
  return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY);
}

/**
 * The backup status line for Settings. `lastAt` is when a backup file was last made on this phone (null when
 * never). A time in the future (the clock moved back) counts as today.
 */
export function backupState(lastAt: number | null, now: number, hasData: boolean): BackupState {
  if (!hasData) return { kind: 'nothing' };
  if (lastAt === null || !Number.isFinite(lastAt) || lastAt <= 0) return { kind: 'never' };
  const days = Math.max(0, dayNumber(now) - dayNumber(lastAt));
  return { kind: days > STALE_DAYS ? 'stale' : 'fresh', days };
}
