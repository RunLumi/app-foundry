import { useState } from 'react';
import { Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { canAddAsset } from '@foundry/pro-access';
import { deleteAnimal, saveAnimal } from '../src/data/repository';
import { makeAnimal, MAX_INTERVAL_DAYS, MAX_NAME, MAX_TEXT, newId, SEXES, type Sex } from '../src/domain/roster';
import { locale, s as t } from '../src/i18n';
import { inputMessage } from '../src/i18n/format';
import { PRO_PLAN, usePro, useRecords } from '../src/state/AppState';
import { Banner, Button, Choice, DateField, Field, Screen } from '../src/ui/components';
import { hapticSuccess } from '../src/ui/haptics';

export default function AnimalForm() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { animals, events, refresh } = useRecords();
  const pro = usePro();
  const existing = id ? animals.find((a) => a.id === id) : undefined;

  const [name, setName] = useState(existing?.name ?? '');
  const [species, setSpecies] = useState(existing?.species ?? '');
  const [morph, setMorph] = useState(existing?.morph ?? '');
  const [sex, setSex] = useState<Sex>(existing?.sex ?? 'unknown');
  const [sinceDate, setSinceDate] = useState<string | null>(existing?.sinceDate ?? null);
  const [enclosure, setEnclosure] = useState(existing?.enclosure ?? '');
  const [interval, setInterval] = useState(existing?.feedIntervalDays ? String(existing.feedIntervalDays) : '');
  const [notes, setNotes] = useState(existing?.notes ?? '');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setError(null);
    const days = interval.trim() ? Number(interval.trim()) : null;
    if (days !== null && (!Number.isInteger(days) || days < 1 || days > MAX_INTERVAL_DAYS)) {
      setError(t.errInterval(MAX_INTERVAL_DAYS));
      return;
    }
    if (!existing && !canAddAsset(PRO_PLAN, animals.length, pro.isPro).allowed) {
      router.replace({ pathname: '/pro', params: { reason: 'animals' } });
      return;
    }
    try {
      setSaving(true);
      const animal = makeAnimal({
        id: existing?.id ?? newId('ani'), name, species, morph, sex, sinceDate, enclosure, feedIntervalDays: days, notes,
      });
      await saveAnimal(animal);
      hapticSuccess();
      await refresh();
      router.back();
    } catch (e: unknown) {
      setError(inputMessage(e, t, locale) ?? t.animalSaveFailed);
    } finally {
      setSaving(false);
    }
  };

  const remove = () => {
    if (!existing) return;
    const count = events.filter((e) => e.animalId === existing.id).length;
    Alert.alert(
      t.deleteAnimalTitle(existing.name),
      t.deleteAnimalBody(count),
      [
        { text: t.cancel, style: 'cancel' },
        {
          text: t.delete, style: 'destructive', onPress: async () => {
            try {
              await deleteAnimal(existing.id);
              await refresh();
              router.dismissTo('/');
            } catch {
              setError(t.animalDeleteFailed);
            }
          },
        },
      ],
    );
  };

  return (
    <Screen footer={<Button icon={existing ? 'save' : 'add'} label={existing ? t.save : t.addAnimal} accessibilityLabel={existing ? t.saveChanges : t.addToRoster} onPress={save} disabled={saving} />}>
      {error ? <Banner tone="error" text={error} onDismiss={() => setError(null)} /> : null}
      <Field label={t.name} value={name} onChangeText={setName} placeholder={t.namePh} maxLength={MAX_NAME} autoFocus={!existing} returnKeyType="next" />
      <Field label={t.species} value={species} onChangeText={setSpecies} placeholder={t.speciesPh} maxLength={MAX_NAME} />
      <Field label={t.morph} value={morph} onChangeText={setMorph} placeholder={t.optional} maxLength={MAX_NAME} />
      <Choice label={t.sexLabel} options={SEXES} labels={t.sex} value={sex} onChange={setSex} />
      <DateField label={t.sinceField} value={sinceDate} onChange={setSinceDate} optional />
      <Field label={t.enclosure} value={enclosure} onChangeText={setEnclosure} placeholder={t.enclosurePh} maxLength={MAX_NAME}
        help={t.enclosureHelp} />
      <Field
        label={t.interval}
        value={interval}
        onChangeText={(text) => setInterval(text.replace(/[^0-9]/g, ''))}
        keyboardType="number-pad"
        placeholder={t.optional}
        help={t.intervalHelp}
        maxLength={3}
      />
      <Field label={t.notes} value={notes} onChangeText={setNotes} placeholder={t.notesPh} multiline maxLength={MAX_TEXT} />
      {existing ? (
        <Button kind="danger" icon="delete" label={t.deleteAnimal} accessibilityLabel={t.deleteAnimalSpoken} hint={t.deleteAnimalHint} onPress={remove} />
      ) : null}
    </Screen>
  );
}
