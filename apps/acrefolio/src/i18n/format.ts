/**
 * Localized wording for Acrefolio. Pure functions over a `Strings` table and a language tag, so every language can
 * be checked headlessly. Stored data, CSV and backups keep ISO dates and plain numbers; only what is shown changes.
 */
import {
  BackupError,
  fromDateKey,
  InputError,
  type DateKey,
  type MoneySeparators,
  type SystemSummary,
} from '../domain/property.ts';
import type { Strings } from './types.ts';

/** Western digits everywhere, so dates and costs read the same in the mono figures of every language. */
const LATN = '-u-nu-latn';

function numberFormat(locale: string, options: Intl.NumberFormatOptions): Intl.NumberFormat {
  try {
    return new Intl.NumberFormat(`${locale}${LATN}`, options);
  } catch {
    return new Intl.NumberFormat('en', options);
  }
}

function dateFormat(locale: string, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  try {
    return new Intl.DateTimeFormat(`${locale}${LATN}`, options);
  } catch {
    return new Intl.DateTimeFormat('en', options);
  }
}

const SPACES = /[\s\u00A0\u202F\u2009]/;

/** How the language writes costs, for reading what the owner types. Unknown styles fall back to English. */
export function moneySeparators(locale: string): MoneySeparators {
  const parts = numberFormat(locale, { minimumFractionDigits: 2, useGrouping: true }).formatToParts(12345.5);
  const decimal = parts.find((p) => p.type === 'decimal')?.value === ',' ? ',' : '.';
  const raw = parts.find((p) => p.type === 'group')?.value ?? '';
  const group: MoneySeparators['group'] = SPACES.test(raw)
    ? ' '
    : raw === ',' || raw === '.' || raw === "'"
      ? raw
      : raw === '’'
        ? "'"
        : '';
  if (group === decimal) return { decimal: '.', group: ',' };
  return { decimal, group };
}

/** A cost for display, from integer cents: "1,250.00" · "1.250,00" · "1 250,00". No currency symbol: it is the owner's own. */
export function money(minor: number, locale: string): string {
  return numberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: true }).format(minor / 100);
}

/**
 * A cost for the edit field: no grouping, the language's decimal mark ("1250,00"), so it reads back with
 * `parseMoney(text, moneySeparators(locale))` to the same cents.
 */
export function moneyField(minor: number | null, locale: string): string {
  if (minor === null) return '';
  const { decimal } = moneySeparators(locale);
  return `${Math.floor(minor / 100)}${decimal}${String(minor % 100).padStart(2, '0')}`;
}

/** Two example costs in the language's style for the format error: "350" and "1,250.00". */
export function moneyExamples(locale: string): [string, string] {
  return ['350', money(125_000, locale)];
}

/** A date with year for figures and lists: "Dec 4, 2026" · "4. Dez. 2026". Falls back to the ISO key. */
export function day(key: DateKey, locale: string): string {
  try {
    return dateFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' }).format(fromDateKey(key));
  } catch {
    return key;
  }
}

/** A date read aloud in full: "December 4, 2026" · "4. Dezember 2026". */
export function spokenDay(key: DateKey, locale: string): string {
  try {
    return dateFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(fromDateKey(key));
  } catch {
    return key;
  }
}

/** The due line on cards and the detail box: "Overdue by 3 days", "Due tomorrow", "No due date set". */
export function dueLine(summary: Pick<SystemSummary, 'status' | 'daysUntilDue'>, s: Strings): string {
  const d = summary.daysUntilDue ?? 0;
  switch (summary.status) {
    case 'overdue':
      return s.overdueBy(Math.abs(d));
    case 'soon':
    case 'scheduled':
      return d === 0 ? s.dueToday : d === 1 ? s.dueTomorrow : s.dueIn(d);
    case 'unscheduled':
      return s.noDueDate;
  }
}

/** The ISO timestamp's local day as a date key, or null when it is not a date. */
export function isoDay(iso: string): DateKey | null {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** What a backup holds, for the restore confirmation: "2 systems and 14 services, saved Dec 4, 2026". */
export function backupHolds(
  backup: { readonly systems: readonly unknown[]; readonly entries: readonly unknown[]; readonly exportedAt: string },
  s: Strings,
  locale: string,
): string {
  const key = isoDay(backup.exportedAt);
  return key
    ? s.backupHoldsDated(backup.systems.length, backup.entries.length, day(key, locale))
    : s.backupHolds(backup.systems.length, backup.entries.length);
}

/** The message for a refused form value in the app language; null for anything that is not an InputError. */
export function inputMessage(e: unknown, s: Strings, locale: string): string | null {
  if (!(e instanceof InputError)) return null;
  switch (e.code) {
    case 'name-required':
      return s.errNameRequired;
    case 'too-long':
      return s.errTooLong(e.limit ?? 60);
    case 'interval':
      return s.errInterval(e.limit ?? 240);
    case 'cost-format': {
      const [a, b] = moneyExamples(locale);
      return s.errCostFormat(a, b);
    }
    case 'cost-large':
      return s.errCostLarge;
    case 'date-format':
    case 'date-invalid':
      return s.errDate;
    case 'missing-id':
    case 'kind':
    case 'work':
      return s.somethingWrong;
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
    case 'incomplete':
      return s.errBackupIncomplete;
    case 'too-large':
      return s.errBackupTooLarge;
    case 'duplicate':
      return s.errBackupDuplicate;
    case 'orphan':
      return s.errBackupOrphan;
    case 'invalid':
      return s.errBackupInvalid;
  }
}
