/** Items with their price per kilogram and when each was last in the bin. */
import { View } from 'react-native';
import { router, Stack } from 'expo-router';
import { FlashList } from '@shopify/flash-list';
import { activeItems, archiveItem, lastDiscardedDay } from '../src/domain/ledger.ts';
import { formatMoney } from '../src/domain/money.ts';
import type { Item, Ledger } from '../src/domain/types.ts';
import { commit, useStore } from '../src/state/store.ts';
import { shortDay } from '../src/ui/dates.ts';
import { confirmDestructive, failed } from '../src/ui/dialogs.ts';
import { Empty } from '../src/ui/Empty.tsx';
import { IconButton } from '../src/ui/IconButton.tsx';
import { LedgerRow } from '../src/ui/LedgerRow.tsx';
import { PrimaryButton } from '../src/ui/PrimaryButton.tsx';
import { SPACE, useColors } from '../src/ui/tokens.ts';

const add = () => router.push('/item');

function remove(item: Item): void {
  const run = () => {
    const error = commit((l) => archiveItem(l, item.id));
    if (error) failed('Not deleted', error, run);
  };
  confirmDestructive(
    `Delete ${item.name}?`,
    'Past discards are kept, with the cost they were logged at.',
    'Delete',
    run,
  );
}

function Row({ ledger, item }: Readonly<{ ledger: Ledger; item: Item }>) {
  const last = lastDiscardedDay(ledger, item.id);
  const price =
    item.pricePerKgMinor === null
      ? 'No price'
      : `${formatMoney(item.pricePerKgMinor, ledger.settings.currency)} per kg`;
  return (
    <LedgerRow
      icon="tag"
      title={item.name}
      detail={`${price} · ${last ? `last ${shortDay(last)}` : 'never binned'}`}
    >
      <IconButton
        icon="edit"
        label={`Edit ${item.name}`}
        onPress={() => router.push({ pathname: '/item', params: { id: item.id } })}
      />
      <IconButton icon="delete" label={`Delete ${item.name}`} onPress={() => remove(item)} />
    </LedgerRow>
  );
}

export default function Items() {
  const { ledger } = useStore();
  const colors = useColors();
  const items = [...activeItems(ledger)].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <View style={{ flex: 1, backgroundColor: colors.paper }}>
      <Stack.Screen
        options={{ headerRight: () => <IconButton icon="add" label="Add item" onPress={add} /> }}
      />
      <FlashList
        data={items}
        extraData={ledger}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => <Row ledger={ledger} item={item} />}
        contentContainerStyle={{ padding: SPACE * 2 }}
        ListEmptyComponent={
          <View style={{ gap: SPACE }}>
            <Empty line="No items yet" />
            <PrimaryButton label="Add item" icon="add" onPress={add} />
          </View>
        }
      />
    </View>
  );
}
