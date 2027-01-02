import { useSyncExternalStore } from 'react';
import Storage from 'expo-sqlite/kv-store';

const KEY = 'rollstone.lastBackupAt';

/** undefined until the stored time has been read, then the time or null (never). */
let value: number | null | undefined = undefined;
let loaded = false;
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) listener();
}

/** Reads the stored time once; a missing or unreadable value means never. */
export function loadBackupStamp(): void {
  if (loaded) return;
  loaded = true;
  Storage.getItem(KEY)
    .then((raw) => {
      const n = raw === null ? NaN : Number(raw);
      value = Number.isInteger(n) && n > 0 ? n : null;
      emit();
    })
    .catch(() => {
      value = null;
      emit();
    });
}

/** Records that a backup file was just made and handed to the share sheet. */
export function markBackup(now: number): void {
  value = now;
  emit();
  void Storage.setItem(KEY, String(now)).catch(() => undefined);
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function snapshot(): number | null | undefined {
  return value;
}

/** The time of the last backup file, null when never, undefined while it is being read. */
export function useBackupStamp(): number | null | undefined {
  loadBackupStamp();
  return useSyncExternalStore(subscribe, snapshot);
}
