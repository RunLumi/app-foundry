import { useState } from 'react';
import { Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { deleteReading, saveReading } from '../src/data/repository';
import { dateKey, newId } from '../src/domain/dates';
import { recordReading } from '../src/domain/drying';
import { formatTenths, parseTenths } from '../src/domain/model';
import { deviceDecimalSeparator, localizeNumberText } from '../src/domain/decimalInput';
import { t } from '../src/i18n';
import { useRecords } from '../src/state/AppState';
import { Banner, Body, Button, DateField, Field, Missing, Screen } from '../src/ui/components';
import { hapticSuccess } from '../src/ui/haptics';
import { useAction } from '../src/ui/useAction';
import { displayTenths } from '../src/ui/numbers';

const SEP = deviceDecimalSeparator();

export default function ReadingForm() {
  const { pointId, id } = useLocalSearchParams<{ pointId: string; id?: string }>();
  const { points, readings, refresh } = useRecords();
  const point = points.find((p) => p.id === pointId);
  const existing = id ? readings.find((r) => r.id === id) : undefined;
  const today = dateKey(new Date());
  const [date, setDate] = useState<string | null>(existing?.date ?? today);
  const [value, setValue] = useState(existing ? formatTenths(existing.tenths, SEP) : '');
  const { error, setError, busy, run } = useAction();

  if (!point || (id && !existing)) return <Missing message={t.missing.pointOrReading} onClose={() => router.back()} />;
  const sameDay = date !== null && !existing && readings.some((r) => r.pointId === point.id && r.date === date);

  const save = async () => {
    if (!date) { setError(t.errorMessages.chooseReadingDate); return; }
    const ok = await run(async () => {
      const tenths = parseTenths(value, SEP);
      if (tenths === null) throw new RangeError(t.errorMessages.enterReading);
      const reading = recordReading(
        readings, { jobId: point.jobId, pointId: point.id, date, tenths }, today, new Date().toISOString(), newId('rd'),
      );
      await saveReading(reading);
      hapticSuccess();
      await refresh();
    });
    if (ok) router.back();
  };

  const remove = () => {
    if (!existing) return;
    Alert.alert(t.deleteReadingTitle, t.deleteReadingBody(existing.date, displayTenths(existing.tenths), point.mode), [
      { text: t.cancel, style: 'cancel' },
      {
        text: t.deleteReadingConfirm, style: 'destructive', onPress: () => void run(async () => {
          await deleteReading(existing.id);
          await refresh();
          router.back();
        }, t.readingNotDeleted),
      },
    ]);
  };

  return (
    <Screen footer={<Button label={existing ? t.saveChange : t.saveReading} icon="save" onPress={() => void save()} disabled={busy} />}>
      {error ? <Banner tone="error" text={error} onDismiss={() => setError(null)} /> : null}
      <Body muted>{point.location ? `${point.material} · ${point.location}` : point.material}</Body>
      {existing
        ? <Body>{t.dateLine(existing.date)}</Body>
        : <DateField label={t.labelDateOfReading} value={date} onChange={setDate} maximumDate={new Date()} />}
      {sameDay ? <Banner text={t.sameDayWarning} /> : null}
      <Field label={t.labelReading(point.mode)} value={value} onChangeText={setValue} keyboardType="decimal-pad" placeholder={t.readingExample(localizeNumberText('14.2', SEP))} maxLength={7} autoFocus
        help={existing?.editedAt ? t.editedAlready(displayTenths(existing.originalTenths ?? existing.tenths)) : t.changesTimestamped} />
      {existing ? <Button kind="danger" label={t.deleteThisReading} icon="delete" onPress={remove} disabled={busy} /> : null}
    </Screen>
  );
}
