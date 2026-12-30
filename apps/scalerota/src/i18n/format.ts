/**
 * Localized wording for the care log. Pure functions over a `Strings` table and a language tag, so every
 * language can be checked headlessly. Stored data, CSV and backups keep ISO dates and plain numbers; only
 * what is shown on screen changes.
 */
import {
  BackupError,
  daysBetween,
  fromDateKey,
  InputError,
  type AnimalSummary,
  type CareLogEvent,
  type DateKey,
  type WeightTrend,
} from '../domain/roster.ts';
import type { WeightSeries } from '../domain/history.ts';
import type { Strings } from './types.ts';

/** Western digits everywhere, so figures line up with the label strip and the chart in every language. */
const LATN = '-u-nu-latn';

function numberFormat(locale: string, options: Intl.NumberFormatOptions): Intl.NumberFormat {
  try {
    return new Intl.NumberFormat(`${locale}${LATN}`, options);
  } catch {
    return new Intl.NumberFormat('en', options);
  }
}

/** Whole number in the language's grouping: 1,250 · 1.250 · 1 250. */
export function formatInt(n: number, locale: string): string {
  return numberFormat(locale, { maximumFractionDigits: 0, useGrouping: true }).format(n);
}

/** The language's thousands separator, for reading typed or pasted weights. */
export function groupSeparator(locale: string): string {
  const part = numberFormat(locale, { useGrouping: true })
    .formatToParts(12345)
    .find((p) => p.type === 'group');
  return part?.value ?? ',';
}

/** The language's decimal separator ("." or ","). */
export function decimalSeparator(locale: string): string {
  const part = numberFormat(locale, { minimumFractionDigits: 1 })
    .formatToParts(1.5)
    .find((p) => p.type === 'decimal');
  return part?.value ?? '.';
}

export function grams(n: number, s: Strings, locale: string): string {
  return s.grams(formatInt(n, locale));
}

/** Length for display, one decimal at most: 92.5 cm · 92,5 cm. */
export function cm(mm: number, s: Strings, locale: string): string {
  return s.cm(numberFormat(locale, { maximumFractionDigits: 1 }).format(mm / 10));
}

/** Length for the edit field, in the language's decimal style, no grouping: "92,5". */
export function lengthField(mm: number | null, locale: string): string {
  if (mm === null) return '';
  const whole = String(Math.floor(mm / 10));
  return mm % 10 === 0 ? whole : `${whole}${decimalSeparator(locale)}${mm % 10}`;
}

/** "4 Dec" this year, "4 Dec 2025" otherwise, in the app language. Falls back to the ISO key. */
export function day(key: DateKey, today: DateKey, locale: string): string {
  try {
    const sameYear = key.slice(0, 4) === today.slice(0, 4);
    const options: Intl.DateTimeFormatOptions = sameYear
      ? { day: 'numeric', month: 'short' }
      : { day: 'numeric', month: 'short', year: 'numeric' };
    return new Intl.DateTimeFormat(`${locale}${LATN}`, options).format(fromDateKey(key));
  } catch {
    return key;
  }
}

/** A full day with year, for date fields and confirmations: "4 Dec 2026". */
export function fullDay(key: DateKey, locale: string): string {
  try {
    return new Intl.DateTimeFormat(`${locale}${LATN}`, { day: 'numeric', month: 'short', year: 'numeric' }).format(
      fromDateKey(key),
    );
  } catch {
    return key;
  }
}

/** "4 Dec · 10 days ago". */
export function dayRelative(key: DateKey, today: DateKey, s: Strings, locale: string): string {
  return `${day(key, today, locale)} · ${s.relDays(daysBetween(key, today))}`;
}

export function sinceMeal(summary: Pick<AnimalSummary, 'daysSinceMeal'>, s: Strings): string {
  return s.sinceMeal(summary.daysSinceMeal);
}

export function nextFeed(summary: Pick<AnimalSummary, 'feedStatus' | 'daysUntilFeed'>, s: Strings): string {
  const d = summary.daysUntilFeed ?? 0;
  switch (summary.feedStatus) {
    case 'overdue':
      return s.feedOverdue(Math.abs(d));
    case 'today':
      return s.feedToday;
    case 'upcoming':
      return d === 1 ? s.feedTomorrow : s.feedIn(d);
    case 'unlogged':
      return s.feedUnlogged;
    case 'no-interval':
      return s.feedNoInterval;
  }
}

export function trend(t: WeightTrend | null, today: DateKey, s: Strings, locale: string): string {
  if (!t) return s.noWeight;
  const latest = grams(t.latest.grams, s, locale);
  if (!t.previous || t.deltaGrams === null) return s.weightOn(latest, day(t.latest.date, today, locale));
  if (t.deltaGrams === 0) return s.weightSame(latest);
  const sign = t.deltaGrams > 0 ? '+' : '−';
  const pct =
    t.percent === null
      ? ''
      : ` (${sign}${numberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(Math.abs(t.percent))}%)`;
  const change = `${sign}${grams(Math.abs(t.deltaGrams), s, locale)}${pct}`;
  return s.weightChange(latest, change, day(t.previous.date, today, locale));
}

export function eventText(e: CareLogEvent, s: Strings, locale: string): string {
  switch (e.kind) {
    case 'feed': {
      const what = e.item ? s.feedItems(e.count, e.item) : e.count > 1 ? s.feedCount(e.count) : '';
      return [s.outcome[e.outcome], what].filter(Boolean).join(' · ');
    }
    case 'shed':
      return s.shedKind[e.shed];
    case 'weight':
      return e.lengthMm === null
        ? grams(e.grams, s, locale)
        : `${grams(e.grams, s, locale)} · ${cm(e.lengthMm, s, locale)}`;
    case 'care':
      return s.careKind[e.care];
    case 'note':
      return s.eventKind.note;
  }
}

export function seriesSpoken(series: WeightSeries, s: Strings, locale: string): string {
  const n = series.points.length;
  const latest = series.points[n - 1]?.grams ?? series.max;
  if (series.min === series.max) return s.chartSameSpoken(n, grams(series.min, s, locale));
  return s.chartSpoken(n, grams(series.min, s, locale), grams(series.max, s, locale), grams(latest, s, locale));
}

/** Local calendar days since an ISO timestamp, or null when it is not a date. */
export function daysSince(iso: string, now: Date): number | null {
  const then = new Date(iso);
  if (Number.isNaN(then.getTime())) return null;
  const local = (d: Date): number => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000);
  return local(now) - local(then);
}

/** The ISO timestamp's local day as a date key, or null. */
export function isoDay(iso: string): DateKey | null {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** The message for a refused form value in the app language; null for anything that is not an InputError. */
export function inputMessage(e: unknown, s: Strings, locale: string): string | null {
  if (!(e instanceof InputError)) return null;
  switch (e.code) {
    case 'name-required':
      return s.errNameRequired;
    case 'note-required':
      return s.errNoteRequired;
    case 'too-long':
      return s.errTooLong(e.limit ?? 61);
    case 'grams-format':
      return s.errGramsFormat(formatInt(1250, locale));
    case 'grams-min':
      return s.errGramsMin;
    case 'too-large':
      return s.errTooLarge;
    case 'length-format':
      return s.errLengthFormat(`92${decimalSeparator(locale)}5`);
    case 'length-min':
      return s.errLengthMin;
    case 'count':
      return s.errCount(e.limit ?? 99);
    case 'interval':
      return s.errInterval(e.limit ?? 365);
    case 'date':
      return s.errDate;
  }
}

/** The message for a refused backup file. Anything that is not a BackupError means a damaged file. */
export function backupMessage(e: unknown, s: Strings): string {
  if (!(e instanceof BackupError)) return s.errBackupInvalid;
  switch (e.code) {
    case 'not-backup':
      return s.errNotBackup;
    case 'newer':
      return s.errNewer;
    case 'unsupported':
      return s.errUnsupported;
    case 'too-large':
      return s.errBackupTooLarge;
    case 'invalid':
      return s.errBackupInvalid;
  }
}
