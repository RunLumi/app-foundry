import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlashList } from '@shopify/flash-list';
import { useFocusEffect, useRouter } from 'expo-router';
import { Icon } from '@foundry/icons';
import { dayKey } from './dates.ts';
import { demoPlants, demoRoute, demoShot } from './demo';
import { bySchedule, daysUntil, needsWater, snoozePlant, statusOf, thirst, waterPlant, type Plant } from './domain';
import { hapticSelection, hapticSuccess } from './haptics';
import { caps, s } from './i18n';
import { niceDay } from './format';
import { syncReminders } from './reminders';
import { review } from './review';
import { load, setDemo, updatePlant, useStore } from './store';
import { SPOT_ICON, display, numeric, statusLook, useTone, type Tone } from './theme';
import { Button, RoundButton } from './ui';

type Item = { kind: 'hero' } | { kind: 'section'; title: string } | { kind: 'plant'; plant: Plant };
interface Undo { text: string; before: Plant[]; verb: 'Watered' | 'Snoozed' }

const dueText = (plant: Plant, today: string): string => s.due(daysUntil(plant, today));

function Hero({ t, plants, today, onWaterAll }: { t: Tone; plants: Plant[]; today: string; onWaterAll: () => void }) {
  const due = plants.filter((p) => needsWater(p, today));
  if (plants.length === 0) return null;
  if (due.length === 0) {
    const next = bySchedule(plants, today)[0]!;
    return (
      <View accessible accessibilityLabel={s.allWateredSpoken(next.name, dueText(next, today))}
        style={{ backgroundColor: t.okTint, borderRadius: 28, padding: 22, gap: 6, flexDirection: 'row', alignItems: 'center' }}>
        <Icon name="done" size={44} color={t.accent} />
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={{ color: t.ink, fontSize: 24, fontWeight: '800', fontFamily: display }}>{s.allWatered}</Text>
          <Text style={{ color: t.muted, fontSize: 15 }}>{s.nextUp(next.name, dueText(next, today))}</Text>
        </View>
      </View>
    );
  }
  return (
    <View style={{ backgroundColor: t.accent, borderRadius: 28, padding: 22, gap: 14 }}>
      <View accessible accessibilityLabel={s.needWaterSpoken(due.length)} style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 12 }}>
        <Text maxFontSizeMultiplier={1.3} style={{ color: t.onAccent, fontSize: 76, lineHeight: 80, fontWeight: '800', ...numeric }}>{due.length}</Text>
        <Text maxFontSizeMultiplier={1.6} style={{ color: t.onAccent, fontSize: 18, fontWeight: '600', paddingBottom: 12, flex: 1 }}>
          {s.needWater(due.length)}
        </Text>
      </View>
      <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
        {due.slice(0, 12).map((p) => <Icon key={p.id} name="drop" size={20} color={t.onAccent} />)}
      </View>
      <Pressable onPress={onWaterAll} accessibilityRole="button" accessibilityLabel={due.length === 1 ? s.waterOneSpoken(due[0]!.name) : s.waterAllSpoken(due.length)}
        style={({ pressed }) => ({ minHeight: 52, borderRadius: 26, backgroundColor: t.card, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: pressed ? 0.9 : 1 })}>
        <Icon name="drop" size={20} color={t.accent} />
        <Text style={{ color: t.accent, fontSize: 17, fontWeight: '800', fontFamily: display }}>{s.waterAll}</Text>
      </Pressable>
    </View>
  );
}

function PlantRow({ t, plant, today, onWater, onSnooze, onOpen }: { t: Tone; plant: Plant; today: string; onWater: (p: Plant) => void; onSnooze: (p: Plant) => void; onOpen: (p: Plant) => void }) {
  const status = statusOf(plant, today);
  const look = statusLook(status, t);
  const done = plant.history.includes(today);
  const fill = Math.min(1, thirst(plant, today));
  const label = s.rowSpoken(plant.name, dueText(plant, today), plant.intervalDays);
  const actions: { name: string; label?: string }[] = [
    ...(done ? [] : [{ name: 'water', label: s.water }]),
    ...(needsWater(plant, today) && !done ? [{ name: 'snooze', label: s.snoozeDay }] : []),
    { name: 'activate' },
  ];
  const hint = actions.length > 1 ? s.rowHintActions : s.rowHintEdit;
  return (
    <Pressable onPress={() => onOpen(plant)} accessibilityRole="button" accessibilityLabel={label} accessibilityHint={hint}
      accessibilityActions={actions}
      onAccessibilityAction={(e) => {
        const a = e.nativeEvent.actionName;
        if (a === 'water') onWater(plant);
        else if (a === 'snooze') onSnooze(plant);
        else if (a === 'activate') onOpen(plant);
      }}
      style={({ pressed }) => ({ backgroundColor: t.card, borderRadius: 22, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderColor: t.line, opacity: pressed ? 0.92 : 1 })}>
      <View style={{ width: 52, height: 52, borderRadius: 16, backgroundColor: look.bg, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={SPOT_ICON[plant.spot]} size={26} color={look.fg} />
      </View>
      <View style={{ flex: 1, gap: 6 }}>
        <Text numberOfLines={1} style={{ color: t.ink, fontSize: 18, fontWeight: '700', fontFamily: display }}>{plant.name}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Icon name={look.icon} size={15} color={look.fg} />
          <Text numberOfLines={1} style={{ color: look.fg, fontSize: 14, fontWeight: '700' }}>{dueText(plant, today)}</Text>
          <Text numberOfLines={1} style={{ color: t.muted, fontSize: 14 }}>· {s.everyShort(plant.intervalDays)}</Text>
        </View>
        <View style={{ height: 6, borderRadius: 3, backgroundColor: status === 'late' ? t.lateTint : t.okTint, overflow: 'hidden' }}>
          <View style={{ height: 6, width: `${Math.round(fill * 100)}%`, backgroundColor: status === 'late' ? t.late : t.accent, borderRadius: 3 }} />
        </View>
      </View>
      {done
        ? <View accessible accessibilityLabel={s.wateredTodaySpoken(plant.name)} style={{ width: 48, height: 48, alignItems: 'center', justifyContent: 'center' }}><Icon name="done" size={28} color={t.accent} /></View>
        : <RoundButton t={t} icon="drop" fill label={s.waterOneSpoken(plant.name)} onPress={() => onWater(plant)} />}
    </Pressable>
  );
}

function Empty({ t, onAdd }: { t: Tone; onAdd: () => void }) {
  return (
    <View style={{ alignItems: 'center', gap: 14, paddingVertical: 48, paddingHorizontal: 24 }}>
      <View style={{ width: 112, height: 112, borderRadius: 56, backgroundColor: t.okTint, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="leaf" size={56} color={t.accent} />
      </View>
      <Text style={{ color: t.ink, fontSize: 24, fontWeight: '800', fontFamily: display }}>{s.emptyTitle}</Text>
      <Text style={{ color: t.muted, fontSize: 16, textAlign: 'center' }}>{s.emptyBody}</Text>
      <Button t={t} icon="add" label={s.addPlant} onPress={onAdd} />
    </View>
  );
}

export default function LeafApp() {
  const t = useTone();
  const router = useRouter();
  const { ready, plants, settings } = useStore();
  const [today, setToday] = useState(() => dayKey(new Date()));
  const [undo, setUndo] = useState<Undo | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // False as soon as the user starts another action or leaves the screen; gates the review request.
  const idle = useRef(true);

  useEffect(() => {
    const shot = demoShot();
    if (shot) { setDemo(demoPlants(shot)); const r = demoRoute(); if (r) setTimeout(() => router.push(r as never), 300); } else void load();
  }, [router]);
  // A new day starts while the app is open or in the background.
  useFocusEffect(useCallback(() => { setToday(dayKey(new Date())); }, []));
  useFocusEffect(useCallback(() => () => { idle.current = false; }, []));
  useEffect(() => { if (ready) void syncReminders(plants, settings.reminders, settings.hour).catch(() => undefined); }, [ready, plants, settings]);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const items = useMemo<Item[]>(() => {
    const sorted = bySchedule(plants, today);
    const due = sorted.filter((p) => daysUntil(p, today) <= 0);
    const rest = sorted.filter((p) => daysUntil(p, today) > 0);
    const out: Item[] = [{ kind: 'hero' }];
    if (due.length) out.push({ kind: 'section', title: s.waterNow }, ...due.map((plant): Item => ({ kind: 'plant', plant })));
    if (rest.length) out.push({ kind: 'section', title: due.length ? s.comingUp : s.yourPlants }, ...rest.map((plant): Item => ({ kind: 'plant', plant })));
    return out;
  }, [plants, today]);

  const showUndo = (u: Undo) => {
    if (timer.current) clearTimeout(timer.current);
    // A replaced watering can no longer be undone, so it counts now.
    if (undo?.verb === 'Watered') review.completed();
    setUndo(u);
    timer.current = setTimeout(() => {
      setUndo(null);
      if (u.verb !== 'Watered') return;
      // One watering (or Water all) counts once its undo bar has gone; ask only if nothing happened since.
      review.completed();
      review.atRest(() => idle.current);
    }, 6000);
  };
  const settle = () => {
    idle.current = true;
  };
  const water = (p: Plant) => {
    idle.current = false;
    hapticSuccess();
    updatePlant(p.id, (cur) => waterPlant(cur, today));
    showUndo({ text: s.wateredOne(p.name), before: [p], verb: 'Watered' });
    settle();
  };
  const waterAll = () => {
    const due = plants.filter((p) => needsWater(p, today) && !p.history.includes(today));
    if (!due.length) return;
    idle.current = false;
    hapticSuccess();
    for (const p of due) updatePlant(p.id, (cur) => waterPlant(cur, today));
    showUndo({ text: due.length === 1 ? s.wateredOne(due[0]!.name) : s.wateredMany(due.length), before: due, verb: 'Watered' });
    settle();
  };
  const snooze = (p: Plant) => {
    idle.current = false;
    hapticSelection();
    updatePlant(p.id, (cur) => snoozePlant(cur, today));
    showUndo({ text: s.snoozedOne(p.name), before: [p], verb: 'Snoozed' });
  };
  const takeBack = () => {
    if (!undo) return;
    idle.current = false;
    if (timer.current) clearTimeout(timer.current);
    for (const p of undo.before) updatePlant(p.id, () => p);
    setUndo(null);
  };
  const add = () => { idle.current = false; router.push('/plant'); };
  const open = (p: Plant) => { idle.current = false; router.push({ pathname: '/plant', params: { id: p.id } }); };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1, backgroundColor: t.bg }}>
      <View style={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 4, flexDirection: 'row', alignItems: 'center' }}>
        <View style={{ flex: 1 }}>
          <Text style={{ color: t.muted, fontSize: 13, fontWeight: '700', letterSpacing: 1 }}>{caps(niceDay(today))}</Text>
          <Text accessibilityRole="header" style={{ color: t.ink, fontSize: 30, fontWeight: '800', fontFamily: display }}>{s.today}</Text>
        </View>
        <RoundButton t={t} icon="add" label={s.addPlant} onPress={add} />
        <RoundButton t={t} icon="settings" label={s.settings} onPress={() => { idle.current = false; router.push('/settings'); }} />
      </View>
      {ready && plants.length === 0 ? <Empty t={t} onAdd={add} /> : (
        <FlashList
          data={items}
          keyExtractor={(i) => (i.kind === 'plant' ? i.plant.id : i.kind === 'section' ? 's-' + i.title : 'hero')}
          getItemType={(i) => i.kind}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 120 }}
          maxItemsInRecyclePool={20}
          renderItem={({ item }) => {
            if (item.kind === 'hero') return <View style={{ paddingBottom: 12 }}><Hero t={t} plants={plants} today={today} onWaterAll={waterAll} /></View>;
            if (item.kind === 'section') return <Text accessibilityRole="header" style={{ color: t.muted, fontSize: 13, fontWeight: '700', letterSpacing: 1, paddingTop: 8, paddingBottom: 8, paddingStart: 4 }}>{caps(item.title)}</Text>;
            return <View style={{ paddingBottom: 10 }}><PlantRow t={t} plant={item.plant} today={today} onWater={water} onSnooze={snooze} onOpen={open} /></View>;
          }}
        />
      )}
      {undo ? (
        <View accessibilityLiveRegion="polite" style={{ position: 'absolute', left: 16, right: 16, bottom: 28, backgroundColor: t.ink, borderRadius: 18, paddingStart: 18, paddingEnd: 6, minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Icon name={undo.verb === 'Snoozed' ? 'clock' : 'drop'} size={18} color={t.bg} />
          <Text numberOfLines={1} style={{ flex: 1, color: t.bg, fontSize: 16, fontWeight: '600' }}>{undo.text}</Text>
          <Pressable onPress={takeBack} accessibilityRole="button" accessibilityLabel={undo.verb === 'Snoozed' ? s.undoSnooze : s.undoWatering} style={{ minHeight: 48, paddingHorizontal: 14, flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Icon name="undo" size={18} color={t.bg} />
            <Text style={{ color: t.bg, fontSize: 16, fontWeight: '800' }}>{s.undo}</Text>
          </Pressable>
        </View>
      ) : null}
    </SafeAreaView>
  );
}
