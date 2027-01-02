import { useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Icon } from '@foundry/icons';
import { summarize } from '../src/core/loan';
import { deleteLoan, openLoan } from '../src/core/loans';
import type { SavedLoan } from '../src/core/types';
import { hapticSelection } from '../src/haptics';
import { money, rateText, t } from '../src/i18n';
import { commit, getApp, useStore } from '../src/store';
import { numberText, useInk, type Ink } from '../src/theme';
import { Empty } from '../src/ui/Empty';
import { IconButton } from '../src/ui/IconButton';
import { termText } from '../src/ui/termText';

function LoanCard({ ink, loan, picked, onPick }: { ink: Ink; loan: SavedLoan; picked: boolean; onPick: () => void }) {
  const s = summarize(loan.input);
  const rate = t.ratePerYear(rateText(loan.input.rate));
  const term = termText(loan.input.months);
  const open = () => {
    commit(openLoan(getApp(), loan.id));
    router.back();
  };
  const remove = () => {
    Alert.alert(t.deleteTitle(loan.name), t.deleteMessage, [
      { text: t.cancel, style: 'cancel' },
      { text: t.delete, style: 'destructive', onPress: () => commit(deleteLoan(getApp(), loan.id)) },
    ]);
  };
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', borderRadius: 20, backgroundColor: ink.card, borderWidth: picked ? 2 : 1,
      borderColor: picked ? ink.accent : ink.rule, paddingLeft: 4, paddingRight: 4 }}>
      <Pressable onPress={onPick} accessibilityRole="checkbox" accessibilityState={{ checked: picked }} accessibilityLabel={t.pickSpoken(loan.name)}
        style={{ width: 48, height: 48, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: 26, height: 26, borderRadius: 8, borderWidth: 2, borderColor: picked ? ink.accent : ink.muted,
          backgroundColor: picked ? ink.accent : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
          {picked ? <Icon name="check" size={16} color={ink.onAccent} /> : null}
        </View>
      </Pressable>
      <Pressable onPress={open} accessibilityRole="button" accessibilityLabel={t.loanSpoken(loan.name, money(s.payment), rate, term)} accessibilityHint={t.openLoan}
        style={({ pressed }) => ({ flex: 1, paddingVertical: 14, paddingHorizontal: 6, borderRadius: 14, backgroundColor: pressed ? ink.cardPressed : 'transparent', gap: 2 })}>
        <Text numberOfLines={1} style={{ color: ink.ink, fontSize: 17, fontWeight: '700' }}>{loan.name}</Text>
        <Text numberOfLines={1} style={[numberText, { color: ink.ink, fontSize: 15 }]}>{t.perMonth(money(s.payment))}</Text>
        <Text numberOfLines={1} style={[numberText, { color: ink.muted, fontSize: 13 }]}>{`${money(loan.input.principal)} · ${rate} · ${term}`}</Text>
      </Pressable>
      <IconButton icon="delete" label={`${t.delete} ${loan.name}`} color={ink.muted} pressed={ink.cardPressed} size={20} onPress={remove} />
    </View>
  );
}

/** Saved loans. Tap one to put it on the calculator; tick two to compare them. */
export default function LoansScreen() {
  const ink = useInk();
  const { app } = useStore();
  const [picked, setPicked] = useState<readonly string[]>([]);
  const live = picked.filter((id) => app.loans.some((l) => l.id === id));
  const toggle = (id: string) => {
    hapticSelection();
    setPicked((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur.filter((x) => app.loans.some((l) => l.id === x)), id].slice(-2)));
  };
  const ready = live.length === 2;

  if (app.loans.length === 0) {
    return <Empty ink={ink} icon="archive" title={t.loansEmpty} hint={t.loansEmptyHint} />;
  }
  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 10, paddingBottom: 120, width: '100%', maxWidth: 720, alignSelf: 'center' }}>
        {app.loans.length >= 2 ? (
          <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', paddingHorizontal: 4, paddingBottom: 4 }}>
            <Icon name="swap" size={16} color={ink.muted} />
            <Text style={{ flex: 1, color: ink.muted, fontSize: 14 }}>{t.pickTwo}</Text>
          </View>
        ) : null}
        {app.loans.map((l) => <LoanCard key={l.id} ink={ink} loan={l} picked={live.includes(l.id)} onPick={() => toggle(l.id)} />)}
      </ScrollView>
      {app.loans.length >= 2 ? (
        <View pointerEvents="box-none" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: 16, paddingBottom: 32, alignItems: 'center' }}>
          <Pressable onPress={() => router.push({ pathname: '/compare', params: { a: live[0], b: live[1] } })} disabled={!ready}
            accessibilityRole="button" accessibilityLabel={t.compare} accessibilityHint={ready ? undefined : t.pickTwo} accessibilityState={{ disabled: !ready }}
            style={({ pressed }) => ({ width: '100%', maxWidth: 480, minHeight: 56, borderRadius: 28, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
              backgroundColor: ink.accent, opacity: ready ? (pressed ? 0.85 : 1) : 0.4 })}>
            <Icon name="swap" size={20} color={ink.onAccent} />
            <Text style={{ color: ink.onAccent, fontSize: 17, fontWeight: '700' }}>{t.compare}</Text>
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}
