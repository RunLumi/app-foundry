import { clampCount, moved, type Slip, type SlipLine } from './door.ts';
import { daysBetween, isDay, type Day } from './days.ts';
import { MAX_NOTE, type Book } from './types.ts';

/** How many days back a half-counted slip is still kept. Older slips are dropped when the app starts again. */
export const KEEP_SLIP_DAYS = 7;

const VERSION = 1;

type Json = Readonly<Record<string, unknown>>;

const isRecord = (value: unknown): value is Json =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/** A count from the stored text. Anything that is not a number counts as nothing. */
const countOf = (value: unknown): number => clampCount(typeof value === 'number' ? value : 0);

/** The slips worth keeping, as one JSON text. A slip with nothing counted and no note is left out. */
export function encodeSlips(slips: ReadonlyMap<string, Slip>): string {
  const kept = [...slips]
    .filter(([, slip]) => moved(slip) !== 0 || slip.note !== '')
    .map(([customerId, slip]): [string, Slip] => [
      customerId,
      { lines: slip.lines, note: slip.note, day: slip.day },
    ]);
  return JSON.stringify({ v: VERSION, slips: Object.fromEntries(kept) });
}

/** The per-customer part of the stored text, or null when the text is not one this version can read. */
function storedSlips(text: string | null | undefined): Json | null {
  if (typeof text !== 'string') return null;
  try {
    const parsed: unknown = JSON.parse(text);
    if (!isRecord(parsed) || parsed.v !== VERSION || !isRecord(parsed.slips)) return null;
    return parsed.slips;
  } catch {
    return null;
  }
}

/** Keeps the lines of crate types the book still has, with counts clamped to the allowed range. */
function linesFrom(value: unknown, types: ReadonlySet<string>): Readonly<Record<string, SlipLine>> {
  if (!isRecord(value)) return {};
  const kept = Object.entries(value).flatMap(([typeId, raw]): [string, SlipLine][] => {
    if (!types.has(typeId) || !isRecord(raw)) return [];
    const line = { out: countOf(raw.out), back: countOf(raw.back), lost: countOf(raw.lost) };
    return line.out + line.back + line.lost > 0 ? [[typeId, line]] : [];
  });
  return Object.fromEntries(kept);
}

/** True when a day is today or within the kept window before it. A day after today is never kept. */
const isRecent = (day: Day, today: Day): boolean => {
  const age = daysBetween(day, today);
  return age >= 0 && age <= KEEP_SLIP_DAYS;
};

/** One stored slip rebuilt for the book, or null when nothing in it is still worth keeping. */
function slipFrom(raw: Json, types: ReadonlySet<string>, today: Day): Slip | null {
  const day = isDay(raw.day) ? raw.day : null;
  if (day !== null && !isRecent(day, today)) return null;
  const note = typeof raw.note === 'string' ? raw.note.slice(0, MAX_NOTE) : '';
  const slip: Slip = { lines: linesFrom(raw.lines, types), note, day };
  return moved(slip) === 0 && note === '' ? null : slip;
}

/**
 * The slips kept in the stored text, for the customers the book still has. Never throws: text that cannot be read
 * gives no slips, and a bad entry is skipped without losing the others.
 */
export function decodeSlips(
  text: string | null | undefined,
  book: Book,
  today: Day,
): Map<string, Slip> {
  const stored = storedSlips(text);
  if (stored === null) return new Map();
  const customers = new Set(book.customers.map((c) => c.id));
  const types = new Set(book.types.map((t) => t.id));
  const kept = Object.entries(stored).flatMap(([customerId, raw]): [string, Slip][] => {
    if (!customers.has(customerId) || !isRecord(raw)) return [];
    const slip = slipFrom(raw, types, today);
    return slip === null ? [] : [[customerId, slip]];
  });
  return new Map(kept);
}
