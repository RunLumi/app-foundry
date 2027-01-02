import { priceText } from './money.ts';
import { REASON_INFO } from './reasons.ts';
import type { Discard, Ledger } from './types.ts';

const HEADER = ['date', 'time', 'item', 'reason', 'grams', 'cost', 'currency'] as const;
const FORMULA = /^[=+\-@\t\r]/;

/** Quotes a cell. Text that a spreadsheet would run as a formula gets a leading apostrophe. */
export function csvCell(value: string | number): string {
  const text = typeof value === 'string' && FORMULA.test(value) ? `'${value}` : String(value);
  return `"${text.replace(/"/g, '""')}"`;
}

const clock = (at: number): string => {
  const d = new Date(at);
  return [d.getHours(), d.getMinutes()].map((n) => String(n).padStart(2, '0')).join(':');
};

export function toCsv(ledger: Ledger, discards: readonly Discard[]): string {
  const names = new Map(ledger.items.map((i) => [i.id, i.name]));
  const { currency } = ledger.settings;
  const rows = [...discards]
    .sort((a, b) => a.at - b.at)
    .map((d) => [
      d.day,
      clock(d.at),
      names.get(d.itemId) ?? '',
      REASON_INFO[d.reason].label,
      d.grams,
      priceText(d.costMinor, currency),
      currency,
    ]);
  return [HEADER, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n');
}
