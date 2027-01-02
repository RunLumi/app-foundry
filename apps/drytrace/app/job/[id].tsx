import { useState } from 'react';
import { Alert, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { FlashList } from '@shopify/flash-list';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { saveJob } from '../../src/data/repository';
import { closeJob, reopenJob, type JobSummary } from '../../src/domain/drying';
import type { Equipment } from '../../src/domain/model';
import { localizeError, t } from '../../src/i18n';
import { dayLine, equipmentTotalsLine, progressLine } from '../../src/i18n/describe';
import { shareEquipmentCSV, shareReadingsCSV } from '../../src/services/files';
import { shareJobReport } from '../../src/services/report';
import { useRecords } from '../../src/state/AppState';
import { Banner, Body, Button, Column, EmptyState, FOOTER_SPACE, HeaderLink, Screen, ScreenFooter, SectionLabel, TitleBlock } from '../../src/ui/components';
import { EquipmentRow } from '../../src/ui/EquipmentRow';
import { hapticSuccess } from '../../src/ui/haptics';
import { RoomCard } from '../../src/ui/RoomCard';
import { space } from '../../src/ui/theme';

type Item =
  | { readonly kind: 'head' }
  | { readonly kind: 'room'; readonly index: number }
  | { readonly kind: 'addRoom' }
  | { readonly kind: 'equipHead' }
  | { readonly kind: 'equip'; readonly item: Equipment }
  | { readonly kind: 'foot' };

function buildItems(summary: JobSummary): readonly Item[] {
  return [
    { kind: 'head' },
    ...summary.rooms.map((_, index) => ({ kind: 'room' as const, index })),
    { kind: 'addRoom' },
    { kind: 'equipHead' },
    ...[...summary.equipment].sort((a, b) => a.placedOn.localeCompare(b.placedOn)).map((item) => ({ kind: 'equip' as const, item })),
    { kind: 'foot' },
  ];
}

const keyOf = (item: Item): string => (item.kind === 'room' ? `room-${item.index}` : item.kind === 'equip' ? item.item.id : item.kind);

export default function JobScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { summaries, today, refresh } = useRecords();
  const insets = useSafeAreaInsets();
  const summary = summaries.find((s) => s.job.id === id);
  const [message, setMessage] = useState<{ text: string; tone: 'info' | 'error' } | null>(null);
  const [busy, setBusy] = useState(false);

  if (!summary) {
    return (
      <Screen>
        <Body>{t.missing.job}</Body>
        <Button kind="quiet" label={t.backToJobs} icon="chevronLeft" onPress={() => router.replace('/')} />
      </Screen>
    );
  }
  const { job } = summary;
  const closed = job.closedOn !== null;

  const run = async (task: () => Promise<string | null>) => {
    setBusy(true);
    setMessage(null);
    try {
      const text = await task();
      if (text) setMessage({ text, tone: 'info' });
    } catch (e: unknown) {
      setMessage({ text: e instanceof Error ? localizeError(e.message, t) : t.somethingWrong, tone: 'error' });
    } finally {
      setBusy(false);
    }
  };

  const finishClose = (early: boolean) => void run(async () => {
    await saveJob(closeJob(summary, today, early));
    hapticSuccess();
    await refresh();
    return t.jobClosed;
  });

  const confirmClose = () => {
    if (summary.aboveGoal === 0) {
      Alert.alert(t.closeJobTitle, t.closeJobBody, [
        { text: t.cancel, style: 'cancel' }, { text: t.closeJobConfirm, onPress: () => finishClose(false) },
      ]);
      return;
    }
    Alert.alert(
      t.closeEarlyTitle,
      t.closeEarlyBody(summary.aboveGoal, summary.pointCount),
      [{ text: t.cancel, style: 'cancel' }, { text: t.closeEarly, style: 'destructive', onPress: () => finishClose(true) }],
    );
  };

  const reopen = () => Alert.alert(t.reopenTitle, t.reopenBody, [
    { text: t.cancel, style: 'cancel' },
    { text: t.reopen, onPress: () => void run(async () => { await saveJob(reopenJob(job)); await refresh(); return t.jobReopened; }) },
  ]);

  const totals = equipmentTotalsLine(summary.equipment, today, t);
  const roomName = (roomId: string | null) => summary.rooms.find((r) => r.room.id === roomId)?.room.name ?? null;

  const render = (item: Item) => {
    switch (item.kind) {
      case 'head': return (
        <>
          <TitleBlock
            eyebrow={t.lossOn(job.lossDate)}
            title={job.name}
            note={[job.address, [job.categoryLabel, job.classLabel].filter(Boolean).join(' · ')].filter(Boolean).join('\n')}
            right={<HeaderLink label={t.edit} accessibilityLabel={t.editJobSpoken(job.name)} onPress={() => router.push({ pathname: '/job-form', params: { id: job.id } })} />}
          />
          {message ? <Banner tone={message.tone} text={message.text} onDismiss={() => setMessage(null)} /> : null}
          <Body>{t.joinSentences([dayLine(summary, t), progressLine(summary, t)])}</Body>
          {closed ? <Body muted>{t.closedDetail(job.closedOn ?? '', job.closedEarly)}</Body> : null}
          {job.notes ? <Body muted>{job.notes}</Body> : null}
          <SectionLabel>{t.sectionRooms}</SectionLabel>
        </>
      );
      case 'room': {
        const r = summary.rooms[item.index];
        if (!r) return null;
        return (
          <RoomCard
            summary={r}
            onOpenPoint={(pointId) => router.push({ pathname: '/point/[id]', params: { id: pointId } })}
            onEditRoom={() => router.push({ pathname: '/room-form', params: { jobId: job.id, id: r.room.id } })}
            onAddPoint={() => router.push({ pathname: '/point-form', params: { jobId: job.id, roomId: r.room.id } })}
          />
        );
      }
      case 'addRoom': {
        const addRoomAction = () => router.push({ pathname: '/room-form', params: { jobId: job.id } });
        return summary.rooms.length === 0 ? (
          <EmptyState
            icon="door"
            title={t.noRoomsYet}
            hint={t.noRoomsHint}
            action={<Button kind="quiet" label={t.addFirstRoom} icon="add" onPress={addRoomAction} />}
          />
        ) : (
          <Button kind="quiet" label={t.addRoom} icon="add" onPress={addRoomAction} />
        );
      }
      case 'equipHead': return (
        <>
          <SectionLabel>{t.sectionEquipment}</SectionLabel>
          {summary.equipment.length === 0 ? <Body muted>{t.noEquipmentYet}</Body> : <Body muted>{totals}</Body>}
          <Button kind="quiet" label={t.placeEquipment} icon="add" onPress={() => router.push({ pathname: '/equipment-form', params: { jobId: job.id } })} />
        </>
      );
      case 'equip': return (
        <EquipmentRow
          item={item.item}
          roomName={roomName(item.item.roomId)}
          today={today}
          onPress={() => router.push({ pathname: '/equipment-form', params: { jobId: job.id, id: item.item.id } })}
        />
      );
      case 'foot': return (
        <>
          <SectionLabel>{t.sectionDryingLog}</SectionLabel>
          <Body muted>{t.dryingLogNote}</Body>
          <Button kind="quiet" label={t.sharePdf} icon="pdf" hint={t.sharePdfHint} disabled={busy} onPress={() => void run(async () => { await shareJobReport(job.id); return null; })} />
          <Button kind="quiet" label={t.shareReadingsCsv} icon="exportTable" disabled={busy} onPress={() => void run(async () => t.exportedReadings(await shareReadingsCSV(job.id)))} />
          <Button kind="quiet" label={t.shareEquipmentCsv} icon="exportTable" disabled={busy} onPress={() => void run(async () => t.exportedUnits(await shareEquipmentCSV(job.id)))} />
          <SectionLabel>{closed ? t.sectionReopen : t.sectionFinish}</SectionLabel>
          {closed
            ? <Button kind="quiet" label={t.reopenJob} icon="again" disabled={busy} onPress={reopen} />
            : <Button kind="quiet" label={t.closeJob} icon="done" disabled={busy} onPress={confirmClose} hint={t.closeJobHint} />}
        </>
      );
    }
  };

  const canRead = !closed && summary.pointCount > 0;
  return (
    <>
      <FlashList
        data={buildItems(summary)}
        renderItem={({ item }) => <Column>{render(item)}</Column>}
        keyExtractor={keyOf}
        getItemType={(item) => item.kind}
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: space.l, paddingBottom: (closed ? 40 : FOOTER_SPACE) + insets.bottom }}
        style={styles.flex}
        keyboardShouldPersistTaps="handled"
      />
      {closed ? null : (
        <ScreenFooter
          footer={
            <Button
              label={canRead ? t.takeReadings : t.addPointFirst}
              icon={canRead ? 'gauge' : 'add'}
              disabled={!canRead}
              onPress={() => router.push({ pathname: '/readings', params: { jobId: job.id } })}
            />
          }
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({ flex: { flex: 1 } });
