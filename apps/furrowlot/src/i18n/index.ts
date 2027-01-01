import { appLocale, dateLocale } from '../region.ts';
import { LOCALES, RTL_LOCALES, pickLocale, type LocaleId } from './pick.ts';
import type { Strings } from './types.ts';
import { en } from './locales/en.ts';

export { LOCALES, pickLocale, dateLocale, type LocaleId };
export type { ItemKind, Strings } from './types.ts';

/** Each language's strings. One that is not written yet falls back to English. */
export const TABLE: Readonly<Partial<Record<LocaleId, Strings>>> = { en };

/** Chosen once at startup; the OS restarts the app when the language changes. */
export const locale: LocaleId = appLocale;
export const t: Strings = TABLE[locale] ?? en;
export const isRTL: boolean = RTL_LOCALES.has(locale);
