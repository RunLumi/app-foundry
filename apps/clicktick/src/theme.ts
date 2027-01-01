import { useColorScheme } from 'react-native';
import { dark, light, type Ink } from './palette';

export { dark, light, PLATES, type Ink, type Plate } from './palette';

/** Digits use lining, tabular figures so they never jump as the count changes. */
export const numberText = { fontVariant: ['lining-nums' as const, 'tabular-nums' as const] };

export function useInk(): Ink {
  return useColorScheme() === 'dark' ? dark : light;
}
