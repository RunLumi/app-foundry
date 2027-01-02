import type { Ledger, Settings, Trigger } from './types.ts';

export const TRIGGERS: readonly Trigger[] = ['recap', 'heavy', 'repeat', 'quiet'];
/** Hours offered for a nudge. All are outside quiet hours (21:00 to 08:00). */
export const NUDGE_HOURS = [9, 14, 18] as const;
export const NAME_LIMIT = 60;

export const DEFAULT_SETTINGS: Settings = {
  unit: 'g',
  weekStart: 'monday',
  currency: 'USD',
  reminders: false,
  kinds: { recap: true, heavy: true, repeat: true, quiet: true },
  nudgeHour: null,
};

export const EMPTY_LEDGER: Ledger = { items: [], discards: [], settings: DEFAULT_SETTINGS };
