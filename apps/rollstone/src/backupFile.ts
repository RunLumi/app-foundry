import { Alert } from 'react-native';
import Storage from 'expo-sqlite/kv-store';
import * as DocumentPicker from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { readBackup, toBackup } from './core/backup';
import { serialize } from './core/parse';
import { t } from './i18n';
import { commit, flush, getApp } from './store';
import { markBackup } from './backupStamp';

const BEFORE_RESTORE = 'rollstone.state.v1.before-restore';

function stamp(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Writes a backup file and opens the share sheet (Files, AirDrop, mail). Nothing leaves unless the user sends it. */
export async function shareBackup(): Promise<void> {
  try {
    const file = new File(Paths.cache, `rollstone-backup-${stamp()}.json`);
    if (file.exists) file.delete();
    file.create();
    file.write(toBackup(getApp(), Date.now()));
    if (!(await Sharing.isAvailableAsync())) throw new Error('sharing unavailable');
    await Sharing.shareAsync(file.uri, { mimeType: 'application/json', UTI: 'public.json', dialogTitle: t.backup });
    markBackup(Date.now());
  } catch {
    Alert.alert(t.shareFailed);
  }
}

/** Picks a backup, checks all of it, asks before replacing, and keeps the current data aside first. */
export async function pickRestore(): Promise<void> {
  let text: string;
  try {
    const picked = await DocumentPicker.getDocumentAsync({ type: ['application/json', 'public.json', '*/*'], copyToCacheDirectory: true, multiple: false });
    if (picked.canceled || !picked.assets[0]) return;
    text = await new File(picked.assets[0].uri).text();
  } catch {
    Alert.alert(t.restoreBad);
    return;
  }
  const opened = readBackup(text);
  if (!opened.ok) {
    Alert.alert(t.restoreBad);
    return;
  }
  const next = opened.state;
  Alert.alert(t.restoreTitle(next.presets.length, next.rolls.length), t.restoreMessage, [
    { text: t.cancel, style: 'cancel' },
    {
      text: t.restoreConfirm,
      style: 'destructive',
      onPress: () => {
        void Storage.setItem(BEFORE_RESTORE, serialize(getApp()))
          .then(() => {
            commit({ ...next, tray: next.tray, prefs: getApp().prefs });
            flush();
            Alert.alert(t.restoreDone);
          })
          .catch(() => Alert.alert(t.restoreBad));
      },
    },
  ]);
}
