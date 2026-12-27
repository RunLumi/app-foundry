import { router } from 'expo-router';
import { useReviewAtRest } from '@foundry/review-request';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { canAddAsset } from '@foundry/pro-access';
import { review } from '../src/review';
import { dueProgress } from '../src/domain/display';
import type { SystemSummary } from '../src/domain/property';
import { caps, locale, s as t } from '../src/i18n';
import { day, dueLine, spokenDay } from '../src/i18n/format';
import { PRO_PLAN, usePro, useRecords } from '../src/state/AppState';
import { Banner, Body, Button, EmptyState, IconButton, Screen, SectionLabel, ServiceCard, SurveyHeader } from '../src/ui/components';
import { fonts, tracking, space, SYSTEM_ICON, useAcreTheme } from '../src/ui/theme';

function lastLine(s: SystemSummary): string {
  if (!s.last) return t.noServiceYet;
  const who = s.last.contractor ? ` · ${s.last.contractor}` : '';
  return `${t.lastService(t.workKind[s.last.work], day(s.last.date, locale))}${who}`;
}

function Tally({ value, label, color, spoken }: { value: number; label: string; color: string; spoken: string }) {
  const { p } = useAcreTheme();
  return (
    <View style={styles.tally} accessible accessibilityLabel={spoken}>
      <Text style={[styles.tallyValue, { color }]}>{String(value).padStart(2, '0')}</Text>
      <Text style={[styles.tallyLabel, { color: p.muted }]}>{caps(label)}</Text>
    </View>
  );
}

export default function Passport() {
  const { p } = useAcreTheme();
  useReviewAtRest(review);
  const { loading, error, summaries, today } = useRecords();
  const pro = usePro();

  const addSystem = () => {
    const gate = canAddAsset(PRO_PLAN, summaries.length, pro.isPro);
    router.push(gate.allowed ? '/system-form' : { pathname: '/pro', params: { reason: 'systems' } });
  };

  const overdue = summaries.filter((s) => s.status === 'overdue').length;
  const soon = summaries.filter((s) => s.status === 'soon').length;

  const settings = <IconButton icon="settings" label={t.settings} onPress={() => router.push('/settings')} />;

  return (
    <Screen footer={<Button icon="add" label={t.addSystem} onPress={addSystem} />}>
      <SurveyHeader
        plot={caps(t.parcelKicker(day(today, locale)))}
        title={t.homeTitle}
        icon="home"
        right={settings}
      />
      {error ? <Banner tone="error" text={t.recordsOpenFailed(error)} /> : null}
      {loading ? <ActivityIndicator accessibilityLabel={t.loadingRecords} color={p.accent} /> : null}

      {!loading && summaries.length === 0 ? (
        <EmptyState icon="drop" title={t.emptyTitle}>
          <Body muted>{t.emptyBody}</Body>
        </EmptyState>
      ) : null}

      {summaries.length > 0 ? (
        <View style={[styles.tallies, { borderColor: p.rule, backgroundColor: p.paper }]}>
          <Tally value={summaries.length} label={t.tallySystems(summaries.length)} color={p.ink} spoken={t.tallySystemsSpoken(summaries.length)} />
          <Tally value={overdue} label={t.tallyOverdue(overdue)} color={overdue ? p.overdue : p.muted} spoken={t.tallyOverdueSpoken(overdue)} />
          <Tally value={soon} label={t.tallySoon(soon)} color={soon ? p.soon : p.muted} spoken={t.tallySoonSpoken(soon)} />
        </View>
      ) : null}

      {summaries.length > 0 ? <SectionLabel>{t.byDueDate}</SectionLabel> : null}
      {summaries.map((s) => (
        <ServiceCard
          key={s.system.id}
          title={s.system.name}
          kicker={t.systemKind[s.system.kind]}
          kindIcon={SYSTEM_ICON[s.system.kind]}
          status={s.status}
          dueText={s.due ? day(s.due, locale) : null}
          dueSpoken={s.due ? spokenDay(s.due, locale) : null}
          dueLine={dueLine(s, t)}
          detail={lastLine(s)}
          progress={dueProgress(s.last?.date ?? null, s.due, today)}
          onPress={() => router.push({ pathname: '/system/[id]', params: { id: s.system.id } })}
        />
      ))}

      {!pro.isPro && summaries.length >= PRO_PLAN.freeAssetLimit ? (
        <Body muted>{t.freeLimitNote}</Body>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  tallies: { flexDirection: 'row', borderWidth: 1, borderRadius: 4, paddingVertical: space.l },
  tally: { flex: 1, alignItems: 'center' },
  tallyValue: { fontFamily: fonts.mono, fontSize: 28, fontWeight: '700' },
  tallyLabel: { fontFamily: fonts.mono, fontSize: 11, letterSpacing: tracking(1), marginTop: 2, textAlign: 'center' },
});
