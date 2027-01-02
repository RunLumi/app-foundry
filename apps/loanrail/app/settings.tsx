import { Linking, Pressable, ScrollView, Text, View } from 'react-native';
import Constants from 'expo-constants';
import { TelemetryConsentToggle } from '@foundry/telemetry';
import { Icon, type IconName } from '@foundry/icons';
import { LINKS } from '../src/links';
import { locale, t } from '../src/i18n';
import { shareLoans } from '../src/share';
import { pickRestore, shareBackup } from '../src/backupFile';
import { useBackupStamp } from '../src/backupStamp';
import { backupState } from '../src/core/backupAge';
import { getApp, useStore } from '../src/store';
import { useInk, type Ink } from '../src/theme';

function Section({ ink, title, children }: { ink: Ink; title: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 8 }}>
      <Text accessibilityRole="header" style={{ color: ink.muted, fontSize: 13, fontWeight: '700', letterSpacing: 0.8, paddingHorizontal: 4 }}>{title.toLocaleUpperCase()}</Text>
      <View style={{ backgroundColor: ink.card, borderRadius: 20, borderWidth: 1, borderColor: ink.rule, overflow: 'hidden' }}>{children}</View>
    </View>
  );
}

function ActionRow({ ink, icon, label, hint, onPress, disabled }: { ink: Ink; icon: IconName; label: string; hint: string; onPress: () => void; disabled?: boolean }) {
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button" accessibilityLabel={label} accessibilityHint={hint} accessibilityState={{ disabled: !!disabled }}
      style={({ pressed }) => ({ minHeight: 64, paddingHorizontal: 16, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 12,
        backgroundColor: pressed ? ink.cardPressed : 'transparent', opacity: disabled ? 0.45 : 1, borderTopWidth: 1, borderColor: ink.rule })}>
      <Icon name={icon} size={22} color={ink.ink} />
      <View style={{ flex: 1 }}>
        <Text style={{ color: ink.ink, fontSize: 17 }}>{label}</Text>
        <Text style={{ color: ink.muted, fontSize: 13 }}>{hint}</Text>
      </View>
      <Icon name="chevronRight" size={16} color={ink.muted} />
    </Pressable>
  );
}

function BackupStatusRow({ ink, text, ok }: { ink: Ink; text: string; ok: boolean }) {
  return (
    <View accessible accessibilityLabel={text}
      style={{ minHeight: 52, paddingHorizontal: 16, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 12, borderTopWidth: 1, borderColor: ink.rule }}>
      <Icon name={ok ? 'ok' : 'warning'} size={20} color={ok ? ink.ok : ink.warn} />
      <Text style={{ flex: 1, color: ink.ink, fontSize: 15 }}>{text}</Text>
    </View>
  );
}

function LinkRow({ ink, icon, label, url }: { ink: Ink; icon: IconName; label: string; url: string }) {
  return (
    <Pressable onPress={() => void Linking.openURL(url).catch(() => undefined)} accessibilityRole="link" accessibilityLabel={label}
      style={({ pressed }) => ({ minHeight: 52, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 12,
        backgroundColor: pressed ? ink.cardPressed : 'transparent', borderTopWidth: 1, borderColor: ink.rule })}>
      <Icon name={icon} size={20} color={ink.ink} />
      <Text style={{ flex: 1, color: ink.ink, fontSize: 17 }}>{label}</Text>
      <Icon name="chevronRight" size={16} color={ink.muted} />
    </Pressable>
  );
}

export default function SettingsScreen() {
  const ink = useInk();
  const { app } = useStore();
  const version = Constants.expoConfig?.version ?? '';
  const hasData = app.loans.length > 0;
  const stamp = useBackupStamp();
  const state = stamp === undefined ? null : backupState(stamp, Date.now(), hasData);

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 24, maxWidth: 640, width: '100%', alignSelf: 'center' }}>
      <Section ink={ink} title={t.data}>
        <Pressable onPress={() => void shareLoans(getApp().loans)} disabled={!hasData} accessibilityRole="button" accessibilityLabel={t.exportAll}
          accessibilityHint={t.exportHint} accessibilityState={{ disabled: !hasData }}
          style={({ pressed }) => ({ minHeight: 64, paddingHorizontal: 16, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 12,
            backgroundColor: pressed ? ink.cardPressed : 'transparent', opacity: hasData ? 1 : 0.45 })}>
          <Icon name="exportTable" size={22} color={ink.ink} />
          <View style={{ flex: 1 }}>
            <Text style={{ color: ink.ink, fontSize: 17 }}>{t.exportAll}</Text>
            <Text style={{ color: ink.muted, fontSize: 13 }}>{t.exportHint}</Text>
          </View>
          <Icon name="share" size={18} color={ink.muted} />
        </Pressable>
        {state !== null && state.kind !== 'nothing' ? (
          <BackupStatusRow ink={ink} ok={state.kind === 'fresh'} text={state.kind === 'never' ? t.backupNever : t.backupAge(state.days)} />
        ) : null}
        <ActionRow ink={ink} icon="backup" label={t.backup} hint={t.backupHint} onPress={() => void shareBackup()} disabled={!hasData} />
        <ActionRow ink={ink} icon="restore" label={t.restore} hint={t.restoreHint} onPress={() => void pickRestore()} />
      </Section>

      <Section ink={ink} title={t.about}>
        <View style={{ paddingHorizontal: 16 }}>
          <TelemetryConsentToggle p={{ ink: ink.ink, muted: ink.muted, accent: ink.ink, border: ink.rule, surface: ink.card }} locale={locale} />
        </View>
        <LinkRow ink={ink} icon="privacy" label={t.privacy} url={LINKS.privacy} />
        <LinkRow ink={ink} icon="info" label={t.support} url={LINKS.support} />
        <LinkRow ink={ink} icon="document" label={t.terms} url={LINKS.terms} />
      </Section>

      <View style={{ gap: 6, alignItems: 'center' }}>
        <Icon name="offline" size={22} color={ink.muted} />
        <Text style={{ color: ink.muted, fontSize: 13, textAlign: 'center' }}>Loanrail {version} · {t.footer}</Text>
      </View>
    </ScrollView>
  );
}
