import type { Strings } from './types.ts';
import { LOCALES, RTL_LOCALES, pickLocale, type LocaleId } from './pick.ts';
import { en } from './locales/en.ts';
import ar from './locales/ar.ts';
import ca from './locales/ca.ts';
import cs from './locales/cs.ts';
import da from './locales/da.ts';
import de from './locales/de.ts';
import el from './locales/el.ts';
import es from './locales/es.ts';
import fi from './locales/fi.ts';
import fr from './locales/fr.ts';
import he from './locales/he.ts';
import hi from './locales/hi.ts';
import hr from './locales/hr.ts';
import hu from './locales/hu.ts';
import id from './locales/id.ts';
import it from './locales/it.ts';
import ja from './locales/ja.ts';
import ko from './locales/ko.ts';
import ms from './locales/ms.ts';
import nb from './locales/nb.ts';
import nl from './locales/nl.ts';
import pl from './locales/pl.ts';
import ptBR from './locales/pt-BR.ts';
import ptPT from './locales/pt-PT.ts';
import ro from './locales/ro.ts';
import ru from './locales/ru.ts';
import sk from './locales/sk.ts';
import sv from './locales/sv.ts';
import th from './locales/th.ts';
import tr from './locales/tr.ts';
import uk from './locales/uk.ts';
import vi from './locales/vi.ts';
import zhHans from './locales/zh-Hans.ts';
import zhHant from './locales/zh-Hant.ts';

export { LOCALES, pickLocale, type LocaleId };
export type { Strings } from './types.ts';

/** Every language's strings. A locale missing here is a type error (Record over LocaleId). */
export const TABLE: Readonly<Record<LocaleId, Strings>> = { en, ar, ca, cs, da, de, el, es, fi, fr, he, hi, hr, hu, id, it, ja, ko, ms, nb, nl, pl, 'pt-BR': ptBR, 'pt-PT': ptPT, ro, ru, sk, sv, th, tr, uk, vi, 'zh-Hans': zhHans, 'zh-Hant': zhHant };

/** The device's preferred locale tag as the JS engine reports it (Hermes Intl); empty if unavailable. */
export function deviceTag(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().locale;
  } catch {
    return '';
  }
}

/** Chosen once at startup; the OS restarts the app when the language changes. */
export const locale: LocaleId = pickLocale([deviceTag()].filter(Boolean));
export const t: Strings = TABLE[locale];
export const isRTL: boolean = RTL_LOCALES.has(locale);

const tag = deviceTag() || 'en';
let grouped: Intl.NumberFormat;
let decimal: Intl.NumberFormat;
try {
  grouped = new Intl.NumberFormat(tag, { numberingSystem: 'latn', maximumFractionDigits: 0 });
  decimal = new Intl.NumberFormat(tag, { numberingSystem: 'latn', maximumFractionDigits: 1 });
} catch {
  grouped = new Intl.NumberFormat('en', { maximumFractionDigits: 0 });
  decimal = new Intl.NumberFormat('en', { maximumFractionDigits: 1 });
}

/** A whole number with the device's grouping, Western digits: 12,345 / 12.345 / 12 345. */
export function num(n: number): string {
  return grouped.format(n);
}

/** One decimal place at most, the device's decimal mark. */
export function dec(n: number): string {
  return decimal.format(n);
}

let weekdayFormat: Intl.DateTimeFormat;
let clockFormat: Intl.DateTimeFormat;
try {
  weekdayFormat = new Intl.DateTimeFormat(tag, { weekday: 'long' });
  clockFormat = new Intl.DateTimeFormat(tag, { timeStyle: 'short', numberingSystem: 'latn' });
} catch {
  weekdayFormat = new Intl.DateTimeFormat('en', { weekday: 'long' });
  clockFormat = new Intl.DateTimeFormat('en', { timeStyle: 'short' });
}

/** The weekday of a moment in the device's language ("Tuesday", "Dienstag"). */
export function weekday(ms: number): string {
  return weekdayFormat.format(ms);
}

/** Time of day, short, the device's own format. */
export function clock(ms: number): string {
  return clockFormat.format(ms);
}

/** A signed whole number with a true minus sign: "+3", "−1", "0". */
export function signed(n: number): string {
  return n > 0 ? `+${num(n)}` : n < 0 ? `\u2212${num(-n)}` : num(0);
}

/** Date and time of a roll, short, in the device's own format. */
export function when(ms: number): string {
  try {
    return new Intl.DateTimeFormat(tag, { dateStyle: 'medium', timeStyle: 'short', numberingSystem: 'latn' }).format(ms);
  } catch {
    return new Date(ms).toLocaleString();
  }
}
