import { useState } from 'react';
import { Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { deleteEquipment, saveEquipment } from '../src/data/repository';
import { dateKey, newId } from '../src/domain/dates';
import { EQUIPMENT_KINDS, makeEquipment, type EquipmentKind } from '../src/domain/model';
import { t } from '../src/i18n';
import { equipmentFormulaLine } from '../src/i18n/describe';
import { useRecords } from '../src/state/AppState';
import { Banner, Body, Button, Choice, DateField, Field, Missing, Screen } from '../src/ui/components';
import { hapticSuccess } from '../src/ui/haptics';
import { useAction } from '../src/ui/useAction';

const NO_ROOM = 'none';

export default function EquipmentForm() {
  const { jobId, id } = useLocalSearchParams<{ jobId: string; id?: string }>();
  const { jobs, rooms, equipment, refresh } = useRecords();
  const job = jobs.find((j) => j.id === jobId);
  const existing = id ? equipment.find((e) => e.id === id) : undefined;
  const today = dateKey(new Date());
  const [kind, setKind] = useState<EquipmentKind>(existing?.kind ?? 'dehumidifier');
  const [label, setLabel] = useState(existing?.label ?? '');
  const [room, setRoom] = useState(existing?.roomId ?? NO_ROOM);
  const [placedOn, setPlacedOn] = useState<string | null>(existing?.placedOn ?? today);
  const [removedOn, setRemovedOn] = useState<string | null>(existing?.removedOn ?? null);
  const { error, setError, busy, run } = useAction();

  if (!job || (id && !existing)) return <Missing message={t.missing.jobOrEquipment} onClose={() => router.back()} />;
  const jobRooms = rooms.filter((r) => r.jobId === job.id).sort((a, b) => a.position - b.position);
  const roomLabels: Record<string, string> = { [NO_ROOM]: t.noRoom, ...Object.fromEntries(jobRooms.map((r) => [r.id, r.name])) };

  const draft = (): ReturnType<typeof makeEquipment> => makeEquipment({
    id: existing?.id ?? newId('eq'), jobId: job.id, roomId: room === NO_ROOM ? null : room, kind, label,
    placedOn: placedOn ?? '', removedOn,
  });

  const save = async () => {
    if (!placedOn) { setError(t.errorMessages.choosePlacedDate); return; }
    const ok = await run(async () => {
      await saveEquipment(draft());
      hapticSuccess();
      await refresh();
    });
    if (ok) router.back();
  };

  const remove = () => {
    if (!existing) return;
    Alert.alert(t.deleteEquipmentTitle, t.deleteEquipmentBody(t.equipment[existing.kind], existing.label), [
      { text: t.cancel, style: 'cancel' },
      {
        text: t.deleteRecordConfirm, style: 'destructive', onPress: () => void run(async () => {
          await deleteEquipment(existing.id);
          await refresh();
          router.back();
        }, t.equipmentNotDeleted),
      },
    ]);
  };

  let preview = '';
  try { preview = placedOn ? equipmentFormulaLine(draft(), today, t) : ''; } catch { preview = ''; }

  return (
    <Screen footer={<Button label={existing ? t.saveEquipment : t.placeEquipment} icon={existing ? 'save' : 'add'} onPress={() => void save()} disabled={busy} />}>
      {error ? <Banner tone="error" text={error} onDismiss={() => setError(null)} /> : null}
      <Choice label={t.labelType} options={EQUIPMENT_KINDS} labels={t.equipment} value={kind} onChange={setKind} />
      <Field label={t.labelUnitId} value={label} onChangeText={setLabel} placeholder={t.placeholderUnitId} maxLength={40} autoCapitalize="characters" />
      <Choice label={t.labelRoom} options={[NO_ROOM, ...jobRooms.map((r) => r.id)]} labels={roomLabels} value={room} onChange={setRoom} />
      <DateField label={t.labelPlaced} value={placedOn} onChange={setPlacedOn} maximumDate={new Date()} />
      <DateField label={t.labelRemoved} value={removedOn} onChange={setRemovedOn} optional maximumDate={new Date()} help={t.helpRemoved} />
      {preview ? <Body muted>{t.equipmentDaysPreview(preview)}</Body> : null}
      {existing ? <Button kind="danger" label={t.deleteThisRecord} icon="delete" onPress={remove} disabled={busy} /> : null}
    </Screen>
  );
}
