import { useCallback, useSyncExternalStore } from 'react';
import { AccessibilityInfo, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { Stack, router } from 'expo-router';
import { Icon } from '@foundry/icons';
import { useReviewAtRest } from '@foundry/review-request';
import { announcement } from '../src/core/announce';
import { addCounter, bump, crossedGoal, findCounter, goalProgress, goalReached, nextName } from '../src/core/counters';
import { MAX_COUNT, MAX_COUNTERS, type Counter } from '../src/core/types';
import { hapticCount, hapticSelection, hapticSuccess } from '../src/haptics';
import { num, t } from '../src/i18n';
import { newId } from '../src/ids';
import { acceptNudges, declineNudges, getMemory, subscribeMemory } from '../src/bell';
import { moreText, nudgeText } from '../src/i18n/extra';
import { DEMO_ENABLED } from '../src/demo';
import { review } from '../src/review';
import { commit, getApp, useStore } from '../src/store';
import { PLATES, useInk, type Ink } from '../src/theme';
import { DigitWindows, fitHeight } from '../src/ui/DigitWindows';
import { Empty } from '../src/ui/Empty';
import { GoalBar } from '../src/ui/GoalBar';
import { IconButton } from '../src/ui/IconButton';
import { PrimaryButton } from '../src/ui/PrimaryButton';

function CounterCard({ ink, c, width }: { ink: Ink; c: Counter; width: number }) {
  const plate = PLATES[c.color];
  const progress = goalProgress(c);
  const digits = String(c.count).length;
  const height = fitHeight(width - 48, digits, 46);
  return (
    <Pressable onPress={() => router.push({ pathname: '/count/[id]', params: { id: c.id } })} accessibilityRole="button"
      accessibilityLabel={t.cardSpoken(c.name, num(c.count), c.goal === null ? null : num(c.goal))} accessibilityHint={t.openHint}
      accessibilityActions={[{ name: 'activate' }, { name: 'increment', label: moreText.quickAdd(num(c.step), c.name) }]}
      onAccessibilityAction={(e) => { if (e.nativeEvent.actionName === 'increment') quickCount(c.id); else router.push({ pathname: '/count/[id]', params: { id: c.id } }); }}
      style={({ pressed }) => ({ backgroundColor: pressed ? ink.cardPressed : ink.card, borderRadius: 24, borderWidth: 1,
        borderColor: ink.rule, overflow: 'hidden', flexDirection: 'row' })}>
      <View style={{ width: 10, backgroundColor: plate.face }} />
      <View style={{ flex: 1, padding: 16, gap: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Text numberOfLines={2} style={{ flex: 1, color: ink.ink, fontSize: 18, fontWeight: '600' }}>{c.name}</Text>
          {goalReached(c) ? <Icon name="ok" size={20} color={ink.ok} /> : null}
          <IconButton icon="increment" label={moreText.quickAdd(num(c.step), c.name)} color={ink.ink} pressed={ink.cardPressed}
            disabled={c.count + c.step > MAX_COUNT} onPress={() => quickCount(c.id)}
            style={{ backgroundColor: ink.ground, borderWidth: 1, borderColor: ink.rule }} />
          <Icon name="chevronRight" size={16} color={ink.muted} />
        </View>
        <DigitWindows ink={ink} count={c.count} height={height} />
        {progress !== null && c.goal !== null ? (
          <View style={{ gap: 6 }}>
            <GoalBar progress={progress} track={ink.rule} fill={plate.face} />
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Icon name="target" size={14} color={ink.muted} />
              <Text style={{ color: ink.muted, fontSize: 14 }}>{t.goalShort(num(c.goal))}</Text>
            </View>
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

/** The nudge offer: shown once the user has filed a first session and has not answered yet. One line, two buttons. */
function NudgeOffer({ ink }: { ink: Ink }) {
  return (
    <View style={{ padding: 16, borderRadius: 20, backgroundColor: ink.card, borderWidth: 1, borderColor: ink.rule, gap: 12 }}>
      <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
        <Icon name="bell" size={22} color={ink.ink} />
        <Text accessibilityRole="header" style={{ flex: 1, color: ink.ink, fontSize: 17, fontWeight: '700' }}>{nudgeText.offerTitle}</Text>
      </View>
      <Text style={{ color: ink.muted, fontSize: 15 }}>{nudgeText.offerBody}</Text>
      <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
        <PrimaryButton ink={ink} icon="bell" label={nudgeText.offerYes} onPress={() => void acceptNudges()} />
        <Pressable onPress={declineNudges} accessibilityRole="button" accessibilityLabel={nudgeText.offerNo}
          style={({ pressed }) => ({ minHeight: 52, paddingHorizontal: 18, borderRadius: 26, justifyContent: 'center', flexDirection: 'row', alignItems: 'center', gap: 8,
            backgroundColor: pressed ? ink.cardPressed : 'transparent', borderWidth: 1, borderColor: ink.rule })}>
          <Icon name="close" size={18} color={ink.ink} />
          <Text style={{ color: ink.ink, fontSize: 17, fontWeight: '600' }}>{nudgeText.offerNo}</Text>
        </Pressable>
      </View>
    </View>
  );
}

function create(): void {
  const app = getApp();
  if (app.counters.length >= MAX_COUNTERS) return;
  const id = newId();
  hapticSelection();
  commit(addCounter(app, id, nextName(app, t.defaultName), Date.now()));
  router.push({ pathname: '/count/[id]', params: { id } });
}

function quickCount(id: string): void {
  const app = getApp();
  const before = findCounter(app, id);
  const next = bump(app, id, 1, Date.now());
  if (next === app) return;
  commit(next);
  const after = findCounter(next, id);
  if (crossedGoal(before, after)) hapticSuccess();
  else if (next.prefs.haptics) hapticCount();
  const said = announcement(before, after);
  if (after) AccessibilityInfo.announceForAccessibility(said === 'goal' ? `${num(after.count)}. ${t.goalReached}` : said === 'limit' ? `${num(after.count)}. ${t.atLimit}` : num(after.count));
}

export default function CountersScreen() {
  const ink = useInk();
  const { ready, app, unreadable } = useStore();
  const { width } = useWindowDimensions();
  const cardWidth = Math.min(width, 720) - 32;
  const memory = useSyncExternalStore(subscribeMemory, getMemory);
  const offer = !DEMO_ENABLED && ready && !unreadable && memory.answer === null && app.sessions.length > 0;
  useReviewAtRest(review, useCallback(() => !unreadable && !offer, [unreadable, offer]));

  return (
    <>
      <Stack.Screen options={{ headerRight: () => (
        <IconButton icon="settings" label={t.openSettings} color={ink.ink} pressed={ink.cardPressed} onPress={() => router.push('/settings')} />
      ) }} />
      <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ padding: 16, gap: 14, paddingBottom: 120,
        width: '100%', maxWidth: 720, alignSelf: 'center' }}>
        {unreadable ? (
          <View style={{ flexDirection: 'row', gap: 10, padding: 14, borderRadius: 16, backgroundColor: ink.card, borderWidth: 1, borderColor: ink.warn }}>
            <Icon name="warning" size={20} color={ink.warn} />
            <Text style={{ flex: 1, color: ink.ink, fontSize: 15 }}>{t.unreadable}</Text>
          </View>
        ) : null}
        {offer ? <NudgeOffer ink={ink} /> : null}
        {ready && app.counters.length === 0 ? (
          <Empty ink={ink} icon="number" title={t.emptyTitle} hint={t.emptyHint}>
            <View style={{ marginTop: 12 }}><PrimaryButton ink={ink} icon="add" label={t.addCounter} onPress={create} /></View>
          </Empty>
        ) : null}
        {app.counters.map((c) => <CounterCard key={c.id} ink={ink} c={c} width={cardWidth} />)}
      </ScrollView>
      {app.counters.length > 0 && app.counters.length < MAX_COUNTERS ? (
        <View pointerEvents="box-none" style={{ position: 'absolute', left: 0, right: 0, bottom: 32, alignItems: 'center' }}>
          <PrimaryButton ink={ink} icon="add" label={t.addCounter} onPress={create} />
        </View>
      ) : null}
    </>
  );
}
