import { useRef, useState } from 'react';
import { Alert } from 'react-native';
import { router, useLocalSearchParams, usePreventRemove } from 'expo-router';
import { canAddAsset } from '@foundry/pro-access';
import { deleteSystem, saveSystem } from '../src/data/repository';
import { makeSystem, MAX_INTERVAL_MONTHS, newId, SYSTEM_KINDS, type SystemKind } from '../src/domain/property';
import { locale, s as t } from '../src/i18n';
import { inputMessage } from '../src/i18n/format';
import { PRO_PLAN, usePro, useRecords } from '../src/state/AppState';
import { Banner, Body, Button, Choice, DateField, Field, Screen } from '../src/ui/components';
import { hapticSuccess } from '../src/ui/haptics';

export default function SystemForm() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { systems, entries, refresh } = useRecords();
  const pro = usePro();
  const existing = id ? systems.find((s) => s.id === id) : undefined;

  const [name, setName] = useState(existing?.name ?? '');
  const [kind, setKind] = useState<SystemKind>(existing?.kind ?? 'septic');
  const [interval, setInterval] = useState(existing?.intervalMonths ? String(existing.intervalMonths) : '');
  const [due, setDue] = useState<string | null>(existing?.dueOverride ?? null);
  const [notes, setNotes] = useState(existing?.notes ?? '');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [initial] = useState(() => ({ name, kind, interval, due, notes }));

  const dirty = name !== initial.name || kind !== initial.kind || interval !== initial.interval
    || due !== initial.due || notes !== initial.notes;
  // Set right before a successful save or delete leaves the screen, so the guard lets it through.
  const doneRef = useRef(false);
  usePreventRemove(dirty && !saving, ({ repeat }) => {
    if (doneRef.current) {
      repeat();
      return;
    }
    Alert.alert(t.discardTitle, t.discardBody, [
      { text: t.keepEditing, style: 'cancel' },
      { text: t.discard, style: 'destructive', onPress: () => repeat() },
    ]);
  });

  const save = async () => {
    setError(null);
    const months = interval.trim() ? Number(interval.trim()) : null;
    if (months !== null && (!Number.isInteger(months) || months < 1 || months > MAX_INTERVAL_MONTHS)) {
      setError(t.errInterval(MAX_INTERVAL_MONTHS));
      return;
    }
    if (!existing && !canAddAsset(PRO_PLAN, systems.length, pro.isPro).allowed) {
      doneRef.current = true;
      router.replace({ pathname: '/pro', params: { reason: 'systems' } });
      return;
    }
    try {
      setSaving(true);
      const system = makeSystem({ id: existing?.id ?? newId('sys'), name, kind, intervalMonths: months, dueOverride: due, notes });
      await saveSystem(system);
      hapticSuccess();
      await refresh();
      doneRef.current = true;
      router.back();
    } catch (e: unknown) {
      setError(inputMessage(e, t, locale) ?? t.systemSaveFailed);
    } finally {
      setSaving(false);
    }
  };

  const remove = () => {
    if (!existing) return;
    const count = entries.filter((e) => e.systemId === existing.id).length;
    Alert.alert(
      t.deleteSystemTitle(existing.name),
      count ? t.deleteSystemWithServices(count) : t.cannotUndo,
      [
        { text: t.cancel, style: 'cancel' },
        {
          text: t.delete, style: 'destructive', onPress: async () => {
            try {
              await deleteSystem(existing.id);
              await refresh();
              doneRef.current = true;
              router.dismissTo('/');
            } catch {
              setError(t.systemDeleteFailed);
            }
          },
        },
      ],
    );
  };

  return (
    <Screen footer={<Button icon="save" label={existing ? t.save : t.addSystem} accessibilityLabel={existing ? t.saveChanges : undefined} onPress={save} disabled={saving} />}>
      {error ? <Banner tone="error" text={error} onDismiss={() => setError(null)} /> : null}
      <Field label={t.nameLabel} value={name} onChangeText={setName} placeholder={t.namePlaceholder} maxLength={60} autoFocus={!existing} returnKeyType="done" />
      <Choice label={t.systemType} options={SYSTEM_KINDS} labels={t.systemKind} value={kind} onChange={setKind} />
      <Field
        label={t.repeatLabel}
        value={interval}
        onChangeText={(t) => setInterval(t.replace(/[^0-9]/g, ''))}
        keyboardType="number-pad"
        placeholder={t.optional}
        help={t.repeatHelp}
        maxLength={3}
      />
      <DateField label={t.dueLabel} value={due} onChange={setDue} optional />
      <Body muted>{t.dueRule}</Body>
      <Field label={t.notesLabel} value={notes} onChangeText={setNotes} placeholder={t.notesPlaceholder} multiline maxLength={500} />
      {existing ? <Button kind="danger" icon="delete" label={t.deleteSystem} accessibilityLabel={t.deleteSystemSpoken} onPress={remove} /> : null}
    </Screen>
  );
}
