import { amountsOf } from './tax.ts';
import type { TapeItem } from './totals.ts';

type EntryItem = Extract<TapeItem, { type: 'entry' }>;

/** Most results a search returns. The newest come first, so older matches past the cap are not shown. */
export const MAX_RESULTS = 200;

const REF_RE = /^e?-?0*(\d+)$/i;
const THOUSANDS_RE = /^\d{1,3}(,\d{3})+(\.\d{1,2})?$/;
const DECIMAL_COMMA_RE = /^\d+,\d{1,2}$/;
const PLAIN_RE = /^\d+(\.\d{1,2})?$/;

/** Lowercase and without diacritics, so "Café" and "cafe" compare equal. */
function fold(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

/** Money text as integer minor units: "1,234.50", "12.5", "12,50" are accepted. Anything else gives null. */
export function parseSearchAmount(text: string): number | null {
  const raw = text.trim();
  let plain: string;
  if (THOUSANDS_RE.test(raw)) plain = raw.replace(/,/g, '');
  else if (DECIMAL_COMMA_RE.test(raw)) plain = raw.replace(',', '.');
  else if (PLAIN_RE.test(raw)) plain = raw;
  else return null;
  const [whole = '0', frac = ''] = plain.split('.');
  const minor = Number(whole) * 100 + Number((frac + '00').slice(0, 2));
  return Number.isSafeInteger(minor) ? minor : null;
}

/** The entry number the query names: "E-0002", "e2", "2" all give 2. Null when the query is not a reference. */
function refNumber(query: string): number | null {
  const m = REF_RE.exec(query);
  return m ? Number(m[1]) : null;
}

function matches(entry: EntryItem['entry'], query: string, categoryName: string, amountMinor: number | null, refNo: number | null): boolean {
  if (fold(entry.description).includes(query)) return true;
  if (categoryName.includes(query)) return true;
  if (refNo !== null && entry.number === refNo) return true;
  // The amount as typed, or the gross the tape shows (they differ when the amount excludes tax).
  return amountMinor !== null && (entry.amountMinor === amountMinor || amountsOf(entry).grossMinor === amountMinor);
}

/**
 * Tape search. An entry matches when its description or category name contains the query, or the query is its
 * E-number, its amount as typed or its gross. Tear lines never match. Newest first, capped at MAX_RESULTS.
 */
export function searchTape(
  items: readonly TapeItem[],
  query: string,
  categoryNames: ReadonlyMap<string, string>,
): readonly EntryItem[] {
  const trimmed = query.trim();
  if (trimmed === '') return [];
  const needle = fold(trimmed);
  const amountMinor = parseSearchAmount(trimmed);
  const refNo = refNumber(trimmed);
  const found: EntryItem[] = [];
  for (let i = items.length - 1; i >= 0 && found.length < MAX_RESULTS; i -= 1) {
    const item = items[i];
    if (!item || item.type !== 'entry') continue;
    const categoryName = fold(categoryNames.get(item.entry.categoryId) ?? '');
    if (matches(item.entry, needle, categoryName, amountMinor, refNo)) found.push(item);
  }
  return found;
}
