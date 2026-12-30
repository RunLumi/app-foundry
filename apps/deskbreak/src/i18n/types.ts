/**
 * Every user-facing string in DeskBreak. Each locale file implements all of it, so a missing string is a type error.
 * Functions take numbers or already-formatted values and return the whole phrase, so each language owns its word
 * order and plural forms. Times and weekday names come from Intl, not from these tables.
 *
 * Voice: calm, short, second person, no medical claims. Never promise relief, posture or injury prevention.
 * Visible button labels stay one to three words; the longer meaning goes in the matching `...Spoken` string.
 */

/** The live cues shown during a move. Keys are the English cue in `src/core.ts`; values are what is shown. */
export const CUE_KEYS = [
  'Turn left',
  'Turn right',
  'Tilt left',
  'Tilt right',
  'Reach left',
  'Reach right',
  'Hold',
  'Back to center',
  'Back and down',
  'Release',
  'Rest',
  'Lift',
  'Roll back',
  'Let them drop',
  'Settle',
  'Open wide',
  'Curl loosely',
  'Palms up',
  'Palms down',
  'Look far away',
  'Blink',
  'Circle slowly',
  'Circle back',
  'Lower the arm',
  'Point your toes',
  'Draw them back',
  'Switch feet',
  'Heels up',
  'Lower',
  'Toes up',
] as const;
export type CueKey = (typeof CUE_KEYS)[number];

/** Title and one-paragraph direction for a move, in the order of `moves` in `src/core.ts`. */
export type MoveText = { readonly title: string; readonly detail: string };
type Twelve<T> = readonly [T, T, T, T, T, T, T, T, T, T, T, T];
type Six<T> = readonly [T, T, T, T, T, T];

export interface Strings {
  /** Area names in `areas` order without "All": Neck, Shoulders, Hands, Eyes, Back, Ankles. */
  areas: Six<string>;
  /** The 12 moves, same order as `moves` in core.ts (two per area). */
  moves: Twelve<MoveText>;
  cues: Readonly<Record<CueKey, string>>;

  // Header
  reminders: string; // button "Reminders"
  cancel: string; // button "Cancel"
  home: string; // button "Home"

  // Status and errors
  temporaryMode: string; // "Temporary mode. Saving and reminders are unavailable."
  storageUnavailable: string; // "Changes are temporary. Device storage is unavailable."
  checkNotifications: string; // "Check notification settings."
  remindersBlocked: string; // "Reminders are blocked. Allow notifications in system settings or save with reminders off."
  checkSystemNotifications: string; // "Check system notification settings and try again."
  allowOrTurnOff: string; // "Allow notifications in system settings, or turn reminders off."
  couldNotSchedule: string; // "Reminders could not be scheduled. Try again."
  systemSettings: string; // button "System settings"

  // Next-break line
  updatingSchedule: string; // "Updating schedule…"
  scheduleUnconfirmed: string; // "Schedule unconfirmed"
  remindersOff: string; // "Reminders off"
  nextBreak: (when: string) => string; // "Next break · Tue 10:30"
  noBreaksInWindow: string; // "No breaks in this window"

  // Home
  breakReady: string; // alert "Your next break is ready."
  /** Small caps line, shown upper-cased where the script has case: "0 breaks today", "1 break today". */
  breaksTodayMicro: (n: number) => string;
  takeABreather: string; // title "Take a breather."
  /** "2 × 30 sec": the number of 30-second moves. */
  movesCount: (n: number) => string;
  sec30: string; // duration button "30 sec"
  min1: string; // duration button "1 min"
  min3: string; // duration button "3 min"
  startBreak: string; // main button "Start break"
  startBreakSpoken: string; // "Starts a guided seated break"
  safetyHome: string; // "Use a stable, non-rolling chair. Move gently and stop if you feel pain or dizziness."
  startWith: string; // small caps "Start with"
  rotate: string; // area button "Rotate"
  quietUntil: (when: string) => string; // "Quiet until 14:00"
  meetingComingUp: string; // "Meeting coming up?"
  resumeSchedule: string; // button "Resume schedule"
  pauseMinutes: (m: number) => string; // button "Pause 30m"
  pauseMinutesSpoken: (m: number) => string; // "Pause reminders for 30 minutes"
  doneForToday: string; // button "Done for today"
  setWorkHours: string; // button "Set work hours"
  browseGuides: string; // button "Browse guides"
  browseGuidesSpoken: string; // "Shows all twelve seated moves"
  browserTrial: string; // "Browser trial · Reminders appear only while this page is open and visible."

  // Guides
  seatedGuides: string; // title "Seated guides"
  guidesIntro: string; // "Feet supported. Breathe normally ... Check with your clinician if you have restrictions."
  chooseArea: (area: string) => string; // button "Choose neck" (area as in `areas`)
  chooseAreaSpoken: (area: string) => string; // "Start breaks with neck"

  // Break
  secondsLeft: (n: number) => string; // spoken "12 seconds left in this move"
  sec: string; // small caps under the ring "sec"
  paused: string; // small caps "Paused"
  now: string; // small caps "Now"
  restWhenYouLike: string; // "Rest when you like"
  nextMove: (title: string) => string; // "Next · Open the chest"
  lastMovement: string; // "Last movement"
  resume: string; // button "Resume"
  pause: string; // button "Pause"
  swapMove: string; // button "Swap move"
  endEarly: string; // button "End early"
  stopIfUncomfortable: string; // "Stop if uncomfortable. Rest whenever you like."
  moveOf: (n: number, count: number) => string; // spoken "Move 2 of 6"
  /** Announced to screen readers when a new move starts: "Move 2 of 6: Open the chest". */
  moveAnnouncement: (n: number, count: number, title: string) => string;

  // Done
  breakComplete: string; // title "Break complete."
  breaksTodayCount: (n: number) => string; // word(s) after the big number: "break today" / "breaks today"
  done: string; // button "Done"
  doneSpoken: string; // "Returns to the home screen"

  // Week chart
  lastSevenDays: string; // small caps "Last seven days"
  daysWithABreak: (n: number) => string; // small caps "3 days with a break"
  dayBreaks: (day: string, n: number) => string; // spoken "Monday, 2 breaks"

  // Settings
  yourWorkday: string; // title "Your workday"
  settingsIntroWeb: string; // "Browser trial. Keep this tab visible for in-page reminders."
  settingsIntro: string; // "Quiet local reminders. No calendar access. We ask for notification permission only when you save with reminders on."
  remindersOn: string; // button "Reminders on"
  off: string; // button "Off"
  workDays: string; // small caps "Work days"
  from: (time: string) => string; // "From 09:00"
  until: (time: string) => string; // "Until 17:00"
  later: string; // icon button "Later"
  earlier: string; // icon button "Earlier"
  startLater: string; // spoken "Start one hour later"
  startEarlier: string; // "Start one hour earlier"
  endLater: string; // "End one hour later"
  endEarlier: string; // "End one hour earlier"
  remindEvery: string; // small caps "Remind every · minutes"
  lunchMuted: string; // toggle on "Lunch muted · 12–13"
  muteLunch: string; // toggle off "Mute lunch · 12–13"
  scheduleNote: string; // "First reminder one interval after starting work. The end hour is quiet. Open weekly and after travel to refresh up to 48 upcoming alerts."
  comingUp: string; // "Coming up"
  noUpcoming: string; // "Select a day and allow a longer work window."
  tapsOn: string; // "Gentle taps on"
  tapsOff: string; // "Gentle taps off"
  tapsOnSpoken: string; // "Gentle haptic taps between moves are on"
  tapsOffSpoken: string; // "Gentle haptic taps between moves are off"
  saveSchedule: string; // main button "Save schedule"
  updatingReminders: string; // "Updating reminders…"
  onThisDevice: string; // small caps "On this device"
  storedNote: string; // "Only your settings and the last 500 completion times are saved on this device. No account."
  statsNote: string; // " Anonymous usage statistics (app opens, session length, feature counts) go to our own server and are on until you turn them off below." (starts with a space where the language uses spaces between sentences)
  privacyPolicy: string; // button "Privacy policy"
  privacyPolicySpoken: string; // "Opens the DeskBreak privacy policy in your browser"
  couldNotOpenPrivacy: string; // "Could not open the privacy policy."
  shareHistory: string; // button "Share history"
  shareHistorySpoken: string; // "Shares completion times as CSV text"
  couldNotShare: string; // "Could not share history."
  clearHistory: string; // button "Clear history"
  clearTitle: string; // alert title "Clear break history?"
  clearMessage: (n: number) => string; // alert body "This removes 12 saved break times from this device. Settings stay."
  clearConfirm: string; // destructive alert button "Clear"
  undoClear: string; // button "Undo clear"
  undoClearSpoken: string; // "Puts back the break history you just cleared"
  historyCleared: string; // "History cleared."

  // Notifications (system text)
  channelName: string; // Android channel "Quiet desk breaks"
  notificationTitle: string; // "A moment away from the screen"
  notificationBody: string; // "Ready for a seated break? Open DeskBreak when it suits you."
}
