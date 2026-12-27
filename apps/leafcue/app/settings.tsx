import { Alert, Linking, Pressable, ScrollView, Switch, Text, View } from 'react-native';
import Constants from 'expo-constants';
import { Icon, type IconName } from '@foundry/icons';
import { TelemetryConsentToggle, useTelemetryConsent } from '@foundry/telemetry';
import { hourLabel, niceDay } from '../src/format';
import { dayKey } from '../src/dates';
import { BackupError } from '../src/backup';
import { MAX_PLANTS } from '../src/domain';
import { caps, isRTL, locale, s, type Strings } from '../src/i18n';
import { hapticSelection, hapticSuccess } from '../src/haptics';
import { pickBackup, shareBackup } from '../src/files';
import { LINKS } from '../src/links';
import { requestReminderPermission } from '../src/reminders';
import { clearPlants, replacePlants, updateSettings, useStore } from '../src/store';
import { useTone, type Tone } from '../src/theme';

function backupProblem(e: BackupError, t: Strings): string {
  switch (e.code) {
    case 'notBackup': return t.errNotBackup;
    case 'newer': return t.errNewerBackup;
    case 'tooMany': return t.errTooManyInBackup(MAX_PLANTS);
    case 'damaged': return t.errDamagedBackup;
    case 'tooLarge': return t.errBackupTooLarge;
  }
}
import { Section, Stepper } from '../src/ui';

function Row({ t, icon, label, onPress, tone }: { t: Tone; icon: IconName; label: string; onPress: () => void; tone?: string }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label}
      style={({ pressed }) => ({ minHeight: 52, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: pressed ? t.okTint : 'transparent' })}>
      <Icon name={icon} size={20} color={tone ?? t.accent} />
      <Text style={{ flex: 1, color: tone ?? t.ink, fontSize: 17 }}>{label}</Text>
      <View style={isRTL ? { transform: [{ scaleX: -1 }] } : undefined}><Icon name="chevronRight" size={16} color={t.muted} /></View>
    </Pressable>
  );
}

export default function SettingsScreen() {
  const t = useTone();
  const { plants, settings } = useStore();
  // Builds without a statistics configuration collect nothing and show no switch (and no empty box).
  const statistics = useTelemetryConsent().available;
  const version = Constants.expoConfig?.version ?? '';
  const box = { backgroundColor: t.card, borderRadius: 16, borderWidth: 1, borderColor: t.line, overflow: 'hidden' as const };

  const toggleReminders = async (on: boolean) => {
    hapticSelection();
    if (!on) { updateSettings({ reminders: false }); return; }
    if (await requestReminderPermission()) { updateSettings({ reminders: true }); return; }
    updateSettings({ reminders: false });
    Alert.alert(s.notificationsOffTitle, s.notificationsOffBody, [
      { text: s.notNow, style: 'cancel' },
      { text: s.openSettings, onPress: () => void Linking.openSettings() },
    ]);
  };
  const confirmClear = () => {
    Alert.alert(s.deleteAllTitle, s.deleteAllBody(plants.length), [
      { text: s.cancel, style: 'cancel' },
      { text: s.deleteAll, style: 'destructive', onPress: clearPlants },
    ]);
  };

  const saveBackup = async () => {
    if (plants.length === 0) { Alert.alert(s.nothingToBackUp, s.addFirst); return; }
    try { await shareBackup(plants, s.saveBackupDialog); } catch (e) { Alert.alert(s.couldNotSaveBackup, e instanceof Error && e.message === 'sharing' ? s.errSharing : s.tryAgain); }
  };
  const restoreBackup = async () => {
    let picked: Awaited<ReturnType<typeof pickBackup>>;
    try { picked = await pickBackup(); } catch (e) {
      Alert.alert(s.couldNotRestore, e instanceof BackupError ? backupProblem(e, s) : s.couldNotRead);
      return;
    }
    if (picked === null) return;
    if (picked.plants.length === 0) { Alert.alert(s.nothingToRestore, s.backupEmpty); return; }
    const restored = picked.plants;
    const made = picked.exportedAt ? s.backupFrom(niceDay(dayKey(picked.exportedAt))) + ' ' : '';
    const message = made + (plants.length === 0 ? s.restoreAdds : s.restoreReplaces(plants.length));
    Alert.alert(s.restoreTitle(restored.length), message, [
      { text: s.cancel, style: 'cancel' },
      { text: s.restore, style: 'destructive', onPress: () => { replacePlants(restored); hapticSuccess(); } },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 24 }}>
      <Section t={t} title={s.reminders}>
        <View style={box}>
          <View style={{ minHeight: 60, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Icon name="bell" size={20} color={t.accent} />
            <View style={{ flex: 1 }}>
              <Text style={{ color: t.ink, fontSize: 17 }}>{s.wateringReminders}</Text>
              <Text style={{ color: t.muted, fontSize: 13 }}>{s.remindersHint}</Text>
            </View>
            <Switch value={settings.reminders} onValueChange={(v) => void toggleReminders(v)} accessibilityLabel={s.wateringReminders} />
          </View>
          {settings.reminders ? (
            <View style={{ padding: 16, borderTopWidth: 1, borderColor: t.line, gap: 10, alignItems: 'flex-start' }}>
              <Text style={{ color: t.muted, fontSize: 13, fontWeight: '700', letterSpacing: 1 }}>{caps(s.remindAt)}</Text>
              <Stepper t={t} value={settings.hour} min={5} max={22} text={hourLabel(settings.hour)} spoken={s.reminderTime} onChange={(h) => updateSettings({ hour: h })} />
            </View>
          ) : null}
        </View>
      </Section>

      <Section t={t} title={s.data}>
        <View style={box}>
          <Row t={t} icon="backup" label={s.saveBackup} onPress={() => void saveBackup()} />
          <View style={{ height: 1, backgroundColor: t.line }} />
          <Row t={t} icon="restore" label={s.restoreBackup} onPress={() => void restoreBackup()} />
        </View>
        {statistics ? (
          <View style={[box, { paddingHorizontal: 16 }]}>
            <TelemetryConsentToggle locale={locale} p={{ ink: t.ink, muted: t.muted, accent: t.accent, border: t.line, surface: t.card }} />
          </View>
        ) : null}
      </Section>

      <Section t={t} title={s.about}>
        <View style={box}>
          <Row t={t} icon="privacy" label={s.privacy} onPress={() => void Linking.openURL(LINKS.privacy)} />
          <View style={{ height: 1, backgroundColor: t.line }} />
          <Row t={t} icon="info" label={s.support} onPress={() => void Linking.openURL(LINKS.support)} />
          <View style={{ height: 1, backgroundColor: t.line }} />
          <Row t={t} icon="delete" label={s.deleteAllPlants} tone={t.late} onPress={confirmClear} />
        </View>
      </Section>

      <Text style={{ color: t.muted, fontSize: 13, textAlign: 'center' }}>
        {s.footer(version)}
      </Text>
    </ScrollView>
  );
}
