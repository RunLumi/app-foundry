import { useState } from 'react';
import { Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { deleteRoom, saveRoom } from '../src/data/repository';
import { newId } from '../src/domain/dates';
import { makeRoom, nextPosition } from '../src/domain/model';
import { t } from '../src/i18n';
import { useRecords } from '../src/state/AppState';
import { Banner, Body, Button, Field, Missing, Screen } from '../src/ui/components';
import { hapticSuccess } from '../src/ui/haptics';
import { useAction } from '../src/ui/useAction';

export default function RoomForm() {
  const { jobId, id } = useLocalSearchParams<{ jobId: string; id?: string }>();
  const { jobs, rooms, points, refresh } = useRecords();
  const job = jobs.find((j) => j.id === jobId);
  const existing = id ? rooms.find((r) => r.id === id) : undefined;
  const [name, setName] = useState(existing?.name ?? '');
  const { error, setError, busy, run } = useAction();

  if (!job || (id && !existing)) return <Missing message={t.missing.room} onClose={() => router.back()} />;
  const pointCount = existing ? points.filter((p) => p.roomId === existing.id).length : 0;

  const save = async () => {
    const ok = await run(async () => {
      const position = existing?.position ?? nextPosition(rooms.filter((r) => r.jobId === job.id));
      await saveRoom(makeRoom({ id: existing?.id ?? newId('room'), jobId: job.id, name, position }));
      hapticSuccess();
      await refresh();
    });
    if (ok) router.back();
  };

  const remove = () => {
    if (!existing) return;
    Alert.alert(
      t.deleteRoomTitle,
      t.deleteRoomBody(existing.name, pointCount),
      [
        { text: t.cancel, style: 'cancel' },
        {
          text: t.deleteRoomConfirm, style: 'destructive', onPress: () => void run(async () => {
            await deleteRoom(existing.id);
            await refresh();
            router.back();
          }, t.roomNotDeleted),
        },
      ],
    );
  };

  return (
    <Screen footer={<Button label={existing ? t.saveChanges : t.addRoomButton} icon={existing ? 'save' : 'add'} onPress={() => void save()} disabled={busy} />}>
      {error ? <Banner tone="error" text={error} onDismiss={() => setError(null)} /> : null}
      <Body muted>{job.name}</Body>
      <Field label={t.labelRoomName} value={name} onChangeText={setName} placeholder={t.placeholderRoomName} maxLength={80} autoFocus={!existing} />
      {existing ? <Button kind="danger" label={t.deleteThisRoom} icon="delete" onPress={remove} disabled={busy} /> : null}
    </Screen>
  );
}
