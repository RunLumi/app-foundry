import { dayKey, inRange, type Range } from './days.ts';
import { costMinor, exponentOf, MAX_PRICE_MINOR, type Currency } from './money.ts';
import { isReason, REASONS, type Reason } from './reasons.ts';
import { NAME_LIMIT } from './settings.ts';
import type { Discard, Item, Ledger } from './types.ts';
import { MAX_GRAMS } from './units.ts';

export { EMPTY_LEDGER } from './settings.ts';

export type ItemInput = Readonly<{ id: string; name: string; pricePerKgMinor: number | null }>;
export type DiscardInput = Readonly<{ id: string; itemId: string; grams: number; reason: Reason }>;

const sameName = (a: string, b: string): boolean =>
  a.trim().toLowerCase() === b.trim().toLowerCase();
export const activeItems = (ledger: Ledger): readonly Item[] =>
  ledger.items.filter((i) => !i.archived);
export const findByName = (ledger: Ledger, name: string): Item | undefined =>
  ledger.items.find((i) => sameName(i.name, name));

const validPrice = (price: number | null): boolean =>
  price === null || (Number.isInteger(price) && price >= 0 && price <= MAX_PRICE_MINOR);

/** Adds, edits or revives an item. A deleted item with the same name comes back under its old id. */
export function upsertItem(ledger: Ledger, input: ItemInput, now: number): Ledger {
  const name = input.name.trim();
  if (!name || name.length > NAME_LIMIT) throw new RangeError('Name the item.');
  if (!validPrice(input.pricePerKgMinor)) throw new RangeError('Check the price.');
  const current = ledger.items.find((i) => i.id === input.id);
  const named = findByName(ledger, name);
  if (named && named.id !== input.id && (current || !named.archived))
    throw new RangeError('That item is already listed.');
  const existing = current ?? named;
  const next: Item = {
    id: existing?.id ?? input.id,
    name,
    pricePerKgMinor: input.pricePerKgMinor,
    createdAt: existing?.createdAt ?? now,
    archived: false,
  };
  const items = existing
    ? ledger.items.map((i) => (i.id === existing.id ? next : i))
    : [...ledger.items, next];
  return { ...ledger, items };
}

export const archiveItem = (ledger: Ledger, id: string): Ledger => ({
  ...ledger,
  items: ledger.items.map((i) => (i.id === id ? { ...i, archived: true } : i)),
});

export function addDiscard(ledger: Ledger, input: DiscardInput, now: Date): Ledger {
  const item = activeItems(ledger).find((i) => i.id === input.itemId);
  const { grams, reason } = input;
  if (!item) throw new RangeError('Choose an item.');
  if (!Number.isInteger(grams) || grams < 1 || grams > MAX_GRAMS)
    throw new RangeError('Check the weight.');
  if (!isReason(reason)) throw new RangeError('Choose a reason.');
  const discard: Discard = {
    id: input.id,
    itemId: item.id,
    grams,
    reason,
    costMinor: costMinor(item.pricePerKgMinor, grams),
    at: now.getTime(),
    day: dayKey(now),
  };
  return { ...ledger, discards: [...ledger.discards, discard] };
}

export const removeDiscard = (ledger: Ledger, id: string): Ledger => ({
  ...ledger,
  discards: ledger.discards.filter((d) => d.id !== id),
});

export const discardsIn = (list: readonly Discard[], range: Range): readonly Discard[] =>
  list.filter((d) => inRange(d.day, range));

export type Totals = Readonly<{
  grams: number;
  costMinor: number;
  unpriced: number;
  count: number;
}>;

export const totals = (list: readonly Discard[]): Totals =>
  list.reduce<Totals>(
    (sum, d) => ({
      grams: sum.grams + d.grams,
      costMinor: sum.costMinor + (d.costMinor ?? 0),
      unpriced: sum.unpriced + (d.costMinor === null ? 1 : 0),
      count: sum.count + 1,
    }),
    { grams: 0, costMinor: 0, unpriced: 0, count: 0 },
  );

/** The cost to show for a total, or null when there are discards and none of them has a price. */
export const pricedCost = (sum: Totals): number | null =>
  sum.count > 0 && sum.unpriced === sum.count ? null : sum.costMinor;

/** Whole percentages that add up to 100 (largest remainder). All zero when there is nothing. */
export function shares(values: readonly number[]): number[] {
  const whole = values.reduce((a, b) => a + b, 0);
  if (whole <= 0) return values.map(() => 0);
  const exact = values.map((v) => (v * 100) / whole);
  const floors = exact.map(Math.floor);
  const spare = 100 - floors.reduce((a, b) => a + b, 0);
  const order = exact
    .map((v, i) => ({ i, rest: v - Math.floor(v) }))
    .sort((a, b) => b.rest - a.rest || a.i - b.i);
  const up = new Set(order.slice(0, spare).map((o) => o.i));
  return floors.map((v, i) => v + (up.has(i) ? 1 : 0));
}

export type ReasonTotal = Totals & Readonly<{ reason: Reason; percent: number }>;

/** Reasons that occur, heaviest first. Shares are of weight, which every discard has. */
export function byReason(list: readonly Discard[]): readonly ReasonTotal[] {
  const rows = REASONS.map((reason) => ({
    reason,
    ...totals(list.filter((d) => d.reason === reason)),
  })).filter((r) => r.count > 0);
  const sorted = [...rows].sort((a, b) => b.grams - a.grams);
  const percents = shares(sorted.map((r) => r.grams));
  return sorted.map((r, i) => ({ ...r, percent: percents[i] ?? 0 }));
}

export type ItemTotal = Totals & Readonly<{ itemId: string }>;

/** Costliest first; weight decides between equal or unknown costs. */
export function topItems(list: readonly Discard[], count: number): readonly ItemTotal[] {
  const ids = [...new Set(list.map((d) => d.itemId))];
  return ids
    .map((itemId) => ({ itemId, ...totals(list.filter((d) => d.itemId === itemId)) }))
    .sort((a, b) => b.costMinor - a.costMinor || b.grams - a.grams)
    .slice(0, count);
}

export const newestFirst = (list: readonly Discard[]): readonly Discard[] =>
  [...list].sort((a, b) => b.at - a.at);

const latestOf = (ledger: Ledger, itemId: string): Discard | undefined =>
  newestFirst(ledger.discards.filter((d) => d.itemId === itemId))[0];
export const lastReason = (ledger: Ledger, itemId: string): Reason | null =>
  latestOf(ledger, itemId)?.reason ?? null;
export const lastDiscardedDay = (ledger: Ledger, itemId: string): string | null =>
  latestOf(ledger, itemId)?.day ?? null;

/** Items for the chips: recently discarded first, then recently added. */
export function recentItems(ledger: Ledger, count: number): readonly Item[] {
  const used = new Map<string, number>();
  for (const d of ledger.discards) used.set(d.itemId, Math.max(used.get(d.itemId) ?? 0, d.at));
  return [...activeItems(ledger)]
    .sort((a, b) => (used.get(b.id) ?? 0) - (used.get(a.id) ?? 0) || b.createdAt - a.createdAt)
    .slice(0, count);
}

/** Amounts are never converted, so the number of decimals may not change under recorded money. */
export function canUseCurrency(ledger: Ledger, next: Currency): boolean {
  if (exponentOf(next) === exponentOf(ledger.settings.currency)) return true;
  const priced = ledger.items.some((i) => i.pricePerKgMinor !== null);
  return !priced && ledger.discards.every((d) => d.costMinor === null);
}
