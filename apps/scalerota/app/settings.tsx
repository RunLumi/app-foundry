import { useCallback, useEffect, useState } from 'react';
import { Alert, Linking, StyleSheet, Switch, Text, View } from 'react-native';
import { router } from 'expo-router';
import Constants from 'expo-constants';
import { TelemetryConsentToggle, useTelemetryConsent } from '@foundry/telemetry';
import { deleteAllRecords } from '../src/data/repository';
import {
  discardRecoveryCopy, pickBackup, readRecoveryCopy, restoreBackup, saveRecoveryCopy, shareBackup, shareCareCSV,
  undoFromRecoveryCopy,
} from '../src/services/files';
import { disableReminders, enableReminders, remindersEnabled } from '../src/services/reminders';
import { usePro, useRecords } from '../src/state/AppState';
import { LINKS } from '../src/links';
import type { Backup } from '../src/domain/roster';
import { locale, s as t } from '../src/i18n';
import { daysSince, fullDay, isoDay } from '../src/i18n/format';
import { Banner, Body, Button, Screen, SectionLabel } from '../src/ui/components';
import { fonts, MIN_TARGET, space, useScaleTheme } from '../src/ui/theme';


export default function Settings() {
  const { p } = useScaleTheme();
  const pro = usePro();
  const { refresh } = useRecords();
  const [reminders, setReminders] = useState(false);
  const [message, setMessage] = useState<{ text: string; tone: 'info' | 'error' } | null>(null);
  const [busy, setBusy] = useState(false);
  const [recovery, setRecovery] = useState<Backup | null>(null);
  // Builds without a statistics configuration collect nothing and show no switch (and no sentence about it).
  const statistics = useTelemetryConsent().available;

  useEffect(() => { remindersEnabled().then(setReminders).catch(() => setReminders(false)); }, []);

  const loadRecovery = useCallback(async (): Promise<void> => {
    try {
      setRecovery(await readRecoveryCopy());
    } catch {
      setRecovery(null);
      setMessage({ text: t.recoveryUnreadable, tone: 'error' });
    }
  }, []);

  useEffect(() => { void loadRecovery(); }, [loadRecovery]);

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
    await loadRecovery();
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
      const backup = await pickBackup();
      if (!backup) return null;
      const made = isoDay(backup.exportedAt);
      const body = [
        t.backupHas(backup.animals.length, backup.events.length),
        made ? t.backupMade(fullDay(made, locale)) : '',
        t.restoreReplaces,
        t.recoveryNote,
      ].filter(Boolean).join(' ');
      const confirmed = await new Promise<boolean>((resolve) => Alert.alert(
        t.restoreTitle,
        body,
        [{ text: t.cancel, style: 'cancel', onPress: () => resolve(false) }, { text: t.replace, style: 'destructive', onPress: () => resolve(true) }],
        { cancelable: true, onDismiss: () => resolve(false) },
      ));
      if (!confirmed) return t.restoreCancelled;
      const saved = await saveRecoveryCopy();
      await restoreBackup(backup);
      await refresh();
      return saved ? t.restoredUndo : t.restored;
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
            const saved = await saveRecoveryCopy();
            await deleteAllRecords();
            await refresh();
            return saved ? t.deletedUndo : t.deleted;
          }),
        },
      ],
    );
  };

  const undoRecovery = () => {
    Alert.alert(
      t.putBackTitle,
      t.putBackBody,
      [
        { text: t.cancel, style: 'cancel' },
        {
          text: t.putBack, style: 'destructive', onPress: () => void run(async () => {
            await undoFromRecoveryCopy();
            await refresh();
            return t.putBackDone;
          }),
        },
      ],
    );
  };

  const discardRecovery = () => {
    Alert.alert(
      t.discardTitle,
      t.discardBody,
      [
        { text: t.cancel, style: 'cancel' },
        {
          text: t.discard, style: 'destructive', onPress: () => void run(async () => {
            await discardRecoveryCopy();
            return t.discarded;
          }),
        },
      ],
    );
  };

  return (
    <Screen>
      {message ? <Banner tone={message.tone} text={message.text} onDismiss={() => setMessage(null)} /> : null}

      {recovery ? (
        <>
          <SectionLabel icon="restore">{t.recoveryCopy}</SectionLabel>
          <Body>{t.recoveryLine(recovery.animals.length, recovery.events.length, daysSince(recovery.exportedAt, new Date()))}</Body>
          <Button icon="undo" label={t.undo} accessibilityLabel={t.undoRecoverySpoken} disabled={busy} onPress={undoRecovery} />
          <Button kind="quiet" icon="delete" label={t.discard} accessibilityLabel={t.discardSpoken} disabled={busy} onPress={discardRecovery} />
        </>
      ) : null}

      <SectionLabel icon="pro">{t.plan}</SectionLabel>
      <Body>{pro.isPro ? t.proActive : t.freePlan}</Body>
      {!pro.isPro ? <Button kind={recovery ? 'quiet' : 'primary'} icon="pro" label={t.seePro} accessibilityLabel={t.seeProSpoken} onPress={() => router.push('/pro')} /> : null}
      <Button kind="quiet" icon="restore" label={t.restorePurchases} disabled={pro.busy} onPress={() => void pro.restore()} />

      <SectionLabel icon="bell">{t.reminders}</SectionLabel>
      <View style={[styles.row, { borderColor: p.rule }]}>
        <Text style={[styles.rowText, { color: p.ink }]}>{pro.isPro ? t.feedingReminders : t.proOnly(t.feedingReminders)}</Text>
        <Switch
          accessibilityLabel={t.feedingReminders}
          value={reminders && pro.isPro}
          onValueChange={toggleReminders}
          disabled={busy}
          trackColor={{ true: p.accent, false: p.rule }}
        />
      </View>
      <Body muted>{t.remindersNote}</Body>

      <SectionLabel icon="offline">{t.yourRecords}</SectionLabel>
      <Body muted>{statistics ? `${t.recordsStay} ${t.statisticsNote}` : t.recordsStay}</Body>
      {statistics ? (
        <TelemetryConsentToggle locale={locale} p={{ ink: p.ink, muted: p.muted, accent: p.accent, border: p.rule, surface: p.tile }} />
      ) : null}
      <Button kind="quiet" icon="exportTable" label={pro.isPro ? t.exportCsv : t.proOnly(t.exportCsv)} disabled={busy}
        onPress={() => { if (!needPro()) void run(async () => t.exported(await shareCareCSV())); }} />
      <Button kind="quiet" icon="backup" label={pro.isPro ? t.saveBackup : t.proOnly(t.saveBackup)} accessibilityLabel={pro.isPro ? t.saveBackupSpoken : t.proOnly(t.saveBackupSpoken)} disabled={busy}
        onPress={() => { if (!needPro()) void run(async () => { await shareBackup(); return null; }); }} />
      <Button kind="quiet" icon="history" label={pro.isPro ? t.restoreBackup : t.proOnly(t.restoreBackup)} accessibilityLabel={pro.isPro ? t.restoreBackupSpoken : t.proOnly(t.restoreBackupSpoken)} disabled={busy} onPress={restore} />
      <Button kind="danger" icon="delete" label={t.deleteAll} accessibilityLabel={t.deleteAllSpoken} disabled={busy} onPress={deleteAll} />

      <SectionLabel icon="info">{t.about}</SectionLabel>
      <Body muted>{t.aboutBody}</Body>
      <Button kind="quiet" icon="privacy" label={t.privacy} onPress={() => void Linking.openURL(LINKS.privacy)} />
      <Button kind="quiet" icon="info" label={t.support} onPress={() => void Linking.openURL(LINKS.support)} />
      <Text style={[styles.version, { color: p.muted }]}>{t.version(Constants.expoConfig?.version ?? '—')}</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: MIN_TARGET + 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderTopWidth: StyleSheet.hairlineWidth, borderBottomWidth: StyleSheet.hairlineWidth, gap: space.m },
  rowText: { flex: 1, fontFamily: fonts.body, fontSize: 17 },
  version: { fontFamily: fonts.body, fontSize: 13, marginTop: space.xl, textAlign: 'center' },
});
