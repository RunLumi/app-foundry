import { useRef, useState } from 'react';
import { AccessibilityInfo, Alert } from 'react-native';
import { router, useLocalSearchParams, usePreventRemove } from 'expo-router';
import { deleteEntry, saveEntry } from '../src/data/repository';
import { dateKey, makeEntry, newId, nextDue, parseMoney, WORK_KINDS, type WorkKind } from '../src/domain/property';
import { locale, s as t } from '../src/i18n';
import { day, inputMessage, moneyField, moneySeparators, spokenDay } from '../src/i18n/format';
import { review } from '../src/review';
import { recentContractors, workDateError } from '../src/domain/display';
import { useRecords } from '../src/state/AppState';
import { Banner, Body, Button, Choice, DateField, Field, Screen, SuggestionChips } from '../src/ui/components';
import { hapticSelection, hapticSuccess } from '../src/ui/haptics';

export default function ServiceForm() {
  const { systemId, id } = useLocalSearchParams<{ systemId: string; id?: string }>();
  const { systems, entries, refresh } = useRecords();
  const system = systems.find((s) => s.id === systemId);
  const existing = id ? entries.find((e) => e.id === id) : undefined;

  const [date, setDate] = useState<string | null>(existing?.date ?? dateKey(new Date()));
  const [work, setWork] = useState<WorkKind>(existing?.work ?? (system?.kind === 'septic' ? 'pumped' : 'serviced'));
  const [contractor, setContractor] = useState(existing?.contractor ?? '');
  const [cost, setCost] = useState(existing ? moneyField(existing.costMinor, locale) : '');
  const [note, setNote] = useState(existing?.note ?? '');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [initial] = useState(() => ({ date, work, contractor, cost, note }));

  const dirty = date !== initial.date || work !== initial.work || contractor !== initial.contractor
    || cost !== initial.cost || note !== initial.note;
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

  if (!system) {
    return (
      <Screen>
        <Body>{t.notInRecords}</Body>
        <Button kind="quiet" icon="close" label={t.close} onPress={() => router.back()} />
      </Screen>
    );
  }

  const suggestions = recentContractors(entries, system.id).filter((n) => n.toLowerCase() !== contractor.trim().toLowerCase());

  const save = async () => {
    setError(null);
    if (!date) { setError(t.chooseWorkDate); return; }
    if (workDateError(date, dateKey(new Date()))) { setError(t.workDateFuture); return; }
    try {
      setSaving(true);
      const entry = makeEntry({
        id: existing?.id ?? newId('svc'), systemId: system.id, date, work, contractor, costMinor: parseMoney(cost, moneySeparators(locale)), note,
      });
      await saveEntry(entry);
      hapticSuccess();
      if (!existing) review.completed();
      await refresh();
      const due = nextDue(system, [...entries.filter((x) => x.id !== entry.id), entry]);
      AccessibilityInfo.announceForAccessibility(t.serviceSaved(due ? spokenDay(due, locale) : null));
      doneRef.current = true;
      router.back();
    } catch (e: unknown) {
      setError(inputMessage(e, t, locale) ?? t.serviceSaveFailed);
    } finally {
      setSaving(false);
    }
  };

  const remove = () => {
    if (!existing) return;
    Alert.alert(t.deleteServiceTitle, t.deleteServiceBody(t.workKind[existing.work], day(existing.date, locale)), [
      { text: t.cancel, style: 'cancel' },
      {
        text: t.delete, style: 'destructive', onPress: async () => {
          try {
            await deleteEntry(existing.id);
            await refresh();
            const due = nextDue(system, entries.filter((x) => x.id !== existing.id));
            AccessibilityInfo.announceForAccessibility(t.serviceDeleted(due ? spokenDay(due, locale) : null));
            doneRef.current = true;
            router.back();
          } catch {
            setError(t.serviceDeleteFailed);
          }
        },
      },
    ]);
  };

  return (
    <Screen footer={<Button icon="save" label={existing ? t.save : t.logService} accessibilityLabel={existing ? t.saveChanges : undefined} onPress={save} disabled={saving} />}>
      {error ? <Banner tone="error" text={error} onDismiss={() => setError(null)} /> : null}
      <Body muted>{system.name}</Body>
      <DateField label={t.workDate} value={date} onChange={setDate} maximumDate={dateKey(new Date())} />
      <Choice label={t.whatWasDone} options={WORK_KINDS} labels={t.workKind} value={work} onChange={setWork} />
      <Field label={t.contractorLabel} value={contractor} onChangeText={setContractor} placeholder={t.optional} maxLength={60} />
      <SuggestionChips label={t.useContractor} suggestions={suggestions} onPick={(name) => { setContractor(name); hapticSelection(); }} />
      <Field label={t.costLabel} value={cost} onChangeText={setCost} placeholder={t.costPlaceholder(moneyField(42_500, locale))} keyboardType="decimal-pad" help={t.costHelp} maxLength={14} />
      <Field label={t.noteLabel} value={note} onChangeText={setNote} placeholder={t.notePlaceholder} multiline maxLength={500} />
      {existing ? <Button kind="danger" icon="delete" label={t.deleteService} accessibilityLabel={t.deleteServiceSpoken} onPress={remove} /> : null}
    </Screen>
  );
}
