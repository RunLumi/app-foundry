import { en } from '../i18n/locales/en.ts';
import type { Strings } from '../i18n/types.ts';

/**
 * The sentence a screen reader speaks once a crate is saved: its net weight and the
 * lot code to write on the crate. Pure so the wording is testable without a device.
 */
export function savedSentence(code: string, net: string, s: Strings = en): string {
  return s.savedSentence(net, code);
}
