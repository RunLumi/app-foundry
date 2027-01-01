import { useSyncExternalStore } from 'react';
import { Linking, Pressable, ScrollView, Switch, Text, View } from 'react-native';
import Constants from 'expo-constants';
import { TelemetryConsentToggle } from '@foundry/telemetry';
import { Icon, type IconName } from '@foundry/icons';
import { hapticSelection } from '../src/haptics';
import { LINKS } from '../src/links';
import { locale, t } from '../src/i18n';
import { shareCsv } from '../src/share';
import { acceptNudges, getMemory, settingsTouched, subscribeMemory } from '../src/bell';
import { pickRestore, shareBackup } from '../src/backupFile';
import { useBackupStamp } from '../src/backupStamp';
import { backupState } from '../src/core/backupAge';
import { dataText, moreText, nudgeText } from '../src/i18n/extra';
import { NUDGE_HOURS, NUDGE_KINDS, type NudgeHour, type NudgeKind } from '../src/core/types';
import { commit, getApp, useStore } from '../src/store';
import { useInk, type Ink } from '../src/theme';

function Section({ ink, title, children }: { ink: Ink; title: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 8 }}>
      <Text accessibilityRole="header" style={{ color: ink.muted, fontSize: 13, fontWeight: '700', letterSpacing: 0.8, paddingHorizontal: 4 }}>{title.toLocaleUpperCase()}</Text>
      <View style={{ backgroundColor: ink.card, borderRadius: 20, borderWidth: 1, borderColor: ink.rule, overflow: 'hidden' }}>{children}</View>
    </View>
  );
}

function SwitchRow({ ink, icon, label, hint, value, onChange, first }: { ink: Ink; icon: IconName; label: string; hint: string; value: boolean; onChange: (v: boolean) => void; first?: boolean }) {
  return (
    <View style={{ minHeight: 64, paddingHorizontal: 16, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 12, borderTopWidth: first ? 0 : 1, borderColor: ink.rule }}>
      <Icon name={icon} size={22} color={ink.ink} />
      <View style={{ flex: 1 }}>
        <Text style={{ color: ink.ink, fontSize: 17 }}>{label}</Text>
        <Text style={{ color: ink.muted, fontSize: 13 }}>{hint}</Text>
      </View>
      <Switch value={value} onValueChange={onChange} accessibilityLabel={label} accessibilityHint={hint} />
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

const KIND_ICON: Record<NudgeKind, IconName> = { open: 'clock', close: 'target', rhythm: 'calendar' };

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
  const setPref = (key: 'haptics' | 'keepAwake', value: boolean) => {
    hapticSelection();
    const cur = getApp();
    commit({ ...cur, prefs: { ...cur.prefs, [key]: value } });
  };
  const hasData = app.sessions.length > 0 || app.counters.some((c) => c.count > 0);
  const stamp = useBackupStamp();
  const state = stamp === undefined ? null : backupState(stamp, Date.now(), app.counters.length > 0);
  const memory = useSyncExternalStore(subscribeMemory, getMemory);
  const setNudge = (kind: NudgeKind, value: boolean) => {
    hapticSelection();
    const cur = getApp();
    commit({ ...cur, prefs: { ...cur.prefs, nudges: { ...cur.prefs.nudges, [kind]: value } } });
    settingsTouched();
  };
  const setHour = (hour: NudgeHour) => {
    hapticSelection();
    const cur = getApp();
    commit({ ...cur, prefs: { ...cur.prefs, nudgeHour: hour } });
    settingsTouched();
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16, gap: 24, maxWidth: 640, width: '100%', alignSelf: 'center' }}>
      <Section ink={ink} title={t.counting}>
        <SwitchRow ink={ink} icon="haptics" label={t.tapClick} hint={t.tapClickHint} value={app.prefs.haptics} onChange={(v) => setPref('haptics', v)} first />
        <SwitchRow ink={ink} icon="sun" label={t.keepAwake} hint={t.keepAwakeHint} value={app.prefs.keepAwake} onChange={(v) => setPref('keepAwake', v)} />
      </Section>

      <Section ink={ink} title={nudgeText.section}>
        {memory.answer === 'yes' ? (
          <>
            {NUDGE_KINDS.map((k, i) => (
              <SwitchRow key={k} ink={ink} icon={KIND_ICON[k]} label={nudgeText.kind[k]} hint={nudgeText.kindHint[k]} value={app.prefs.nudges[k]}
                onChange={(v) => setNudge(k, v)} first={i === 0} />
            ))}
            <View style={{ padding: 16, gap: 10, borderTopWidth: 1, borderColor: ink.rule }}>
              <Text style={{ color: ink.ink, fontSize: 17 }}>{nudgeText.hour}</Text>
              <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', gap: 8 }}>
                {NUDGE_HOURS.map((h) => {
                  const on = h === app.prefs.nudgeHour;
                  return (
                    <Pressable key={h} onPress={() => setHour(h)} accessibilityRole="radio" accessibilityState={{ checked: on }} accessibilityLabel={nudgeText.hours[h]}
                      style={{ flex: 1, minHeight: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4,
                        backgroundColor: on ? ink.accent : ink.ground, borderWidth: 1, borderColor: on ? ink.accent : ink.rule }}>
                      <Text numberOfLines={1} adjustsFontSizeToFit style={{ color: on ? ink.onAccent : ink.ink, fontSize: 15, fontWeight: on ? '700' : '500' }}>{nudgeText.hours[h]}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </>
        ) : (
          <View style={{ padding: 16, gap: 12 }}>
            <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
              <Icon name="bell" size={22} color={ink.ink} />
              <Text style={{ flex: 1, color: ink.muted, fontSize: 15 }}>{`${nudgeText.kind.open} · ${nudgeText.kind.close} · ${nudgeText.kind.rhythm}`}</Text>
            </View>
            <Pressable onPress={() => void acceptNudges()} accessibilityRole="button" accessibilityLabel={nudgeText.turnOn}
              style={({ pressed }) => ({ minHeight: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8,
                backgroundColor: ink.accent, opacity: pressed ? 0.8 : 1 })}>
              <Icon name="bell" size={18} color={ink.onAccent} />
              <Text style={{ color: ink.onAccent, fontSize: 17, fontWeight: '700' }}>{nudgeText.turnOn}</Text>
            </Pressable>
          </View>
        )}
      </Section>

      <Section ink={ink} title={t.data}>
        <Pressable onPress={() => void shareCsv(getApp(), 'clicktick')} disabled={!hasData} accessibilityRole="button" accessibilityLabel={t.exportAll}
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
          <BackupStatusRow ink={ink} ok={state.kind === 'fresh'}
            text={state.kind === 'never' ? moreText.backupNever : moreText.backupAge(state.days)} />
        ) : null}
        <ActionRow ink={ink} icon="backup" label={dataText.backup} hint={dataText.backupHint} onPress={() => void shareBackup()} disabled={app.counters.length === 0} />
        <ActionRow ink={ink} icon="restore" label={dataText.restore} hint={dataText.restoreHint} onPress={() => void pickRestore()} />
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
        <Text style={{ color: ink.muted, fontSize: 13, textAlign: 'center' }}>Clicktick {version} · {t.footer}</Text>
      </View>
    </ScrollView>
  );
}
