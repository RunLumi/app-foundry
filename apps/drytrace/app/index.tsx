import { router } from 'expo-router';
import { FlashList } from '@shopify/flash-list';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { JobSummary } from '../src/domain/drying';
import { t } from '../src/i18n';
import { useRecords } from '../src/state/AppState';
import { Banner, Button, Column, EmptyState, FOOTER_SPACE, HeaderLink, ScreenFooter, SectionLabel, TitleBlock } from '../src/ui/components';
import { JobCard } from '../src/ui/JobCard';
import { space } from '../src/ui/theme';

type Item =
  | { readonly kind: 'title' }
  | { readonly kind: 'error'; readonly text: string }
  | { readonly kind: 'empty' }
  | { readonly kind: 'section'; readonly label: string }
  | { readonly kind: 'job'; readonly summary: JobSummary };

function buildItems(summaries: readonly JobSummary[], error: string | null): readonly Item[] {
  const active = summaries.filter((s) => s.job.closedOn === null);
  const closed = summaries.filter((s) => s.job.closedOn !== null);
  const items: Item[] = [{ kind: 'title' }];
  if (error) items.push({ kind: 'error', text: error });
  if (summaries.length === 0) items.push({ kind: 'empty' });
  if (active.length > 0) items.push({ kind: 'section', label: t.sectionActive }, ...active.map((summary) => ({ kind: 'job' as const, summary })));
  if (closed.length > 0) items.push({ kind: 'section', label: t.sectionClosed }, ...closed.map((summary) => ({ kind: 'job' as const, summary })));
  return items;
}

function Empty() {
  return <EmptyState icon="drop" title={t.emptyJobsTitle} hint={t.emptyJobsHint} />;
}

export default function Home() {
  const { loading, error, summaries, today } = useRecords();
  const insets = useSafeAreaInsets();
  const items = buildItems(summaries, error);

  const render = ({ item }: { item: Item }) => {
    switch (item.kind) {
      case 'title':
        return (
          <TitleBlock
            eyebrow={today}
            title={t.jobsTitle}
            note={t.jobsNote}
            right={<HeaderLink label={t.settingsLink} onPress={() => router.push('/settings')} />}
          />
        );
      case 'error': return <Banner tone="error" text={item.text} />;
      case 'empty': return <Empty />;
      case 'section': return <SectionLabel>{item.label}</SectionLabel>;
      case 'job': return <JobCard summary={item.summary} onPress={() => router.push({ pathname: '/job/[id]', params: { id: item.summary.job.id } })} />;
    }
  };

  return (
    <View style={styles.flex}>
      {loading ? <ActivityIndicator accessibilityLabel={t.loadingJobs} style={styles.loading} /> : (
        <FlashList
          data={items}
          renderItem={({ item }) => <Column>{render({ item })}</Column>}
          keyExtractor={(item) => (item.kind === 'job' ? item.summary.job.id : item.kind === 'section' ? `s-${item.label}` : item.kind)}
          getItemType={(item) => item.kind}
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: insets.top + space.l, paddingBottom: FOOTER_SPACE + insets.bottom }}
          keyboardShouldPersistTaps="handled"
        />
      )}
      <ScreenFooter footer={<Button label={summaries.length ? t.startJob : t.startFirstJob} icon="add" onPress={() => router.push('/job-form')} />} />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  loading: { marginTop: 120 },
});
