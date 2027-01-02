import { t } from '../i18n';

/** "5 years", or "18 months" when the term is not whole years. */
export function termText(months: number): string {
  return months % 12 === 0 ? t.termYears(months / 12) : t.termMonths(months);
}
