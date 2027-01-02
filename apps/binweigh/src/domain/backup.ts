/**
 * The versioned JSON envelope used for backups and for the ledger file on the device. Reading it
 * checks every field and returns a whole ledger or a reason, never part of one.
 */
import { isDayKey } from './days.ts';
import { isCurrency, MAX_PRICE_MINOR } from './money.ts';
import { isReason } from './reasons.ts';
import { NAME_LIMIT, NUDGE_HOURS, TRIGGERS } from './settings.ts';
import type { Discard, Item, Ledger, Settings } from './types.ts';
import { MAX_GRAMS } from './units.ts';

export const FORMAT = 'binweigh-backup';
export const VERSION = 1;
/**
 * Read limit for the ledger file and for backups: 64 MB of text, far above what years of bin rounds
 * write. It only guards memory; a file over it is reported and left as it is, never replaced.
 */
export const MAX_BACKUP_CHARS = 64 * 1024 * 1024;
/** High enough that the text limit is reached first. */
const MAX_ROWS = 1_000_000;
const MAX_COST = (MAX_PRICE_MINOR * MAX_GRAMS) / 1000;

export type BackupRead =
  Readonly<{ ok: true; ledger: Ledger }> | Readonly<{ ok: false; why: string }>;

export const writeBackup = (ledger: Ledger, now: Date): string =>
  JSON.stringify({ format: FORMAT, version: VERSION, exportedAt: now.toISOString(), ...ledger });

class Refused extends Error {}
function need(condition: unknown, why: string): asserts condition {
  if (!condition) throw new Refused(why);
}

type Record_ = Readonly<Record<string, unknown>>;
function record(value: unknown, why: string): Record_ {
  need(typeof value === 'object' && value !== null && !Array.isArray(value), why);
  return value as Record_;
}
const whole = (v: unknown, min: number, max: number): v is number =>
  typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max;
const isId = (v: unknown): v is string => typeof v === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(v);

function readItem(value: unknown): Item {
  const v = record(value, 'An item is damaged.');
  const { id, name, pricePerKgMinor: price, createdAt, archived } = v;
  need(isId(id), 'An item has no valid id.');
  need(
    typeof name === 'string' && name.trim() && name.length <= NAME_LIMIT,
    'An item has no valid name.',
  );
  need(price === null || whole(price, 0, MAX_PRICE_MINOR), 'An item has an invalid price.');
  need(whole(createdAt, 0, Number.MAX_SAFE_INTEGER), 'An item has an invalid date.');
  need(typeof archived === 'boolean', 'An item is damaged.');
  return { id, name, pricePerKgMinor: price, createdAt, archived };
}

function readDiscard(value: unknown, itemIds: ReadonlySet<string>): Discard {
  const v = record(value, 'A discard is damaged.');
  const { id, itemId, grams, reason, costMinor, at, day } = v;
  need(isId(id), 'A discard has no valid id.');
  need(isId(itemId) && itemIds.has(itemId), 'A discard points to a missing item.');
  need(whole(grams, 1, MAX_GRAMS), 'A discard has an invalid weight.');
  need(isReason(reason), 'A discard has an unknown reason.');
  need(costMinor === null || whole(costMinor, 0, MAX_COST), 'A discard has an invalid cost.');
  need(whole(at, 0, 8_640_000_000_000_000) && isDayKey(day), 'A discard has an invalid date.');
  return { id, itemId, grams, reason, costMinor, at, day };
}

function readSettings(value: unknown): Settings {
  const why = 'The settings are damaged.';
  const v = record(value, why);
  const { unit, weekStart, currency, reminders, nudgeHour } = v;
  const kinds = record(v.kinds, why);
  need(unit === 'g' || unit === 'oz', why);
  need(weekStart === 'monday' || weekStart === 'sunday', why);
  need(isCurrency(currency), 'The currency is not supported.');
  need(typeof reminders === 'boolean', why);
  need(
    TRIGGERS.every((t) => typeof kinds[t] === 'boolean'),
    why,
  );
  need(nudgeHour === null || NUDGE_HOURS.some((h) => h === nudgeHour), why);
  return {
    unit,
    weekStart,
    currency,
    reminders,
    kinds: {
      recap: kinds.recap === true,
      heavy: kinds.heavy === true,
      repeat: kinds.repeat === true,
      quiet: kinds.quiet === true,
    },
    nudgeHour: nudgeHour as number | null,
  };
}

function rows(value: unknown, why: string): readonly unknown[] {
  need(Array.isArray(value) && value.length <= MAX_ROWS, why);
  return value;
}
const unique = (list: readonly { id: string }[]): boolean =>
  new Set(list.map((r) => r.id)).size === list.length;

function readLedger(file: Record_): Ledger {
  need(file.format === FORMAT, 'This is not a Binweigh backup.');
  need(file.version === VERSION, 'This backup is from another version of Binweigh.');
  const items = rows(file.items, 'The item list is missing.').map(readItem);
  need(unique(items), 'Two items share an id.');
  const ids = new Set(items.map((i) => i.id));
  const discards = rows(file.discards, 'The discard list is missing.').map((d) =>
    readDiscard(d, ids),
  );
  need(unique(discards), 'Two discards share an id.');
  return { items, discards, settings: readSettings(file.settings) };
}

export function readBackup(text: string): BackupRead {
  if (text.length > MAX_BACKUP_CHARS) return { ok: false, why: 'The file is too large.' };
  try {
    const file = record(JSON.parse(text) as unknown, 'This is not a Binweigh backup.');
    return { ok: true, ledger: readLedger(file) };
  } catch (error) {
    const why = error instanceof Refused ? error.message : 'The file could not be read.';
    return { ok: false, why };
  }
}
