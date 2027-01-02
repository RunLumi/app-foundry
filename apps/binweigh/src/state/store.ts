/** The ledger in memory. A change reaches the screen only after it is on disk. */
import { useSyncExternalStore } from 'react';
import { EMPTY_LEDGER } from '../domain/ledger.ts';
import type { Ledger } from '../domain/types.ts';
import { keepUnreadable, loadLedger, saveLedger } from '../services/fileStore.ts';
import { replan } from '../services/nudger.ts';

/** While `unreadable`, the ledger here is a stand-in that is never written. */
export type State = Readonly<{ ledger: Ledger; unreadable: boolean }>;

const NOT_OPENED = 'Your log could not be opened.';
const NOT_SAVED = 'Could not save. Free some space and try again.';

function open(): State {
  const loaded = loadLedger();
  return loaded.status === 'ok'
    ? { ledger: loaded.ledger, unreadable: false }
    : { ledger: EMPTY_LEDGER, unreadable: true };
}

let state: State = open();
const listeners = new Set<() => void>();

export const current = (): State => state;

const subscribe = (listener: () => void): (() => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const useStore = (): State => useSyncExternalStore(subscribe, current, current);

function show(next: State): void {
  state = next;
  listeners.forEach((listener) => listener());
  if (!next.unreadable) replan(next.ledger);
}

/** "Try again" after a log that could not be opened. */
export const reload = (): void => show(open());

function write(ledger: Ledger): string | null {
  try {
    saveLedger(ledger);
  } catch {
    return NOT_SAVED;
  }
  show({ ledger, unreadable: false });
  return null;
}

/**
 * Applies a pure change and saves it. Returns an error message, or null when saved. The draft of
 * the caller is untouched on failure.
 */
export function commit(change: (ledger: Ledger) => Ledger): string | null {
  if (state.unreadable) return NOT_OPENED;
  let next: Ledger;
  try {
    next = change(state.ledger);
  } catch (error) {
    return error instanceof RangeError ? error.message : 'That change did not work.';
  }
  return write(next);
}

/** Restore: the one write allowed over an unreadable log, after a copy of it is set aside. */
export function replaceLedger(next: Ledger): string | null {
  if (state.unreadable) {
    try {
      keepUnreadable();
    } catch {
      return NOT_SAVED;
    }
  }
  return write(next);
}
