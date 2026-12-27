import { Platform, useColorScheme } from 'react-native';
import { DARK, LIGHT, type AcrePalette } from './palette';
import type { IconName } from '@foundry/icons';
import type { DueStatus, SystemKind } from '../domain/property';
import { locale } from '../i18n';

/**
 * Menlo and Android monospace cover Latin, Greek and Cyrillic only. Other scripts fall back to a font without the
 * notebook look, and letter spacing breaks joined scripts such as Arabic, so those languages use the system font
 * with no tracking.
 */
const MONO_SCRIPT = !['ar', 'he', 'hi', 'ja', 'ko', 'th', 'zh-Hans', 'zh-Hant'].includes(locale);

/** Letter spacing for small-caps labels; none where the script joins or has no case. */
export function tracking(value: number): number {
  return MONO_SCRIPT ? value : 0;
}

export type { AcrePalette } from './palette';

export const fonts = {
  /** Field-guide serif for headings. */
  serif: Platform.select({ ios: 'Georgia', android: 'serif', default: 'serif' }),
  /** Survey-notebook monospace for dates and figures. */
  mono: MONO_SCRIPT ? Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' }) : undefined,
} as const;

export const space = { xs: 4, s: 8, m: 12, l: 16, xl: 24, xxl: 32 } as const;
export const MIN_TARGET = Platform.OS === 'android' ? 48 : 44;

export function useAcreTheme(): { p: AcrePalette; dark: boolean } {
  const dark = useColorScheme() === 'dark';
  return { p: dark ? DARK : LIGHT, dark };
}

export function statusColor(p: AcrePalette, status: DueStatus): string {
  switch (status) {
    case 'overdue': return p.overdue;
    case 'soon': return p.soon;
    case 'scheduled': return p.scheduled;
    case 'unscheduled': return p.muted;
  }
}

export const STATUS_ICON: Readonly<Record<DueStatus, IconName>> = {
  overdue: 'overdue',
  soon: 'soon',
  scheduled: 'ok',
  unscheduled: 'calendar',
};

export const SYSTEM_ICON: Readonly<Record<SystemKind, IconName>> = {
  septic: 'home',
  well: 'drop',
  propane: 'flame',
  generator: 'bolt',
  sump: 'drop',
  softener: 'drop',
  other: 'wrench',
};
