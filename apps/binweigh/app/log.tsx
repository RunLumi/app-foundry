/** Item, weight and reason on one sheet. */
import { useRef } from 'react';
import { Platform, ScrollView, View } from 'react-native';
import * as Crypto from 'expo-crypto';
import * as Haptics from 'expo-haptics';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTrack } from '@foundry/telemetry';
import { addDiscard, activeItems } from '../src/domain/ledger.ts';
import { REASONS } from '../src/domain/reasons.ts';
import type { Unit } from '../src/domain/types.ts';
import { review } from '../src/services/review.ts';
import { commit, useStore } from '../src/state/store.ts';
import { failed } from '../src/ui/dialogs.ts';
import { IconButton } from '../src/ui/IconButton.tsx';
import { PrimaryButton } from '../src/ui/PrimaryButton.tsx';
import { ReasonChip } from '../src/ui/ReasonChip.tsx';
import { Section } from '../src/ui/Section.tsx';
import { SPACE, useColors } from '../src/ui/tokens.ts';
import { WeightKeypad } from '../src/ui/WeightKeypad.tsx';
import { ItemPicker } from '../src/views/ItemPicker.tsx';
import { useDraft } from '../src/views/useDraft.ts';

const close = () => router.back();

function useSave(form: ReturnType<typeof useDraft>) {
  const track = useTrack();
  // Two quick taps must not log the same discard twice.
  const done = useRef(false);
  const save = (): void => {
    const { itemId } = form.draft;
    const { grams, reason } = form;
    if (done.current || !itemId || grams === null) return;
    const id = Crypto.randomUUID();
    const error = commit((l) => addDiscard(l, { id, itemId, grams, reason }, new Date()));
    if (error) return failed('Discard not saved', error, save);
    done.current = true;
    if (Platform.OS === 'ios')
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => undefined);
    track('discard_saved', { feature: 'log' });
    review.completed();
    close();
  };
  return save;
}

export default function LogDiscard() {
  const { ledger } = useStore();
  // Set when a Recent chip on Today opened the sheet.
  const { item } = useLocalSearchParams<{ item?: string }>();
  const form = useDraft(ledger, item);
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const save = useSave(form);
  const ready = form.grams !== null && activeItems(ledger).some((i) => i.id === form.draft.itemId);
  const setUnit = (unit: Unit) => {
    form.clearWeight();
    const error = commit((l) => ({ ...l, settings: { ...l.settings, unit } }));
    if (error) failed('Unit not changed', error);
  };
  return (
    <View style={{ flex: 1, backgroundColor: colors.paper }}>
      <Stack.Screen
        options={{ headerRight: () => <IconButton icon="close" label="Close" onPress={close} /> }}
      />
      <ScrollView
        contentContainerStyle={{ padding: SPACE * 2 }}
        keyboardShouldPersistTaps="handled"
      >
        <Section title="Item">
          <ItemPicker ledger={ledger} itemId={form.draft.itemId} onChoose={form.choose} />
        </Section>
        <Section title="Weight">
          <WeightKeypad
            unit={ledger.settings.unit}
            typed={form.draft.typed}
            grams={form.grams}
            onType={form.type}
            onPreset={form.setPreset}
            onUnit={setUnit}
          />
        </Section>
        <Section title="Reason">
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: SPACE }}>
            {REASONS.map((r) => (
              <ReasonChip key={r} reason={r} selected={r === form.reason} onPress={form.pick} />
            ))}
          </View>
        </Section>
      </ScrollView>
      <View style={{ padding: SPACE * 2, paddingBottom: Math.max(insets.bottom, SPACE * 2) }}>
        <PrimaryButton label="Save discard" icon="save" disabled={!ready} onPress={save} />
      </View>
    </View>
  );
}
