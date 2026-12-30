import { useSyncExternalStore } from 'react';
import { dayOf, type Day } from './domain/days.ts';
import { EMPTY_SLIP, touch, type Slip } from './domain/door.ts';
import type { Book } from './domain/types.ts';
import { decodeSlips, encodeSlips } from './domain/slipsave.ts';
import { readSlipsText, writeSlipsText } from './store.ts';

/**
 * Slips in progress, one per customer. Leaving a door keeps the count until it is booked or cleared, past midnight
 * too: the slip then still carries the day it was started. Every open slip page of a customer shows this one, so a
 * booked count cannot be left on an older page and booked twice. Every change is also saved, so a slip survives the
 * app being closed.
 */
const open = new Map<string, Slip>();
const listeners = new Set<() => void>();
const tell = (): void => {
  for (const l of listeners) l();
};
const subscribe = (l: () => void): (() => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

/** Saves what is open now, so that the next start can bring it back. */
const save = (): void => {
  writeSlipsText(encodeSlips(open));
};

export const slipOf = (customerId: string): Slip => open.get(customerId) ?? EMPTY_SLIP;

/** Works from what is kept, not from what was drawn, so that two quick taps count as two. */
export function updateSlip(customerId: string, next: (slip: Slip) => Slip): void {
  open.set(customerId, touch(next(slipOf(customerId)), dayOf(new Date())));
  save();
  tell();
}

export const useSlip = (customerId: string): Slip =>
  useSyncExternalStore(subscribe, () => slipOf(customerId));

export const dropSlip = (customerId: string): void => {
  open.delete(customerId);
  save();
  tell();
};

/** After a restore no half-counted slip fits the book any more. */
export const dropAllSlips = (): void => {
  open.clear();
  save();
  tell();
};

/**
 * Brings back the slips saved before the app was closed, as far as they still fit the book and are recent. Call it
 * once the book has loaded; nothing is restored from a book that could not be read.
 */
export function restoreSlips(book: Book, today: Day): void {
  open.clear();
  for (const [customerId, slip] of decodeSlips(readSlipsText(), book, today))
    open.set(customerId, slip);
  tell();
}
