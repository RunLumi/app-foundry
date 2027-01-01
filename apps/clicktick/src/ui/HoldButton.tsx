import { useRef, useState } from 'react';
import { AccessibilityInfo, Pressable, Text, View } from 'react-native';
import { Icon } from '@foundry/icons';
import type { Ink } from '../theme';

const HOLD_MS = 600;

/**
 * Reset needs a press-and-hold, so a stray tap never clears a count. It lives away from the plate. Screen readers
 * get a plain button (a double-tap activates it), because they cannot time a hold reliably; the reset files the
 * session and offers undo, so nothing is lost by a mistaken double-tap.
 */
export function HoldButton({ ink, label, hint, disabled, onHold }: { ink: Ink; label: string; hint: string; disabled: boolean; onHold: () => void }) {
  const [holding, setHolding] = useState(false);
  const fired = useRef(false);
  return (
    <Pressable
      disabled={disabled}
      delayLongPress={HOLD_MS}
      onPressIn={() => { fired.current = false; setHolding(true); }}
      onPressOut={() => setHolding(false)}
      onLongPress={() => { fired.current = true; setHolding(false); onHold(); }}
      onPress={() => {
        if (fired.current) return;
        void AccessibilityInfo.isScreenReaderEnabled().then((on) => { if (on) onHold(); }).catch(() => undefined);
      }}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={hint}
      accessibilityState={{ disabled }}
      style={{ minHeight: 48, borderRadius: 24, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 8,
        borderWidth: 2, borderColor: holding ? ink.warn : ink.rule, backgroundColor: holding ? ink.cardPressed : ink.card, opacity: disabled ? 0.4 : 1 }}>
      <Icon name="again" size={20} color={holding ? ink.warn : ink.ink} />
      <View>
        <Text style={{ color: ink.ink, fontSize: 16, fontWeight: '700' }}>{label}</Text>
        <Text style={{ color: ink.muted, fontSize: 11 }}>{hint}</Text>
      </View>
    </Pressable>
  );
}
