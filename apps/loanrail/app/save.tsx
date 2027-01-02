import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { Icon } from '@foundry/icons';
import { summarize } from '../src/core/loan';
import { cleanName, saveLoan } from '../src/core/loans';
import { MAX_NAME } from '../src/core/types';
import { hapticSuccess } from '../src/haptics';
import { money, rateText, t } from '../src/i18n';
import { newId } from '../src/ids';
import { review } from '../src/review';
import { commit, getApp } from '../src/store';
import { numberText, useInk } from '../src/theme';
import { PrimaryButton } from '../src/ui/PrimaryButton';
import { termText } from '../src/ui/termText';

/** Name the loan on the calculator and keep it. */
export default function SaveSheet() {
  const ink = useInk();
  const app = getApp();
  const s = summarize(app.draft);
  const [name, setName] = useState('');
  const ok = cleanName(name) !== '';

  const save = () => {
    if (!ok) return;
    const out = saveLoan(getApp(), name, newId(), Date.now());
    if (!out.ok) { if (out.reason === 'full') Alert.alert(t.full); return; }
    commit(out.state);
    hapticSuccess();
    review.completed();
    router.back();
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 20, gap: 20, maxWidth: 560, width: '100%', alignSelf: 'center' }}>
        <View accessible style={{ flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 20, backgroundColor: ink.rail }}>
          <Icon name="money" size={24} color={ink.onRail} />
          <View style={{ flex: 1 }}>
            <Text style={[numberText, { color: ink.onRail, fontSize: 22, fontWeight: '800' }]}>{t.perMonth(money(s.payment))}</Text>
            <Text style={[numberText, { color: ink.onRailMuted, fontSize: 14 }]}>
              {`${money(app.draft.principal)} · ${t.ratePerYear(rateText(app.draft.rate))} · ${termText(app.draft.months)}`}
            </Text>
          </View>
        </View>
        <View style={{ gap: 8 }}>
          <Text style={{ color: ink.muted, fontSize: 13, fontWeight: '700', letterSpacing: 0.8 }}>{t.name.toLocaleUpperCase()}</Text>
          <TextInput value={name} onChangeText={setName} maxLength={MAX_NAME} placeholder={t.namePlaceholder} placeholderTextColor={ink.muted}
            autoFocus returnKeyType="done" onSubmitEditing={save} accessibilityLabel={t.name}
            style={{ minHeight: 56, paddingHorizontal: 16, borderRadius: 16, backgroundColor: ink.card, borderWidth: 1, borderColor: ink.rule, color: ink.ink, fontSize: 18 }} />
        </View>
        <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <View style={{ opacity: ok ? 1 : 0.4 }} pointerEvents={ok ? 'auto' : 'none'}>
            <PrimaryButton ink={ink} icon="save" label={t.save} onPress={save} />
          </View>
          <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel={t.cancel}
            style={({ pressed }) => ({ minHeight: 52, paddingHorizontal: 18, borderRadius: 26, flexDirection: 'row', alignItems: 'center', gap: 8,
              backgroundColor: pressed ? ink.cardPressed : 'transparent', borderWidth: 1, borderColor: ink.rule })}>
            <Icon name="close" size={18} color={ink.ink} />
            <Text style={{ color: ink.ink, fontSize: 17, fontWeight: '600' }}>{t.cancel}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
