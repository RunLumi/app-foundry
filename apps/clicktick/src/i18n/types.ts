import type { ColorId } from '../core/types.ts';

/**
 * Every user-facing string in Clicktick. Each locale file implements all of it, so a missing string is a type error.
 * Numbers reach these functions already formatted (Western digits, the device's grouping). Keep button labels to one
 * to three words. Functions that take a count must pick the right plural form for the language.
 */
export interface Strings {
  /** Colour names for the swatches, spoken only ("Brass", "Red", "Teal", "Blue", "Green", "Plum"). */
  color: Readonly<Record<ColorId, string>>;

  // Counters (home)
  countersTitle: string; // header "Counters"
  addCounter: string; // primary button, 1–3 words: "Add counter"
  defaultName: string; // base of new names; the app appends a number: "Counter" → "Counter 1"
  emptyTitle: string; // "Count anything"
  emptyHint: string; // one line: "People at the door, laps, reps, rows. One tap each."
  openSettings: string; // icon button, spoken: "Settings"
  /** Spoken card: "Laps, 42" or "Laps, 42 of 100" (goal is null when none). Numbers arrive formatted. */
  cardSpoken: (name: string, count: string, goal: string | null) => string;
  openHint: string; // spoken hint on a card: "Opens the counter."
  /** Small line under a card's digits when the goal is set: "Goal 100". */
  goalShort: (goal: string) => string;

  // Counter screen
  back: string; // icon button, spoken: "Back"
  /** Spoken name of the plate (an adjustable control): "Laps, 42 of 100" etc. Reuses cardSpoken on screen. */
  plateHint: (step: string) => string; // "Tap anywhere to add 1. Swipe up or down to change the count."
  minus: (step: string) => string; // spoken icon button: "Take away 1"
  undo: string; // spoken icon button: "Undo last tap"
  edit: string; // spoken icon button: "Edit counter"
  history: string; // spoken icon button and screen title: "History"
  reset: string; // button label, one word: "Reset"
  resetHint: string; // spoken hint and one short caption: "Hold to reset"
  savedToHistory: string; // banner: "Saved to history"
  undoReset: string; // banner button, 1–2 words: "Undo"
  goalReached: string; // status line with a check symbol: "Goal reached"
  /** Session facts row. */
  pace: (perMinute: string) => string; // "12.5 per min"
  lastMinute: (n: string) => string; // "8 in the last minute"
  sinceLast: (clock: string) => string; // "Last tap 0:42 ago"
  sessionTime: (clock: string) => string; // "Session 4:07"
  notStarted: string; // "Tap to start counting"
  atLimit: string; // one line when the count cannot go higher: "This is the highest count."

  // Edit sheet
  editTitle: string; // "Edit counter"
  name: string; // field label "Name"
  step: string; // section "Step"
  /** Segment label for a step size, spoken and shown: "+1", "+5" are shown; spoken: "Step 5". */
  stepSpoken: (n: number) => string;
  goal: string; // section "Goal"
  noGoal: string; // switch label "No goal"
  goalValue: (n: string) => string; // spoken stepper value: "Goal 100"
  lessGoal: string; // spoken stepper button "Lower goal"
  moreGoal: string; // spoken stepper button "Raise goal"
  colorLabel: string; // section "Colour"
  save: string; // "Save"
  cancel: string; // "Cancel"
  deleteCounter: string; // destructive button, 1–2 words: "Delete"
  /** Confirmation title and message. */
  deleteTitle: (name: string) => string; // "Delete Laps?"
  deleteMessage: (count: string, sessions: number) => string; // "Its count of 42 and 3 saved sessions will be gone for good."

  // History
  historyEmptyTitle: string; // "No sessions yet"
  historyEmptyHint: string; // one line: "Reset a counter to save its session here."
  /** Spoken and shown row: date/time arrive formatted by the device. */
  sessionRow: (when: string, count: string, duration: string) => string; // "Jan 1, 10:29 · 42 in 4:07"
  shareCsv: string; // button, 1–2 words: "Share CSV"
  runningNow: string; // label for the running session row: "Now counting"

  // Settings
  settingsTitle: string; // "Settings"
  counting: string; // section "Counting"
  tapClick: string; // switch "Tap click"
  tapClickHint: string; // one line: "A light vibration on every count."
  keepAwake: string; // switch "Keep screen on"
  keepAwakeHint: string; // one line: "While a counter is open."
  data: string; // section "Your data"
  exportAll: string; // button, 1–3 words: "Export all"
  exportHint: string; // one line: "Every session as a CSV file for a spreadsheet."
  about: string; // section "About"
  privacy: string; // "Privacy"
  support: string; // "Support"
  terms: string; // "Terms of Use"
  footer: string; // "No ads, no account. Works offline."
  unreadable: string; // warning line: "Saved data could not be read. It is kept aside and nothing was written over it."
  shareFailed: string; // alert: "The file could not be shared."

  /** CSV column heads and status words. */
  csv: {
    counter: string; started: string; ended: string; count: string; taps: string; perMinute: string;
    status: string; running: string; filed: string;
  };
}
