import { useState } from 'react';
import { Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { deleteJob, saveJob } from '../src/data/repository';
import { dateKey, newId } from '../src/domain/dates';
import { CATEGORY_STARTERS, CLASS_STARTERS, makeJob, makeRoom } from '../src/domain/model';
import { t } from '../src/i18n';
import { useRecords } from '../src/state/AppState';
import { Banner, Body, Button, DateField, Field, Missing, Screen, Suggestions } from '../src/ui/components';
import { hapticSuccess } from '../src/ui/haptics';
import { useAction } from '../src/ui/useAction';

const unique = (values: readonly string[]): readonly string[] => [...new Set(values.filter(Boolean))];

export default function JobForm() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { jobs, refresh } = useRecords();
  const existing = id ? jobs.find((j) => j.id === id) : undefined;
  const today = dateKey(new Date());
  const { error, setError, busy, run } = useAction();

  const [name, setName] = useState(existing?.name ?? '');
  const [address, setAddress] = useState(existing?.address ?? '');
  const [lossDate, setLossDate] = useState<string | null>(existing?.lossDate ?? today);
  const [category, setCategory] = useState(existing?.categoryLabel ?? '');
  const [klass, setKlass] = useState(existing?.classLabel ?? '');
  const [notes, setNotes] = useState(existing?.notes ?? '');
  const [firstRoom, setFirstRoom] = useState('');

  if (id && !existing) return <Missing message={t.missing.job} onClose={() => router.back()} />;

  const categories = unique([...jobs.map((j) => j.categoryLabel), ...CATEGORY_STARTERS]).slice(0, 8);
  const classes = unique([...jobs.map((j) => j.classLabel), ...CLASS_STARTERS]).slice(0, 8);

  const save = async () => {
    if (!lossDate) { setError(t.errorMessages.chooseLossDate); return; }
    const jobId = existing?.id ?? newId('job');
    const ok = await run(async () => {
      const job = makeJob({
        id: jobId, name, address, lossDate, categoryLabel: category, classLabel: klass, notes,
        closedOn: existing?.closedOn ?? null, closedEarly: existing?.closedEarly ?? false,
      });
      const room = !existing && firstRoom.trim()
        ? makeRoom({ id: newId('room'), jobId, name: firstRoom, position: 0 })
        : undefined;
      await saveJob(job, room);
      hapticSuccess();
      await refresh();
    });
    if (!ok) return;
    if (existing) router.back();
    else router.replace({ pathname: '/job/[id]', params: { id: jobId } });
  };

  const remove = () => {
    if (!existing) return;
    Alert.alert(
      t.deleteJobTitle,
      t.deleteJobBody(existing.name),
      [
        { text: t.cancel, style: 'cancel' },
        {
          text: t.deleteJobConfirm, style: 'destructive', onPress: () => void run(async () => {
            await deleteJob(existing.id);
            await refresh();
            router.dismissAll();
          }, t.jobNotDeleted),
        },
      ],
    );
  };

  return (
    <Screen footer={<Button label={existing ? t.saveChanges : t.startJobButton} icon={existing ? 'save' : 'add'} onPress={() => void save()} disabled={busy} />}>
      {error ? <Banner tone="error" text={error} onDismiss={() => setError(null)} /> : null}
      <Field label={t.labelJobName} value={name} onChangeText={setName} placeholder={t.placeholderJobName} maxLength={80} autoFocus={!existing} />
      <Field label={t.labelAddress} value={address} onChangeText={setAddress} placeholder={t.placeholderAddress} maxLength={160} />
      <DateField label={t.labelLossDate} value={lossDate} onChange={setLossDate} maximumDate={new Date()} />
      <Field label={t.labelCategory} value={category} onChangeText={setCategory} placeholder={t.placeholderOptional} maxLength={40}
        help={t.helpCategory} />
      <Suggestions label={t.suggestionCategory} options={categories} onPick={setCategory} />
      <Field label={t.labelClass} value={klass} onChangeText={setKlass} placeholder={t.placeholderOptional} maxLength={40}
        help={t.helpClass} />
      <Suggestions label={t.suggestionClass} options={classes} onPick={setKlass} />
      <Field label={t.labelNotes} value={notes} onChangeText={setNotes} placeholder={t.placeholderNotes} multiline maxLength={500} />
      {existing ? null : (
        <Field label={t.labelFirstRoom} value={firstRoom} onChangeText={setFirstRoom} placeholder={t.placeholderRoomName} maxLength={80}
          help={t.helpFirstRoom} />
      )}
      {existing ? <Button kind="danger" label={t.deleteThisJob} icon="delete" onPress={remove} disabled={busy} /> : <Body muted>{t.readingsStayNote}</Body>}
    </Screen>
  );
}
