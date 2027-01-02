/** Reads the stored nudge history. Anything unexpected gives null. */
import type { Delivered, Nudge, NudgeMemory } from './nudges.ts';
import { TRIGGERS } from './settings.ts';

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

const isNudge = (v: unknown): v is Nudge =>
  isObject(v) &&
  Number.isFinite(v.at) &&
  typeof v.line === 'string' &&
  TRIGGERS.some((t) => t === v.trigger);

const isDelivered = (v: unknown): v is Delivered =>
  isNudge(v) && typeof (v as unknown as Record<string, unknown>).opened === 'boolean';

export function parseMemory(raw: string | null): NudgeMemory | null {
  if (raw === null) return null;
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!isObject(value)) return null;
  const { delivered, waiting, lastVisit } = value;
  if (!Array.isArray(delivered) || !delivered.every(isDelivered)) return null;
  if (waiting !== null && !isNudge(waiting)) return null;
  if (lastVisit !== null && !Number.isFinite(lastVisit)) return null;
  return { delivered, waiting, lastVisit: lastVisit as number | null };
}
