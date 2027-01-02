import { useState } from 'react';
import { View } from 'react-native';
import * as Crypto from 'expo-crypto';
import { activeItems, findByName, recentItems, upsertItem } from '../domain/ledger.ts';
import { matchItems } from '../domain/match.ts';
import { NAME_LIMIT } from '../domain/settings.ts';
import type { Ledger } from '../domain/types.ts';
import { commit, current } from '../state/store.ts';
import { Chip } from '../ui/Chip.tsx';
import { failed } from '../ui/dialogs.ts';
import { Field } from '../ui/Field.tsx';
import { SPACE } from '../ui/tokens.ts';

const CHIPS = 6;

type Props = Readonly<{ ledger: Ledger; itemId: string | null; onChoose: (id: string) => void }>;

/** Adds a new item with no price, or revives a deleted one, and returns its id. */
function addItem(name: string): string | null {
  const id = Crypto.randomUUID();
  const old = findByName(current().ledger, name);
  const error = commit((l) =>
    upsertItem(l, { id, name, pricePerKgMinor: old?.pricePerKgMinor ?? null }, Date.now()),
  );
  if (error) {
    failed('Not added', error);
    return null;
  }
  return findByName(current().ledger, name)?.id ?? null;
}

export function ItemPicker({ ledger, itemId, onChoose }: Props) {
  const [query, setQuery] = useState('');
  const recent = recentItems(ledger, CHIPS);
  const chosen = activeItems(ledger).find((i) => i.id === itemId);
  const { matches, exactId, addName } = matchItems(activeItems(ledger), query);
  const idle = chosen && !recent.includes(chosen) ? [chosen, ...recent] : recent;
  // A search shows every match; the sheet scrolls.
  const shown = query.trim() ? matches : idle;
  const select = (id: string) => {
    onChoose(id);
    setQuery('');
  };
  const create = () => {
    const id = addItem(query);
    if (id) select(id);
  };
  return (
    <View style={{ gap: SPACE }}>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: SPACE }}>
        {shown.map((i) => (
          <Chip
            key={i.id}
            label={i.name}
            icon={i.id === exactId ? 'done' : undefined}
            accessibilityLabel={i.id === exactId ? `${i.name}, exact match` : undefined}
            selected={i.id === itemId}
            onPress={() => select(i.id)}
          />
        ))}
        {addName ? <Chip label={`Add ${addName}`} icon="add" onPress={create} /> : null}
      </View>
      <Field
        icon="search"
        label="Find or add item"
        value={query}
        onChangeText={setQuery}
        maxLength={NAME_LIMIT}
        returnKeyType="done"
      />
    </View>
  );
}
