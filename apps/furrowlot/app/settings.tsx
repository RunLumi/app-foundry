import { useEffect, useState, type ReactNode } from 'react';
import { Alert, AppState, Linking, ScrollView, Switch, View } from 'react-native';
import Constants from 'expo-constants';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { IconName } from '@foundry/icons';
import { TelemetryConsentToggle } from '@foundry/telemetry';
import { atHour } from '../src/domain/dates.ts';
import { wakeNudges, type NudgeKind } from '../src/domain/nudges.ts';
import type { LengthUnit, WeightUnit } from '../src/domain/types.ts';
import { LINKS } from '../src/links.ts';
import { go } from '../src/nav.ts';
import { clearExports } from '../src/services/files.ts';
import {
  clearDelivered,
  notificationsBlocked,
  refreshNudge,
  requestNudgePermission,
} from '../src/services/nudges.ts';
import { eraseFarm, getSnapshot, setSettings, useFarm } from '../src/store.ts';
import { ColumnHead, Line, QuietAction, Sheet, TagRow } from '../src/ui/kit.tsx';
import { notSaved } from '../src/ui/notSaved.ts';
import { sides, usePaint } from '../src/ui/theme.ts';
import { Glyph, Text } from '../src/ui/type.tsx';
import { clockWords } from '../src/words.ts';
import { locale, t } from '../src/i18n/index.ts';

const HOURS = [6, 7, 8, 12, 18] as const;
const hourWords = (hour: number): string => clockWords(atHour('2026-01-01', hour));

export default function SettingsScreen() {
  const p = usePaint();
  const inset = useSafeAreaInsets();
  const { farm, settings, blocked, aside } = useFarm();
  const [busy, setBusy] = useState(false);
  const [phoneOff, setPhoneOff] = useState(false);
  const { nudges } = settings;

  useEffect(() => {
    let active = true;
    const check = (): void => {
      void notificationsBlocked().then((off) => {
        if (active) setPhoneOff(off);
      });
    };
    check();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') check();
    });
    return () => {
      active = false;
      subscription.remove();
    };
  }, []);
  const empty =
    farm.beds.length +
      farm.crops.length +
      farm.containers.length +
      farm.outlets.length +
      farm.picks.length ===
    0;

  const run = async (work: () => Promise<void>): Promise<void> => {
    if (busy) return;
    setBusy(true);
    try {
      await work();
    } catch (e) {
      Alert.alert(t.didNotWork, e instanceof Error ? e.message : t.tryAgain);
    } finally {
      setBusy(false);
    }
  };
  const nudge = async (key: NudgeKind, on: boolean): Promise<void> => {
    if (on && !(await requestNudgePermission())) {
      Alert.alert(t.notificationsOffTitle, t.notificationsOffBody, [
        { text: t.cancel, style: 'cancel' },
        { text: t.openSettings, onPress: () => void Linking.openSettings() },
      ]);
      return;
    }
    const s = getSnapshot().settings;
    // Turning one on is asking for notes: any back-off from earlier silence is forgotten.
    const log = on ? wakeNudges(s.log) : s.log;
    setSettings({ ...s, log, nudgeAsked: true, nudges: { ...s.nudges, [key]: on } });
    refreshNudge();
  };
  const units = (change: { weight?: WeightUnit; length?: LengthUnit }): void => {
    setSettings({ ...getSnapshot().settings, ...change });
    refreshNudge();
  };
  const erase = (): void =>
    Alert.alert(
      t.deleteEverythingTitle,
      aside ? t.deleteEverythingBodyAside : t.deleteEverythingBody,
      [
        { text: t.cancel, style: 'cancel' },
        {
          text: t.deleteAll,
          style: 'destructive',
          onPress: () => {
            if (!eraseFarm()) {
              notSaved();
              return;
            }
            clearDelivered();
            refreshNudge();
            void run(async () => clearExports());
          },
        },
      ],
    );
  const open = (url: string): void => void Linking.openURL(url).catch(() => undefined);

  return (
    <ScrollView
      style={{ backgroundColor: p.paper }}
      contentContainerStyle={{
        ...sides(inset),
        paddingTop: 12,
        paddingBottom: inset.bottom + 24,
        gap: 26,
      }}
    >
      <Section title={t.units}>
        <TagRow
          name={t.weightUnit}
          value={settings.weight}
          onChange={(weight) => units({ weight })}
          choices={[
            { value: 'kg', label: 'kg', spoken: t.kilograms },
            { value: 'lb', label: 'lb', spoken: t.pounds },
          ]}
        />
        <TagRow
          name={t.lengthUnit}
          value={settings.length}
          onChange={(length) => units({ length })}
          choices={[
            { value: 'm', label: 'm', spoken: t.metres },
            { value: 'ft', label: 'ft', spoken: t.feet },
          ]}
        />
      </Section>

      <Section title={t.farm}>
        <Sheet>
          <Line
            icon="list"
            title={t.setupLine}
            note={t.setupLineNote}
            onPress={() => go('/setup')}
            last
          />
        </Sheet>
      </Section>

      <Section title={t.notes}>
        <Sheet style={{ paddingVertical: 4 }}>
          <Toggle
            icon="tag"
            label={t.noteUnsent}
            value={nudges.unsent}
            onChange={(v) => void nudge('unsent', v)}
          />
          <Toggle
            icon="area"
            label={t.noteBed}
            value={nudges.bed}
            onChange={(v) => void nudge('bed', v)}
          />
          <Toggle
            icon="chart"
            label={t.noteWeek}
            value={nudges.week}
            onChange={(v) => void nudge('week', v)}
            last
          />
        </Sheet>
        {phoneOff && (nudges.unsent || nudges.bed || nudges.week) ? (
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <Glyph name="warning" size={19} color={p.tag} />
            <Text style={{ flex: 1, minWidth: 180, color: p.ink, fontSize: 16 }}>
              {t.phoneNotesOff}
            </Text>
            <QuietAction
              icon="settings"
              label={t.openSettings}
              spoken={t.openSettingsSpoken}
              onPress={() => void Linking.openSettings()}
            />
          </View>
        ) : null}
        {nudges.unsent || nudges.bed || nudges.week ? (
          <TagRow
            name={t.noteTime}
            value={nudges.hour}
            onChange={(hour) => {
              setSettings({
                ...getSnapshot().settings,
                nudges: { ...getSnapshot().settings.nudges, hour },
              });
              refreshNudge();
            }}
            choices={HOURS.map((h) => ({ value: h as number, label: hourWords(h) }))}
          />
        ) : null}
        <Text style={{ color: p.faded, fontSize: 14 }}>{t.notesCadence}</Text>
      </Section>

      <Section title={t.statistics}>
        <Sheet style={{ paddingVertical: 2 }}>
          <TelemetryConsentToggle
            p={{ ink: p.ink, muted: p.faded, accent: p.leaf, border: p.rule, surface: p.sheet }}
            locale={locale}
          />
        </Sheet>
      </Section>

      <Section title={t.startOver}>
        <Sheet>
          <Line
            icon="delete"
            title={t.deleteEverything}
            note={t.deleteEverythingNote}
            onPress={erase}
            disabled={blocked || (empty && !aside)}
            last
          />
        </Sheet>
        <Text style={{ color: p.faded, fontSize: 14 }}>{t.recordsWhere}</Text>
      </Section>

      <Section title={t.about}>
        <Sheet style={{ paddingVertical: 2 }}>
          <Line icon="privacy" title={t.privacy} onPress={() => open(LINKS.privacy)} />
          <Line icon="info" title={t.support} onPress={() => open(LINKS.support)} />
          <Line icon="document" title={t.terms} onPress={() => open(LINKS.terms)} last />
        </Sheet>
        <Text style={{ color: p.faded, fontSize: 14 }}>{t.disclaimer}</Text>
        <Text
          style={{ color: p.faded, fontSize: 14 }}
        >{`Furrowlot ${Constants.expoConfig?.version ?? ''}`}</Text>
      </Section>
    </ScrollView>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={{ gap: 10 }}>
      <ColumnHead>{title}</ColumnHead>
      {children}
    </View>
  );
}

function Toggle({
  icon,
  label,
  value,
  onChange,
  last,
}: {
  icon: IconName;
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
  last?: boolean;
}) {
  const p = usePaint();
  return (
    <View
      style={{
        minHeight: 52,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        borderBottomWidth: last ? 0 : 1,
        borderColor: p.rule,
      }}
    >
      <Glyph name={icon} size={19} color={p.soil} />
      <Text style={{ flex: 1, color: p.ink, fontSize: 17 }}>{label}</Text>
      <Switch
        value={value}
        onValueChange={onChange}
        accessibilityLabel={label}
        trackColor={{ true: p.leaf, false: p.rule }}
      />
    </View>
  );
}
