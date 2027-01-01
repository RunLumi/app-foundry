import { useColorScheme } from 'react-native';
import { dark, light, type Ink } from './palette';

export { dark, light, type Ink } from './palette';

/** Digits use lining, tabular figures so totals never jump as they change. */
export const numberText = { fontVariant: ['lining-nums' as const, 'tabular-nums' as const] };

export function useInk(): Ink {
  return useColorScheme() === 'dark' ? dark : light;
}
