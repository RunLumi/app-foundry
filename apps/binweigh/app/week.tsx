/** The week's total first, then the bin bar, the reasons and the costliest items. */
import { useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { router, Stack } from 'expo-router';
import { useTrack } from '@foundry/telemetry';
import { previousWeek, weekRange } from '../src/domain/days.ts';
import { byLocalDay } from '../src/domain/history.ts';
import { byReason, discardsIn, pricedCost, topItems, totals } from '../src/domain/ledger.ts';
import { costLabel, formatMoney } from '../src/domain/money.ts';
import { REASON_INFO } from '../src/domain/reasons.ts';
import type { Discard, Ledger } from '../src/domain/types.ts';
import { formatWeight } from '../src/domain/units.ts';
import { shareCsv } from '../src/services/share.ts';
import { useStore } from '../src/state/store.ts';
import { BinBar } from '../src/ui/BinBar.tsx';
import { Choice } from '../src/ui/Choice.tsx';
import { longDay, shortDay } from '../src/ui/dates.ts';
import { failed } from '../src/ui/dialogs.ts';
import { Empty } from '../src/ui/Empty.tsx';
import { IconButton } from '../src/ui/IconButton.tsx';
import { LedgerRow } from '../src/ui/LedgerRow.tsx';
import { Say } from '../src/ui/Say.tsx';
import { Section } from '../src/ui/Section.tsx';
import { SPACE, useColors } from '../src/ui/tokens.ts';
import { DiscardRow } from '../src/views/DiscardRow.tsx';
import { useToday } from '../src/views/useToday.ts';

type Which = 'this' | 'last';

function Reasons({ ledger, week }: Readonly<{ ledger: Ledger; week: readonly Discard[] }>) {
  const colors = useColors();
  const { unit, currency } = ledger.settings;
  const rows = byReason(week);
  return (
    <>
      <Section>
        <BinBar rows={rows} />
      </Section>
      <Section title="Reasons">
        {rows.map((r) => (
          <LedgerRow
            key={r.reason}
            icon={REASON_INFO[r.reason].icon}
            iconColor={colors.reasons[r.reason]}
            title={REASON_INFO[r.reason].label}
            detail={`${r.percent}% of weight`}
            value={formatWeight(r.grams, unit)}
            subvalue={costLabel(pricedCost(r), currency)}
          />
        ))}
      </Section>
      <Section title="Costliest items">
        {topItems(week, 3).map((t) => (
          <LedgerRow
            key={t.itemId}
            icon="tag"
            title={ledger.items.find((i) => i.id === t.itemId)?.name ?? ''}
            detail={t.count === 1 ? '1 discard' : `${t.count} discards`}
            value={formatWeight(t.grams, unit)}
            subvalue={costLabel(pricedCost(t), currency)}
          />
        ))}
      </Section>
    </>
  );
}

/** Every discard of the week, so a wrong one can be found and removed. */
function Days({ ledger, week }: Readonly<{ ledger: Ledger; week: readonly Discard[] }>) {
  return (
    <>
      {byLocalDay(week).map(({ day, rows }) => (
        <Section key={day} title={longDay(day)}>
          {rows.map((d) => (
            <DiscardRow key={d.id} ledger={ledger} discard={d} pressable />
          ))}
        </Section>
      ))}
    </>
  );
}

export default function Week() {
  const { ledger } = useStore();
  const [which, setWhich] = useState<Which>('this');
  const track = useTrack();
  useEffect(() => {
    track('week_viewed', { feature: 'week' });
  }, [track]);
  const thisWeek = weekRange(useToday(), ledger.settings.weekStart);
  const range = which === 'this' ? thisWeek : previousWeek(thisWeek);
  const week = discardsIn(ledger.discards, range);
  const sum = totals(week);
  const cost = pricedCost(sum);
  const exportCsv = (): void => {
    shareCsv(ledger, week).then(
      () => track('export_shared', { feature: 'week' }),
      () => failed('Export CSV failed', 'The file could not be shared.', exportCsv),
    );
  };
  return (
    <ScrollView contentContainerStyle={{ padding: SPACE * 2 }}>
      <Stack.Screen
        options={{
          headerRight: () =>
            week.length > 0 ? (
              <IconButton icon="share" label="Export week as CSV" onPress={exportCsv} />
            ) : null,
        }}
      />
      <Choice
        label="Week"
        options={[
          { value: 'this', label: 'This week' },
          { value: 'last', label: 'Last week' },
        ]}
        value={which}
        onChange={setWhich}
      />
      <Say as="caption" tone="soft" style={{ marginTop: SPACE * 2 }}>
        {`${shortDay(range.start)} to ${shortDay(range.end)}`}
      </Say>
      <Say as="display">{formatWeight(sum.grams, ledger.settings.unit)}</Say>
      <Say as="title" tone="accent">
        {cost === null ? 'No price' : `${formatMoney(cost, ledger.settings.currency)} est.`}
      </Say>
      {sum.unpriced > 0 ? (
        <Say as="caption" tone="soft">{`${sum.unpriced} without a price`}</Say>
      ) : null}
      {week.length > 0 ? (
        <>
          <Reasons ledger={ledger} week={week} />
          <Days ledger={ledger} week={week} />
        </>
      ) : (
        <Empty
          line={which === 'this' ? 'Nothing logged this week' : 'Nothing logged last week'}
          onLog={() => router.push('/log')}
        />
      )}
    </ScrollView>
  );
}
