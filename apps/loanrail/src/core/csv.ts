import type { Row } from './loan.ts';
import { summarize } from './loan.ts';
import type { SavedLoan } from './types.ts';

/** One CSV cell: quoted when needed, and a leading = + - @ tab or CR is neutralised so spreadsheets never run it. */
export function cell(value: string | number): string {
  let s = String(value);
  if (typeof value === 'string' && /^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** Cents as plain decimal text with a point: 123456 → "1234.56". Spreadsheets read this in every locale's CSV import. */
export function money(cents: number): string {
  const sign = cents < 0 ? '-' : '';
  const a = Math.abs(cents);
  return `${sign}${Math.floor(a / 100)}.${String(a % 100).padStart(2, '0')}`;
}

/** Rate in thousandths of a percent as plain text: 6500 → "6.5". */
export function percent(rate: number): string {
  const frac = String(rate % 1000).padStart(3, '0').replace(/0+$/, '');
  return frac ? `${Math.floor(rate / 1000)}.${frac}` : String(Math.floor(rate / 1000));
}

const ym = (y: number, m: number) => `${y}-${String(m).padStart(2, '0')}`;
const line = (cells: (string | number)[]) => cells.map(cell).join(',');

export interface ScheduleHeads {
  readonly n: string;
  readonly month: string;
  readonly paid: string;
  readonly interest: string;
  readonly principal: string;
  readonly extra: string;
  readonly balance: string;
}

/** The payment schedule, one row per payment. */
export function scheduleCsv(rows: readonly Row[], h: ScheduleHeads): string {
  const out = [line([h.n, h.month, h.paid, h.interest, h.principal, h.extra, h.balance])];
  for (const r of rows) {
    out.push(line([r.n, ym(r.when.y, r.when.m), money(r.paid), money(r.interest), money(r.principal), money(r.extra), money(r.balance)]));
  }
  return `\uFEFF${out.join('\r\n')}\r\n`;
}

export interface LoansHeads {
  readonly name: string;
  readonly amount: string;
  readonly rate: string;
  readonly months: string;
  readonly first: string;
  readonly extra: string;
  readonly payment: string;
  readonly interest: string;
  readonly total: string;
  readonly payoff: string;
}

/** Every saved loan with its headline figures. */
export function loansCsv(loans: readonly SavedLoan[], h: LoansHeads): string {
  const out = [line([h.name, h.amount, h.rate, h.months, h.first, h.extra, h.payment, h.interest, h.total, h.payoff])];
  for (const l of loans) {
    const s = summarize(l.input);
    const x = l.input;
    out.push(line([l.name, money(x.principal), percent(x.rate), x.months, ym(x.start.y, x.start.m), money(x.extra), money(s.payment),
      money(s.totalInterest), money(s.totalPaid), s.payoff ? ym(s.payoff.y, s.payoff.m) : '']));
  }
  return `\uFEFF${out.join('\r\n')}\r\n`;
}
