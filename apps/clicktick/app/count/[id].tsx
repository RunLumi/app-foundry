import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Pressable, Text, View, useWindowDimensions, type AccessibilityActionEvent } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import { Icon } from '@foundry/icons';
import { bump, canUndo, crossedGoal, findCounter, goalProgress, goalReached, reset, undo, undoReset } from '../../src/core/counters';
import { clock, lastMinute, runningPace, sinceLastTap } from '../../src/core/pace';
import { announcement } from '../../src/core/announce';
import { MAX_COUNT, type Counter, type Session } from '../../src/core/types';
import { hapticCount, hapticSelection, hapticSuccess } from '../../src/haptics';
import { dec, num, t } from '../../src/i18n';
import { newId } from '../../src/ids';
import { review } from '../../src/review';
import { commit, getApp, useStore } from '../../src/store';
import { PLATES, useInk } from '../../src/theme';
import { DigitWindows, fitHeight } from '../../src/ui/DigitWindows';
import { GoalBar } from '../../src/ui/GoalBar';
import { IconButton } from '../../src/ui/IconButton';
import { HoldButton } from '../../src/ui/HoldButton';

const AWAKE_TAG = 'clicktick-counting';
const UNDO_RESET_MS = 6000;
let readerOn = false;

/** What a screen reader hears after a change: the number, plus the goal or the limit when this change reached it. */
function spokenChange(before: Counter | undefined, after: Counter | undefined): string | null {
  if (!after) return null;
  const said = announcement(before, after);
  return said === 'goal' ? `${num(after.count)}. ${t.goalReached}` : said === 'limit' ? `${num(after.count)}. ${t.atLimit}` : num(after.count);
}

/** Re-renders once a second so "last tap … ago" and the session clock move. */
function useNow(active: boolean): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!active) return undefined;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [active]);
  return now;
}

export default function CountScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const ink = useInk();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const { app } = useStore();
  const c = findCounter(app, id ?? '');
  const [filed, setFiled] = useState<Session | null>(null);
  const filedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const now = useNow(!!c && c.taps.length > 0);

  useEffect(() => {
    if (!app.prefs.keepAwake) return undefined;
    activateKeepAwakeAsync(AWAKE_TAG).catch(() => undefined);
    return () => { void deactivateKeepAwake(AWAKE_TAG).catch(() => undefined); };
  }, [app.prefs.keepAwake]);

  useEffect(() => () => { if (filedTimer.current) clearTimeout(filedTimer.current); }, []);

  useEffect(() => {
    AccessibilityInfo.isScreenReaderEnabled().then((v) => { readerOn = v; }).catch(() => undefined);
    const sub = AccessibilityInfo.addEventListener('screenReaderChanged', (v) => { readerOn = v; });
    return () => sub.remove();
  }, []);

  if (!c) return null;

  const plate = PLATES[c.color];
  const stepText = num(c.step);
  const spoken = t.cardSpoken(c.name, num(c.count), c.goal === null ? null : num(c.goal));

  const change = (direction: 1 | -1, quiet = false) => {
    const before = findCounter(getApp(), c.id);
    const next = bump(getApp(), c.id, direction, Date.now());
    if (next === getApp()) return;
    commit(next);
    if (filed) setFiled(null);
    const after = findCounter(next, c.id);
    if (crossedGoal(before, after)) hapticSuccess();
    else if (getApp().prefs.haptics) hapticCount();
    if (!quiet && readerOn && announcement(before, after) !== null) AccessibilityInfo.announceForAccessibility(spokenChange(before, after) ?? '');
  };

  const onAction = (e: AccessibilityActionEvent) => {
    const before = findCounter(getApp(), c.id);
    if (e.nativeEvent.actionName === 'increment') change(1, true);
    if (e.nativeEvent.actionName === 'decrement') change(-1, true);
    const text = spokenChange(before, findCounter(getApp(), c.id));
    if (text) AccessibilityInfo.announceForAccessibility(text);
  };

  const onMinus = () => {
    change(-1);
    const after = findCounter(getApp(), c.id);
    if (readerOn && after) AccessibilityInfo.announceForAccessibility(num(after.count));
  };

  const onUndo = () => {
    commit(undo(getApp(), c.id));
    hapticSelection();
    const after = findCounter(getApp(), c.id);
    if (readerOn && after) AccessibilityInfo.announceForAccessibility(num(after.count));
  };

  const doReset = () => {
    const out = reset(getApp(), c.id, newId(), Date.now());
    if (!out.session) return;
    commit(out.state);
    hapticSuccess();
    review.completed();
    setFiled(out.session);
    AccessibilityInfo.announceForAccessibility(t.savedToHistory);
    if (filedTimer.current) clearTimeout(filedTimer.current);
    filedTimer.current = setTimeout(() => setFiled(null), UNDO_RESET_MS);
  };

  const doUndoReset = () => {
    if (!filed) return;
    commit(undoReset(getApp(), filed));
    hapticSelection();
    setFiled(null);
  };

  const pace = runningPace(c);
  const since = sinceLastTap(c, now);
  const facts: string[] = [];
  if (c.startedAt !== null && since !== null) {
    facts.push(t.sessionTime(clock(now - c.startedAt)));
    facts.push(t.sinceLast(clock(since)));
    const minute = lastMinute(c.taps, now);
    if (minute > 0) facts.push(t.lastMinute(num(minute)));
    else if (pace !== null) facts.push(t.pace(dec(pace)));
  }
  const plateWidth = width - 32;
  const digitH = fitHeight(plateWidth - 32, String(c.count).length, Math.min(140, height * 0.16));
  const progress = goalProgress(c);
  const atLimit = c.count + c.step > MAX_COUNT;

  return (
    <View style={{ flex: 1, backgroundColor: ink.ground, paddingTop: insets.top, paddingBottom: Math.max(insets.bottom, 12) }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, gap: 2 }}>
        <IconButton icon="chevronLeft" label={t.back} color={ink.ink} pressed={ink.cardPressed} onPress={() => router.back()} />
        <Text accessibilityRole="header" numberOfLines={1} style={{ flex: 1, color: ink.ink, fontSize: 19, fontWeight: '700' }}>{c.name}</Text>
        <IconButton icon="undo" label={t.undo} color={ink.ink} pressed={ink.cardPressed} disabled={!canUndo(c)}
          onPress={onUndo} />
        <IconButton icon="decrement" label={t.minus(stepText)} color={ink.ink} pressed={ink.cardPressed} disabled={c.count - c.step < 0}
          onPress={onMinus} />
        <IconButton icon="edit" label={t.edit} color={ink.ink} pressed={ink.cardPressed}
          onPress={() => router.push({ pathname: '/edit', params: { id: c.id } })} />
      </View>

      <Pressable
        onPressIn={() => change(1)}
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={spoken}
        accessibilityHint={t.plateHint(stepText)}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={onAction}
        style={({ pressed }) => ({ flex: 1, margin: 16, borderRadius: 32, backgroundColor: pressed ? plate.pressed : plate.face,
          alignItems: 'center', justifyContent: 'center', padding: 16, gap: 20 })}>
        <DigitWindows ink={ink} count={c.count} height={digitH} />
        {progress !== null && c.goal !== null ? (
          <View style={{ width: '70%', gap: 8, alignItems: 'center' }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
            <View style={{ width: '100%' }}><GoalBar progress={progress} track={`${plate.on}33`} fill={plate.on} height={8} /></View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Icon name={goalReached(c) ? 'ok' : 'target'} size={18} color={plate.on} />
              <Text style={{ color: plate.on, fontSize: 17, fontWeight: '700' }}>
                {goalReached(c) ? t.goalReached : t.goalShort(num(c.goal))}
              </Text>
            </View>
          </View>
        ) : null}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
          <Icon name="increment" size={18} color={plate.on} />
          <Text style={{ color: plate.on, fontSize: 17, fontWeight: '600' }}>{atLimit ? t.atLimit : stepText}</Text>
        </View>
      </Pressable>

      {filed ? (
        <View accessibilityLiveRegion="polite" style={{ marginHorizontal: 16, marginBottom: 8, minHeight: 52, borderRadius: 18, backgroundColor: ink.accent,
          flexDirection: 'row', alignItems: 'center', paddingLeft: 16, gap: 10 }}>
          <Icon name="history" size={20} color={ink.onAccent} />
          <Text style={{ flex: 1, color: ink.onAccent, fontSize: 16, fontWeight: '600' }}>{t.savedToHistory}</Text>
          <Pressable onPress={doUndoReset} accessibilityRole="button" accessibilityLabel={t.undoReset}
            style={({ pressed }) => ({ minHeight: 48, paddingHorizontal: 18, justifyContent: 'center', flexDirection: 'row', alignItems: 'center', gap: 6, opacity: pressed ? 0.7 : 1 })}>
            <Icon name="undo" size={18} color={ink.onAccent} />
            <Text style={{ color: ink.onAccent, fontSize: 16, fontWeight: '800' }}>{t.undoReset}</Text>
          </Pressable>
        </View>
      ) : null}

      <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, gap: 8 }}>
        <View style={{ flex: 1, gap: 2 }}>
          {facts.length === 0 ? (
            <Text style={{ color: ink.muted, fontSize: 15 }}>{t.notStarted}</Text>
          ) : facts.map((f) => <Text key={f} numberOfLines={1} style={{ color: ink.muted, fontSize: 14 }}>{f}</Text>)}
        </View>
        <IconButton icon="history" label={t.history} color={ink.ink} pressed={ink.cardPressed}
          onPress={() => router.push({ pathname: '/history/[id]', params: { id: c.id } })} />
        <HoldButton ink={ink} label={t.reset} hint={t.resetHint} disabled={c.count === 0 && c.taps.length === 0} onHold={doReset} />
      </View>
    </View>
  );
}
