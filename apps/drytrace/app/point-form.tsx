import { useState } from 'react';
import { Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { deletePoint, savePoint } from '../src/data/repository';
import { newId } from '../src/domain/dates';
import { DEFAULT_MODE, formatTenths, makePoint, MODE_PRESETS, nextPosition, parseTenths } from '../src/domain/model';
import { deviceDecimalSeparator, localizeNumberText } from '../src/domain/decimalInput';
import { t } from '../src/i18n';
import { useRecords } from '../src/state/AppState';
import { Banner, Body, Button, Choice, Field, Missing, Screen, Suggestions } from '../src/ui/components';
import { hapticSuccess } from '../src/ui/haptics';
import { useAction } from '../src/ui/useAction';

const SEP = deviceDecimalSeparator();

export default function PointForm() {
  const { roomId, id } = useLocalSearchParams<{ roomId?: string; id?: string }>();
  const { rooms, points, readings, refresh } = useRecords();
  const existing = id ? points.find((p) => p.id === id) : undefined;
  const startRoom = existing?.roomId ?? roomId;
  const [room, setRoom] = useState<string | undefined>(startRoom);
  const [material, setMaterial] = useState(existing?.material ?? '');
  const [location, setLocation] = useState(existing?.location ?? '');
  const [mode, setMode] = useState(existing?.mode ?? DEFAULT_MODE);
  const [goal, setGoal] = useState(existing?.goalTenths == null ? '' : formatTenths(existing.goalTenths, SEP));
  const { error, setError, busy, run } = useAction();

  const current = rooms.find((r) => r.id === room);
  if (!current || (id && !existing)) return <Missing message={t.missing.roomOrPoint} onClose={() => router.back()} />;
  const jobRooms = rooms.filter((r) => r.jobId === current.jobId).sort((a, b) => a.position - b.position);
  const readingCount = existing ? readings.filter((r) => r.pointId === existing.id).length : 0;

  const save = async () => {
    const ok = await run(async () => {
      const goalTenths = parseTenths(goal, SEP);
      const sameRoom = existing && existing.roomId === current.id;
      const position = sameRoom ? existing.position : nextPosition(points.filter((p) => p.roomId === current.id));
      await savePoint(makePoint({
        id: existing?.id ?? newId('pt'), jobId: current.jobId, roomId: current.id, material, location, mode, goalTenths, position,
      }));
      hapticSuccess();
      await refresh();
    });
    if (ok) router.back();
  };

  const remove = () => {
    if (!existing) return;
    Alert.alert(
      t.deletePointTitle,
      t.deletePointBody(existing.material, readingCount),
      [
        { text: t.cancel, style: 'cancel' },
        {
          text: t.deletePointConfirm, style: 'destructive', onPress: () => void run(async () => {
            await deletePoint(existing.id);
            await refresh();
            router.dismissAll();
          }, t.pointNotDeleted),
        },
      ],
    );
  };

  const roomLabels = Object.fromEntries(jobRooms.map((r) => [r.id, r.name]));
  return (
    <Screen footer={<Button label={existing ? t.savePointChanges : t.addPointButton} icon={existing ? 'save' : 'add'} onPress={() => void save()} disabled={busy} />}>
      {error ? <Banner tone="error" text={error} onDismiss={() => setError(null)} /> : null}
      {jobRooms.length > 1
        ? <Choice label={t.labelRoom} options={jobRooms.map((r) => r.id)} labels={roomLabels} value={current.id} onChange={setRoom} />
        : <Body muted>{current.name}</Body>}
      <Field label={t.labelMaterial} value={material} onChangeText={setMaterial} placeholder={t.placeholderMaterial} maxLength={80} autoFocus={!existing} />
      <Field label={t.labelLocation} value={location} onChangeText={setLocation} placeholder={t.placeholderLocation} maxLength={80} />
      <Field label={t.labelMeterMode} value={mode} onChangeText={setMode} maxLength={12} autoCapitalize="characters"
        help={existing ? t.helpMeterModeEdit : t.helpMeterModeNew} />
      <Suggestions label={t.suggestionMeterMode} options={MODE_PRESETS} onPick={setMode} />
      <Field label={t.labelDryGoal} value={goal} onChangeText={setGoal} keyboardType="decimal-pad" placeholder={t.goalExample(localizeNumberText('12.0', SEP))} maxLength={7}
        help={t.helpDryGoal} />
      {existing ? <Button kind="danger" label={t.deleteThisPoint} icon="delete" onPress={remove} disabled={busy} /> : null}
    </Screen>
  );
}
