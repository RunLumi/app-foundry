import type { Item } from './types.ts';

/** The price book shows its search field from this many items. */
export const SEARCH_FROM = 8;

/** Lowercase, accent-free, single-spaced text for matching. */
export function fold(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
}

/** Items whose name or a supplier name contains every word of the query, in original order. */
export function findItems(items: readonly Item[], query: string): Item[] {
  const words = fold(query).split(' ').filter((w) => w.length > 0);
  if (words.length === 0) return [...items];
  return items.filter((item) => {
    const haystack = [fold(item.name), ...item.quotes.map((q) => fold(q.supplier))];
    return words.every((word) => haystack.some((field) => field.includes(word)));
  });
}
