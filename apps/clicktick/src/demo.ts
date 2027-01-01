import { Platform, Settings } from 'react-native';
import { DEMO_NAMES } from './demoNames';
import { locale } from './i18n';
import type { AppState, Counter, Session, Tap } from './core/types';

/** Screenshot builds only (EXPO_PUBLIC_DEMO_SEED=1). Store builds never set the variable. */
export const DEMO_ENABLED = process.env.EXPO_PUBLIC_DEMO_SEED === '1';

/** The screen named by the `-DemoRoute <path>` launch argument (iOS), or null. Only simple app paths pass. */
export function demoRoute(): string | null {
  if (!DEMO_ENABLED || Platform.OS !== 'ios') return null;
  const asked: unknown = Settings.get('DemoRoute');
  // "/" is the screen that is already open; pushing it again would show a back button.
  return typeof asked === 'string' && asked !== '/' && /^\/[a-z0-9/?=&-]*$/.test(asked) ? asked : null;
}

function taps(count: number, start: number, gapMs: number): Tap[] {
  return Array.from({ length: count }, (_, i) => ({ at: start + i * gapMs, delta: 1 }));
}

/** Sample counters in the launch language, with a running session and saved history. Fixed ids for -DemoRoute. */
export function demoState(empty: AppState, now: number): AppState | null {
  if (!DEMO_ENABLED) return null;
  const [people, laps, rows, birds] = DEMO_NAMES[locale];
  const min = 60_000;
  const doorStart = now - 38 * min;
  const counters: Counter[] = [
    { id: 'door', name: people, color: 'brass', step: 1, goal: 250, count: 187, startedAt: doorStart, taps: taps(187, doorStart, 12_000), createdAt: now - 30 * 86_400_000 },
    { id: 'laps', name: laps, color: 'teal', step: 1, goal: 40, count: 26, startedAt: now - 21 * min, taps: taps(26, now - 21 * min, 47_000), createdAt: now - 20 * 86_400_000 },
    { id: 'rows', name: rows, color: 'plum', step: 1, goal: null, count: 64, startedAt: now - 90 * min, taps: taps(64, now - 90 * min, 80_000), createdAt: now - 10 * 86_400_000 },
    { id: 'birds', name: birds, color: 'moss', step: 1, goal: null, count: 9, startedAt: now - 15 * min, taps: taps(9, now - 15 * min, 95_000), createdAt: now - 5 * 86_400_000 },
  ];
  const day = 86_400_000;
  const totals = [188, 212, 241, 176, 198, 265, 230, 249, 221];
  const sessions: Session[] = totals.map((count, i) => {
    const endedAt = now - (totals.length - i) * day;
    const startedAt = endedAt - (40 + i * 3) * min;
    return { id: `door-${i}`, counterId: 'door', count, startedAt, endedAt, taps: count };
  });
  return { ...empty, counters, sessions };
}
