import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { BackupError, MAX_BACKUP_BYTES, makeBackup, readBackup, type ReadBackup } from './backup.ts';
import type { Plant } from './domain.ts';

/** User-initiated only: a backup leaves the device only when the owner picks a destination in the share sheet. Throws Error('sharing') when sharing is unavailable. */
export async function shareBackup(plants: readonly Plant[], dialogTitle: string): Promise<void> {
  if (!(await Sharing.isAvailableAsync())) throw new Error('sharing');
  const stamp = new Date().toISOString().slice(0, 10);
  const file = new File(Paths.cache, `leafcue-backup-${stamp}.json`);
  file.create({ overwrite: true });
  file.write(JSON.stringify(makeBackup(plants, new Date()), null, 2));
  await Sharing.shareAsync(file.uri, { mimeType: 'application/json', dialogTitle, UTI: 'public.json' });
}

/** Opens the system picker and validates the whole file. Returns null if the owner cancels. */
export async function pickBackup(): Promise<ReadBackup | null> {
  const picked = await File.pickFileAsync({ mimeTypes: ['application/json', 'text/plain', '*/*'] });
  if (picked.canceled) return null;
  const file = picked.result;
  if ((file.size ?? 0) > MAX_BACKUP_BYTES) throw new BackupError('tooLarge', 'That file is too large to be a Leafcue backup.');
  return readBackup(await file.text());
}
