import type { Currency } from './money.ts';
import type { Reason } from './reasons.ts';

export type Unit = 'g' | 'oz';
export type WeekStart = 'monday' | 'sunday';
export type Trigger = 'heavy' | 'quiet' | 'repeat' | 'recap';

export type Item = Readonly<{
  id: string;
  name: string;
  /** Price per kilogram in minor currency units, or null when the user typed none. */
  pricePerKgMinor: number | null;
  createdAt: number;
  /** A deleted item is hidden but kept, so that past discards keep their name. */
  archived: boolean;
}>;

export type Discard = Readonly<{
  id: string;
  itemId: string;
  grams: number;
  reason: Reason;
  /** Estimate fixed at the price in force when the discard was logged. */
  costMinor: number | null;
  /** Epoch milliseconds. */
  at: number;
  /** Local calendar day, YYYY-MM-DD. */
  day: string;
}>;

export type Settings = Readonly<{
  unit: Unit;
  weekStart: WeekStart;
  currency: Currency;
  /** Master switch for local reminders. */
  reminders: boolean;
  kinds: Readonly<Record<Trigger, boolean>>;
  /** Preferred hour, or null to follow the usual logging time. */
  nudgeHour: number | null;
}>;

export type Ledger = Readonly<{
  items: readonly Item[];
  discards: readonly Discard[];
  settings: Settings;
}>;
