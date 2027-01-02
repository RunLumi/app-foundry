import { useCallback, useMemo } from 'react';
import { Text, View } from 'react-native';
import { Stack, useFocusEffect } from 'expo-router';
import { FlashList } from '@shopify/flash-list';
import { byYear, schedule, type Row, type YearTotal } from '../src/core/loan';
import { money, monthYear, t, yearText } from '../src/i18n';
import { review } from '../src/review';
import { shareSchedule } from '../src/share';
import { getApp, useStore } from '../src/store';
import { numberText, useInk, type Ink } from '../src/theme';
import { Empty } from '../src/ui/Empty';
import { IconButton } from '../src/ui/IconButton';

type Item = { readonly kind: 'year'; readonly y: YearTotal } | { readonly kind: 'row'; readonly r: Row };

function YearHeader({ ink, y }: { ink: Ink; y: YearTotal }) {
  return (
    <View accessible accessibilityRole="header"
      accessibilityLabel={`${t.yearRow(yearText(y.y))}: ${t.interest} ${money(y.interest)}, ${t.principal} ${money(y.principal)}, ${t.balance} ${money(y.balance)}`}
      style={{ paddingHorizontal: 16, paddingTop: 20, paddingBottom: 8, backgroundColor: ink.ground, gap: 4 }}>
      <Text style={[numberText, { color: ink.ink, fontSize: 22, fontWeight: '800' }]}>{t.yearRow(yearText(y.y))}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', columnGap: 14 }}>
        <Text style={[numberText, { color: ink.interestText, fontSize: 13, fontWeight: '600' }]}>{`${t.interest} ${money(y.interest)}`}</Text>
        <Text style={[numberText, { color: ink.muted, fontSize: 13 }]}>{`${t.principal} ${money(y.principal)}`}</Text>
        <Text style={[numberText, { color: ink.muted, fontSize: 13 }]}>{`${t.balance} ${money(y.balance)}`}</Text>
      </View>
    </View>
  );
}

function PaymentRow({ ink, r }: { ink: Ink; r: Row }) {
  const month = monthYear(r.when);
  return (
    <View accessible accessibilityLabel={t.rowSpoken(r.n, month, money(r.paid), money(r.interest), money(r.principal + r.extra), money(r.balance))}
      style={{ marginHorizontal: 16, paddingVertical: 10, paddingHorizontal: 12, borderBottomWidth: 1, borderColor: ink.rule, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <View style={{ width: 76 }}>
        <Text style={[numberText, { color: ink.ink, fontSize: 15, fontWeight: '600' }]}>{month}</Text>
        <Text style={[numberText, { color: ink.muted, fontSize: 12 }]}>{t.paymentNo(r.n)}</Text>
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text numberOfLines={1} style={[numberText, { color: ink.ink, fontSize: 16, fontWeight: '700' }]}>{money(r.paid)}</Text>
        <Text style={[numberText, { color: ink.muted, fontSize: 12 }]}>
          {`${t.interest} ${money(r.interest)} · ${t.principal} ${money(r.principal)}`}
        </Text>
        {r.extra > 0 ? <Text style={[numberText, { color: ink.ok, fontSize: 12, fontWeight: '600' }]}>{`+ ${t.extra} ${money(r.extra)}`}</Text> : null}
      </View>
      <View style={{ alignItems: 'flex-end' }}>
        <Text style={{ color: ink.muted, fontSize: 11 }}>{t.balance}</Text>
        <Text numberOfLines={1} style={[numberText, { color: ink.ink, fontSize: 14, fontWeight: '600' }]}>{money(r.balance)}</Text>
      </View>
    </View>
  );
}

/** Every payment, grouped under a header per calendar year with that year's totals. */
export default function ScheduleScreen() {
  const ink = useInk();
  const { app } = useStore();
  const rows = useMemo(() => schedule(app.draft), [app.draft]);
  const items = useMemo(() => {
    const years = new Map(byYear(rows).map((y) => [y.y, y]));
    const out: Item[] = [];
    let prev: number | null = null;
    for (const r of rows) {
      const y = years.get(r.when.y);
      if (r.when.y !== prev && y) out.push({ kind: 'year', y });
      prev = r.when.y;
      out.push({ kind: 'row', r });
    }
    return out;
  }, [rows]);
  useFocusEffect(useCallback(() => () => { if (schedule(getApp().draft).length > 0) review.completed(); }, []));

  return (
    <>
      <Stack.Screen options={{ headerRight: () => (
        <IconButton icon="share" label={t.shareCsv} color={ink.ink} pressed={ink.cardPressed} disabled={rows.length === 0} onPress={() => void shareSchedule(rows)} />
      ) }} />
      {rows.length === 0 ? (
        <Empty ink={ink} icon="list" title={t.scheduleTitle} hint={t.nothingBorrowed} />
      ) : (
        <FlashList data={items} getItemType={(i) => i.kind}
          keyExtractor={(i) => (i.kind === 'year' ? `y${i.y.y}` : `r${i.r.n}`)}
          renderItem={({ item }) => (item.kind === 'year' ? <YearHeader ink={ink} y={item.y} /> : <PaymentRow ink={ink} r={item.r} />)}
          contentContainerStyle={{ paddingBottom: 40 }} />
      )}
    </>
  );
}
