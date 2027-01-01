import type { ParseError } from '../core/dice.ts';
import type { Lines } from '../core/nudge.ts';

/**
 * Every user-facing string in Rollstone, for one language. Each locale file implements all of it, so a missing string
 * is a type error. Numbers reach these functions already formatted (Western digits, the device's grouping) unless the
 * parameter is typed `number`; then the function picks the plural form. Dice notation ("2d6", "d20", "kh1") is never
 * translated: it is the same at every table. Keep button labels to one to three words.
 */
export interface Strings {
  // Tray (home)
  trayTitle: string; // header "Dice"
  roll: string; // the primary button, one word: "Roll"
  rollSpoken: (dice: string) => string; // spoken on the Roll button: "Roll 2d6 + 3"
  /** Spoken name of a die chip with how many are in the tray: "d6, 2 in the tray" / "d20, none in the tray". */
  chipSpoken: (die: string, count: number) => string;
  chipHint: string; // spoken hint on a chip: "Adds one. Use the actions to take one away."
  takeOne: (die: string) => string; // spoken action and icon button: "Take away one d6"
  modifier: string; // label beside the +/- stepper: "Bonus"
  lessModifier: string; // spoken stepper button: "Lower bonus"
  moreModifier: string; // spoken stepper button: "Raise bonus"
  modeNormal: string; // segment: "Normal"
  modeAdvantage: string; // segment: "Advantage"
  modeDisadvantage: string; // segment: "Disadvantage"
  clearTray: string; // spoken icon button: "Empty the tray"
  typeDice: string; // spoken icon button that opens the notation sheet: "Type dice"
  emptyTray: string; // one line under the total when the tray is empty: "Tap a die to put it in the tray"
  /** Under the formula: "Range 5–15 · average 10". `mean` is null when there is no average to show. */
  rangeLine: (min: string, max: string, mean: string | null) => string;
  /** Spoken result: "Total 17. 4d6 keep highest 3 plus 2." plus the natural word when any. */
  resultSpoken: (total: string, dice: string) => string;
  /** Spoken per die: "6", "1, dropped". */
  faceSpoken: (face: string, kept: boolean) => string;
  dropped: string; // small tag under a dropped die: "dropped"
  crit: string; // status word with a star symbol: "Natural 20"
  fumble: string; // status word with a warning symbol: "Natural 1"
  lastRollHint: string; // placeholder where the total goes before any roll: "Ready"

  // Saved rolls
  saved: string; // section header "Saved rolls"
  saveTray: string; // button, 1–3 words: "Save roll"
  savedEmpty: string; // one line when there are none: "Save a roll you make often, like a sword hit."
  /** Spoken name of a saved roll chip: "Fireball, 8d6. Rolls now." */
  presetSpoken: (name: string, dice: string) => string;
  presetHint: string; // spoken hint: "Double tap to roll. Actions to edit."
  editPreset: string; // spoken action / icon button / sheet title: "Edit saved roll"
  newPreset: string; // sheet title: "Save roll"

  // Notation / preset sheet
  name: string; // field label "Name"
  namePlaceholder: string; // "Sword hit"
  dice: string; // field label "Dice"
  dicePlaceholder: string; // "1d8+3"
  useDice: string; // button in the type sheet, 1–3 words: "Use dice"
  /** One short line per notation problem, shown under the field in the warning colour. */
  parseError: Readonly<Record<ParseError, string>>;
  notationHelp: string; // one line: "Like 2d6+3, d20, 4d6kh3 (keep highest 3), 2d20kl1."
  save: string; // "Save"
  cancel: string; // "Cancel"
  deletePreset: string; // destructive button, one word: "Delete"
  deleteTitle: (name: string) => string; // "Delete Fireball?"
  deleteMessage: string; // "The saved roll goes. Past rolls stay in history."
  full: string; // alert when 100 saved rolls exist: "You have 100 saved rolls. Delete one to save another."

  // History
  history: string; // spoken icon button and screen title: "History"
  historyEmptyTitle: string; // "No rolls yet"
  historyEmptyHint: string; // one line: "Every roll lands here, newest first."
  /** Spoken row: "8:15 PM. Fireball, 8d6. Total 31." `name` is null for an unnamed roll. */
  rollRow: (when: string, name: string | null, dice: string, total: string) => string;
  shareCsv: string; // button, 1–2 words: "Share CSV"
  clearHistory: string; // destructive button, 1–2 words: "Clear"
  clearTitle: (rolls: number) => string; // "Clear 42 rolls?" (plural form)
  clearMessage: string; // "History is emptied. Saved rolls stay."
  rollAgain: string; // spoken row action: "Roll this again"

  // Settings
  settingsTitle: string; // "Settings"
  openSettings: string; // spoken icon button: "Settings"
  rolling: string; // section "Rolling"
  haptics: string; // switch "Roll click"
  hapticsHint: string; // one line: "A short vibration when the dice land."
  data: string; // section "Your data"
  exportAll: string; // button, 1–3 words: "Export all"
  exportHint: string; // one line: "Every roll as a CSV file for a spreadsheet."
  backup: string; // button "Back up"
  backupHint: string; // one line: "Saved rolls and history in one file you keep."
  restore: string; // button "Restore"
  restoreHint: string; // one line: "Replace what is here with a backup file."
  restoreTitle: (presets: number, rolls: number) => string; // "Restore 4 saved rolls and 120 rolls?" (plural forms)
  restoreMessage: string; // "Everything in the app now is replaced. A copy of it is kept on the phone."
  restoreConfirm: string; // destructive button, 1–2 words: "Replace"
  restoreBad: string; // alert: "This file is not a Rollstone backup, or it is damaged. Nothing was changed."
  restoreDone: string; // alert: "Backup restored."
  backupNever: string; // status line: "No backup file yet"
  backupAge: (days: number) => string; // 0 "Backup file made today", 1 "… yesterday", n "… 3 days ago" (plural)
  about: string; // section "About"
  privacy: string; // "Privacy"
  support: string; // "Support"
  terms: string; // "Terms of Use"
  footer: string; // "Fair dice from your phone's secure random source. No ads, no account."
  unreadable: string; // warning: "Saved data could not be read. It is kept aside and nothing was written over it."
  shareFailed: string; // alert: "The file could not be shared."
  back: string; // spoken icon button: "Back"

  /** CSV column heads. */
  csv: { time: string; name: string; dice: string; faces: string; total: string };

  // Nudges
  offerTitle: string; // card after the fifth roll: "A nudge before game night?"
  offerBody: string; // one line: "Only about your own rolls, every few days at most. Off in Settings."
  offerYes: string; // button, 1–3 words: "Nudge me"
  offerNo: string; // button, 1–3 words: "Not now"
  nudgesSection: string; // Settings section: "Nudges"
  turnOn: string; // button when nudges are off: "Turn on"
  kind: { rhythm: string; recap: string; preset: string }; // switches: "Game night", "Last session", "Unrolled saves"
  kindHint: { rhythm: string; recap: string; preset: string }; // one line each
  hour: string; // "Time of day"
  hours: { 9: string; 13: string; 18: string }; // "Morning", "Midday", "Evening"
  /**
   * Notification lines, at least six per kind, written in the app's voice (dry, warm, a little table-side wit), never
   * word for word from English. Placeholders stay exactly:
   *   rhythm: {day} today's weekday ("Friday"), {count} how many recent weeks they rolled on it
   *   recap:  {day} weekday of the last sitting, {crits} natural 20s in it, {rolls} rolls in it, {best} best total
   *   preset: {name} the saved roll's name, {dice} its dice ("8d6")
   */
  lines: Lines;
}
