import { RTL_LOCALES, pickLocale, type LocaleId } from './pick.ts';
import { TABLE } from './table.ts';
import type { Strings } from './types.ts';

export { LOCALES, TABLE, pickLocale, type LocaleId } from './table.ts';
export type { Strings } from './types.ts';

/** The device's preferred language as the JS engine reports it (Hermes Intl); English if unavailable. */
function deviceTags(): string[] {
  try {
    return [Intl.DateTimeFormat().resolvedOptions().locale];
  } catch {
    return [];
  }
}

/** Chosen once at startup; the OS restarts the app when the language changes. */
export const locale: LocaleId = pickLocale(deviceTags());
export const s: Strings = TABLE[locale];
export const isRTL: boolean = RTL_LOCALES.has(locale);

/** Upper-cases small-caps section labels in scripts that have case; a no-op elsewhere. */
export function caps(text: string, id: LocaleId = locale): string {
  return text.toLocaleUpperCase(id);
}
