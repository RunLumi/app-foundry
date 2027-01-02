/** Export, backup and restore through the system share sheet and file picker. */
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { MAX_BACKUP_CHARS, readBackup, writeBackup, type BackupRead } from '../domain/backup.ts';
import { toCsv } from '../domain/csv.ts';
import { dayKey } from '../domain/days.ts';
import type { Discard, Ledger } from '../domain/types.ts';

const PREFIX = 'binweigh-export-';
const TYPES = {
  json: { mimeType: 'application/json', UTI: 'public.json' },
  csv: { mimeType: 'text/csv', UTI: 'public.comma-separated-values-text' },
} as const;

/** Removes earlier share copies; they hold the kitchen's records. */
function sweep(): void {
  try {
    for (const found of Paths.cache.list())
      if (found instanceof File && found.name.startsWith(PREFIX)) found.delete();
  } catch {
    // The cache folder is also cleared by the system, and the next share tries again.
  }
}

async function handOver(kind: 'json' | 'csv', text: string): Promise<void> {
  if (!(await Sharing.isAvailableAsync())) throw new Error('Sharing is not available.');
  sweep();
  const file = new File(Paths.cache, `${PREFIX}${dayKey(new Date())}.${kind}`);
  file.create({ overwrite: true });
  file.writeSync(text);
  await Sharing.shareAsync(file.uri, TYPES[kind]);
}

/** The byte order mark makes spreadsheets read currency signs correctly. */
export const shareCsv = (ledger: Ledger, discards: readonly Discard[]): Promise<void> =>
  handOver('csv', `\uFEFF${toCsv(ledger, discards)}`);

export const shareBackup = (ledger: Ledger): Promise<void> =>
  handOver('json', writeBackup(ledger, new Date()));

/** Lets the user choose a file and checks it. Null when nothing was chosen. */
export async function pickBackup(): Promise<BackupRead | null> {
  const { canceled, result } = await File.pickFileAsync({
    mimeTypes: ['application/json', 'text/plain', '*/*'],
  });
  if (canceled) return null;
  // Size is in bytes, and one character takes up to three of them.
  if ((result.size ?? 0) > MAX_BACKUP_CHARS * 3)
    return { ok: false, why: 'The file is too large.' };
  return readBackup(await result.text());
}
