import { Alert } from 'react-native';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { fileName, toCsv } from './core/csv';
import type { AppState } from './core/types';
import { t } from './i18n';

function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Writes the CSV to the cache folder and opens the share sheet. Nothing leaves the phone unless the user sends it. */
export async function shareCsv(state: AppState, base: string, only?: string): Promise<void> {
  try {
    const file = new File(Paths.cache, fileName(base, today()));
    if (file.exists) file.delete();
    file.create();
    file.write(toCsv(state, t.csv, only));
    if (!(await Sharing.isAvailableAsync())) throw new Error('sharing unavailable');
    await Sharing.shareAsync(file.uri, { mimeType: 'text/csv', UTI: 'public.comma-separated-values-text', dialogTitle: base });
  } catch {
    Alert.alert(t.shareFailed);
  }
}
