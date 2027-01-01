import { Platform, Settings } from 'react-native';
import { parseNotation } from './core/dice';
import { roll } from './core/tray';
import type { AppState, Preset } from './core/types';
import { DEMO_NAMES } from './demoNames';
import { locale } from './i18n';

/** Screenshot builds only (EXPO_PUBLIC_DEMO_SEED=1). Store builds never set the variable. */
export const DEMO_ENABLED = process.env.EXPO_PUBLIC_DEMO_SEED === '1';

/** The screen named by the `-DemoRoute <path>` launch argument (iOS), or null. Only simple app paths pass. */
export function demoRoute(): string | null {
  if (!DEMO_ENABLED || Platform.OS !== 'ios') return null;
  const asked: unknown = Settings.get('DemoRoute');
  return typeof asked === 'string' && asked !== '/' && /^\/[a-z0-9/?=&-]*$/.test(asked) ? asked : null;
}

/** A fixed face sequence, so every screenshot shows the same honest rolls. */
function scripted(faces: readonly number[]): (n: number) => number {
  let i = 0;
  return (n: number) => ((faces[i++ % faces.length] ?? 1) - 1) % n;
}

/**
 * Sample saved rolls in the launch language and an evening of history, ending with 2d20 advantage + 5 that landed a
 * natural 20. Every total is computed by the real roller from scripted faces.
 */
export function demoState(empty: AppState, now: number): AppState | null {
  if (!DEMO_ENABLED) return null;
  const [sword, fireball, sneak, stats] = DEMO_NAMES[locale];
  const day = 86_400_000;
  const presets: Preset[] = [
    { id: 'sword', name: sword, notation: '1d8+3', createdAt: now - 20 * day, lastRolledAt: now - day },
    { id: 'fireball', name: fireball, notation: '8d6', createdAt: now - 18 * day, lastRolledAt: now - 2 * day },
    { id: 'sneak', name: sneak, notation: '1d6+3d6', createdAt: now - 9 * day, lastRolledAt: now - 3 * day },
    { id: 'stats', name: stats, notation: '4d6kh3', createdAt: now - 30 * day, lastRolledAt: now - 30 * day },
  ];
  const script: [string, readonly number[], Preset | null][] = [
    ['4d6kh3', [5, 2, 6, 4], presets[3] ?? null],
    ['1d20+5', [12], null],
    ['1d8+3', [6], presets[0] ?? null],
    ['8d6', [4, 6, 2, 5, 3, 6, 1, 4], presets[1] ?? null],
    ['1d20+5', [7], null],
    ['1d6+3d6', [5, 3, 6, 2], presets[2] ?? null],
    ['1d20+5', [19], null],
    ['1d8+3', [8], presets[0] ?? null],
    ['2d20kh1+5', [9, 20], null],
  ];
  // A game night that ended at 21:00 (today, or yesterday when captured earlier in the day), so times read naturally.
  const d = new Date(now);
  const nine = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 21).getTime();
  const end = nine <= now ? nine : nine - day;
  let state: AppState = { ...empty, presets, tray: '2d20kh1+5' };
  script.forEach(([notation, faces, from], i) => {
    const p = parseNotation(notation);
    if (!p.ok) return;
    state = roll(state, p.formula, scripted(faces), `demo-${i}`, end - (script.length - 1 - i) * 4 * 60_000, from).state;
  });
  return state;
}
