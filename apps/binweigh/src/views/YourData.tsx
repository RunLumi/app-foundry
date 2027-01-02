/** Export, backup, restore and delete. */
import { useState } from 'react';
import { View } from 'react-native';
import { useTrack } from '@foundry/telemetry';
import { EMPTY_LEDGER } from '../domain/ledger.ts';
import type { Ledger } from '../domain/types.ts';
import { removeCopies } from '../services/fileStore.ts';
import { forgetNudges } from '../services/nudger.ts';
import { shareBackup, shareCsv } from '../services/share.ts';
import { commit } from '../state/store.ts';
import { confirmDestructive, failed } from '../ui/dialogs.ts';
import { PrimaryButton } from '../ui/PrimaryButton.tsx';
import { SPACE } from '../ui/tokens.ts';
import { useRestore } from './useRestore.ts';

function deleteAll(): void {
  const run = async (): Promise<void> => {
    const error = commit(() => EMPTY_LEDGER);
    if (error) return failed('Not deleted', error, () => void run());
    try {
      removeCopies();
      await forgetNudges();
    } catch {
      failed('Partly deleted', 'Old copies could not be removed.', () => void run());
    }
  };
  confirmDestructive(
    'Delete all data?',
    'Every item and discard on this device is removed. This cannot be undone.',
    'Delete all',
    () => void run(),
  );
}

export function YourData({ ledger }: Readonly<{ ledger: Ledger }>) {
  const track = useTrack();
  const [busy, setBusy] = useState(false);
  /** One file at a time, however often a button is tapped. */
  const alone = (title: string, work: () => Promise<void>) => {
    const go = (): void => {
      if (busy) return;
      setBusy(true);
      work()
        .catch(() => failed(title, 'The file could not be handled.', go))
        .finally(() => setBusy(false));
    };
    return go;
  };
  const csv = alone('Export CSV failed', async () => {
    await shareCsv(ledger, ledger.discards);
    track('export_shared', { feature: 'settings' });
  });
  const backup = alone('Back up failed', async () => {
    await shareBackup(ledger);
    track('backup_shared', { feature: 'settings' });
  });
  const restore = useRestore();
  const off = busy || restore.busy;
  return (
    <View style={{ gap: SPACE }}>
      <PrimaryButton plain label="Export CSV" icon="exportTable" onPress={csv} disabled={off} />
      <PrimaryButton plain label="Back up" icon="backup" onPress={backup} disabled={off} />
      <PrimaryButton
        plain
        label="Restore backup"
        icon="restore"
        onPress={restore.start}
        disabled={off}
      />
      <PrimaryButton
        plain
        label="Delete all data"
        icon="delete"
        onPress={deleteAll}
        disabled={off}
      />
    </View>
  );
}
