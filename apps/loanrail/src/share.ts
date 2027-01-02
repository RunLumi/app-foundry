import { Alert } from 'react-native';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { loansCsv, scheduleCsv } from './core/csv';
import type { Row } from './core/loan';
import type { SavedLoan } from './core/types';
import { t } from './i18n';

function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Writes a CSV to the cache folder and opens the share sheet. Nothing leaves the phone unless the user sends it. */
async function shareText(name: string, text: string): Promise<void> {
  try {
    const file = new File(Paths.cache, name);
    if (file.exists) file.delete();
    file.create();
    file.write(text);
    if (!(await Sharing.isAvailableAsync())) throw new Error('sharing unavailable');
    await Sharing.shareAsync(file.uri, { mimeType: 'text/csv', UTI: 'public.comma-separated-values-text', dialogTitle: t.shareCsv });
  } catch {
    Alert.alert(t.shareFailed);
  }
}

export function shareSchedule(rows: readonly Row[]): Promise<void> {
  return shareText(`loanrail-schedule-${today()}.csv`, scheduleCsv(rows, t.csv));
}

export function shareLoans(loans: readonly SavedLoan[]): Promise<void> {
  return shareText(`loanrail-loans-${today()}.csv`, loansCsv(loans, t.csv));
}
