import { parseState, serialize } from './parse.ts';
import type { AppState } from './types.ts';

/** A backup file: a small envelope around the saved state, so a wrong file is recognised before anything is read. */
export function toBackup(state: AppState, now: number): string {
  return JSON.stringify({ app: 'loanrail', backup: 1, savedAt: now, state: JSON.parse(serialize(state)) as unknown }, null, 1);
}

export type Opened = { readonly ok: true; readonly state: AppState } | { readonly ok: false };

/**
 * Reads a backup strictly: the whole file must be sound. One damaged saved loan refuses the file, because a restore
 * replaces what is on the phone and must not silently drop anything.
 */
export function readBackup(text: string, now: number = Date.now()): Opened {
  if (text.length > 5_000_000) return { ok: false };
  let x: unknown;
  try {
    x = JSON.parse(text);
  } catch {
    return { ok: false };
  }
  if (typeof x !== 'object' || x === null) return { ok: false };
  const o = x as Record<string, unknown>;
  if (o.app !== 'loanrail' || o.backup !== 1 || typeof o.state !== 'object' || o.state === null) return { ok: false };
  const parsed = parseState(JSON.stringify(o.state), now);
  if (!parsed.ok || parsed.dropped > 0) return { ok: false };
  return { ok: true, state: parsed.state };
}
