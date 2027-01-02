/**
 * Loanrail's data. Money is always a whole number of cents (hundredths of the loan's currency), rates are whole
 * thousandths of a percent (6.5 % = 6500), so every figure is exact and the same on every phone.
 */

/** Largest loan amount, in cents: 999,999,999.99. */
export const MAX_PRINCIPAL = 99_999_999_999;
/** Highest yearly rate: 99.999 % (in thousandths of a percent). */
export const MAX_RATE = 99_999;
/** Longest term: 50 years of monthly payments. */
export const MAX_MONTHS = 600;
/** Saved loans kept at most. */
export const MAX_LOANS = 50;
/** Longest loan name, in characters. */
export const MAX_NAME = 40;

/** A month as year and month (1–12). */
export interface YearMonth {
  readonly y: number;
  readonly m: number;
}

/** Everything the calculator needs for one loan. */
export interface LoanInput {
  /** Amount borrowed, cents, 0…MAX_PRINCIPAL. */
  readonly principal: number;
  /** Yearly rate, thousandths of a percent, 0…MAX_RATE. */
  readonly rate: number;
  /** Number of monthly payments, 1…MAX_MONTHS. */
  readonly months: number;
  /** Extra paid toward principal with every payment, cents. */
  readonly extra: number;
  /** A one-time extra payment, cents (0 = none). */
  readonly lump: number;
  /** The payment number (1-based) that carries the one-time extra. */
  readonly lumpAt: number;
  /** The month of the first payment. */
  readonly start: YearMonth;
}

/** A loan the user named and kept. */
export interface SavedLoan {
  readonly id: string;
  readonly name: string;
  readonly input: LoanInput;
  readonly savedAt: number;
}

export type TermUnit = 'years' | 'months';

export interface Prefs {
  /** How the term field is shown and typed. */
  readonly termUnit: TermUnit;
}

export interface AppState {
  /** What is on the calculator now. */
  readonly draft: LoanInput;
  /** Saved loans, newest first. */
  readonly loans: readonly SavedLoan[];
  readonly prefs: Prefs;
}

/** A first launch: a plain 5-year loan starting next month, so the page is never blank. */
export function defaultInput(now: number): LoanInput {
  const d = new Date(now);
  const next = d.getMonth() + 2; // getMonth is 0-based; +1 for 1-based, +1 for next month
  return {
    principal: 2_000_000,
    rate: 7_000,
    months: 60,
    extra: 0,
    lump: 0,
    lumpAt: 12,
    start: next > 12 ? { y: d.getFullYear() + 1, m: next - 12 } : { y: d.getFullYear(), m: next },
  };
}

export function emptyState(now: number): AppState {
  return { draft: defaultInput(now), loans: [], prefs: { termUnit: 'years' } };
}
