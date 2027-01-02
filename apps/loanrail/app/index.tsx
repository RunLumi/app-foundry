import { useCallback, useMemo } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { Stack, router } from 'expo-router';
import { Icon } from '@foundry/icons';
import { useReviewAtRest } from '@foundry/review-request';
import { editText, readDecimal, readTerm } from '../src/core/input';
import { addMonths, summarize } from '../src/core/loan';
import { matchingLoan, setDraft } from '../src/core/loans';
import { MAX_LOANS, MAX_MONTHS, MAX_PRINCIPAL, MAX_RATE, defaultInput, type LoanInput, type TermUnit } from '../src/core/types';
import { hapticSelection } from '../src/haptics';
import { decimalMark, monthYear, t } from '../src/i18n';
import { review } from '../src/review';
import { commit, getApp, useStore } from '../src/store';
import { useInk, type Ink } from '../src/theme';
import { IconButton } from '../src/ui/IconButton';
import { NumberField } from '../src/ui/NumberField';
import { PaymentRail } from '../src/ui/PaymentRail';
import { Stepper } from '../src/ui/Stepper';

const readMoney = (text: string): number | null => {
  const v = readDecimal(text, decimalMark, 2);
  return v !== null && v <= MAX_PRINCIPAL ? v : null;
};
const readRate = (text: string): number | null => {
  const v = readDecimal(text, decimalMark, 3);
  return v !== null && v <= MAX_RATE ? v : null;
};

function change(patch: Partial<LoanInput>): void {
  const app = getApp();
  const draft = { ...app.draft, ...patch };
  // Keep the one-time extra inside the term.
  const next = draft.lumpAt > draft.months ? { ...draft, lumpAt: draft.months } : draft;
  commit(setDraft(app, next));
}

/** The unit the term is shown in: a term that is not whole years is always shown in months. */
function shownUnit(months: number, unit: TermUnit): TermUnit {
  return unit === 'years' && months % 12 === 0 ? 'years' : 'months';
}

function setUnit(unit: TermUnit): void {
  const app = getApp();
  hapticSelection();
  const months = unit === 'years' && app.draft.months % 12 !== 0 ? Math.min(MAX_MONTHS, Math.max(12, Math.round(app.draft.months / 12) * 12)) : app.draft.months;
  const draft = { ...app.draft, months, lumpAt: Math.min(app.draft.lumpAt, months) };
  commit({ ...app, draft, prefs: { ...app.prefs, termUnit: unit } });
}

function UnitSwitch({ ink, unit }: { ink: Ink; unit: TermUnit }) {
  const options: [TermUnit, string][] = [['years', t.years], ['months', t.months]];
  return (
    <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', backgroundColor: ink.ground, borderRadius: 14, padding: 3, borderWidth: 1, borderColor: ink.rule }}>
      {options.map(([u, label]) => {
        const on = u === unit;
        return (
          <Pressable key={u} onPress={() => setUnit(u)} accessibilityRole="radio" accessibilityState={{ checked: on }} accessibilityLabel={label}
            style={{ minHeight: 44, minWidth: 64, paddingHorizontal: 10, borderRadius: 11, alignItems: 'center', justifyContent: 'center',
              backgroundColor: on ? ink.accent : 'transparent' }}>
            <Text numberOfLines={1} style={{ color: on ? ink.onAccent : ink.ink, fontSize: 15, fontWeight: on ? '700' : '500' }}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function Fields({ ink, x, unit }: { ink: Ink; x: LoanInput; unit: TermUnit }) {
  const shown = shownUnit(x.months, unit);
  const termText = String(shown === 'years' ? x.months / 12 : x.months);
  const readTermChecked = (text: string) => {
    const m = readTerm(text, shown);
    return m !== null && m >= 1 && m <= MAX_MONTHS ? m : null;
  };
  return (
    <View style={{ backgroundColor: ink.card, borderRadius: 24, borderWidth: 1, borderColor: ink.rule, padding: 16, gap: 18 }}>
      <NumberField ink={ink} icon="money" label={t.amount} text={editText(x.principal, decimalMark, 2)} read={readMoney}
        onValue={(principal) => change({ principal })} error={t.amountError} />
      <NumberField ink={ink} icon="number" label={t.rate} hint={t.rateHint} text={editText(x.rate, decimalMark, 3)} read={readRate}
        onValue={(rate) => change({ rate })} error={t.rateError} />
      <NumberField ink={ink} icon="calendar" label={t.term} text={termText} read={readTermChecked}
        onValue={(months) => change({ months })} error={t.termError} trailing={<UnitSwitch ink={ink} unit={shown} />} />
      <Stepper ink={ink} icon="today" label={t.firstPayment} value={monthYear(x.start)}
        onLess={() => { hapticSelection(); change({ start: addMonths(x.start, -1) }); }}
        onMore={() => { hapticSelection(); change({ start: addMonths(x.start, 1) }); }}
        lessLabel={t.earlierMonth} moreLabel={t.laterMonth} lessDisabled={x.start.y <= 1900 && x.start.m === 1} moreDisabled={x.start.y >= 2999 && x.start.m === 12} />
      <View style={{ height: 1, backgroundColor: ink.rule }} />
      <NumberField ink={ink} icon="add" label={t.extraMonthly} hint={t.extraHint} text={x.extra === 0 ? '' : editText(x.extra, decimalMark, 2)} read={readMoney}
        onValue={(extra) => change({ extra })} error={t.amountError} emptyValue={0} />
      <NumberField ink={ink} icon="coins" label={t.lump} text={x.lump === 0 ? '' : editText(x.lump, decimalMark, 2)} read={readMoney}
        onValue={(lump) => change({ lump })} error={t.amountError} emptyValue={0} />
      {x.lump > 0 ? (
        <Stepper ink={ink} icon="target" label={t.lumpAt(x.lumpAt)} value={monthYear(addMonths(x.start, x.lumpAt - 1))}
          onLess={() => { hapticSelection(); change({ lumpAt: x.lumpAt - 1 }); }}
          onMore={() => { hapticSelection(); change({ lumpAt: x.lumpAt + 1 }); }}
          lessLabel={t.earlierPayment} moreLabel={t.laterPayment} lessDisabled={x.lumpAt <= 1} moreDisabled={x.lumpAt >= x.months} />
      ) : null}
    </View>
  );
}

function Actions({ ink, canSave, savedName }: { ink: Ink; canSave: boolean; savedName: string | null }) {
  const full = getApp().loans.length >= MAX_LOANS;
  return (
    <View style={{ gap: 10 }}>
      {savedName ? (
        <View accessible style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 4 }}>
          <Icon name="ok" size={16} color={ink.ok} />
          <Text numberOfLines={1} style={{ flex: 1, color: ink.muted, fontSize: 14 }}>{t.savedAs(savedName)}</Text>
        </View>
      ) : null}
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Pressable onPress={() => router.push('/schedule')} disabled={!canSave} accessibilityRole="button" accessibilityLabel={t.schedule} accessibilityState={{ disabled: !canSave }}
          style={({ pressed }) => ({ flex: 1, minHeight: 56, borderRadius: 28, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
            backgroundColor: pressed ? ink.cardPressed : ink.card, borderWidth: 1, borderColor: ink.rule, opacity: canSave ? 1 : 0.4 })}>
          <Icon name="list" size={20} color={ink.ink} />
          <Text numberOfLines={1} style={{ color: ink.ink, fontSize: 17, fontWeight: '700' }}>{t.schedule}</Text>
        </Pressable>
        <Pressable onPress={() => router.push('/save')} disabled={!canSave || full} accessibilityRole="button" accessibilityLabel={t.saveLoan}
          accessibilityHint={full ? t.full : undefined} accessibilityState={{ disabled: !canSave || full }}
          style={({ pressed }) => ({ flex: 1, minHeight: 56, borderRadius: 28, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
            backgroundColor: ink.accent, opacity: !canSave || full ? 0.4 : pressed ? 0.85 : 1 })}>
          <Icon name="save" size={20} color={ink.onAccent} />
          <Text numberOfLines={1} style={{ color: ink.onAccent, fontSize: 17, fontWeight: '700' }}>{t.saveLoan}</Text>
        </Pressable>
      </View>
      {full ? <Text style={{ color: ink.muted, fontSize: 13, paddingHorizontal: 4 }}>{t.full}</Text> : null}
    </View>
  );
}

export default function CalculatorScreen() {
  const ink = useInk();
  const { app, unreadable } = useStore();
  const s = useMemo(() => summarize(app.draft), [app.draft]);
  useReviewAtRest(review, useCallback(() => !unreadable, [unreadable]));
  const saved = matchingLoan(app);
  const startOver = () => {
    hapticSelection();
    commit(setDraft(getApp(), defaultInput(Date.now())));
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Stack.Screen options={{ headerRight: () => (
        <View style={{ flexDirection: 'row' }}>
          <IconButton icon="archive" label={t.savedLoans} color={ink.ink} pressed={ink.cardPressed} onPress={() => router.push('/loans')} />
          <IconButton icon="settings" label={t.openSettings} color={ink.ink} pressed={ink.cardPressed} onPress={() => router.push('/settings')} />
        </View>
      ) }} />
      <ScrollView keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag" contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 48, width: '100%', maxWidth: 720, alignSelf: 'center' }}>
        {unreadable ? (
          <View style={{ flexDirection: 'row', gap: 10, padding: 14, borderRadius: 16, backgroundColor: ink.card, borderWidth: 1, borderColor: ink.warn }}>
            <Icon name="warning" size={20} color={ink.warn} />
            <Text style={{ flex: 1, color: ink.ink, fontSize: 15 }}>{t.unreadable}</Text>
          </View>
        ) : null}
        <PaymentRail ink={ink} input={app.draft} s={s} />
        <Fields ink={ink} x={app.draft} unit={app.prefs.termUnit} />
        <Actions ink={ink} canSave={s.count > 0} savedName={saved?.name ?? null} />
        <View style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-start', paddingHorizontal: 4 }}>
          <Icon name="info" size={16} color={ink.muted} />
          <Text style={{ flex: 1, color: ink.muted, fontSize: 13 }}>{t.estimateNote}</Text>
        </View>
        <Pressable onPress={startOver} accessibilityRole="button" accessibilityLabel={t.startOver}
          style={({ pressed }) => ({ alignSelf: 'center', minHeight: 44, paddingHorizontal: 16, borderRadius: 22, flexDirection: 'row', alignItems: 'center', gap: 6,
            backgroundColor: pressed ? ink.cardPressed : 'transparent' })}>
          <Icon name="undo" size={16} color={ink.muted} />
          <Text style={{ color: ink.muted, fontSize: 15, fontWeight: '600' }}>{t.startOver}</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
