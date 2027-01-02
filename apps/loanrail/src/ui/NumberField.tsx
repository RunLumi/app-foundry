import { useEffect, useRef, useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { Icon, type IconName } from '@foundry/icons';
import { numberText, type Ink } from '../theme';

interface Props {
  ink: Ink;
  icon: IconName;
  label: string;
  /** A short unit or hint after the label ("% per year"). */
  hint?: string;
  /** The stored value, as text for editing. */
  text: string;
  /** Reads typed text; null when it cannot be read. */
  read: (text: string) => number | null;
  onValue: (value: number) => void;
  error: string;
  /** Empty text counts as this value (extras: empty = 0). Without it, empty text is an error. */
  emptyValue?: number;
  /** Extra content on the right of the field (the Years/Months switch). */
  trailing?: React.ReactNode;
}

/**
 * A labelled number field. The typed text is kept as typed; each change that reads cleanly updates the loan at once.
 * Text that cannot be read keeps the last good figures and shows why, with a symbol (not colour alone).
 */
export function NumberField({ ink, icon, label, hint, text, read, onValue, error, emptyValue, trailing }: Props) {
  const [draft, setDraft] = useState(text);
  const [bad, setBad] = useState(false);
  const typed = useRef(text);
  const valueOf = (s: string): number | null => (s.trim() === '' && emptyValue !== undefined ? emptyValue : read(s));
  useEffect(() => {
    // Show an outside change (a saved loan opened, a unit switched), but never rewrite what is being typed when it
    // already means the same number ("0.0" while typing 0.05, "12.50").
    if (valueOf(typed.current) !== valueOf(text)) {
      typed.current = text;
      setDraft(text);
      setBad(false);
    }
  }, [text]);

  const change = (next: string) => {
    typed.current = next;
    setDraft(next);
    const v = valueOf(next);
    if (v === null) { setBad(true); return; }
    setBad(false);
    onValue(v);
  };
  const blur = () => {
    if (!bad) return;
    // Leaving a field that cannot be read puts the stored value back, so the page and the field agree.
    typed.current = text;
    setDraft(text);
    setBad(false);
  };

  return (
    <View style={{ gap: 6 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Icon name={icon} size={18} color={ink.muted} />
        <Text style={{ color: ink.ink, fontSize: 15, fontWeight: '600' }}>{label}</Text>
        {hint ? <Text style={{ color: ink.muted, fontSize: 13 }}>{hint}</Text> : null}
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <TextInput value={draft} onChangeText={change} onBlur={blur} keyboardType="decimal-pad" inputMode="decimal" returnKeyType="done"
          accessibilityLabel={hint ? `${label}, ${hint}` : label} accessibilityHint={bad ? error : undefined} selectTextOnFocus
          style={[numberText, { flex: 1, minHeight: 52, paddingHorizontal: 14, borderRadius: 14, backgroundColor: ink.ground, color: ink.ink,
            fontSize: 20, fontWeight: '700', borderWidth: bad ? 2 : 1, borderColor: bad ? ink.warn : ink.rule, writingDirection: 'ltr', textAlign: 'left' }]} />
        {trailing}
      </View>
      {bad ? (
        <View accessibilityLiveRegion="polite" style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Icon name="warning" size={14} color={ink.warn} />
          <Text style={{ flex: 1, color: ink.warn, fontSize: 13 }}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
}
