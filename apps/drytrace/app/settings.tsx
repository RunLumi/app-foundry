import { useState } from 'react';
import { Alert, Linking, StyleSheet, Text } from 'react-native';
import Constants from 'expo-constants';
import { TelemetryConsentToggle } from '@foundry/telemetry';
import { deleteAllRecords } from '../src/data/repository';
import { pickBackup, restoreBackup, shareBackup, shareEquipmentCSV, shareReadingsCSV } from '../src/services/files';
import { useRecords } from '../src/state/AppState';
import { LINKS } from '../src/links';
import { localizeError, t } from '../src/i18n';
import { Banner, Body, Button, Screen, SectionLabel } from '../src/ui/components';
import { ReminderRow } from '../src/ui/ReminderRow';
import { fonts, space, useDryTheme } from '../src/ui/theme';

export default function Settings() {
  const { p } = useDryTheme();
  const { refresh, jobs } = useRecords();
  const [message, setMessage] = useState<{ text: string; tone: 'info' | 'error' } | null>(null);
  const [busy, setBusy] = useState(false);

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

  const restore = () => void run(async () => {
    const backup = await pickBackup();
    if (!backup) return null;
    const confirmed = await new Promise<boolean>((resolve) => Alert.alert(
      t.restoreTitle,
      t.restoreBody(backup.jobs.length, backup.points.length, backup.readings.length),
      [{ text: t.cancel, style: 'cancel', onPress: () => resolve(false) }, { text: t.replace, style: 'destructive', onPress: () => resolve(true) }],
      { cancelable: true, onDismiss: () => resolve(false) },
    ));
    if (!confirmed) return t.restoreCancelled;
    await restoreBackup(backup);
    await refresh();
    return t.backupRestored;
  });

  const wipe = () => void run(async () => {
    await deleteAllRecords();
    await refresh();
    return t.allRecordsDeleted;
  });

  const deleteAll = () => Alert.alert(
    t.deleteAllTitle,
    t.deleteAllBody,
    [
      { text: t.cancel, style: 'cancel' },
      {
        text: t.continueAction, style: 'destructive', onPress: () => Alert.alert(
          t.deleteAllFinalTitle,
          t.deleteAllFinalBody,
          [{ text: t.keepRecords, style: 'cancel' }, { text: t.deleteEverything, style: 'destructive', onPress: wipe }],
        ),
      },
    ],
  );

  return (
    <Screen>
      {message ? <Banner tone={message.tone} text={message.text} onDismiss={() => setMessage(null)} /> : null}

      <SectionLabel>{t.sectionReminders}</SectionLabel>
      <Body muted>{t.remindersBody}</Body>
      <ReminderRow hasActiveJob={jobs.some((j) => j.closedOn === null)} onMessage={(text, tone) => setMessage({ text, tone })} />

      <SectionLabel>{t.sectionYourRecords}</SectionLabel>
      <Body muted>{t.yourRecordsBody}</Body>
      <Button kind="quiet" label={t.exportReadingsCsv} icon="exportTable" hint={t.exportReadingsHint} disabled={busy}
        onPress={() => void run(async () => t.exportedReadings(await shareReadingsCSV()))} />
      <Button kind="quiet" label={t.exportEquipmentCsv} icon="exportTable" hint={t.exportEquipmentHint} disabled={busy}
        onPress={() => void run(async () => t.exportedUnits(await shareEquipmentCSV()))} />
      <Button kind="quiet" label={t.saveBackup} icon="backup" disabled={busy} onPress={() => void run(async () => { await shareBackup(); return null; })} />
      <Button kind="quiet" label={t.restoreFromBackup} icon="restore" disabled={busy} onPress={restore} />
      <Button kind="danger" label={t.deleteAllRecords} icon="delete" disabled={busy} onPress={deleteAll} />

      <SectionLabel>{t.sectionAbout}</SectionLabel>
      <Body muted>{t.aboutBody}</Body>
      <TelemetryConsentToggle p={{ ink: p.ink, muted: p.muted, accent: p.accent, border: p.rule, surface: p.panel }} />
      <Button kind="quiet" label={t.privacy} icon="privacy" onPress={() => void Linking.openURL(LINKS.privacy)} />
      <Button kind="quiet" label={t.support} icon="info" onPress={() => void Linking.openURL(LINKS.support)} />
      <Text style={[styles.version, { color: p.muted }]}>{t.version(Constants.expoConfig?.version ?? '—')}</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  version: { fontFamily: fonts.body, fontSize: 13, marginTop: space.xl, textAlign: 'center' },
});
