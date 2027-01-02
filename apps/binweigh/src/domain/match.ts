/** Search over item names, ignoring case and outer spaces. */
import type { Item } from './types.ts';

export type Matches = Readonly<{
  /** Every item whose name holds the text, the exact one first. */
  matches: readonly Item[];
  exactId: string | null;
  /** The name to offer as a new item, or null when it exists or nothing is typed. */
  addName: string | null;
}>;

export function matchItems(items: readonly Item[], query: string): Matches {
  const typed = query.trim();
  const wanted = typed.toLowerCase();
  if (!wanted) return { matches: [], exactId: null, addName: null };
  const found = items.filter((i) => i.name.toLowerCase().includes(wanted));
  const exact = found.find((i) => i.name.trim().toLowerCase() === wanted);
  return {
    matches: exact ? [exact, ...found.filter((i) => i !== exact)] : found,
    exactId: exact?.id ?? null,
    addName: exact ? null : typed,
  };
}
