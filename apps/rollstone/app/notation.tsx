import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { parseNotation, toNotation } from '../src/core/dice';
import { setTray } from '../src/core/tray';
import { hapticSelection } from '../src/haptics';
import { t } from '../src/i18n';
import { commit, getApp } from '../src/store';
import { useInk } from '../src/theme';
import { NotationField } from '../src/ui/NotationField';
import { PrimaryButton } from '../src/ui/PrimaryButton';

/** Type any formula (4d6kh3, 1d12+1d6−1) straight into the tray. */
export default function NotationSheet() {
  const ink = useInk();
  const [value, setValue] = useState(() => getApp().tray);
  const parsed = parseNotation(value);
  const use = () => {
    if (!parsed.ok) return;
    hapticSelection();
    commit(setTray(getApp(), toNotation(parsed.formula)));
    router.back();
  };
  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 20, gap: 20, maxWidth: 560, width: '100%', alignSelf: 'center' }}>
        <NotationField ink={ink} value={value} onChange={setValue} onSubmit={use} autoFocus />
        <View style={{ alignItems: 'flex-start', opacity: parsed.ok ? 1 : 0.4 }} pointerEvents={parsed.ok ? 'auto' : 'none'}>
          <PrimaryButton ink={ink} icon="done" label={t.useDice} onPress={use} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
