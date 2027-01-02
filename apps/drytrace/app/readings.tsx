import { useEffect, useRef, useState } from 'react';
import { Icon, type IconName } from '@foundry/icons';
import { AccessibilityInfo, Animated, StyleSheet, Text, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { saveReading } from '../src/data/repository';
import { newId } from '../src/domain/dates';
import { entryPreview, orderedPoints, recordReading, type EntryPreview } from '../src/domain/drying';
import { formatTenths, parseTenths } from '../src/domain/model';
import { deviceDecimalSeparator, localizeNumberText } from '../src/domain/decimalInput';

import { useRecords } from '../src/state/AppState';
import { Banner, Body, Button, Missing, Screen } from '../src/ui/components';
import { hapticSuccess } from '../src/ui/haptics';
import { fonts, MIN_TARGET, space, tabular, useDryTheme } from '../src/ui/theme';
import { useAction } from '../src/ui/useAction';
import { displayTenths } from '../src/ui/numbers';
import { t } from '../src/i18n';

const SEP = deviceDecimalSeparator();

const SLIDE_MS = 180;

/** Slides the next point in. With reduced motion on, the swap is instant. */
function useStepMotion(step: number): { opacity: Animated.Value; translateX: Animated.Value } {
  const opacity = useRef(new Animated.Value(1)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    let live = true;
    AccessibilityInfo.isReduceMotionEnabled().then((reduce) => {
      if (!live || reduce || step === 0) return;
      opacity.setValue(0);
      translateX.setValue(32);
      Animated.parallel([
        Animated.timing(opacity, { toValue: 1, duration: SLIDE_MS, useNativeDriver: true }),
        Animated.timing(translateX, { toValue: 0, duration: SLIDE_MS, useNativeDriver: true }),
      ]).start();
    }).catch(() => undefined);
    return () => { live = false; };
  }, [step, opacity, translateX]);
  return { opacity, translateX };
}

type ValuePreview = Extract<EntryPreview, { kind: 'value' }>;

/** Parses the field while it is typed: an incomplete entry has no preview yet rather than an error. */
function safeParse(text: string): number | null {
  try {
    return parseTenths(text, SEP);
  } catch (e: unknown) {
    if (e instanceof RangeError) return null;
    throw e;
  }
}

function changeWords(preview: ValuePreview, previousDate: string | null): string {
  const since = previousDate ?? '';
  switch (preview.change) {
    case 'down': return t.changeDown(displayTenths(preview.changeTenths), since);
    case 'up': return t.changeUp(displayTenths(preview.changeTenths), since);
    case 'same': return t.changeSame(since);
    case 'first': return t.changeFirst;
  }
}

/** Live goal check under the entry field. Words carry the meaning; the symbol and colour support them. */
function EntryStatus({ preview, previousDate }: { preview: ValuePreview; previousDate: string | null }) {
  const { p } = useDryTheme();
  const goal: { icon: IconName; color: string; text: string } = preview.vsGoal === 'atGoal'
    ? { icon: 'done', color: p.dry, text: t.entryAtGoal }
    : preview.vsGoal === 'aboveGoal'
      ? { icon: 'drop', color: p.wet, text: t.entryAboveGoal(displayTenths(preview.aboveByTenths)) }
      : { icon: 'info', color: p.muted, text: t.entryNoGoal };
  return (
    <View style={styles.entryStatus}>
      <Icon name={goal.icon} size={18} color={goal.color} weight="semibold" />
      <Text accessibilityLiveRegion="polite" style={[styles.entryStatusText, { color: p.ink }]}>
        {t.entryStatusLine(goal.text, changeWords(preview, previousDate))}
      </Text>
    </View>
  );
}

export default function Readings() {
  const { jobId } = useLocalSearchParams<{ jobId: string }>();
  const { summaries, readings, today, refresh } = useRecords();
  const { p } = useDryTheme();
  const summary = summaries.find((s) => s.job.id === jobId);
  const order = summary ? orderedPoints(summary) : [];
  const [step, setStep] = useState(0);
  const [value, setValue] = useState<string | null>(null);
  const { error, setError, busy, run } = useAction();
  const motion = useStepMotion(step);

  const point = order[step];
  if (!summary || !point) return <Missing message={t.missing.jobOrPoint} onClose={() => router.back()} />;
  const room = summary.rooms.find((r) => r.room.id === point.roomId)?.room.name ?? '';
  const own = readings.filter((r) => r.pointId === point.id).sort((a, b) => a.date.localeCompare(b.date));
  const todays = own.find((r) => r.date === today);
  const previous = [...own].reverse().find((r) => r.date !== today);
  const text = value ?? (todays ? formatTenths(todays.tenths, SEP) : '');
  const preview = entryPreview(safeParse(text), point.goalTenths, previous?.tenths ?? null);
  const last = step === order.length - 1;

  const advance = () => {
    setValue(null);
    setError(null);
    if (last) router.back();
    else setStep(step + 1);
  };

  const saveAndNext = async () => {
    const ok = await run(async () => {
      const tenths = parseTenths(text, SEP);
      if (tenths === null) throw new RangeError(t.errorMessages.enterReadingOrSkip);
      await saveReading(recordReading(readings, { jobId: point.jobId, pointId: point.id, date: today, tenths }, today, new Date().toISOString(), newId('rd')));
      await refresh();
    });
    if (!ok) return;
    if (last) hapticSuccess();
    advance();
  };

  const goal = point.goalTenths === null ? t.noGoalSet : t.goalValue(displayTenths(point.goalTenths));
  return (
    <Screen>
      <Text accessibilityRole="header" style={[styles.count, tabular, { color: p.accent }]}>{t.pointOf(step + 1, order.length, today)}</Text>
      <Animated.View style={{ opacity: motion.opacity, transform: [{ translateX: motion.translateX }] }}>
        <Text style={[styles.room, { color: p.muted }]}>{room}</Text>
        <Text style={[styles.name, { color: p.ink }]}>{point.location ? `${point.material} · ${point.location}` : point.material}</Text>
        <View style={[styles.entry, { backgroundColor: p.well }]}>
          <TextInput
            key={point.id}
            accessibilityLabel={t.readingFor(point.material, point.mode)}
            value={text}
            onChangeText={setValue}
            keyboardType="decimal-pad"
            placeholder={localizeNumberText('0.0', SEP)}
            placeholderTextColor={p.muted}
            maxLength={7}
            autoFocus
            selectTextOnFocus
            style={[styles.input, tabular, { color: p.ink }]}
          />
          <Text style={[styles.mode, { color: p.muted }]}>{point.mode}</Text>
        </View>
        {preview.kind === 'value' ? <EntryStatus preview={preview} previousDate={previous?.date ?? null} /> : null}
        <Body muted>
          {t.entryNote(previous ? t.previousReading(displayTenths(previous.tenths), previous.date) : t.noEarlierReading, goal, todays ? t.alreadyReadToday : null)}
        </Body>
      </Animated.View>
      {error ? <Banner tone="error" text={error} onDismiss={() => setError(null)} /> : null}
      <Button label={last ? t.saveAndFinish : t.saveAndNext} icon={last ? 'done' : 'chevronRight'} onPress={() => void saveAndNext()} disabled={busy} />
      <Button kind="quiet" label={last ? t.skipAndFinish : t.skipPoint} icon="skip" onPress={advance} disabled={busy}
        hint={t.skipHint} />
      {step > 0 ? <Button kind="quiet" label={t.previousPoint} icon="chevronLeft" onPress={() => { setValue(null); setError(null); setStep(step - 1); }} disabled={busy} /> : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  count: { fontFamily: fonts.display, fontSize: 15, fontWeight: '700', marginBottom: space.s },
  room: { fontFamily: fonts.body, fontSize: 16 },
  name: { fontFamily: fonts.display, fontSize: 26, fontWeight: '800', marginBottom: space.l },
  entry: { flexDirection: 'row', alignItems: 'center', borderRadius: 14, paddingHorizontal: space.l, marginBottom: space.m, minHeight: 96 },
  input: { flex: 1, minHeight: MIN_TARGET + 40, fontFamily: fonts.display, fontSize: 56, fontWeight: '700' },
  mode: { fontFamily: fonts.display, fontSize: 20, fontWeight: '700' },
  entryStatus: { flexDirection: 'row', alignItems: 'center', gap: space.s, marginBottom: space.m },
  entryStatusText: { flex: 1, fontFamily: fonts.body, fontSize: 16, fontWeight: '600', lineHeight: 22 },
});
