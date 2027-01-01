import { useCallback, useSyncExternalStore } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { Stack, router } from 'expo-router';
import { Icon } from '@foundry/icons';
import { useReviewAtRest } from '@foundry/review-request';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { natural, parseNotation, prettyNotation } from '../src/core/dice';
import { addDie, canAdd, countOf, flatOf, modeOf, removeDie, roll, setMode, setTray, stepFlat, trayFormula, type Mode } from '../src/core/tray';
import { MAX_FLAT, MAX_PRESETS, TRAY_DICE, type Preset } from '../src/core/types';
import { hapticRoll, hapticSelection, hapticSuccess } from '../src/haptics';
import { signed, t } from '../src/i18n';
import { newId } from '../src/ids';
import { secureRandom } from '../src/random';
import { acceptNudges, declineNudges, getMemory, subscribeMemory } from '../src/bell';
import { DEMO_ENABLED } from '../src/demo';
import { review } from '../src/review';
import { commit, getApp, useStore } from '../src/store';
import { numberText, useInk, type Ink } from '../src/theme';
import { IconButton } from '../src/ui/IconButton';
import { RollWell } from '../src/ui/RollWell';

/** The nudge offer appears once the user has rolled this many times and has not answered. */
const OFFER_AFTER = 5;

function doRoll(from: Preset | null): void {
  const app = getApp();
  const formula = from === null ? trayFormula(app.tray) : (() => { const p = parseNotation(from.notation); return p.ok ? p.formula : null; })();
  if (!formula || formula.terms.length === 0) return;
  const base = from === null ? app : setTray(app, from.notation);
  const out = roll(base, formula, secureRandom, newId(), Date.now(), from);
  commit(out.state);
  if (natural(out.roll.groups) === 'crit') hapticSuccess();
  else if (out.state.prefs.haptics) hapticRoll();
}

function edit(next: (tray: string) => string): void {
  const app = getApp();
  const tray = next(app.tray);
  if (tray === app.tray) return;
  hapticSelection();
  commit(setTray(app, tray));
}

function Chip({ ink, sides, count, disabled }: { ink: Ink; sides: number; count: number; disabled: boolean }) {
  const die = `d${sides}`;
  return (
    <Pressable onPress={() => edit((tr) => addDie(tr, sides))} onLongPress={() => edit((tr) => removeDie(tr, sides))} disabled={disabled && count === 0}
      accessibilityRole="adjustable" accessibilityLabel={t.chipSpoken(die, count)} accessibilityHint={t.chipHint}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement', label: t.takeOne(die) }]}
      onAccessibilityAction={(e) => edit((tr) => (e.nativeEvent.actionName === 'decrement' ? removeDie(tr, sides) : addDie(tr, sides)))}
      style={({ pressed }) => ({ width: 64, height: 64, borderRadius: 18, alignItems: 'center', justifyContent: 'center',
        backgroundColor: count > 0 ? ink.ink : pressed ? ink.cardPressed : ink.card, borderWidth: 1, borderColor: count > 0 ? ink.ink : ink.rule,
        opacity: disabled && count === 0 ? 0.4 : 1, transform: [{ scale: pressed ? 0.94 : 1 }] })}>
      <Text style={[numberText, { color: count > 0 ? ink.ground : ink.ink, fontSize: 19, fontWeight: '800' }]}>{die}</Text>
      {count > 0 ? (
        <View style={{ position: 'absolute', top: -6, right: -6, minWidth: 24, height: 24, borderRadius: 12, paddingHorizontal: 5,
          backgroundColor: ink.accent, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: ink.ground }}>
          <Text style={[numberText, { color: ink.onAccent, fontSize: 12, fontWeight: '800' }]}>{count}</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

function ModeSegment({ ink, mode }: { ink: Ink; mode: Mode }) {
  const options: [Mode, string][] = [['normal', t.modeNormal], ['advantage', t.modeAdvantage], ['disadvantage', t.modeDisadvantage]];
  return (
    <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', gap: 6, backgroundColor: ink.ground, borderRadius: 16, padding: 4 }}>
      {options.map(([m, label]) => {
        const on = m === mode;
        return (
          <Pressable key={m} onPress={() => edit((tr) => setMode(tr, m))} accessibilityRole="radio" accessibilityState={{ checked: on }} accessibilityLabel={label}
            style={{ flex: 1, minHeight: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 4, paddingHorizontal: 4,
              backgroundColor: on ? ink.card : 'transparent', borderWidth: on ? 1 : 0, borderColor: ink.rule }}>
            {m !== 'normal' ? <Icon name={m === 'advantage' ? 'keepHigh' : 'keepLow'} size={14} color={ink.ink} /> : null}
            <Text numberOfLines={1} adjustsFontSizeToFit style={{ color: ink.ink, fontSize: 14, fontWeight: on ? '700' : '500' }}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function Builder({ ink, tray }: { ink: Ink; tray: string }) {
  const empty = tray === '';
  const flat = flatOf(tray);
  const mode = modeOf(tray);
  const addable = canAdd(tray);
  return (
    <View style={{ backgroundColor: ink.card, borderRadius: 24, borderWidth: 1, borderColor: ink.rule, padding: 16, gap: 14 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
        <Text numberOfLines={2} adjustsFontSizeToFit style={[numberText, { flex: 1, color: empty ? ink.muted : ink.ink, fontSize: empty ? 16 : 24, fontWeight: empty ? '500' : '800', writingDirection: 'ltr' }]}>
          {empty ? t.emptyTray : prettyNotation(tray)}
        </Text>
        <IconButton icon="pencil" label={t.typeDice} color={ink.ink} pressed={ink.cardPressed} onPress={() => router.push('/notation')} />
        <IconButton icon="erase" label={t.clearTray} color={ink.ink} pressed={ink.cardPressed} disabled={empty} onPress={() => edit(() => '')} />
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center', direction: 'ltr' }}>
        {TRAY_DICE.map((sides) => <Chip key={sides} ink={ink} sides={sides} count={countOf(tray, sides)} disabled={!addable} />)}
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Icon name="plusMinus" size={20} color={ink.muted} />
        <Text style={{ flex: 1, color: ink.ink, fontSize: 17 }}>{t.modifier}</Text>
        <IconButton icon="decrement" label={t.lessModifier} color={ink.ink} pressed={ink.cardPressed} disabled={empty || flat <= -MAX_FLAT}
          onPress={() => edit((tr) => stepFlat(tr, -1))} style={{ borderWidth: 1, borderColor: ink.rule }} />
        <Text accessibilityLabel={`${t.modifier} ${signed(flat)}`} style={[numberText, { minWidth: 52, textAlign: 'center', color: ink.ink, fontSize: 22, fontWeight: '800' }]}>{signed(flat)}</Text>
        <IconButton icon="increment" label={t.moreModifier} color={ink.ink} pressed={ink.cardPressed} disabled={empty || flat >= MAX_FLAT}
          onPress={() => edit((tr) => stepFlat(tr, 1))} style={{ borderWidth: 1, borderColor: ink.rule }} />
      </View>
      {mode !== null ? <ModeSegment ink={ink} mode={mode} /> : null}
    </View>
  );
}

function PresetChip({ ink, p }: { ink: Ink; p: Preset }) {
  const open = () => router.push({ pathname: '/preset', params: { id: p.id } });
  return (
    <Pressable onPress={() => doRoll(p)} onLongPress={open} accessibilityRole="button" accessibilityLabel={t.presetSpoken(p.name, prettyNotation(p.notation))}
      accessibilityHint={t.presetHint} accessibilityActions={[{ name: 'activate' }, { name: 'longpress', label: t.editPreset }]}
      onAccessibilityAction={(e) => (e.nativeEvent.actionName === 'longpress' ? open() : doRoll(p))}
      style={({ pressed }) => ({ minHeight: 56, paddingLeft: 14, paddingRight: 6, borderRadius: 18, flexDirection: 'row', alignItems: 'center', gap: 10,
        backgroundColor: pressed ? ink.cardPressed : ink.card, borderWidth: 1, borderColor: ink.rule, maxWidth: '100%' })}>
      <Icon name="dice" size={20} color={ink.accent} />
      <View style={{ flexShrink: 1, paddingVertical: 8 }}>
        <Text numberOfLines={1} style={{ color: ink.ink, fontSize: 16, fontWeight: '700' }}>{p.name}</Text>
        <Text numberOfLines={1} style={[numberText, { color: ink.muted, fontSize: 13, writingDirection: 'ltr' }]}>{prettyNotation(p.notation)}</Text>
      </View>
      <IconButton icon="edit" label={t.editPreset} color={ink.muted} pressed={ink.cardPressed} size={18} onPress={open} />
    </Pressable>
  );
}

function Saved({ ink, presets, tray }: { ink: Ink; presets: readonly Preset[]; tray: string }) {
  const save = () => {
    if (getApp().presets.length >= MAX_PRESETS) { Alert.alert(t.full); return; }
    router.push({ pathname: '/preset', params: { notation: tray } });
  };
  return (
    <View style={{ gap: 10 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 4 }}>
        <Text accessibilityRole="header" style={{ flex: 1, color: ink.muted, fontSize: 13, fontWeight: '700', letterSpacing: 0.8 }}>{t.saved.toLocaleUpperCase()}</Text>
        <Pressable onPress={save} disabled={tray === ''} accessibilityRole="button" accessibilityLabel={t.saveTray} accessibilityState={{ disabled: tray === '' }}
          style={({ pressed }) => ({ minHeight: 44, paddingHorizontal: 14, borderRadius: 22, flexDirection: 'row', alignItems: 'center', gap: 6,
            backgroundColor: pressed ? ink.cardPressed : 'transparent', borderWidth: 1, borderColor: ink.rule, opacity: tray === '' ? 0.4 : 1 })}>
          <Icon name="save" size={16} color={ink.ink} />
          <Text style={{ color: ink.ink, fontSize: 15, fontWeight: '600' }}>{t.saveTray}</Text>
        </Pressable>
      </View>
      {presets.length === 0 ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 20, borderWidth: 1, borderStyle: 'dashed', borderColor: ink.rule }}>
          <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: ink.card, alignItems: 'center', justifyContent: 'center' }}>
            <Icon name="save" size={22} color={ink.ink} />
          </View>
          <Text style={{ flex: 1, color: ink.muted, fontSize: 15 }}>{t.savedEmpty}</Text>
        </View>
      ) : (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {presets.map((p) => <PresetChip key={p.id} ink={ink} p={p} />)}
        </View>
      )}
    </View>
  );
}

function NudgeOffer({ ink }: { ink: Ink }) {
  return (
    <View style={{ padding: 16, borderRadius: 20, backgroundColor: ink.card, borderWidth: 1, borderColor: ink.rule, gap: 12 }}>
      <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
        <Icon name="bell" size={22} color={ink.ink} />
        <Text accessibilityRole="header" style={{ flex: 1, color: ink.ink, fontSize: 17, fontWeight: '700' }}>{t.offerTitle}</Text>
      </View>
      <Text style={{ color: ink.muted, fontSize: 15 }}>{t.offerBody}</Text>
      <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
        <Pressable onPress={() => void acceptNudges()} accessibilityRole="button" accessibilityLabel={t.offerYes}
          style={({ pressed }) => ({ minHeight: 48, paddingHorizontal: 18, borderRadius: 24, flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: ink.ink, opacity: pressed ? 0.8 : 1 })}>
          <Icon name="bell" size={18} color={ink.ground} />
          <Text style={{ color: ink.ground, fontSize: 16, fontWeight: '700' }}>{t.offerYes}</Text>
        </Pressable>
        <Pressable onPress={declineNudges} accessibilityRole="button" accessibilityLabel={t.offerNo}
          style={({ pressed }) => ({ minHeight: 48, paddingHorizontal: 18, borderRadius: 24, flexDirection: 'row', alignItems: 'center', gap: 8,
            backgroundColor: pressed ? ink.cardPressed : 'transparent', borderWidth: 1, borderColor: ink.rule })}>
          <Icon name="close" size={18} color={ink.ink} />
          <Text style={{ color: ink.ink, fontSize: 16, fontWeight: '600' }}>{t.offerNo}</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function TrayScreen() {
  const ink = useInk();
  const insets = useSafeAreaInsets();
  const { ready, app, unreadable } = useStore();
  const memory = useSyncExternalStore(subscribeMemory, getMemory);
  const offer = !DEMO_ENABLED && ready && !unreadable && memory.answer === null && app.rolls.length >= OFFER_AFTER;
  useReviewAtRest(review, useCallback(() => !unreadable && !offer, [unreadable, offer]));
  const last = app.rolls[app.rolls.length - 1] ?? null;
  const canRoll = app.tray !== '';

  return (
    <>
      <Stack.Screen options={{ headerRight: () => (
        <View style={{ flexDirection: 'row' }}>
          <IconButton icon="history" label={t.history} color={ink.ink} pressed={ink.cardPressed} onPress={() => router.push('/history')} />
          <IconButton icon="settings" label={t.openSettings} color={ink.ink} pressed={ink.cardPressed} onPress={() => router.push('/settings')} />
        </View>
      ) }} />
      <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ padding: 16, gap: 16, paddingBottom: 120 + insets.bottom,
        width: '100%', maxWidth: 720, alignSelf: 'center' }}>
        {unreadable ? (
          <View style={{ flexDirection: 'row', gap: 10, padding: 14, borderRadius: 16, backgroundColor: ink.card, borderWidth: 1, borderColor: ink.warn }}>
            <Icon name="warning" size={20} color={ink.warn} />
            <Text style={{ flex: 1, color: ink.ink, fontSize: 15 }}>{t.unreadable}</Text>
          </View>
        ) : null}
        {offer ? <NudgeOffer ink={ink} /> : null}
        <RollWell ink={ink} roll={last} />
        <Builder ink={ink} tray={app.tray} />
        <Saved ink={ink} presets={app.presets} tray={app.tray} />
      </ScrollView>
      <View pointerEvents="box-none" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingBottom: Math.max(insets.bottom, 16), paddingTop: 12, paddingHorizontal: 16, alignItems: 'center' }}>
        <Pressable onPress={() => doRoll(null)} disabled={!canRoll} accessibilityRole="button" accessibilityLabel={canRoll ? t.rollSpoken(prettyNotation(app.tray)) : t.roll}
          accessibilityState={{ disabled: !canRoll }}
          style={({ pressed }) => ({ width: '100%', maxWidth: 480, minHeight: 64, borderRadius: 32, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
            backgroundColor: ink.accent, opacity: canRoll ? (pressed ? 0.85 : 1) : 0.4, transform: [{ scale: pressed ? 0.98 : 1 }],
            shadowColor: '#000', shadowOpacity: 0.18, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 4 })}>
          <Icon name="dice" size={26} color={ink.onAccent} />
          <Text style={{ color: ink.onAccent, fontSize: 20, fontWeight: '800' }}>{t.roll}</Text>
        </Pressable>
      </View>
    </>
  );
}
