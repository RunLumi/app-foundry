import { useEffect, useState } from 'react';
import { AccessibilityInfo, useColorScheme, type TextStyle } from 'react-native';
import { PALETTES, type Palette } from './palette.ts';

export const RADIUS = 4;
export const SPACE = 8;
export const ROW = 56;
export const TARGET = 48;

/** System font with tabular figures, so columns line up. */
export const TYPE = {
  display: { fontSize: 56, lineHeight: 72, fontWeight: '600', fontVariant: ['tabular-nums'] },
  title: { fontSize: 28, lineHeight: 36, fontWeight: '600', fontVariant: ['tabular-nums'] },
  body: { fontSize: 17, lineHeight: 24, fontVariant: ['tabular-nums'] },
  caption: { fontSize: 13, lineHeight: 18, fontVariant: ['tabular-nums'] },
} as const satisfies Record<string, TextStyle>;

export const useColors = (): Palette => PALETTES[useColorScheme() === 'dark' ? 'dark' : 'light'];

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled().then(setReduced, () => undefined);
    const heard = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced);
    return () => heard.remove();
  }, []);
  return reduced;
}
