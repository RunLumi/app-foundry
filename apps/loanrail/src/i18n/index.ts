import type { Strings } from './types.ts';
import type { DecimalMark } from '../core/input.ts';
import type { YearMonth } from '../core/types.ts';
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

function safe<T>(make: (tag: string) => T): T {
  try {
    return make(tag);
  } catch {
    return make('en');
  }
}

const moneyFormat = safe((l) => new Intl.NumberFormat(l, { numberingSystem: 'latn', minimumFractionDigits: 2, maximumFractionDigits: 2 }));
const wholeFormat = safe((l) => new Intl.NumberFormat(l, { numberingSystem: 'latn', maximumFractionDigits: 0 }));
const rateFormat = safe((l) => new Intl.NumberFormat(l, { numberingSystem: 'latn', minimumFractionDigits: 0, maximumFractionDigits: 3 }));
const monthFormat = safe((l) => new Intl.DateTimeFormat(l, { month: 'short', year: 'numeric', timeZone: 'UTC', numberingSystem: 'latn' }));
const yearFormat = safe((l) => new Intl.DateTimeFormat(l, { year: 'numeric', timeZone: 'UTC', numberingSystem: 'latn' }));

/** The device's decimal mark, for reading and pre-filling the number fields. */
export const decimalMark: DecimalMark = safe((l) => new Intl.NumberFormat(l, { numberingSystem: 'latn' }).format(1.5)).includes(',') ? ',' : '.';

/** Cents as an amount with the device's grouping and two decimals, no currency symbol: 1,234.56 / 1.234,56. */
export function money(cents: number): string {
  return moneyFormat.format(cents / 100);
}

/** A whole number with the device's grouping. */
export function num(n: number): string {
  return wholeFormat.format(n);
}

/** A rate in thousandths of a percent, as the device writes decimals: 6500 → "6.5" / "6,5". */
export function rateText(rate: number): string {
  return rateFormat.format(rate / 1000);
}

/** "Feb 2027" in the device's language. */
export function monthYear(ym: YearMonth): string {
  return monthFormat.format(Date.UTC(ym.y, ym.m - 1, 15));
}

/** A calendar year as the device writes it. */
export function yearText(y: number): string {
  return yearFormat.format(Date.UTC(y, 5, 15));
}
