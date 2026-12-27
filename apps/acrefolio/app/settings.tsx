import { useEffect, useState } from 'react';
import { Alert, Linking, StyleSheet, Switch, Text, View } from 'react-native';
import { router } from 'expo-router';
import Constants from 'expo-constants';
import { TelemetryConsentToggle, useTelemetryConsent } from '@foundry/telemetry';
import { deleteAllRecords } from '../src/data/repository';
import { locale, s as t } from '../src/i18n';
import { backupHolds, backupMessage } from '../src/i18n/format';
import { pickBackup, restoreBackup, shareBackup, shareServiceCSV } from '../src/services/files';
import { disableReminders, enableReminders, remindersEnabled } from '../src/services/reminders';
import { usePro, useRecords } from '../src/state/AppState';
import { LINKS } from '../src/links';
import { Banner, Body, Button, Screen, SectionLabel } from '../src/ui/components';
import { MIN_TARGET, space, useAcreTheme } from '../src/ui/theme';

export default function Settings() {
  const { p } = useAcreTheme();
  const pro = usePro();
  const { refresh } = useRecords();
  const [reminders, setReminders] = useState(false);
  const [message, setMessage] = useState<{ text: string; tone: 'info' | 'error' } | null>(null);
  const [busy, setBusy] = useState(false);
  // Builds without a statistics configuration collect nothing and show no switch (and no sentence about it).
  const statistics = useTelemetryConsent().available;

  useEffect(() => { remindersEnabled().then(setReminders).catch(() => setReminders(false)); }, []);

  const needPro = (): boolean => {
    if (pro.isPro) return false;
    router.push('/pro');
    return true;
  };

  const run = async (task: () => Promise<string | null>) => {
    setBusy(true);
    setMessage(null);
    try {
      const text = await task();
      if (text) setMessage({ text, tone: 'info' });
    } catch (e: unknown) {
      setMessage({ text: e instanceof Error ? e.message : t.somethingWrong, tone: 'error' });
    } finally {
      setBusy(false);
    }
  };

  const toggleReminders = (on: boolean) => {
    if (on && needPro()) return;
    void run(async () => {
      if (!on) { await disableReminders(); setReminders(false); return t.remindersOff; }
      const ok = await enableReminders(pro.isPro);
      setReminders(ok);
      return ok ? t.remindersOn : t.notificationsBlocked;
    });
  };

  const restore = () => {
    if (needPro()) return;
    void run(async () => {
      let backup: Awaited<ReturnType<typeof pickBackup>>;
      try {
        backup = await pickBackup();
      } catch (e: unknown) {
        throw new Error(backupMessage(e, t));
      }
      if (!backup) return null;
      const choice = await new Promise<'cancel' | 'backup' | 'replace'>((resolve) => Alert.alert(
        t.replaceTitle,
        t.replaceBody(backupHolds(backup, t, locale)),
        [
          { text: t.cancel, style: 'cancel', onPress: () => resolve('cancel') },
          { text: t.backUpFirst, onPress: () => resolve('backup') },
          { text: t.replace, style: 'destructive', onPress: () => resolve('replace') },
        ],
        { cancelable: true, onDismiss: () => resolve('cancel') },
      ));
      if (choice === 'cancel') return t.restoreCancelled;
      if (choice === 'backup') {
        await shareBackup();
        return t.backupFirstDone;
      }
      await restoreBackup(backup);
      await refresh();
      return t.restored;
    });
  };

  const deleteAll = () => {
    Alert.alert(
      t.deleteAllTitle,
      t.deleteAllBody,
      [
        { text: t.cancel, style: 'cancel' },
        {
          text: t.deleteEverything, style: 'destructive', onPress: () => void run(async () => {
            await deleteAllRecords();
            await refresh();
            return t.allDeleted;
          }),
        },
      ],
    );
  };

  return (
    <Screen>
      {message ? <Banner tone={message.tone} text={message.text} onDismiss={() => setMessage(null)} /> : null}

      <SectionLabel>{t.plan}</SectionLabel>
      <Body>{pro.isPro ? t.proActive : t.freePlan}</Body>
      {!pro.isPro ? <Button icon="pro" label={t.seePro} accessibilityLabel={t.seeProSpoken} onPress={() => router.push('/pro')} /> : null}
      <Button kind="quiet" icon="restore" label={t.restorePurchases} disabled={pro.busy} onPress={() => void pro.restore()} />

      <SectionLabel>{t.reminders}</SectionLabel>
      <View style={[styles.row, { borderColor: p.rule }]}>
        <Text style={[styles.rowText, { color: p.ink }]}>{pro.isPro ? t.dueReminders : t.proOnly(t.dueReminders)}</Text>
        <Switch
          accessibilityLabel={t.dueReminders}
          value={reminders && pro.isPro}
          onValueChange={toggleReminders}
          disabled={busy}
          trackColor={{ true: p.accent, false: p.rule }}
        />
      </View>

      <SectionLabel>{t.yourRecords}</SectionLabel>
      <Body muted>{statistics ? `${t.recordsStay} ${t.statisticsNote}` : t.recordsStay}</Body>
      {statistics ? (
        <TelemetryConsentToggle locale={locale} p={{ ink: p.ink, muted: p.muted, accent: p.accent, border: p.rule, surface: p.paper }} />
      ) : null}
      <Button kind="quiet" icon="exportTable" label={pro.isPro ? t.exportCsv : t.proOnly(t.exportCsv)} disabled={busy}
        onPress={() => { if (!needPro()) void run(async () => t.exported(await shareServiceCSV())); }} />
      <Button kind="quiet" icon="backup" label={pro.isPro ? t.saveBackup : t.proOnly(t.saveBackup)} accessibilityLabel={pro.isPro ? t.saveBackupSpoken : t.proOnly(t.saveBackupSpoken)} disabled={busy}
        onPress={() => { if (!needPro()) void run(async () => { await shareBackup(); return null; }); }} />
      <Button kind="quiet" icon="history" label={pro.isPro ? t.restoreBackup : t.proOnly(t.restoreBackup)} accessibilityLabel={pro.isPro ? t.restoreBackupSpoken : t.proOnly(t.restoreBackupSpoken)} disabled={busy} onPress={restore} />
      <Button kind="danger" icon="delete" label={t.deleteAll} accessibilityLabel={t.deleteAllSpoken} disabled={busy} onPress={deleteAll} />

      <SectionLabel>{t.about}</SectionLabel>
      <Body muted>{t.disclaimer}</Body>
      <Button kind="quiet" icon="privacy" label={t.privacy} onPress={() => void Linking.openURL(LINKS.privacy)} />
      <Button kind="quiet" icon="info" label={t.support} onPress={() => void Linking.openURL(LINKS.support)} />
      <Text style={[styles.version, { color: p.muted }]}>{t.version(Constants.expoConfig?.version ?? '—')}</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: MIN_TARGET + 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth, gap: space.m },
  rowText: { flex: 1, fontSize: 17 },
  version: { fontSize: 13, marginTop: space.xl, textAlign: 'center' },
});
