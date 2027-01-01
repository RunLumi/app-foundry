import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { Icon } from '@foundry/icons';
import { parseNotation } from '../src/core/dice';
import { cleanName, deletePreset, savePreset } from '../src/core/tray';
import { MAX_NAME } from '../src/core/types';
import { hapticSuccess } from '../src/haptics';
import { t } from '../src/i18n';
import { newId } from '../src/ids';
import { review } from '../src/review';
import { commit, getApp } from '../src/store';
import { useInk } from '../src/theme';
import { NotationField } from '../src/ui/NotationField';
import { PrimaryButton } from '../src/ui/PrimaryButton';

/** Save the tray as a named roll, or edit or delete a saved one. */
export default function PresetSheet() {
  const ink = useInk();
  const params = useLocalSearchParams<{ id?: string; notation?: string }>();
  const existing = getApp().presets.find((p) => p.id === params.id) ?? null;
  const [name, setName] = useState(existing?.name ?? '');
  const [dice, setDice] = useState(existing?.notation ?? (typeof params.notation === 'string' ? params.notation : ''));
  const ok = cleanName(name) !== '' && parseNotation(dice).ok;

  const save = () => {
    if (!ok) return;
    const app = getApp();
    const next = savePreset(app, { id: existing?.id ?? newId(), name, notation: dice }, Date.now());
    if (next === app) { Alert.alert(t.full); return; }
    commit(next);
    hapticSuccess();
    review.completed();
    router.back();
  };
  const remove = () => {
    if (!existing) return;
    Alert.alert(t.deleteTitle(existing.name), t.deleteMessage, [
      { text: t.cancel, style: 'cancel' },
      { text: t.deletePreset, style: 'destructive', onPress: () => { commit(deletePreset(getApp(), existing.id)); router.back(); } },
    ]);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Stack.Screen options={{ title: existing ? t.editPreset : t.newPreset }} />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 20, gap: 20, maxWidth: 560, width: '100%', alignSelf: 'center' }}>
        <View style={{ gap: 8 }}>
          <Text style={{ color: ink.muted, fontSize: 13, fontWeight: '700', letterSpacing: 0.8 }}>{t.name.toLocaleUpperCase()}</Text>
          <TextInput value={name} onChangeText={setName} maxLength={MAX_NAME} placeholder={t.namePlaceholder} placeholderTextColor={ink.muted}
            autoFocus={!existing} returnKeyType="next" accessibilityLabel={t.name}
            style={{ minHeight: 56, paddingHorizontal: 16, borderRadius: 16, backgroundColor: ink.card, borderWidth: 1, borderColor: ink.rule, color: ink.ink, fontSize: 18 }} />
        </View>
        <NotationField ink={ink} value={dice} onChange={setDice} onSubmit={save} />
        <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <View style={{ opacity: ok ? 1 : 0.4 }} pointerEvents={ok ? 'auto' : 'none'}>
            <PrimaryButton ink={ink} icon="save" label={t.save} onPress={save} />
          </View>
          {existing ? (
            <Pressable onPress={remove} accessibilityRole="button" accessibilityLabel={t.deletePreset}
              style={({ pressed }) => ({ minHeight: 52, paddingHorizontal: 18, borderRadius: 26, flexDirection: 'row', alignItems: 'center', gap: 8,
                backgroundColor: pressed ? ink.cardPressed : 'transparent', borderWidth: 1, borderColor: ink.warn })}>
              <Icon name="delete" size={18} color={ink.warn} />
              <Text style={{ color: ink.warn, fontSize: 17, fontWeight: '600' }}>{t.deletePreset}</Text>
            </Pressable>
          ) : null}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
