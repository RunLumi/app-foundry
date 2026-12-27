import { useState } from 'react';
import { Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { deleteEvent, saveEvent } from '../src/data/repository';
import {
  CARE_KINDS, dateKey, EVENT_KINDS, FEED_OUTCOMES, makeEvent, MAX_NAME, MAX_TEXT, newId, parseCount, parseGrams,
  parseLengthMm, SHED_KINDS, type CareKind, type CareLogEvent, type EventKind, type FeedOutcome, type ShedKind,
} from '../src/domain/roster';
import { locale, s as t } from '../src/i18n';
import { decimalSeparator, eventText, fullDay, groupSeparator, inputMessage, lengthField } from '../src/i18n/format';
import { review } from '../src/review';
import { useRecords } from '../src/state/AppState';
import { Banner, Body, Button, Choice, DateField, Field, Screen } from '../src/ui/components';
import { hapticSuccess } from '../src/ui/haptics';

function isKind(value: string | undefined): value is EventKind {
  return value !== undefined && (EVENT_KINDS as readonly string[]).includes(value);
}

export default function EventForm() {
  const params = useLocalSearchParams<{ animalId: string; id?: string; kind?: string }>();
  const { animals, events, summaries, refresh } = useRecords();
  const animal = animals.find((a) => a.id === params.animalId);
  const existing = params.id ? events.find((e) => e.id === params.id) : undefined;
  const lastFeed = summaries.find((s) => s.animal.id === params.animalId)?.lastFeed ?? null;

  const [kind, setKind] = useState<EventKind>(existing?.kind ?? (isKind(params.kind) ? params.kind : 'feed'));
  const [date, setDate] = useState<string | null>(existing?.date ?? dateKey(new Date()));
  const [item, setItem] = useState(existing?.kind === 'feed' ? existing.item : lastFeed?.item ?? '');
  const [count, setCount] = useState(String(existing?.kind === 'feed' ? existing.count : lastFeed?.count ?? 1));
  const [outcome, setOutcome] = useState<FeedOutcome>(existing?.kind === 'feed' ? existing.outcome : 'eaten');
  const [shed, setShed] = useState<ShedKind>(existing?.kind === 'shed' ? existing.shed : 'complete');
  const [grams, setGrams] = useState(existing?.kind === 'weight' ? String(existing.grams) : '');
  const [length, setLength] = useState(existing?.kind === 'weight' ? lengthField(existing.lengthMm, locale) : '');
  const [care, setCare] = useState<CareKind>(existing?.kind === 'care' ? existing.care : 'spot-clean');
  const [note, setNote] = useState(existing?.note ?? '');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  if (!animal) {
    return (
      <Screen>
        <Body>{t.notInRecords}</Body>
        <Button kind="quiet" icon="close" label={t.close} onPress={() => router.back()} />
      </Screen>
    );
  }

  const build = (): CareLogEvent => {
    if (!date) throw new RangeError(t.chooseEntryDate);
    const base = { id: existing?.id ?? newId('evt'), animalId: animal.id, date, loggedAt: existing?.loggedAt ?? Date.now(), note };
    switch (kind) {
      case 'feed': return makeEvent({ ...base, kind, item, count: parseCount(count), outcome });
      case 'shed': return makeEvent({ ...base, kind, shed });
      case 'weight': {
        const g = parseGrams(grams, groupSeparator(locale));
        if (g === null) throw new RangeError(t.errGramsRequired);
        return makeEvent({ ...base, kind, grams: g, lengthMm: parseLengthMm(length) });
      }
      case 'care': return makeEvent({ ...base, kind, care });
      case 'note': return makeEvent({ ...base, kind });
    }
  };

  const save = async () => {
    setError(null);
    try {
      setSaving(true);
      const event = build();
      await saveEvent(event);
      hapticSuccess();
      // A newly logged feeding counts whatever the outcome; edits and other entry types do not.
      if (!existing && event.kind === 'feed') review.completed();
      await refresh();
      router.back();
    } catch (e: unknown) {
      setError(inputMessage(e, t, locale) ?? (e instanceof RangeError ? e.message : t.entrySaveFailed));
    } finally {
      setSaving(false);
    }
  };

  const remove = () => {
    if (!existing) return;
    Alert.alert(t.deleteEntryTitle, t.deleteEntryBody(t.eventKind[existing.kind], fullDay(existing.date, locale), eventText(existing, t, locale)), [
      { text: t.cancel, style: 'cancel' },
      {
        text: t.delete, style: 'destructive', onPress: async () => {
          try {
            await deleteEvent(existing.id);
            await refresh();
            router.back();
          } catch {
            setError(t.entryDeleteFailed);
          }
        },
      },
    ]);
  };

  return (
    <Screen footer={<Button icon={existing ? 'save' : 'add'} label={existing ? t.save : t.logKind[kind]} accessibilityLabel={existing ? t.saveChanges : t.logKind[kind]} onPress={save} disabled={saving} />}>
      {error ? <Banner tone="error" text={error} onDismiss={() => setError(null)} /> : null}
      <Body muted>{animal.name}</Body>
      <Choice label={t.entryType} options={EVENT_KINDS} labels={t.eventKind} value={kind} onChange={setKind} />
      <DateField label={t.date} value={date} onChange={setDate} />

      {kind === 'feed' ? (
        <>
          <Field label={t.foodItem} value={item} onChangeText={setItem} placeholder={t.foodItemPh} maxLength={MAX_NAME} />
          <Field label={t.howMany} value={count} onChangeText={(text) => setCount(text.replace(/[^0-9]/g, ''))} keyboardType="number-pad" maxLength={2} />
          <Choice label={t.outcomeLabel} options={FEED_OUTCOMES} labels={t.outcome} value={outcome} onChange={setOutcome} />
        </>
      ) : null}

      {kind === 'shed' ? <Choice label={t.eventKind.shed} options={SHED_KINDS} labels={t.shedKind} value={shed} onChange={setShed} /> : null}

      {kind === 'weight' ? (
        <>
          <Field label={t.weightGrams} value={grams} onChangeText={setGrams} keyboardType="number-pad" placeholder={t.weightPh('1250')}
            help={t.weightHelp} maxLength={7} autoFocus={!existing} />
          <Field label={t.lengthCm} value={length} onChangeText={setLength} keyboardType="decimal-pad" placeholder={t.lengthPh(`92${decimalSeparator(locale)}5`)}
            help={t.lengthHelp} maxLength={6} />
        </>
      ) : null}

      {kind === 'care' ? <Choice label={t.eventKind.care} options={CARE_KINDS} labels={t.careKind} value={care} onChange={setCare} /> : null}

      <Field label={kind === 'note' ? t.noteRequired : t.note} value={note} onChangeText={setNote}
        placeholder={kind === 'note' ? t.notePh : t.optional} multiline maxLength={MAX_TEXT} />
      {existing ? <Button kind="danger" icon="delete" label={t.deleteEntry} accessibilityLabel={t.deleteEntrySpoken} onPress={remove} /> : null}
    </Screen>
  );
}
