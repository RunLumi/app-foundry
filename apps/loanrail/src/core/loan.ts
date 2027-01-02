import { MAX_MONTHS, MAX_PRINCIPAL, MAX_RATE, type LoanInput, type YearMonth } from './types.ts';

/**
 * Fixed-rate, monthly-payment amortization in whole cents.
 *
 * - Monthly rate = yearly rate / 12 (the usual US/UK convention for car, personal and home loans).
 * - The scheduled payment is the exact annuity payment rounded to the nearest cent.
 * - Each month's interest is the balance times the monthly rate, rounded to the nearest cent.
 * - The last payment clears whatever is left, so rounding never leaves a stray cent or an extra month.
 * - Extra money goes to principal after the month's interest and scheduled principal, and can end the loan early.
 *
 * These are estimates: a lender's own rounding, day count, fees or insurance can differ.
 */

export interface Row {
  /** Payment number, from 1. */
  readonly n: number;
  readonly when: YearMonth;
  /** Everything paid this month: scheduled payment (or the final payoff) plus extra. */
  readonly paid: number;
  readonly interest: number;
  /** Principal from the scheduled payment. */
  readonly principal: number;
  /** Extra principal this month (recurring extra plus the one-time extra). */
  readonly extra: number;
  /** Balance left after this payment. */
  readonly balance: number;
}

export interface Summary {
  /** The regular monthly payment (without extra). 0 when nothing is borrowed. */
  readonly payment: number;
  /** How many payments it takes. */
  readonly count: number;
  readonly totalInterest: number;
  /** Principal plus interest. */
  readonly totalPaid: number;
  /** Month of the last payment (null when nothing is borrowed). */
  readonly payoff: YearMonth | null;
  /** Interest saved by the extra payments, compared with the same loan without them. */
  readonly interestSaved: number;
  /** Payments saved by the extra payments. */
  readonly monthsSaved: number;
}

/** A month k months after `ym` (k may be 0). */
export function addMonths(ym: YearMonth, k: number): YearMonth {
  const zero = ym.y * 12 + (ym.m - 1) + k;
  return { y: Math.floor(zero / 12), m: (zero % 12) + 1 };
}

const monthlyRate = (rate: number): number => rate / 100_000 / 12;

/** The scheduled monthly payment in cents for a loan of `principal` cents over `months` payments. */
export function payment(principal: number, rate: number, months: number): number {
  if (principal <= 0 || months <= 0) return 0;
  const r = monthlyRate(rate);
  if (r === 0) return Math.round(principal / months);
  return Math.round((principal * r) / (1 - Math.pow(1 + r, -months)));
}

/** True when every field is a whole number inside its range. */
export function validInput(x: LoanInput): boolean {
  const int = (v: number, lo: number, hi: number) => Number.isInteger(v) && v >= lo && v <= hi;
  return (
    int(x.principal, 0, MAX_PRINCIPAL) &&
    int(x.rate, 0, MAX_RATE) &&
    int(x.months, 1, MAX_MONTHS) &&
    int(x.extra, 0, MAX_PRINCIPAL) &&
    int(x.lump, 0, MAX_PRINCIPAL) &&
    int(x.lumpAt, 1, MAX_MONTHS) &&
    int(x.start.y, 1900, 2999) &&
    int(x.start.m, 1, 12)
  );
}

/** The full payment schedule. Empty when nothing is borrowed. */
export function schedule(x: LoanInput): Row[] {
  const rows: Row[] = [];
  const pay = payment(x.principal, x.rate, x.months);
  const r = monthlyRate(x.rate);
  let balance = x.principal;
  for (let n = 1; balance > 0 && n <= x.months; n++) {
    const interest = Math.round(balance * r);
    const planned = x.extra + (n === x.lumpAt ? x.lump : 0);
    const when = addMonths(x.start, n - 1);
    if (n === x.months || pay + planned >= balance + interest) {
      // Final payment: clear the balance. Extra money counts as extra only up to what was planned; the rest of the
      // balance (including any rounding remainder) is ordinary principal.
      const scheduled = Math.min(balance, Math.max(0, pay - interest));
      const extra = Math.min(planned, balance - scheduled);
      const principal = balance - extra;
      rows.push({ n, when, paid: balance + interest, interest, principal, extra, balance: 0 });
      balance = 0;
      break;
    }
    const principal = pay - interest;
    const extra = Math.min(planned, balance - principal);
    balance -= principal + extra;
    rows.push({ n, when, paid: pay + extra, interest, principal, extra, balance });
  }
  return rows;
}

function totals(rows: readonly Row[]): { interest: number; paid: number } {
  let interest = 0;
  let paid = 0;
  for (const row of rows) {
    interest += row.interest;
    paid += row.paid;
  }
  return { interest, paid };
}

/** The headline figures, including what the extra payments save. */
export function summarize(x: LoanInput): Summary {
  const rows = schedule(x);
  const { interest, paid } = totals(rows);
  const hasExtra = x.extra > 0 || (x.lump > 0 && x.lumpAt <= x.months);
  const base = hasExtra ? schedule({ ...x, extra: 0, lump: 0 }) : rows;
  const baseInterest = hasExtra ? totals(base).interest : interest;
  const last = rows[rows.length - 1];
  return {
    payment: payment(x.principal, x.rate, x.months),
    count: rows.length,
    totalInterest: interest,
    totalPaid: paid,
    payoff: last ? last.when : null,
    interestSaved: Math.max(0, baseInterest - interest),
    monthsSaved: Math.max(0, base.length - rows.length),
  };
}

/** Share of the total paid that is principal, 0…1 (for the split bar). 1 when there is no interest. */
export function principalShare(s: Summary, principal: number): number {
  return s.totalPaid > 0 ? Math.min(1, principal / s.totalPaid) : 1;
}

export interface YearTotal {
  readonly y: number;
  readonly interest: number;
  /** Scheduled plus extra principal. */
  readonly principal: number;
  /** Balance at the end of the year's last payment. */
  readonly balance: number;
}

/** Totals per calendar year of the schedule, in order. */
export function byYear(rows: readonly Row[]): YearTotal[] {
  const out: YearTotal[] = [];
  for (const row of rows) {
    const prev = out[out.length - 1];
    if (prev && prev.y === row.when.y) {
      out[out.length - 1] = {
        y: prev.y,
        interest: prev.interest + row.interest,
        principal: prev.principal + row.principal + row.extra,
        balance: row.balance,
      };
    } else {
      out.push({ y: row.when.y, interest: row.interest, principal: row.principal + row.extra, balance: row.balance });
    }
  }
  return out;
}

export type Side = 'a' | 'b' | 'same';

export interface Comparison {
  readonly a: Summary;
  readonly b: Summary;
  /** Which loan costs less in total interest. */
  readonly cheaper: Side;
  /** Difference in total interest (always ≥ 0). */
  readonly interestGap: number;
  /** Difference in monthly payment (always ≥ 0). */
  readonly paymentGap: number;
  /** Which loan has the lower monthly payment. */
  readonly lowerPayment: Side;
}

/** Two loans side by side. */
export function compare(a: LoanInput, b: LoanInput): Comparison {
  const sa = summarize(a);
  const sb = summarize(b);
  const side = (x: number, y: number): Side => (x < y ? 'a' : y < x ? 'b' : 'same');
  return {
    a: sa,
    b: sb,
    cheaper: side(sa.totalInterest, sb.totalInterest),
    interestGap: Math.abs(sa.totalInterest - sb.totalInterest),
    paymentGap: Math.abs(sa.payment - sb.payment),
    lowerPayment: side(sa.payment, sb.payment),
  };
}
