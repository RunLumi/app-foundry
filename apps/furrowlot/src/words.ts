import type { IconName } from '@foundry/icons';
import { addDays, atHour } from './domain/dates.ts';
import type { OutletKind } from './domain/types.ts';
import { dateLocale, t } from './i18n/index.ts';

/** Each kind of destination has a word and a symbol; neither stands alone. */
export const KINDS: Readonly<
  Record<OutletKind, { readonly label: string; readonly icon: IconName }>
> = {
  market: { label: t.kinds.market, icon: 'cart' },
  box: { label: t.kinds.box, icon: 'box' },
  restaurant: { label: t.kinds.restaurant, icon: 'business' },
  donated: { label: t.kinds.donated, icon: 'people' },
  culled: { label: t.kinds.culled, icon: 'refuse' },
};

/** "Thu 24 Dec", or Today and Yesterday when that is what it is. */
export function dayWords(day: string, today: string): string {
  if (day === today) return t.today;
  if (day === addDays(today, -1)) return t.yesterday;
  try {
    const sameYear = day.slice(0, 4) === today.slice(0, 4);
    return new Date(atHour(day, 12)).toLocaleDateString(dateLocale, {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      ...(sameYear ? {} : { year: 'numeric' }),
    });
  } catch {
    return day;
  }
}

/** "Thursday 24 December", for the head of the day's page. */
export function longDay(day: string): string {
  try {
    return new Date(atHour(day, 12)).toLocaleDateString(dateLocale, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
  } catch {
    return day;
  }
}

export function clockWords(ms: number): string {
  try {
    return new Date(ms).toLocaleTimeString(dateLocale, { hour: 'numeric', minute: '2-digit' });
  } catch {
    return '';
  }
}

/** A share of the whole as "6.7%". */
export const percent = (share: number): string => `${Math.round(share * 1000) / 10}%`;
