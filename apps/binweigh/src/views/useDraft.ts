/** The discard being entered. It survives a failed save. */
import { useState } from 'react';
import type { Reason } from '../domain/reasons.ts';
import { defaultReason, startingItem } from '../domain/recent.ts';
import type { Ledger, Unit } from '../domain/types.ts';
import { parseWeight } from '../domain/units.ts';

export type Draft = Readonly<{
  itemId: string | null;
  typed: string;
  preset: number | null;
  picked: Reason | null;
}>;

const EMPTY: Draft = { itemId: null, typed: '', preset: null, picked: null };

/** An item is preselected, so a repeat takes only a weight and Save. */
export function useDraft(ledger: Ledger, wanted?: string) {
  const [draft, setDraft] = useState<Draft>(() => ({
    ...EMPTY,
    itemId: startingItem(ledger, wanted),
  }));
  const unit: Unit = ledger.settings.unit;
  const grams = draft.typed ? parseWeight(draft.typed, unit) : draft.preset;
  const reason: Reason = draft.picked ?? defaultReason(ledger, draft.itemId);
  return {
    draft,
    grams,
    reason,
    // A new item brings its own last reason with it.
    choose: (itemId: string) => setDraft((d) => ({ ...d, itemId, picked: null })),
    type: (typed: string) => setDraft((d) => ({ ...d, typed, preset: null })),
    setPreset: (preset: number) => setDraft((d) => ({ ...d, preset, typed: '' })),
    clearWeight: () => setDraft((d) => ({ ...d, typed: '', preset: null })),
    pick: (picked: Reason) => setDraft((d) => ({ ...d, picked })),
  };
}
