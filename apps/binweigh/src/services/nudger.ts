/** Holds at most one local notification that matches the ledger as it is now. */
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import Storage from 'expo-sqlite/kv-store';
import {
  EMPTY_MEMORY,
  planNudge,
  remember,
  settle,
  visit,
  type Nudge,
  type NudgeMemory,
} from '../domain/nudges.ts';
import type { Ledger } from '../domain/types.ts';
import { parseMemory } from '../domain/nudgeMemory.ts';

const NAME = 'binweigh-nudge';
const CHANNEL = 'kitchen-notes';
const MEMORY_KEY = 'binweigh-nudges-v1';
const ANSWER_KEY = 'binweigh-nudge-answer-v1';

// With the app open there is nothing to nudge about.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: false,
    shouldShowList: false,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const readMemory = (): NudgeMemory => parseMemory(Storage.getItemSync(MEMORY_KEY)) ?? EMPTY_MEMORY;
const writeMemory = (memory: NudgeMemory): void =>
  Storage.setItemSync(MEMORY_KEY, JSON.stringify(memory));

/** False until the user has answered our own one-line question. */
export const nudgeAnswered = (): boolean => Storage.getItemSync(ANSWER_KEY) !== null;
export const noteAnswer = (): void => Storage.setItemSync(ANSWER_KEY, 'answered');
export const forgetNudges = async (): Promise<void> => {
  Storage.removeItemSync(MEMORY_KEY);
  Storage.removeItemSync(ANSWER_KEY);
  await Notifications.cancelScheduledNotificationAsync(NAME);
};

export const phoneAllows = async (): Promise<boolean> =>
  (await Notifications.getPermissionsAsync()).granted;

/** Shows the system question. Call only after the user said yes to ours. */
export async function requestPermission(): Promise<boolean> {
  if (Platform.OS === 'android')
    await Notifications.setNotificationChannelAsync(CHANNEL, {
      name: 'Kitchen notes',
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  return (await phoneAllows()) || (await Notifications.requestPermissionsAsync()).granted;
}

async function schedule(nudge: Nudge): Promise<void> {
  await Notifications.scheduleNotificationAsync({
    identifier: NAME,
    content: { title: 'Binweigh', body: nudge.line },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: new Date(nudge.at),
      channelId: CHANNEL,
    },
  });
}

async function match(ledger: Ledger): Promise<void> {
  const now = new Date();
  const memory = settle(readMemory(), now.getTime());
  const allowed = ledger.settings.reminders && (await phoneAllows());
  const nudge = allowed ? planNudge({ ledger, memory, now }) : null;
  if (nudge) await schedule(nudge);
  else await Notifications.cancelScheduledNotificationAsync(NAME);
  writeMemory(remember(memory, nudge));
}

let running: Promise<void> = Promise.resolve();

/** Call after any change. Runs one after another so the latest ledger wins. */
export function replan(ledger: Ledger): void {
  // A lost reminder costs nothing the user entered, and the next change plans again.
  running = running.then(() => match(ledger)).catch(() => undefined);
}

/** The app is in front. */
export function noteVisit(ledger: Ledger): void {
  try {
    writeMemory(visit(readMemory(), Date.now()));
  } catch {
    // Only the reminder history is affected.
  }
  replan(ledger);
}
