import { useState } from 'react';
import { Alert, Pressable, ScrollView, Switch, Text, TextInput, View } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { Icon } from '@foundry/icons';
import { deleteCounter, editCounter, findCounter, sessionsOf } from '../src/core/counters';
import { COLOR_IDS, MAX_GOAL, MAX_NAME, STEPS, type ColorId, type Step } from '../src/core/types';
import { hapticSelection } from '../src/haptics';
import { num, t } from '../src/i18n';
import { commit, getApp, useStore } from '../src/store';
import { PLATES, numberText, useInk, type Ink } from '../src/theme';

function Section({ ink, title, children }: { ink: Ink; title: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 8 }}>
      <Text accessibilityRole="header" style={{ color: ink.muted, fontSize: 13, fontWeight: '700', letterSpacing: 0.8, paddingHorizontal: 4 }}>{title.toLocaleUpperCase()}</Text>
      <View style={{ backgroundColor: ink.card, borderRadius: 20, borderWidth: 1, borderColor: ink.rule, padding: 12, gap: 12 }}>{children}</View>
    </View>
  );
}

/** Goal steps: small goals move by 1, larger ones by 5, 10 or 50 so a goal of 250 is a few taps away. */
function goalStep(goal: number, up: boolean): number {
  const g = up ? goal : goal - 1;
  if (g < 20) return 1;
  if (g < 100) return 5;
  if (g < 500) return 10;
  return 50;
}

export default function EditScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const ink = useInk();
  const { app } = useStore();
  const c = findCounter(app, id ?? '');
  const [name, setName] = useState(c?.name ?? '');
  const [step, setStep] = useState<Step>(c?.step ?? 1);
  const [color, setColor] = useState<ColorId>(c?.color ?? 'brass');
  const [goal, setGoal] = useState<number | null>(c?.goal ?? null);
  if (!c) return null;

  const save = () => {
    commit(editCounter(getApp(), c.id, { name, step, color, goal }));
    hapticSelection();
    router.back();
  };

  const askDelete = () => {
    const sessions = sessionsOf(getApp(), c.id).length;
    Alert.alert(t.deleteTitle(c.name), t.deleteMessage(num(c.count), sessions), [
      { text: t.cancel, style: 'cancel' },
      { text: t.deleteCounter, style: 'destructive', onPress: () => { router.dismissAll(); commit(deleteCounter(getApp(), c.id)); } },
    ]);
  };

  const changeGoal = (up: boolean) => {
    const g = goal ?? 10;
    const next = up ? Math.min(MAX_GOAL, g + goalStep(g, true)) : Math.max(1, g - goalStep(g, false));
    hapticSelection();
    setGoal(next);
  };

  const chip = (on: boolean) => ({ minHeight: 48, minWidth: 56, flex: 1, borderRadius: 14, alignItems: 'center' as const, justifyContent: 'center' as const,
    backgroundColor: on ? ink.accent : ink.ground, borderWidth: 1, borderColor: on ? ink.accent : ink.rule });

  return (
    <>
      <Stack.Screen options={{
        headerLeft: () => (
          <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel={t.cancel} hitSlop={8} style={{ minHeight: 44, justifyContent: 'center' }}>
            <Text style={{ color: ink.ink, fontSize: 17 }}>{t.cancel}</Text>
          </Pressable>
        ),
        headerRight: () => (
          <Pressable onPress={save} accessibilityRole="button" accessibilityLabel={t.save} hitSlop={8} style={{ minHeight: 44, justifyContent: 'center', flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Icon name="save" size={18} color={ink.ink} />
            <Text style={{ color: ink.ink, fontSize: 17, fontWeight: '700' }}>{t.save}</Text>
          </Pressable>
        ),
      }} />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 16, gap: 22, maxWidth: 640, width: '100%', alignSelf: 'center' }}>
        <Section ink={ink} title={t.name}>
          <TextInput value={name} onChangeText={setName} maxLength={MAX_NAME} accessibilityLabel={t.name} returnKeyType="done"
            placeholder={c.name} placeholderTextColor={ink.muted} autoCorrect={false}
            style={{ minHeight: 48, color: ink.ink, fontSize: 18, paddingHorizontal: 8 }} />
        </Section>

        <Section ink={ink} title={t.step}>
          <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', gap: 8 }}>
            {STEPS.map((s) => {
              const on = s === step;
              return (
                <Pressable key={s} onPress={() => { hapticSelection(); setStep(s); }} accessibilityRole="radio" accessibilityState={{ checked: on }}
                  accessibilityLabel={t.stepSpoken(s)} style={chip(on)}>
                  <Text style={{ color: on ? ink.onAccent : ink.ink, fontSize: 18, fontWeight: '700', ...numberText }}>+{s}</Text>
                </Pressable>
              );
            })}
          </View>
        </Section>

        <Section ink={ink} title={t.goal}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48 }}>
            <Icon name="target" size={22} color={ink.ink} />
            <Text style={{ flex: 1, color: ink.ink, fontSize: 17 }}>{t.noGoal}</Text>
            <Switch value={goal === null} onValueChange={(v) => { hapticSelection(); setGoal(v ? null : 100); }} accessibilityLabel={t.noGoal} />
          </View>
          {goal !== null ? (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Pressable onPress={() => changeGoal(false)} accessibilityRole="button" accessibilityLabel={t.lessGoal} disabled={goal <= 1} style={chip(false)}>
                <Icon name="decrement" size={22} color={ink.ink} />
              </Pressable>
              <Text accessibilityLabel={t.goalValue(num(goal))} style={{ flex: 2, textAlign: 'center', color: ink.ink, fontSize: 28, fontWeight: '800', ...numberText }}>{num(goal)}</Text>
              <Pressable onPress={() => changeGoal(true)} accessibilityRole="button" accessibilityLabel={t.moreGoal} disabled={goal >= MAX_GOAL} style={chip(false)}>
                <Icon name="increment" size={22} color={ink.ink} />
              </Pressable>
            </View>
          ) : null}
        </Section>

        <Section ink={ink} title={t.colorLabel}>
          <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'space-between' }}>
            {COLOR_IDS.map((id) => {
              const on = id === color;
              return (
                <Pressable key={id} onPress={() => { hapticSelection(); setColor(id); }} accessibilityRole="radio" accessibilityState={{ checked: on }}
                  accessibilityLabel={t.color[id]} style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: PLATES[id].face,
                    alignItems: 'center', justifyContent: 'center', borderWidth: on ? 3 : 0, borderColor: ink.ink }}>
                  {on ? <Icon name="check" size={22} color={PLATES[id].on} /> : null}
                </Pressable>
              );
            })}
          </View>
        </Section>

        <Pressable onPress={askDelete} accessibilityRole="button" accessibilityLabel={t.deleteCounter}
          style={({ pressed }) => ({ minHeight: 52, borderRadius: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
            borderWidth: 1, borderColor: ink.warn, backgroundColor: pressed ? ink.cardPressed : 'transparent' })}>
          <Icon name="delete" size={20} color={ink.warn} />
          <Text style={{ color: ink.warn, fontSize: 17, fontWeight: '700' }}>{t.deleteCounter}</Text>
        </Pressable>
      </ScrollView>
    </>
  );
}
