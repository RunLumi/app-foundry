/**
 * CLDR cardinal plural categories for whole numbers, for the languages whose strings need more than one/other.
 * Our own table instead of Intl.PluralRules, which the app's JavaScript engine (Hermes) may not provide.
 */
export type PluralCategory = 'zero' | 'one' | 'two' | 'few' | 'many' | 'other';
export type PluralLanguage = 'ar' | 'cs' | 'sk' | 'ru' | 'uk' | 'pl' | 'ro' | 'hr';

export function plural(lang: PluralLanguage, count: number): PluralCategory {
  const n = Math.abs(Math.trunc(count));
  const n10 = n % 10;
  const n100 = n % 100;
  const slavicFew = n10 >= 2 && n10 <= 4 && !(n100 >= 12 && n100 <= 14);
  switch (lang) {
    case 'ar':
      if (n === 0) return 'zero';
      if (n === 1) return 'one';
      if (n === 2) return 'two';
      if (n100 >= 3 && n100 <= 10) return 'few';
      if (n100 >= 11) return 'many';
      return 'other';
    case 'cs':
    case 'sk':
      if (n === 1) return 'one';
      if (n >= 2 && n <= 4) return 'few';
      return 'other';
    case 'ru':
    case 'uk':
      if (n10 === 1 && n100 !== 11) return 'one';
      if (slavicFew) return 'few';
      return 'many';
    case 'pl':
      if (n === 1) return 'one';
      if (slavicFew) return 'few';
      return 'many';
    case 'hr':
      if (n10 === 1 && n100 !== 11) return 'one';
      if (slavicFew) return 'few';
      return 'other';
    case 'ro':
      if (n === 1) return 'one';
      if (n === 0 || (n100 >= 1 && n100 <= 19)) return 'few';
      return 'other';
  }
}

/** Drop-in for `new Intl.PluralRules(lang)` in the locale files. */
export function pluralRules(lang: PluralLanguage): { select: (n: number) => PluralCategory } {
  return { select: (n: number) => plural(lang, n) };
}
