import { Platform, Settings } from 'react-native';
import { defaultInput, type AppState, type LoanInput } from './core/types';
import { t } from './i18n';

/** Screenshot builds only (EXPO_PUBLIC_DEMO_SEED=1). Store builds never set the variable. */
export const DEMO_ENABLED = process.env.EXPO_PUBLIC_DEMO_SEED === '1';

/** The screen named by the `-DemoRoute <path>` launch argument (iOS), or null. Only simple app paths pass. */
export function demoRoute(): string | null {
  if (!DEMO_ENABLED || Platform.OS !== 'ios') return null;
  const asked: unknown = Settings.get('DemoRoute');
  return typeof asked === 'string' && asked !== '/' && /^\/[a-z0-9/?=&-]*$/.test(asked) ? asked : null;
}

/**
 * A car loan with 100 extra a month on the calculator, and two saved offers for the same car (dealer and bank) to
 * compare. Every figure on screen is computed by the real calculator.
 */
export function demoState(empty: AppState, now: number): AppState | null {
  if (!DEMO_ENABLED) return null;
  const start = defaultInput(now).start;
  const dealer: LoanInput = { principal: 2_500_000, rate: 6_900, months: 60, extra: 0, lump: 0, lumpAt: 12, start };
  const bank: LoanInput = { ...dealer, rate: 5_400, months: 48 };
  return {
    ...empty,
    draft: { ...dealer, extra: 10_000 },
    loans: [
      { id: 'b', name: `${t.namePlaceholder} B`, input: bank, savedAt: now - 3_600_000 },
      { id: 'a', name: `${t.namePlaceholder} A`, input: dealer, savedAt: now - 7_200_000 },
    ],
  };
}
