import { useMemo, useState } from 'react';
import { router } from 'expo-router';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { searchTape } from '../src/domain/index.ts';
import { useApp } from '../src/state/AppState';
import { EmptyState } from '../src/ui/components';
import { plural } from '../src/ui/format';
import { TapeRow } from '../src/ui/TapeRow';
import { MIN_TARGET, RADIUS, space, tabular, useLedgerTheme } from '../src/ui/theme';

const openEntry = (id: string): void => router.push(`/entry/${id}`);

/** Find entries by description, category, E-number or amount. Results are newest first. */
export default function Search() {
  const app = useApp();
  const { p } = useLedgerTheme();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const { tape, records } = app;
  const { currency } = records.settings;
  const categoryNames = useMemo(() => new Map(records.categories.map((c) => [c.id, c.name])), [records.categories]);
  const results = useMemo(() => searchTape(tape, query, categoryNames), [tape, query, categoryNames]);
  const blank = query.trim() === '';

  return (
    <View style={[styles.fill, { backgroundColor: p.canvas }]}>
      <View style={styles.header}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          autoFocus
          placeholder="Description, amount or E-number"
          placeholderTextColor={p.muted}
          clearButtonMode="while-editing"
          returnKeyType="search"
          autoCorrect={false}
          accessibilityLabel="Search entries"
          style={[styles.input, { color: p.ink, backgroundColor: p.panel, borderColor: p.rule }]}
        />
        <Text accessibilityLiveRegion="polite" style={[styles.count, tabular, { color: p.muted }]}>
          {blank ? '' : plural(results.length, 'entry', 'entries')}
        </Text>
      </View>
      <FlashList
        data={results}
        renderItem={({ item }) => (
          <TapeRow entry={item.entry} balanceMinor={item.balanceMinor} currency={currency} fresh={false} onPress={openEntry} />
        )}
        keyExtractor={(item) => item.key}
        keyboardDismissMode="on-drag"
        ListEmptyComponent={(
          <View style={styles.empty}>
            {blank
              ? <EmptyState icon="search" title="Search the tape" />
              : <EmptyState icon="search" title="No matching entries" />}
          </View>
        )}
        contentContainerStyle={{ paddingBottom: insets.bottom + space.l }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  header: { paddingHorizontal: space.l, paddingTop: space.s, paddingBottom: space.s, gap: space.xs },
  input: {
    minHeight: MIN_TARGET, borderWidth: StyleSheet.hairlineWidth, borderRadius: RADIUS.panel,
    paddingHorizontal: space.m, fontSize: 17,
  },
  count: { fontSize: 13, paddingHorizontal: space.xs },
  empty: { paddingHorizontal: space.l, paddingTop: space.l },
});
