import { Text, View } from 'react-native';
import { Icon, type IconName } from '@foundry/icons';
import { principalShare, type Summary } from '../core/loan';
import type { LoanInput } from '../core/types';
import { money, monthYear, t } from '../i18n';
import { numberText, type Ink } from '../theme';
import { SplitBar } from './SplitBar';

function Figure({ ink, icon, label, value }: { ink: Ink; icon: IconName; label: string; value: string }) {
  return (
    <View accessible accessibilityLabel={`${label}: ${value}`} style={{ flexGrow: 1, flexBasis: '45%', gap: 2 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Icon name={icon} size={14} color={ink.onRailMuted} />
        <Text style={{ color: ink.onRailMuted, fontSize: 13 }}>{label}</Text>
      </View>
      <Text numberOfLines={1} adjustsFontSizeToFit style={[numberText, { color: ink.onRail, fontSize: 19, fontWeight: '700' }]}>{value}</Text>
    </View>
  );
}

function Legend({ ink, swatch, hatched, label, value }: { ink: Ink; swatch: string; hatched?: boolean; label: string; value: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexShrink: 1 }}>
      <View style={{ width: 12, height: 12, borderRadius: 3, backgroundColor: swatch, overflow: 'hidden' }}>
        {hatched ? <View style={{ width: 3, height: 20, marginLeft: 4, marginTop: -4, backgroundColor: ink.rail, opacity: 0.3, transform: [{ rotate: '35deg' }] }} /> : null}
      </View>
      <Text numberOfLines={1} style={[numberText, { color: ink.onRailMuted, fontSize: 13, flexShrink: 1 }]}>{`${label} ${value}`}</Text>
    </View>
  );
}

/** The dark panel at the top: the payment big, the split bar, then the four figures that decide a loan. */
export function PaymentRail({ ink, input, s }: { ink: Ink; input: LoanInput; s: Summary }) {
  const empty = s.count === 0;
  return (
    <View style={{ backgroundColor: ink.rail, borderRadius: 28, padding: 20, gap: 16 }}>
      <View accessible accessibilityRole="header" accessibilityLabel={empty ? t.nothingBorrowed : `${t.monthlyPayment}: ${money(s.payment)}${input.extra > 0 ? `, ${t.plusExtra(money(input.extra))}` : ''}`}>
        <Text style={{ color: ink.onRailMuted, fontSize: 15, fontWeight: '600' }}>{t.monthlyPayment}</Text>
        {empty ? (
          <Text style={{ color: ink.onRail, fontSize: 17, marginTop: 8 }}>{t.nothingBorrowed}</Text>
        ) : (
          <>
            <Text numberOfLines={1} adjustsFontSizeToFit style={[numberText, { color: ink.onRail, fontSize: 52, fontWeight: '800', letterSpacing: -1, writingDirection: 'ltr' }]}>
              {money(s.payment)}
            </Text>
            {input.extra > 0 ? <Text style={[numberText, { color: ink.onRailMuted, fontSize: 15 }]}>{t.plusExtra(money(input.extra))}</Text> : null}
          </>
        )}
      </View>
      {empty ? null : (
        <>
          <View style={{ gap: 8 }}>
            <SplitBar ink={ink} share={principalShare(s, input.principal)} />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
              <Legend ink={ink} swatch={ink.principal} label={t.principal} value={money(input.principal)} />
              <Legend ink={ink} swatch={ink.interest} hatched label={t.interest} value={money(s.totalInterest)} />
            </View>
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', rowGap: 14, columnGap: 16 }}>
            <Figure ink={ink} icon="coins" label={t.totalInterest} value={money(s.totalInterest)} />
            <Figure ink={ink} icon="money" label={t.totalPaid} value={money(s.totalPaid)} />
            <Figure ink={ink} icon="finishFlag" label={t.lastPayment} value={s.payoff ? monthYear(s.payoff) : ''} />
            <Figure ink={ink} icon="calendar" label={t.term} value={t.payments(s.count)} />
          </View>
          {s.interestSaved > 0 ? (
            <View accessible style={{ flexDirection: 'row', gap: 10, alignItems: 'center', backgroundColor: 'rgba(245,239,226,0.1)', borderRadius: 16, padding: 12 }}>
              <Icon name="trend" size={20} color={ink.onRail} />
              <Text style={[numberText, { flex: 1, color: ink.onRail, fontSize: 15, fontWeight: '600' }]}>
                {s.monthsSaved > 0 ? t.saves(money(s.interestSaved), s.monthsSaved) : t.savesInterestOnly(money(s.interestSaved))}
              </Text>
            </View>
          ) : null}
        </>
      )}
    </View>
  );
}
