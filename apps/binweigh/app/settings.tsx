/** Units, week start, currency, reminders, usage statistics and the user's data. */
import { Alert, Linking, ScrollView, View } from 'react-native';
import Constants from 'expo-constants';
import { TelemetryConsentToggle } from '@foundry/telemetry';
import { canUseCurrency } from '../src/domain/ledger.ts';
import { CURRENCIES, type Currency } from '../src/domain/money.ts';
import type { Ledger } from '../src/domain/types.ts';
import { LINKS } from '../src/links.ts';
import { useStore } from '../src/state/store.ts';
import { confirmDestructive, failed } from '../src/ui/dialogs.ts';
import { Choice } from '../src/ui/Choice.tsx';
import { Chip } from '../src/ui/Chip.tsx';
import { PrimaryButton } from '../src/ui/PrimaryButton.tsx';
import { Say } from '../src/ui/Say.tsx';
import { Section } from '../src/ui/Section.tsx';
import { SPACE, useColors } from '../src/ui/tokens.ts';
import { change, Reminders } from '../src/views/Reminders.tsx';
import { YourData } from '../src/views/YourData.tsx';

function pickCurrency(ledger: Ledger, currency: Currency): void {
  if (currency === ledger.settings.currency) return;
  if (!canUseCurrency(ledger, currency))
    return Alert.alert(
      'Currency not changed',
      'This one counts decimals differently from your saved prices.',
    );
  confirmDestructive(
    `Show amounts in ${currency}?`,
    'Saved amounts keep their numbers. Nothing is converted.',
    'Change',
    () => change({ currency }),
  );
}

const visit = (url: string) => (): void => {
  Linking.openURL(url).catch(() => failed('Page not opened', 'Try again when you are online.'));
};

function Log({ ledger }: Readonly<{ ledger: Ledger }>) {
  const { unit, weekStart, currency } = ledger.settings;
  return (
    <Section title="Log">
      <View style={{ gap: SPACE }}>
        <Choice
          label="Weight unit"
          options={[
            { value: 'g', label: 'Grams' },
            { value: 'oz', label: 'Ounces' },
          ]}
          value={unit}
          onChange={(next) => change({ unit: next })}
        />
        <Choice
          label="Week starts"
          options={[
            { value: 'monday', label: 'Monday weeks' },
            { value: 'sunday', label: 'Sunday weeks' },
          ]}
          value={weekStart}
          onChange={(next) => change({ weekStart: next })}
        />
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: SPACE }}>
          {CURRENCIES.map((code) => (
            <Chip
              key={code}
              label={code}
              selected={code === currency}
              onPress={() => pickCurrency(ledger, code)}
            />
          ))}
        </View>
      </View>
    </Section>
  );
}

export default function SettingsScreen() {
  const { ledger } = useStore();
  const colors = useColors();
  return (
    <ScrollView contentContainerStyle={{ padding: SPACE * 2 }}>
      <Log ledger={ledger} />
      <Section title="Reminders">
        <Reminders settings={ledger.settings} />
      </Section>
      <Section title="Your data">
        <Say as="caption" tone="soft" style={{ marginBottom: SPACE }}>
          Your log stays on this device.
        </Say>
        <TelemetryConsentToggle
          locale="en"
          p={{
            ink: colors.ink,
            muted: colors.soft,
            accent: colors.accent,
            border: colors.rule,
            surface: colors.raised,
          }}
        />
        <YourData ledger={ledger} />
      </Section>
      <Section title={`Binweigh ${Constants.expoConfig?.version ?? ''}`}>
        <View style={{ gap: SPACE }}>
          <PrimaryButton plain label="Privacy" icon="privacy" onPress={visit(LINKS.privacy)} />
          <PrimaryButton plain label="Support" icon="info" onPress={visit(LINKS.support)} />
          <PrimaryButton plain label="Terms" icon="receipt" onPress={visit(LINKS.terms)} />
        </View>
      </Section>
    </ScrollView>
  );
}
