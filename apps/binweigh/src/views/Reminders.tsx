/** The reminder switches: one master, one per kind, and the preferred time. */
import { Linking, Pressable, Switch, View } from 'react-native';
import { Icon, type IconName } from '@foundry/icons';
import { NUDGE_HOURS } from '../domain/settings.ts';
import type { Settings, Trigger } from '../domain/types.ts';
import { noteAnswer, requestPermission } from '../services/nudger.ts';
import { commit } from '../state/store.ts';
import { Choice } from '../ui/Choice.tsx';
import { failed } from '../ui/dialogs.ts';
import { Say } from '../ui/Say.tsx';
import { ROW, SPACE, useColors } from '../ui/tokens.ts';

const KINDS: readonly Readonly<{ kind: Trigger; label: string; icon: IconName }>[] = [
  { kind: 'heavy', label: 'Heavy day', icon: 'weight' },
  { kind: 'quiet', label: 'Quiet day', icon: 'clock' },
  { kind: 'repeat', label: 'Repeat item', icon: 'again' },
  { kind: 'recap', label: 'Sunday recap', icon: 'calendar' },
];

export function change(patch: Partial<Settings>): void {
  const error = commit((l) => ({ ...l, settings: { ...l.settings, ...patch } }));
  if (error) failed('Setting not saved', error);
}

type RowProps = Readonly<{
  icon: IconName;
  label: string;
  on: boolean;
  onChange: (on: boolean) => void;
}>;

function SwitchRow({ icon, label, on, onChange }: RowProps) {
  const colors = useColors();
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: on }}
      onPress={() => onChange(!on)}
      style={{ minHeight: ROW, flexDirection: 'row', alignItems: 'center', gap: SPACE * 1.5 }}
    >
      <Icon name={icon} size={22} color={colors.soft} />
      <Say style={{ flex: 1 }}>{label}</Say>
      {/* Only a picture of the state: the row takes the press and speaks for it. */}
      <View
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <Switch value={on} trackColor={{ false: colors.rule, true: colors.accent }} />
      </View>
    </Pressable>
  );
}

async function turnOn(): Promise<void> {
  noteAnswer();
  if (await requestPermission().catch(() => false)) return change({ reminders: true });
  failed('Notifications are off', 'Allow them in the phone settings.', () => {
    void Linking.openSettings();
  });
}

const HOUR_OPTIONS = [
  { value: 0, label: 'Usual' },
  ...NUDGE_HOURS.map((hour) => ({ value: hour, label: `${hour}:00` })),
];

export function Reminders({ settings }: Readonly<{ settings: Settings }>) {
  const { reminders, kinds, nudgeHour } = settings;
  return (
    <>
      <SwitchRow
        icon="bell"
        label="Reminders"
        on={reminders}
        onChange={(on) => (on ? void turnOn() : change({ reminders: false }))}
      />
      {reminders ? (
        <>
          {KINDS.map(({ kind, label, icon }) => (
            <SwitchRow
              key={kind}
              icon={icon}
              label={label}
              on={kinds[kind]}
              onChange={(on) => change({ kinds: { ...kinds, [kind]: on } })}
            />
          ))}
          <Choice
            label="Reminder time"
            options={HOUR_OPTIONS}
            value={nudgeHour ?? 0}
            onChange={(hour) => change({ nudgeHour: hour === 0 ? null : hour })}
          />
        </>
      ) : null}
    </>
  );
}
