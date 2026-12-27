import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Icon } from '@foundry/icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { isDueOverrideSatisfied, sortEntries } from '../../src/domain/property';
import { dueProgress } from '../../src/domain/display';
import { caps, isRTL, locale, s as t } from '../../src/i18n';
import { day, dueLine, money, spokenDay } from '../../src/i18n/format';
import { useRecords } from '../../src/state/AppState';
import { Body, Button, EmptyState, IconButton, ListScreen, Screen, SectionLabel, StatusStamp, SurveyHeader } from '../../src/ui/components';
import { fonts, tracking, MIN_TARGET, space, statusColor, SYSTEM_ICON, useAcreTheme } from '../../src/ui/theme';

export default function SystemDetail() {
  const { p } = useAcreTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { summaries, entries, today } = useRecords();
  const summary = summaries.find((s) => s.system.id === id);

  if (!summary) {
    return (
      <Screen>
        <Body>{t.notInRecords}</Body>
        <Button kind="quiet" icon={isRTL ? 'chevronRight' : 'chevronLeft'} label={t.back} accessibilityLabel={t.backToSystems} onPress={() => router.back()} />
      </Screen>
    );
  }

  const { system } = summary;
  const history = sortEntries(entries.filter((e) => e.systemId === system.id));
  const c = statusColor(p, summary.status);
  const plan = system.dueOverride && !isDueOverrideSatisfied(system, history)
    ? t.planSetByYou
    : system.intervalMonths
      ? t.planRepeats(system.intervalMonths)
      : t.planNone;
  const progress = dueProgress(summary.last?.date ?? null, summary.due, today);
  const due = dueLine(summary, t);
  const dueSpoken = t.dueSpoken(summary.due ? spokenDay(summary.due, locale) : null, t.status[summary.status], due, plan);

  const header = (
    <>
      <Stack.Screen options={{
        headerRight: () => (
          <IconButton icon="edit" label={t.editSystem(system.name)}
            onPress={() => router.push({ pathname: '/system-form', params: { id: system.id } })} />
        ),
      }} />
      <SurveyHeader icon={SYSTEM_ICON[system.kind]} plot={caps(t.systemKind[system.kind])} title={system.name} note={system.notes || undefined} />

      <View style={[styles.dueBox, { borderColor: c, backgroundColor: p.paper }]} accessible accessibilityLabel={dueSpoken}>
        <View style={styles.dueTop}>
          <Text style={[styles.dueLabel, { color: p.muted }]}>{caps(t.nextDue)}</Text>
          <StatusStamp status={summary.status} />
        </View>
        <Text style={[styles.dueDate, { color: c }]}>{summary.due ? day(summary.due, locale) : t.notSet}</Text>
        <Text style={[styles.dueLine, { color: c }]}>{due}</Text>
        {progress !== null ? (
          <View style={[styles.track, { backgroundColor: p.rule }]} importantForAccessibility="no" accessibilityElementsHidden>
            <View style={[styles.fill, { backgroundColor: c, width: `${Math.round(progress * 100)}%` }]} />
          </View>
        ) : null}
        <View style={styles.planRow}>
          <Icon name="calendar" size={16} color={p.muted} weight="semibold" />
          <Text style={[styles.plan, { color: p.muted }]}>{plan}</Text>
        </View>
      </View>

      <SectionLabel>{t.historyCount(history.length)}</SectionLabel>
      {history.length === 0 ? <EmptyState icon="wrench" title={t.noServices} /> : null}
    </>
  );

  return (
    <ListScreen
      header={header}
      data={history}
      keyExtractor={(e) => e.id}
      footer={<Button icon="addCircle" label={t.logService} accessibilityLabel={t.logServiceSpoken} onPress={() => router.push({ pathname: '/service-form', params: { systemId: system.id } })} />}
      after={summary.spentMinor > 0 ? (
        <Text style={[styles.total, { color: p.muted }]}>{t.recordedSpend(money(summary.spentMinor, locale))}</Text>
      ) : null}
      renderItem={(e, i) => (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.entrySpoken(t.workKind[e.work], spokenDay(e.date, locale), e.contractor, e.costMinor !== null ? money(e.costMinor, locale) : '', e.note)}
          accessibilityHint={t.editServiceHint}
          onPress={() => router.push({ pathname: '/service-form', params: { systemId: system.id, id: e.id } })}
          style={({ pressed }) => [styles.entry, { opacity: pressed ? 0.7 : 1 }]}
        >
          <View style={styles.gutter}>
            <View style={[styles.dot, { borderColor: p.accent, backgroundColor: i === 0 ? p.accent : p.canvas }]} />
            {i < history.length - 1 ? <View style={[styles.line, { backgroundColor: p.rule }]} /> : null}
          </View>
          <View style={styles.entryBody}>
            <Text style={[styles.entryDate, { color: p.muted }]}>{day(e.date, locale)}</Text>
            <Text style={[styles.entryWork, { color: p.ink }]}>
              {t.workKind[e.work]}{e.contractor ? ` · ${e.contractor}` : ''}
            </Text>
            {e.costMinor !== null ? <Text style={[styles.entryCost, { color: p.ink }]}>{money(e.costMinor, locale)}</Text> : null}
            {e.note ? <Text style={[styles.entryNote, { color: p.muted }]}>{e.note}</Text> : null}
          </View>
          <View style={styles.chev}>
            <Icon name={isRTL ? 'chevronLeft' : 'chevronRight'} size={18} color={p.muted} weight="semibold" />
          </View>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  dueBox: { borderWidth: 1.5, borderRadius: 4, padding: space.l },
  dueTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dueLabel: { fontFamily: fonts.mono, fontSize: 12, letterSpacing: tracking(1.2) },
  dueDate: { fontFamily: fonts.mono, fontSize: 30, fontWeight: '700', marginTop: space.s },
  dueLine: { fontSize: 17, fontWeight: '600' },
  track: { height: 6, borderRadius: 3, marginTop: space.m, overflow: 'hidden' },
  fill: { height: 6, borderRadius: 3 },
  planRow: { flexDirection: 'row', alignItems: 'center', gap: space.s, marginTop: space.s },
  plan: { fontSize: 14, lineHeight: 20, flexShrink: 1 },
  chev: { justifyContent: 'flex-start', paddingTop: 6 },
  entry: { flexDirection: 'row', minHeight: MIN_TARGET + 20 },
  gutter: { width: 28, alignItems: 'center' },
  dot: { width: 14, height: 14, borderRadius: 7, borderWidth: 2, marginTop: 4 },
  line: { width: 2, flex: 1, marginTop: 2 },
  entryBody: { flex: 1, paddingBottom: space.l, paddingLeft: space.s },
  entryDate: { fontFamily: fonts.mono, fontSize: 14 },
  entryWork: { fontFamily: fonts.serif, fontSize: 19, fontWeight: '700', marginTop: 2 },
  entryCost: { fontFamily: fonts.mono, fontSize: 15, marginTop: 2 },
  entryNote: { fontSize: 15, lineHeight: 21, marginTop: 2 },
  total: { fontFamily: fonts.mono, fontSize: 14, marginTop: space.s },
});
