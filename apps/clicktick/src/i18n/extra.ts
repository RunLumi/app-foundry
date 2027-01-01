import type { NudgeStrings } from './nudgeTypes.ts';
import type { DataStrings } from './dataTypes.ts';
import type { MoreStrings } from './moreTypes.ts';
import { deviceTag, locale, type LocaleId } from './index.ts';
import n_en from './nudges/en.ts';
import n_ar from './nudges/ar.ts';
import n_ca from './nudges/ca.ts';
import n_cs from './nudges/cs.ts';
import n_da from './nudges/da.ts';
import n_de from './nudges/de.ts';
import n_el from './nudges/el.ts';
import n_es from './nudges/es.ts';
import n_fi from './nudges/fi.ts';
import n_fr from './nudges/fr.ts';
import n_he from './nudges/he.ts';
import n_hi from './nudges/hi.ts';
import n_hr from './nudges/hr.ts';
import n_hu from './nudges/hu.ts';
import n_id from './nudges/id.ts';
import n_it from './nudges/it.ts';
import n_ja from './nudges/ja.ts';
import n_ko from './nudges/ko.ts';
import n_ms from './nudges/ms.ts';
import n_nb from './nudges/nb.ts';
import n_nl from './nudges/nl.ts';
import n_pl from './nudges/pl.ts';
import n_ptBR from './nudges/pt-BR.ts';
import n_ptPT from './nudges/pt-PT.ts';
import n_ro from './nudges/ro.ts';
import n_ru from './nudges/ru.ts';
import n_sk from './nudges/sk.ts';
import n_sv from './nudges/sv.ts';
import n_th from './nudges/th.ts';
import n_tr from './nudges/tr.ts';
import n_uk from './nudges/uk.ts';
import n_vi from './nudges/vi.ts';
import n_zhHans from './nudges/zh-Hans.ts';
import n_zhHant from './nudges/zh-Hant.ts';
import d_en from './data/en.ts';
import d_ar from './data/ar.ts';
import d_ca from './data/ca.ts';
import d_cs from './data/cs.ts';
import d_da from './data/da.ts';
import d_de from './data/de.ts';
import d_el from './data/el.ts';
import d_es from './data/es.ts';
import d_fi from './data/fi.ts';
import d_fr from './data/fr.ts';
import d_he from './data/he.ts';
import d_hi from './data/hi.ts';
import d_hr from './data/hr.ts';
import d_hu from './data/hu.ts';
import d_id from './data/id.ts';
import d_it from './data/it.ts';
import d_ja from './data/ja.ts';
import d_ko from './data/ko.ts';
import d_ms from './data/ms.ts';
import d_nb from './data/nb.ts';
import d_nl from './data/nl.ts';
import d_pl from './data/pl.ts';
import d_ptBR from './data/pt-BR.ts';
import d_ptPT from './data/pt-PT.ts';
import d_ro from './data/ro.ts';
import d_ru from './data/ru.ts';
import d_sk from './data/sk.ts';
import d_sv from './data/sv.ts';
import d_th from './data/th.ts';
import d_tr from './data/tr.ts';
import d_uk from './data/uk.ts';
import d_vi from './data/vi.ts';
import d_zhHans from './data/zh-Hans.ts';
import d_zhHant from './data/zh-Hant.ts';
import m_en from './more/en.ts';
import m_ar from './more/ar.ts';
import m_ca from './more/ca.ts';
import m_cs from './more/cs.ts';
import m_da from './more/da.ts';
import m_de from './more/de.ts';
import m_el from './more/el.ts';
import m_es from './more/es.ts';
import m_fi from './more/fi.ts';
import m_fr from './more/fr.ts';
import m_he from './more/he.ts';
import m_hi from './more/hi.ts';
import m_hr from './more/hr.ts';
import m_hu from './more/hu.ts';
import m_id from './more/id.ts';
import m_it from './more/it.ts';
import m_ja from './more/ja.ts';
import m_ko from './more/ko.ts';
import m_ms from './more/ms.ts';
import m_nb from './more/nb.ts';
import m_nl from './more/nl.ts';
import m_pl from './more/pl.ts';
import m_ptBR from './more/pt-BR.ts';
import m_ptPT from './more/pt-PT.ts';
import m_ro from './more/ro.ts';
import m_ru from './more/ru.ts';
import m_sk from './more/sk.ts';
import m_sv from './more/sv.ts';
import m_th from './more/th.ts';
import m_tr from './more/tr.ts';
import m_uk from './more/uk.ts';
import m_vi from './more/vi.ts';
import m_zhHans from './more/zh-Hans.ts';
import m_zhHant from './more/zh-Hant.ts';

/** Nudge copy per app language. A missing language is a type error. */
export const NUDGES: Readonly<Record<LocaleId, NudgeStrings>> = { en: n_en, ar: n_ar, ca: n_ca, cs: n_cs, da: n_da, de: n_de, el: n_el, es: n_es, fi: n_fi, fr: n_fr, he: n_he, hi: n_hi, hr: n_hr, hu: n_hu, id: n_id, it: n_it, ja: n_ja, ko: n_ko, ms: n_ms, nb: n_nb, nl: n_nl, pl: n_pl, 'pt-BR': n_ptBR, 'pt-PT': n_ptPT, ro: n_ro, ru: n_ru, sk: n_sk, sv: n_sv, th: n_th, tr: n_tr, uk: n_uk, vi: n_vi, 'zh-Hans': n_zhHans, 'zh-Hant': n_zhHant };
/** Backup and restore copy per app language. */
export const DATA: Readonly<Record<LocaleId, DataStrings>> = { en: d_en, ar: d_ar, ca: d_ca, cs: d_cs, da: d_da, de: d_de, el: d_el, es: d_es, fi: d_fi, fr: d_fr, he: d_he, hi: d_hi, hr: d_hr, hu: d_hu, id: d_id, it: d_it, ja: d_ja, ko: d_ko, ms: d_ms, nb: d_nb, nl: d_nl, pl: d_pl, 'pt-BR': d_ptBR, 'pt-PT': d_ptPT, ro: d_ro, ru: d_ru, sk: d_sk, sv: d_sv, th: d_th, tr: d_tr, uk: d_uk, vi: d_vi, 'zh-Hans': d_zhHans, 'zh-Hant': d_zhHant };

/** Quick count, History chart and backup status copy per app language (1.0.0 (2)). */
export const MORE: Readonly<Record<LocaleId, MoreStrings>> = { en: m_en, ar: m_ar, ca: m_ca, cs: m_cs, da: m_da, de: m_de, el: m_el, es: m_es, fi: m_fi, fr: m_fr, he: m_he, hi: m_hi, hr: m_hr, hu: m_hu, id: m_id, it: m_it, ja: m_ja, ko: m_ko, ms: m_ms, nb: m_nb, nl: m_nl, pl: m_pl, 'pt-BR': m_ptBR, 'pt-PT': m_ptPT, ro: m_ro, ru: m_ru, sk: m_sk, sv: m_sv, th: m_th, tr: m_tr, uk: m_uk, vi: m_vi, 'zh-Hans': m_zhHans, 'zh-Hant': m_zhHant };

export const nudgeText: NudgeStrings = NUDGES[locale];
export const dataText: DataStrings = DATA[locale];
export const moreText: MoreStrings = MORE[locale];

let weekdayFormat: Intl.DateTimeFormat;
try {
  weekdayFormat = new Intl.DateTimeFormat(deviceTag() || 'en', { weekday: 'long' });
} catch {
  weekdayFormat = new Intl.DateTimeFormat('en', { weekday: 'long' });
}

/** The weekday of a moment in the device's language ("Tuesday", "Dienstag"). */
export function weekday(ms: number): string {
  return weekdayFormat.format(ms);
}
