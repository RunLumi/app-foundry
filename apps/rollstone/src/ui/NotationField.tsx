import { Text, TextInput, View } from 'react-native';
import { Icon } from '@foundry/icons';
import { dec, num, t } from '../i18n';
import { parseNotation, rangeOf, type Parsed } from '../core/dice';
import { MAX_NOTATION } from '../core/types';
import { numberText, type Ink } from '../theme';

/** A dice-notation field with live checking: the range while it reads, one short reason in words when it does not. */
export function NotationField({ ink, value, onChange, onSubmit, autoFocus }: { ink: Ink; value: string; onChange: (v: string) => void; onSubmit?: () => void; autoFocus?: boolean }) {
  const parsed: Parsed = parseNotation(value);
  const range = parsed.ok ? rangeOf(parsed.formula) : null;
  const showError = !parsed.ok && value.trim() !== '';
  return (
    <View style={{ gap: 8 }}>
      <Text style={{ color: ink.muted, fontSize: 13, fontWeight: '700', letterSpacing: 0.8 }}>{t.dice.toLocaleUpperCase()}</Text>
      <TextInput value={value} onChangeText={onChange} onSubmitEditing={onSubmit} autoFocus={autoFocus} autoCapitalize="none" autoCorrect={false}
        spellCheck={false} keyboardType="ascii-capable" returnKeyType="done" maxLength={MAX_NOTATION} placeholder={t.dicePlaceholder}
        placeholderTextColor={ink.muted} accessibilityLabel={t.dice} accessibilityHint={t.notationHelp}
        style={[numberText, { minHeight: 56, paddingHorizontal: 16, borderRadius: 16, backgroundColor: ink.card, borderWidth: 1,
          borderColor: showError ? ink.warn : ink.rule, color: ink.ink, fontSize: 24, fontWeight: '700', textAlign: 'left', writingDirection: 'ltr' }]} />
      {showError && !parsed.ok ? (
        <View accessibilityLiveRegion="polite" style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
          <Icon name="warning" size={16} color={ink.warn} />
          <Text style={{ flex: 1, color: ink.warn, fontSize: 14 }}>{t.parseError[parsed.error]}</Text>
        </View>
      ) : range !== null ? (
        <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
          <Icon name="ok" size={16} color={ink.ok} />
          <Text style={[numberText, { flex: 1, color: ink.muted, fontSize: 14 }]}>{t.rangeLine(num(range.min), num(range.max), range.mean === null ? null : dec(range.mean))}</Text>
        </View>
      ) : (
        <Text style={{ color: ink.muted, fontSize: 14 }}>{t.notationHelp}</Text>
      )}
    </View>
  );
}
