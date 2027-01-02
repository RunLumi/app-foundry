/** Today: what went in the bin, in weight and money, and the next discard one tap away. */
import { ScrollView, View } from 'react-native';
import { router, Stack } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useReviewAtRest } from '@foundry/review-request';
import { weekRange } from '../src/domain/days.ts';
import { byReason, discardsIn, newestFirst, pricedCost, totals } from '../src/domain/ledger.ts';
import { costLabel, formatMoney } from '../src/domain/money.ts';
import { recentUsed } from '../src/domain/recent.ts';
import type { Ledger } from '../src/domain/types.ts';
import { formatWeight } from '../src/domain/units.ts';
import { review } from '../src/services/review.ts';
import { current, useStore } from '../src/state/store.ts';
import { BinBar } from '../src/ui/BinBar.tsx';
import { Chip } from '../src/ui/Chip.tsx';
import { longDay } from '../src/ui/dates.ts';
import { Empty } from '../src/ui/Empty.tsx';
import { IconButton } from '../src/ui/IconButton.tsx';
import { PrimaryButton } from '../src/ui/PrimaryButton.tsx';
import { Say } from '../src/ui/Say.tsx';
import { Section } from '../src/ui/Section.tsx';
import { SPACE, useColors } from '../src/ui/tokens.ts';
import { DiscardRow } from '../src/views/DiscardRow.tsx';
import { Recovery } from '../src/views/Recovery.tsx';
import { questionPending, useNudgeQuestion } from '../src/views/useNudgeQuestion.ts';
import { useToday } from '../src/views/useToday.ts';

const RECENT = 6;

const openLog = () => router.push('/log');
const openLogFor = (item: string) => router.push({ pathname: '/log', params: { item } });

function Figures({ ledger, today }: Readonly<{ ledger: Ledger; today: string }>) {
  const { unit, currency } = ledger.settings;
  const day = totals(ledger.discards.filter((d) => d.day === today));
  const cost = pricedCost(day);
  return (
    <>
      <Say as="caption" tone="soft">
        {longDay(today)}
      </Say>
      <Say as="display" accessibilityLabel={`Today ${formatWeight(day.grams, unit)}`}>
        {formatWeight(day.grams, unit)}
      </Say>
      <Say as="title" tone="accent">
        {cost === null ? 'No price' : `${formatMoney(cost, currency)} est.`}
      </Say>
      {day.unpriced > 0 ? (
        <Say as="caption" tone="soft">{`${day.unpriced} without a price`}</Say>
      ) : null}
    </>
  );
}

/** One tap on a chip opens the sheet with that item chosen. */
function Recent({ ledger }: Readonly<{ ledger: Ledger }>) {
  const items = recentUsed(ledger, RECENT);
  if (items.length === 0) return null;
  return (
    <Section title="Recent">
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: SPACE }}>
        {items.map((i) => (
          <Chip key={i.id} label={i.name} onPress={() => openLogFor(i.id)} />
        ))}
      </View>
    </Section>
  );
}

function ThisWeek({ ledger, today }: Readonly<{ ledger: Ledger; today: string }>) {
  const { unit, currency, weekStart } = ledger.settings;
  const week = discardsIn(ledger.discards, weekRange(today, weekStart));
  if (week.length === 0) return null;
  const sum = totals(week);
  return (
    <Section
      title={`This week ${formatWeight(sum.grams, unit)} · ${costLabel(pricedCost(sum), currency)}`}
    >
      <BinBar rows={byReason(week)} small />
    </Section>
  );
}

function Nav() {
  return (
    <View style={{ flexDirection: 'row' }}>
      <IconButton icon="chart" label="Week" onPress={() => router.push('/week')} />
      <IconButton icon="list" label="Items" onPress={() => router.push('/items')} />
      <IconButton icon="settings" label="Settings" onPress={() => router.push('/settings')} />
    </View>
  );
}

function Log({ ledger, today }: Readonly<{ ledger: Ledger; today: string }>) {
  const rows = newestFirst(ledger.discards.filter((d) => d.day === today));
  return (
    <>
      <Figures ledger={ledger} today={today} />
      <Recent ledger={ledger} />
      <ThisWeek ledger={ledger} today={today} />
      <Section>
        {rows.length === 0 ? (
          <Empty line="Nothing logged today" />
        ) : (
          rows.map((d) => <DiscardRow key={d.id} ledger={ledger} discard={d} />)
        )}
      </Section>
    </>
  );
}

export default function Today() {
  const { ledger, unreadable } = useStore();
  const today = useToday();
  const insets = useSafeAreaInsets();
  const colors = useColors();
  useNudgeQuestion();
  // Not while the nudge question is up, or while something is wrong.
  useReviewAtRest(review, () => !questionPending() && !current().unreadable);
  return (
    <View style={{ flex: 1, backgroundColor: colors.paper }}>
      {/* No way to export or back up while the log is closed: it would write an empty file. */}
      <Stack.Screen options={{ headerRight: () => (unreadable ? null : <Nav />) }} />
      <ScrollView contentContainerStyle={{ padding: SPACE * 2 }}>
        {unreadable ? <Recovery /> : <Log ledger={ledger} today={today} />}
      </ScrollView>
      {unreadable ? null : (
        <View style={{ padding: SPACE * 2, paddingBottom: Math.max(insets.bottom, SPACE * 2) }}>
          <PrimaryButton label="Log discard" icon="add" onPress={openLog} />
        </View>
      )}
    </View>
  );
}
