import { Text, View } from 'react-native';
import { windows } from '../core/digits';
import { numberText, type Ink } from '../theme';

interface Props {
  ink: Ink;
  count: number;
  /** Height of one window in points; the numeral is sized from it. */
  height: number;
  /** Fewest windows (leading zeros shown dim, like the wheels of a hand clicker). */
  min?: number;
}

/**
 * The count as mechanical digit windows. Always left to right, also in Arabic and Hebrew. Hidden from screen
 * readers: the control that holds it speaks the number.
 */
export function DigitWindows({ ink, count, height, min = 4 }: Props) {
  const w = windows(count, min);
  const width = Math.round(height * 0.68);
  return (
    <View importantForAccessibility="no-hide-descendants" accessibilityElementsHidden
      style={{ flexDirection: 'row', direction: 'ltr', gap: Math.max(3, Math.round(height * 0.06)), alignSelf: 'center' }}>
      {w.map((d, i) => (
        <View key={i} style={{ width, height, borderRadius: Math.round(height * 0.14), backgroundColor: ink.window,
          alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          <View style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 1, backgroundColor: '#00000066' }} />
          <Text allowFontScaling={false} style={{ color: d.dim ? ink.numeralDim : ink.numeral, fontSize: Math.round(height * 0.72),
            fontWeight: '800', includeFontPadding: false, ...numberText }}>{d.digit}</Text>
        </View>
      ))}
    </View>
  );
}

/** Window height that fits `digits` windows into `width` points, capped at `max`. */
export function fitHeight(width: number, digits: number, max: number): number {
  const perWindow = width / Math.max(4, digits);
  return Math.max(24, Math.min(max, Math.floor(perWindow / 0.74)));
}
