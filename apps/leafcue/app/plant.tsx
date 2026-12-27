import { useMemo, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, View } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Icon } from '@foundry/icons';
import { addDays, dayKey, daysBetween } from '../src/dates';
import { InputError, MAX_INTERVAL, MAX_NAME, MAX_PLANTS, MIN_INTERVAL, SPOTS, cleanInput, editPlant, makePlant, needsWater, nextDue, rhythm, snoozePlant, type Plant, type Spot } from '../src/domain';
import { niceDay, shortDay } from '../src/format';
import { s, type Strings } from '../src/i18n';
import { hapticSelection, hapticSuccess } from '../src/haptics';
import { addPlant, getPlants, removePlant, updatePlant } from '../src/store';
import { SPOT_ICON, display, useTone } from '../src/theme';
import { Button, Chip, Section, Stepper } from '../src/ui';

const PRESETS = [3, 7, 14, 30] as const;
function problemText(e: InputError, t: Strings): string {
  switch (e.code) {
    case 'name': return t.errName;
    case 'nameLong': return t.errNameLong(MAX_NAME + 1);
    case 'spot': return t.errSpot;
    case 'interval': return t.errInterval(MIN_INTERVAL, MAX_INTERVAL);
    case 'day': return t.errDay;
    case 'future': return t.errFuture;
  }
}

const newId = () => 'p-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export default function PlantScreen() {
  const t = useTone();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const today = dayKey(new Date());
  const existing: Plant | undefined = useMemo(() => (id ? getPlants().find((p) => p.id === id) : undefined), [id]);
  const [name, setName] = useState(existing?.name ?? '');
  const [spot, setSpot] = useState<Spot>(existing?.spot ?? 'living');
  const [every, setEvery] = useState(existing?.intervalDays ?? 7);
  const [ago, setAgo] = useState(existing ? Math.max(0, daysBetween(existing.lastWatered, today)) : 0);
  const [error, setError] = useState<string | null>(null);

  const recent = existing ? existing.history.slice(-8) : [];
  const habit = existing ? rhythm(existing.history) : null;
  const lastWatered = addDays(today, -ago);
  const preview = nextDue({ lastWatered, intervalDays: every } as Plant);

  const save = () => {
    try {
      const input = { name, spot, intervalDays: every, lastWatered };
      cleanInput(input, today);
      if (existing) updatePlant(existing.id, (p) => editPlant(p, input, today));
      else if (!addPlant(makePlant(newId(), input, today))) { setError(s.maxPlants(MAX_PLANTS)); return; }
      hapticSuccess();
      router.back();
    } catch (e) {
      setError(e instanceof InputError ? problemText(e, s) : s.couldNotSave);
    }
  };
  const snooze = () => {
    if (!existing) return;
    hapticSelection();
    updatePlant(existing.id, (p) => snoozePlant(p, today));
    router.back();
  };
  const remove = () => {
    if (!existing) return;
    Alert.alert(s.removeTitle(existing.name), s.removeBody, [
      { text: s.keep, style: 'cancel' },
      { text: s.remove, style: 'destructive', onPress: () => { removePlant(existing.id); router.back(); } },
    ]);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Stack.Screen options={{ title: existing ? s.editPlant : s.newPlant }} />
      <ScrollView contentContainerStyle={{ padding: 20, gap: 24 }} keyboardShouldPersistTaps="handled">
        <Section t={t} title={s.name}>
          <View style={{ backgroundColor: t.card, borderRadius: 16, borderWidth: 1, borderColor: t.line, paddingHorizontal: 16 }}>
            <TextInput
              value={name} onChangeText={(v) => { setName(v); setError(null); }} placeholder={s.namePlaceholder} placeholderTextColor={t.muted}
              maxLength={40} autoFocus={!existing} returnKeyType="done" accessibilityLabel={s.plantName}
              style={{ minHeight: 52, color: t.ink, fontSize: 20, fontWeight: '700', fontFamily: display }}
            />
          </View>
        </Section>

        <Section t={t} title={s.livesIn}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {SPOTS.map((sp) => <Chip key={sp} t={t} label={s.spots[sp]} icon={SPOT_ICON[sp]} selected={spot === sp} onPress={() => setSpot(sp)} />)}
          </View>
        </Section>

        <Section t={t} title={s.waterEvery}>
          <Stepper t={t} value={every} min={1} max={MAX_INTERVAL} text={s.days(every)} spoken={s.daysBetweenSpoken} onChange={setEvery} />
          <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
            {PRESETS.map((n) => <Chip key={n} t={t} label={s.daysShort(n)} selected={every === n} onPress={() => setEvery(n)} />)}
          </View>
        </Section>

        <Section t={t} title={s.lastWatered}>
          <Stepper t={t} value={ago} min={0} max={MAX_INTERVAL} text={s.ago(ago)} spoken={s.daysSinceSpoken} onChange={setAgo} />
        </Section>

        {existing ? (
          <Section t={t} title={s.recentWaterings}>
            <View accessible accessibilityLabel={s.wateredOnSpoken(recent.map(shortDay).join(', '))} style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
              {recent.map((day, i) => (
                <View key={day} style={{ alignItems: 'center', gap: 4 }}>
                  <Icon name="drop" size={18} color={i === recent.length - 1 ? t.accent : t.muted} />
                  <Text style={{ fontSize: 12, color: t.muted }}>{shortDay(day)}</Text>
                </View>
              ))}
            </View>
            {habit !== null ? (
              <View style={{ gap: 10 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <Icon name="history" size={18} color={t.accent} />
                  <Text style={{ fontSize: 15, color: t.ink, flex: 1 }}>{s.habit(habit)}</Text>
                </View>
                {habit !== every ? (
                  <View style={{ flexDirection: 'row' }}>
                    <Chip t={t} icon="history" label={s.useHabit(habit)} selected={false} onPress={() => setEvery(habit)} />
                  </View>
                ) : null}
              </View>
            ) : null}
          </Section>
        ) : null}

        <View accessible style={{ flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: t.okTint, borderRadius: 16, padding: 14 }}>
          <Icon name="calendar" size={20} color={t.accent} />
          <Text style={{ color: t.ink, fontSize: 16, flex: 1 }}>{s.nextWatering} <Text style={{ fontWeight: '800' }}>{niceDay(preview)}</Text></Text>
        </View>

        {error ? (
          <View accessibilityLiveRegion="polite" style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
            <Icon name="warning" size={18} color={t.late} />
            <Text style={{ color: t.late, fontSize: 15, fontWeight: '600', flex: 1 }}>{error}</Text>
          </View>
        ) : null}

        <Button t={t} icon="save" label={s.save} onPress={save} />
        {existing && needsWater(existing, today) ? <Button t={t} icon="clock" label={s.snoozeDay} quiet onPress={snooze} /> : null}
        {existing ? <Button t={t} icon="delete" label={s.removePlant} quiet onPress={remove} /> : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
