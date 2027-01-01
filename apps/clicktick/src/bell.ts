import { Platform } from 'react-native';
import Storage from 'expo-sqlite/kv-store';
import * as Notifications from 'expo-notifications';
import { EMPTY_MEMORY, arrive, parseMemory, planNudges, touched, type Memory, type Nudge } from './core/nudge';
import { num } from './i18n';
import { nudgeText, weekday } from './i18n/extra';
import { DEMO_ENABLED } from './demo';
import { getApp } from './store';

const KEY = 'clicktick.nudges.v1';
const CHANNEL = 'nudges';

// With the app open the counters say everything a nudge could say.
Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: false, shouldShowList: false, shouldPlaySound: false, shouldSetBadge: false }),
});

let memory: Memory = EMPTY_MEMORY;
let loaded = false;
const listeners = new Set<() => void>();

function keep(next: Memory): void {
  if (next === memory) return;
  memory = next;
  for (const l of listeners) l();
  if (!DEMO_ENABLED) void Storage.setItem(KEY, JSON.stringify(next)).catch(() => undefined);
}

export function getMemory(): Memory {
  return memory;
}
export function subscribeMemory(l: () => void): () => void {
  listeners.add(l);
  return () => { listeners.delete(l); };
}

async function allowed(): Promise<boolean> {
  try {
    return (await Notifications.getPermissionsAsync()).granted;
  } catch {
    return false;
  }
}

/** On iOS a calendar hour stays a wall-clock hour after travel; Android only knows moments. */
function trigger(at: number): Notifications.SchedulableNotificationTriggerInput {
  const d = new Date(at);
  if (Platform.OS === 'ios') {
    return { type: Notifications.SchedulableTriggerInputTypes.CALENDAR, year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate(), hour: d.getHours(), minute: 0, repeats: false };
  }
  return { type: Notifications.SchedulableTriggerInputTypes.DATE, date: d, channelId: CHANNEL };
}

async function plan(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();
  const app = getApp();
  const can = memory.answer === 'yes' && (await allowed());
  const nudges: Nudge[] = can
    ? planNudges({ state: app, prefs: app.prefs, memory, now: Date.now(), lines: nudgeText.lines, say: { num, weekday } })
    : [];
  // Written down first: a nudge remembered and never shown is safer than one shown and not counted.
  keep({ ...memory, planned: nudges.map(({ kind, line, at }) => ({ kind, line, at })) });
  for (const n of nudges) {
    await Notifications.scheduleNotificationAsync({ content: { title: n.title, body: n.body, data: { counter: n.about } }, trigger: trigger(n.at) });
  }
}

let chain: Promise<void> = Promise.resolve();
let waiting = false;
/** Plans again, one run at a time; a burst of changes leads to one new plan. Nudges never block counting. */
export function replan(): void {
  if (DEMO_ENABLED || !loaded || waiting) return;
  waiting = true;
  chain = chain.then(() => { waiting = false; return plan(); }).catch(() => undefined);
}

/** The app came to the front (or started). */
export async function visited(): Promise<void> {
  if (DEMO_ENABLED) return;
  if (!loaded) {
    memory = parseMemory(await Storage.getItem(KEY).catch(() => null));
    loaded = true;
    for (const l of listeners) l();
  }
  keep(arrive(memory, Date.now()));
  Notifications.dismissAllNotificationsAsync().catch(() => undefined);
  replan();
}

export function settingsTouched(): void {
  keep(touched(memory));
  replan();
}

export function declineNudges(): void {
  keep({ ...memory, answer: 'no' });
  replan();
}

/** The user said yes in the app; only now does the phone ask its own question. */
export async function acceptNudges(): Promise<boolean> {
  let granted = false;
  try {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync(CHANNEL, { name: 'Clicktick', importance: Notifications.AndroidImportance.DEFAULT });
    }
    granted = (await allowed()) || (await Notifications.requestPermissionsAsync()).granted;
  } catch {
    granted = false;
  }
  keep({ ...touched(memory), answer: 'yes' });
  replan();
  return granted;
}
