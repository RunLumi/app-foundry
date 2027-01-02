/** The ledger is one versioned JSON file in the documents folder, replaced by write then move. */
import { File, Paths } from 'expo-file-system';
import { writeBackup } from '../domain/backup.ts';
import { loadFrom, type Loaded } from '../domain/load.ts';
import type { Ledger } from '../domain/types.ts';

const NAME = 'binweigh-ledger.json';
const TEMP = 'binweigh-ledger.tmp';
/** A copy of a file that could not be read, taken before a restore replaces it. */
const KEPT = 'binweigh-ledger.unreadable.json';

const file = (name: string): File => new File(Paths.document, name);

const textOf = (name: string) => (): string | null => {
  const found = file(name);
  return found.exists ? found.textSync() : null;
};

/** Reads only. See `loadFrom` for what an unreadable file means. */
export const loadLedger = (): Loaded => loadFrom({ main: textOf(NAME), temp: textOf(TEMP) });

/** Throws when the device refuses the write; the old file stays. */
export function saveLedger(ledger: Ledger): void {
  const temp = file(TEMP);
  temp.create({ overwrite: true });
  temp.writeSync(writeBackup(ledger, new Date()));
  temp.moveSync(file(NAME), { overwrite: true });
}

/** Call before a restore writes over an unreadable log. Throws when no copy could be made. */
export function keepUnreadable(): void {
  const found = [file(NAME), file(TEMP)].find((f) => f.exists);
  found?.copySync(file(KEPT), { overwrite: true });
}

/** Part of "delete all data": removes the kept and temporary copies too. */
export function removeCopies(): void {
  for (const name of [TEMP, KEPT]) {
    const found = file(name);
    if (found.exists) found.delete();
  }
}
