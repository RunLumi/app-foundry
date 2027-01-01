import { en } from '../i18n/locales/en.ts';
import type { Strings } from '../i18n/types.ts';

const DAY_MS = 86_400_000;

/** A copy kept longer ago than this is flagged as stale. */
export const STALE_AFTER_DAYS = 14;

export interface CopyAge {
  readonly state: 'never' | 'fresh' | 'stale';
  readonly days: number;
}

/** How old the last copy file is (the share sheet does not say whether it was then saved anywhere). `lastAt` is ms since epoch, or null when no copy was ever kept. */
export function copyAge(lastAt: number | null, now: number): CopyAge {
  if (lastAt === null) return { state: 'never', days: 0 };
  const days = Math.max(0, Math.floor((now - lastAt) / DAY_MS));
  return { state: days > STALE_AFTER_DAYS ? 'stale' : 'fresh', days };
}

/** The status line shown in Records for a copy's age. */
export function copyAgeWords(a: CopyAge, s: Strings = en): string {
  if (a.state === 'never') return s.copyNever;
  if (a.days === 0) return s.copyToday;
  if (a.days === 1) return s.copyYesterday;
  return s.copyDaysAgo(a.days);
}
