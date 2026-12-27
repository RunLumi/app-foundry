import { MAX_PLANTS, parsePlants, type Plant } from './domain.ts';

export const BACKUP_APP = 'leafcue';
export const BACKUP_VERSION = 1;
export const MAX_BACKUP_BYTES = 2 * 1024 * 1024;

export interface Backup { app: 'leafcue'; version: 1; exportedAt: string; plants: Plant[] }

export type BackupProblem = 'notBackup' | 'newer' | 'tooMany' | 'damaged' | 'tooLarge';

/** A backup that failed validation. `code` lets the UI show a translated message; `message` is the English fallback. */
export class BackupError extends RangeError {
  readonly code: BackupProblem;
  constructor(code: BackupProblem, message: string) { super(message); this.code = code; }
}

export interface ReadBackup { plants: Plant[]; exportedAt: Date | null }

const NOT_A_BACKUP = 'That file is not a Leafcue backup.';

export function makeBackup(plants: readonly Plant[], now: Date): Backup {
  return { app: BACKUP_APP, version: BACKUP_VERSION, exportedAt: now.toISOString(), plants: [...plants] };
}

/** Validates a whole backup file. Throws a BackupError whose message is shown to the user; nothing is returned unless every plant is valid. A missing or unreadable exportedAt does not make the backup invalid. */
export function readBackup(text: string): ReadBackup {
  if (text.length > MAX_BACKUP_BYTES) throw new BackupError('tooLarge', 'That file is too large to be a Leafcue backup.');
  let data: unknown;
  try { data = JSON.parse(text); } catch { throw new BackupError('notBackup', NOT_A_BACKUP); }
  if (typeof data !== 'object' || data === null) throw new BackupError('notBackup', NOT_A_BACKUP);
  const x = data as Record<string, unknown>;
  if (x.app !== BACKUP_APP || !Array.isArray(x.plants)) throw new BackupError('notBackup', NOT_A_BACKUP);
  if (x.version !== BACKUP_VERSION) throw new BackupError('newer', 'This backup was made by a newer Leafcue. Update the app first.');
  const raw = x.plants as unknown[];
  if (raw.length > MAX_PLANTS) throw new BackupError('tooMany', `A backup can hold up to ${MAX_PLANTS} plants.`);
  const plants = parsePlants(raw);
  if (plants.length !== raw.length) throw new BackupError('damaged', 'Some plants in this backup are damaged, so nothing was restored.');
  const exported = typeof x.exportedAt === 'string' ? new Date(x.exportedAt) : null;
  return { plants, exportedAt: exported && !Number.isNaN(exported.getTime()) ? exported : null };
}

export function parseBackup(text: string): Plant[] {
  return readBackup(text).plants;
}
