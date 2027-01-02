/**
 * Decides what the ledger on the device is. It only reads: a file that cannot be read or understood
 * is left as it is and reported, so that an empty log is never written over it.
 */
import { readBackup } from './backup.ts';
import type { Ledger } from './types.ts';
import { EMPTY_LEDGER } from './settings.ts';

/** Each reader gives the file's text, null when there is no such file, or throws. */
export type LedgerFiles = Readonly<{ main: () => string | null; temp: () => string | null }>;

export type Loaded =
  Readonly<{ status: 'ok'; ledger: Ledger }> | Readonly<{ status: 'unreadable' }>;

/** A move that was cut short leaves only the temporary file, which is used then. */
export function loadFrom(files: LedgerFiles): Loaded {
  try {
    const text = files.main() ?? files.temp();
    if (text === null) return { status: 'ok', ledger: EMPTY_LEDGER };
    const read = readBackup(text);
    return read.ok ? { status: 'ok', ledger: read.ledger } : { status: 'unreadable' };
  } catch {
    return { status: 'unreadable' };
  }
}
