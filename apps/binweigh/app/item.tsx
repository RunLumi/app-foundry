/** Add or edit one item. */
import { useState } from 'react';
import { ScrollView } from 'react-native';
import * as Crypto from 'expo-crypto';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { upsertItem } from '../src/domain/ledger.ts';
import { parsePrice, priceText } from '../src/domain/money.ts';
import { NAME_LIMIT } from '../src/domain/settings.ts';
import { commit, useStore } from '../src/state/store.ts';
import { failed } from '../src/ui/dialogs.ts';
import { Field } from '../src/ui/Field.tsx';
import { IconButton } from '../src/ui/IconButton.tsx';
import { PrimaryButton } from '../src/ui/PrimaryButton.tsx';
import { Say } from '../src/ui/Say.tsx';
import { SPACE } from '../src/ui/tokens.ts';

const close = () => router.back();

export default function ItemSheet() {
  const { ledger } = useStore();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const item = ledger.items.find((i) => i.id === id);
  const { currency } = ledger.settings;
  const [name, setName] = useState(item?.name ?? '');
  const [price, setPrice] = useState(priceText(item?.pricePerKgMinor ?? null, currency));
  const minor = price.trim() ? parsePrice(price, currency) : null;
  const priceWrong = price.trim() !== '' && minor === null;

  const save = (): void => {
    const input = { id: item?.id ?? Crypto.randomUUID(), name, pricePerKgMinor: minor };
    const error = commit((l) => upsertItem(l, input, Date.now()));
    if (error) return failed('Item not saved', error);
    close();
  };

  return (
    <ScrollView
      contentContainerStyle={{ padding: SPACE * 2, gap: SPACE * 2 }}
      keyboardShouldPersistTaps="handled"
    >
      <Stack.Screen
        options={{
          title: item ? 'Edit item' : 'New item',
          headerRight: () => <IconButton icon="close" label="Close" onPress={close} />,
        }}
      />
      <Field
        icon="tag"
        label="Item name"
        value={name}
        onChangeText={setName}
        maxLength={NAME_LIMIT}
      />
      <Field
        icon="money"
        label={`Price per kg (${currency}), optional`}
        value={price}
        onChangeText={setPrice}
        keyboardType="decimal-pad"
        maxLength={12}
      />
      {priceWrong ? <Say tone="accent">Check the price.</Say> : null}
      <Say as="caption" tone="soft">
        A new price applies to discards logged from now on.
      </Say>
      <PrimaryButton
        label="Save item"
        icon="save"
        disabled={!name.trim() || priceWrong}
        onPress={save}
      />
    </ScrollView>
  );
}
