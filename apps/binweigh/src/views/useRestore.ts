/** The restore flow: choose a file, check it, confirm, replace. Used by Settings and recovery. */
import { useState } from 'react';
import { Alert } from 'react-native';
import { useTrack } from '@foundry/telemetry';
import type { Ledger } from '../domain/types.ts';
import { pickBackup } from '../services/share.ts';
import { replaceLedger } from '../state/store.ts';
import { confirmDestructive, failed } from '../ui/dialogs.ts';

function replaceWith(next: Ledger, done: () => void): void {
  const error = replaceLedger(next);
  if (error) return failed('Restore failed', error, () => replaceWith(next, done));
  done();
}

export function useRestore() {
  const track = useTrack();
  const [busy, setBusy] = useState(false);
  const restore = async (): Promise<void> => {
    const read = await pickBackup();
    if (!read) return;
    if (!read.ok) return Alert.alert('Not restored', read.why);
    const { items, discards } = read.ledger;
    confirmDestructive(
      'Replace all data?',
      `The backup holds ${items.length} items and ${discards.length} discards. What is on this device now is replaced.`,
      'Replace',
      () => replaceWith(read.ledger, () => track('restore_done', { feature: 'settings' })),
    );
  };
  const start = (): void => {
    if (busy) return;
    setBusy(true);
    restore()
      .catch(() => failed('Restore failed', 'The file could not be handled.', start))
      .finally(() => setBusy(false));
  };
  return { start, busy };
}
