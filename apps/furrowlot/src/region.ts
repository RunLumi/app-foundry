import { regionOf } from './domain/settings.ts';
import { dateTag, pickLocale, type LocaleId } from './i18n/pick.ts';

/** The phone's language tag as the JS engine reports it (Hermes Intl); null when it cannot be told. */
const deviceTag: string | null = (() => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().locale;
  } catch {
    return null;
  }
})();

/** The region the phone is set to, such as US, or null when it cannot be told. Read once. */
export const deviceRegion: string | null = regionOf(deviceTag);
/** The app's language for this phone; English when none of the phone's is supported. */
export const appLocale: LocaleId = pickLocale(deviceTag ? [deviceTag] : []);
/** Dates are written in the app's language, in the order of the phone's region. */
export const dateLocale: string = dateTag(appLocale, deviceRegion);
