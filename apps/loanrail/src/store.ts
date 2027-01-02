import { useSyncExternalStore } from 'react';
import Storage from 'expo-sqlite/kv-store';
import { parseState, serialize } from './core/parse';
import { emptyState, type AppState } from './core/types';

const KEY = 'loanrail.state.v1';
const WRITE_MS = 300;

interface Snapshot {
  readonly ready: boolean;
  readonly app: AppState;
  /** True when saved data existed but could not be read; it is kept under `<key>.unreadable`. */
  readonly unreadable: boolean;
}

const EMPTY_STATE = emptyState(Date.now());
let snapshot: Snapshot = { ready: false, app: EMPTY_STATE, unreadable: false };
let demo = false;
/** While true nothing is written: the stored text could not be read and must never be written over. */
let frozen = false;
const listeners = new Set<() => void>();

function emit(next: Snapshot): void {
  snapshot = next;
  for (const l of listeners) l();
}

let loading: Promise<void> | null = null;
/**
 * Loads saved state once. Text that cannot be read is copied to `<key>.unreadable` (an existing copy is never
 * replaced), the app opens empty with a warning, and nothing is written to the main key for the rest of the run.
 */
export function load(seed?: (empty: AppState) => AppState | null): Promise<void> {
  loading ??= Promise.all([Storage.getItem(KEY), Storage.getItem(`${KEY}.unreadable`)])
    .then(async ([raw, existingCopy]) => {
      const { state, ok } = parseState(raw);
      if (!ok && raw !== null) {
        frozen = true;
        if (existingCopy === null) await Storage.setItem(`${KEY}.unreadable`, raw);
        emit({ ready: true, app: EMPTY_STATE, unreadable: true });
        return;
      }
      const seeded = raw === null && seed ? seed(state) : null;
      if (seeded) demo = true;
      emit({ ready: true, app: seeded ?? state, unreadable: false });
    })
    .catch(() => {
      frozen = true;
      emit({ ready: true, app: EMPTY_STATE, unreadable: true });
    });
  return loading;
}

let writeTimer: ReturnType<typeof setTimeout> | null = null;

/** Applies a change now (same frame) and writes it shortly after; the last state always lands. */
export function commit(next: AppState): void {
  if (next === snapshot.app) return;
  emit({ ...snapshot, app: next });
  if (demo || frozen) return;
  if (writeTimer) clearTimeout(writeTimer);
  writeTimer = setTimeout(flush, WRITE_MS);
}

/** Writes pending state immediately (the app is leaving the foreground). */
export function flush(): void {
  if (writeTimer) { clearTimeout(writeTimer); writeTimer = null; }
  if (!demo && !frozen && snapshot.ready) void Storage.setItem(KEY, serialize(snapshot.app)).catch(() => undefined);
}

export function getApp(): AppState {
  return snapshot.app;
}

const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
export function useStore(): Snapshot {
  return useSyncExternalStore(subscribe, () => snapshot);
}
