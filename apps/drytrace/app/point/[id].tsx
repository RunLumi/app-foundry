import { router, useLocalSearchParams } from 'expo-router';
import { FlashList } from '@shopify/flash-list';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { readingDays, sparkline, summarizePoint } from '../../src/domain/drying';
import { type Reading } from '../../src/domain/model';
import { t } from '../../src/i18n';
import { aboveGoalFormula, pointSpoken } from '../../src/i18n/describe';
import { useRecords } from '../../src/state/AppState';
import { Body, Button, Column, FOOTER_SPACE, HeaderLink, Missing, ScreenFooter, SectionLabel, StatusTag, TitleBlock } from '../../src/ui/components';
import { Sparkline } from '../../src/ui/Spark';
import { fonts, MIN_TARGET, space, tabular, useDryTheme } from '../../src/ui/theme';
import { displayTenths } from '../../src/ui/numbers';

function HistoryRow({ reading, day, mode, goalTenths, onPress }: {
  reading: Reading; day: number; mode: string; goalTenths: number | null; onPress: () => void;
}) {
  const { p } = useDryTheme();
  const verdict = goalTenths === null ? null : reading.tenths <= goalTenths ? t.atOrBelowGoal : t.aboveGoalWord;
  const edit = reading.editedAt && reading.originalTenths !== null
    ? t.editedNote(reading.editedAt.slice(0, 16).replace('T', ' '), displayTenths(reading.originalTenths))
    : null;
  const label = t.readingSpoken(day, reading.date, `${displayTenths(reading.tenths)} ${mode}`, verdict, edit);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={t.editReadingHint}
      onPress={onPress}
      style={[styles.row, { borderBottomColor: p.rule }]}
    >
      <View style={styles.day} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
        <Text style={[styles.dayText, tabular, { color: p.ink }]}>{t.dayNumber(day)}</Text>
        <Text style={[styles.meta, tabular, { color: p.muted }]}>{reading.date}</Text>
      </View>
      <View style={styles.flex} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
        <Text style={[styles.value, tabular, { color: p.ink }]}>{displayTenths(reading.tenths)} {mode}</Text>
        {verdict ? <Text style={[styles.meta, { color: p.muted }]}>{verdict}</Text> : null}
        {edit ? <Text style={[styles.meta, { color: p.stale }]}>{edit}</Text> : null}
      </View>
    </Pressable>
  );
}

export default function PointScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { points, rooms, readings, today } = useRecords();
  const insets = useSafeAreaInsets();
  const point = points.find((p) => p.id === id);
  if (!point) return <Missing message={t.missing.point} onClose={() => router.back()} />;

  const summary = summarizePoint(point, readings, today);
  const days = new Map(readingDays(readings, point.jobId).map((d) => [d.date, d.day]));
  const room = rooms.find((r) => r.id === point.roomId);
  const formula = aboveGoalFormula(summary, t);
  const history = [...summary.readings].reverse();

  const header = (
    <Column>
      <TitleBlock
        eyebrow={room?.name}
        title={point.material}
        note={point.location || undefined}
        right={<HeaderLink label={t.edit} accessibilityLabel={t.editPointSpoken} onPress={() => router.push({ pathname: '/point-form', params: { id: point.id, roomId: point.roomId } })} />}
      />
      <View accessible accessibilityLabel={pointSpoken(summary, t)} style={styles.summary}>
        <StatusTag status={summary.status} />
        <Sparkline spark={sparkline(summary.readings, point.goalTenths)} goalTenths={point.goalTenths} />
      </View>
      <Body>
        {point.goalTenths === null ? t.noGoalYet(point.mode) : t.dryGoalFrom(displayTenths(point.goalTenths), point.mode)}
      </Body>
      <Body muted>{t.trendLine(t.trend[summary.trend], formula)}</Body>
      <SectionLabel>{t.readingHistory}</SectionLabel>
      {history.length === 0 ? <Body muted>{t.noReadingsHistory}</Body> : null}
    </Column>
  );

  return (
    <>
      <FlashList
        data={history}
        ListHeaderComponent={header}
        renderItem={({ item }) => (
          <Column>
            <HistoryRow
              reading={item}
              day={days.get(item.date) ?? 1}
              mode={point.mode}
              goalTenths={point.goalTenths}
              onPress={() => router.push({ pathname: '/reading-form', params: { pointId: point.id, id: item.id } })}
            />
          </Column>
        )}
        keyExtractor={(r) => r.id}
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: space.l, paddingBottom: FOOTER_SPACE + insets.bottom }}
      />
      <ScreenFooter footer={<Button label={t.addReading} icon="gauge" onPress={() => router.push({ pathname: '/reading-form', params: { pointId: point.id } })} />} />
    </>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  summary: { flexDirection: 'row', alignItems: 'center', gap: space.m, marginBottom: space.m },
  row: { minHeight: MIN_TARGET + 8, flexDirection: 'row', alignItems: 'center', gap: space.l, paddingVertical: space.s, borderBottomWidth: StyleSheet.hairlineWidth },
  day: { width: 96 },
  dayText: { fontFamily: fonts.display, fontSize: 16, fontWeight: '700' },
  value: { fontFamily: fonts.display, fontSize: 20, fontWeight: '700' },
  meta: { fontFamily: fonts.body, fontSize: 14, lineHeight: 20 },
});
