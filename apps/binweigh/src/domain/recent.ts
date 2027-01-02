/** What a new discard starts with, taken from what was binned before. */
import { lastDiscardedDay, lastReason, recentItems } from './ledger.ts';
import type { Reason } from './reasons.ts';
import type { Item, Ledger } from './types.ts';

/** Distinct items that have been discarded, most recently used first. */
export const recentUsed = (ledger: Ledger, count: number): readonly Item[] =>
  recentItems(ledger, ledger.items.length)
    .filter((i) => lastDiscardedDay(ledger, i.id) !== null)
    .slice(0, count);

/** The item the log sheet opens on: the one asked for, else the one used last. */
export function startingItem(ledger: Ledger, wanted?: string): string | null {
  const asked = ledger.items.find((i) => i.id === wanted && !i.archived);
  return asked?.id ?? recentUsed(ledger, 1)[0]?.id ?? null;
}

export const defaultReason = (ledger: Ledger, itemId: string | null): Reason =>
  (itemId === null ? null : lastReason(ledger, itemId)) ?? 'overmade';
