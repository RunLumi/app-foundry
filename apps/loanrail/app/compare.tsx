import { useCallback } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useFocusEffect, useLocalSearchParams } from 'expo-router';
import { Icon, type IconName } from '@foundry/icons';
import { compare, type Side, type Summary } from '../src/core/loan';
import type { SavedLoan } from '../src/core/types';
import { money, monthYear, rateText, t } from '../src/i18n';
import { review } from '../src/review';
import { useStore } from '../src/store';
import { numberText, useInk, type Ink } from '../src/theme';
import { Empty } from '../src/ui/Empty';
import { termText } from '../src/ui/termText';

interface Line {
  readonly icon: IconName;
  readonly label: string;
  readonly a: string;
  readonly b: string;
  /** Which side is lower (better), when lower is better for this line. */
  readonly low?: Side;
}

function Cell({ ink, text, best }: { ink: Ink; text: string; best: boolean }) {
  return (
    <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 4 }}>
      <Text numberOfLines={1} adjustsFontSizeToFit style={[numberText, { flexShrink: 1, color: ink.ink, fontSize: 16, fontWeight: best ? '800' : '500' }]}>{text}</Text>
      {best ? <Icon name="check" size={14} color={ink.ok} /> : null}
    </View>
  );
}

function Verdict({ ink, icon, text }: { ink: Ink; icon: IconName; text: string }) {
  return (
    <View accessible style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
      <Icon name={icon} size={20} color={ink.onRail} />
      <Text style={[numberText, { flex: 1, color: ink.onRail, fontSize: 16, fontWeight: '600' }]}>{text}</Text>
    </View>
  );
}

const lines = (a: SavedLoan, b: SavedLoan, sa: Summary, sb: Summary, c: ReturnType<typeof compare>): Line[] => [
  { icon: 'money', label: t.monthlyPayment, a: money(sa.payment), b: money(sb.payment), low: c.lowerPayment },
  { icon: 'coins', label: t.totalInterest, a: money(sa.totalInterest), b: money(sb.totalInterest), low: c.cheaper },
  { icon: 'receipt', label: t.totalPaid, a: money(sa.totalPaid), b: money(sb.totalPaid) },
  { icon: 'finishFlag', label: t.lastPayment, a: sa.payoff ? monthYear(sa.payoff) : '', b: sb.payoff ? monthYear(sb.payoff) : '' },
  { icon: 'calendar', label: t.term, a: termText(a.input.months), b: termText(b.input.months) },
  { icon: 'number', label: t.rate, a: t.ratePerYear(rateText(a.input.rate)), b: t.ratePerYear(rateText(b.input.rate)) },
  { icon: 'money', label: t.amount, a: money(a.input.principal), b: money(b.input.principal) },
];

/** Two saved loans side by side, with one plain sentence on each of cost and monthly payment. */
export default function CompareScreen() {
  const ink = useInk();
  const { app } = useStore();
  const params = useLocalSearchParams<{ a?: string; b?: string }>();
  const a = app.loans.find((l) => l.id === params.a);
  const b = app.loans.find((l) => l.id === params.b);
  useFocusEffect(useCallback(() => () => review.completed(), []));
  if (!a || !b) return <Empty ink={ink} icon="swap" title={t.compareTitle} hint={t.pickTwo} />;
  const c = compare(a.input, b.input);
  const nameOf = (side: Side) => (side === 'a' ? a.name : b.name);

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 16, width: '100%', maxWidth: 720, alignSelf: 'center' }}>
      <View style={{ backgroundColor: ink.rail, borderRadius: 24, padding: 18, gap: 12 }}>
        <Verdict ink={ink} icon="coins" text={c.cheaper === 'same' ? t.sameCost : t.cheaper(nameOf(c.cheaper), money(c.interestGap))} />
        <Verdict ink={ink} icon="money" text={c.lowerPayment === 'same' ? t.samePayment : t.lowerPayment(nameOf(c.lowerPayment), money(c.paymentGap))} />
      </View>
      <View style={{ backgroundColor: ink.card, borderRadius: 24, borderWidth: 1, borderColor: ink.rule, overflow: 'hidden' }}>
        <View style={{ flexDirection: 'row', gap: 12, padding: 16, borderBottomWidth: 1, borderColor: ink.rule }}>
          <Text numberOfLines={2} accessibilityRole="header" style={{ flex: 1, color: ink.ink, fontSize: 17, fontWeight: '800' }}>{a.name}</Text>
          <Text numberOfLines={2} accessibilityRole="header" style={{ flex: 1, color: ink.ink, fontSize: 17, fontWeight: '800' }}>{b.name}</Text>
        </View>
        {lines(a, b, c.a, c.b, c).map((l, i) => (
          <View key={i} accessible accessibilityLabel={`${l.label}: ${a.name} ${l.a}, ${b.name} ${l.b}`}
            style={{ paddingHorizontal: 16, paddingVertical: 12, gap: 6, borderTopWidth: i === 0 ? 0 : 1, borderColor: ink.rule }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Icon name={l.icon} size={14} color={ink.muted} />
              <Text style={{ color: ink.muted, fontSize: 13 }}>{l.label}</Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <Cell ink={ink} text={l.a} best={l.low === 'a'} />
              <Cell ink={ink} text={l.b} best={l.low === 'b'} />
            </View>
          </View>
        ))}
      </View>
      <View style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-start', paddingHorizontal: 4 }}>
        <Icon name="info" size={16} color={ink.muted} />
        <Text style={{ flex: 1, color: ink.muted, fontSize: 13 }}>{t.estimateNote}</Text>
      </View>
    </ScrollView>
  );
}
