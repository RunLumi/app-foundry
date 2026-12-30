import type { CareKind, EventKind, FeedOutcome, FeedStatus, Sex, ShedKind } from '../domain/roster.ts';

/**
 * Every user-facing string in ScaleRota. Each locale file fills all of it; a missing key is a type error.
 * Comments give the English text. Functions take numbers so each language can choose its own plural forms.
 * Animal names, species, morphs, food items, enclosure labels and notes come from the keeper and are never
 * translated. Number arguments typed `string` arrive already formatted for the language ("1.250 g").
 * "ScaleRota" and "ScaleRota Pro" are product names: keep them in Latin letters.
 * ScaleRota describes what the keeper logged. No string may give veterinary, health or husbandry advice.
 */
export interface Strings {
  // Screen titles
  titleAnimal: string; // "Animal"
  titleLogEntry: string; // "Log entry"
  titleSettings: string; // "Settings"

  // Shared words
  save: string; // button "Save"
  saveChanges: string; // spoken "Save changes"
  cancel: string; // alert button "Cancel"
  delete: string; // alert button "Delete"
  close: string; // button "Close"
  back: string; // button "Back"
  backToRoster: string; // spoken "Back to the roster"
  undo: string; // button "Undo" (also shown in capitals on the undo bar)
  optional: string; // placeholder "Optional"
  notInRecords: string; // "This animal is no longer in your records."
  somethingWrong: string; // "Something went wrong."

  // Record labels
  sex: Record<Sex, string>; // Unknown, Female, Male
  eventKind: Record<EventKind, string>; // Feeding, Shed, Weight, Enclosure care, Note
  outcome: Record<FeedOutcome, string>; // Eaten, Refused, Regurgitated
  shedKind: Record<ShedKind, string>; // Complete, Partial, Stuck shed noted
  careKind: Record<CareKind, string>; // Spot clean, Full clean, Substrate change, Water change, Bulb / UVB change, Other
  feedWord: Record<FeedStatus, string>; // status tag, shown in capitals: Past feeding day, Feeding day, On rota, No feed logged, No interval
  logKind: Record<EventKind, string>; // form button: Log feeding, Log shed, Log weight, Log care, Log note (max three words)

  // Units and amounts (n arrives formatted)
  grams: (n: string) => string; // "1,250 g"
  cm: (n: string) => string; // "92.5 cm"
  feedItems: (count: number, item: string) => string; // "2 × Small rat"
  feedCount: (count: number) => string; // "3 items" (count is 2 or more)

  // Relative days. `d` = days from the date to today: 0 today, 1 yesterday, 3 "3 days ago", -1 tomorrow, -3 "in 3 days"
  relDays: (d: number) => string; // lower case where the language has case: "today", "3 days ago"

  // Roster (home)
  quick: { fed: string; refused: string; shed: string; weigh: string }; // tile buttons, shown in capitals: Fed, Refused, Shed, Weigh (one word each where possible)
  logFedSpoken: (name: string) => string; // "Log fed today for Mango"
  logRefusedSpoken: (name: string) => string; // "Log refused today for Mango"
  logShedSpoken: (name: string) => string; // "Log shed today for Mango"
  logWeightSpoken: (name: string) => string; // "Log a weight for Mango"
  fedLogged: (name: string) => string; // undo bar "Fed logged for Mango"
  refusedLogged: (name: string) => string; // undo bar "Refusal logged for Mango"
  shedLogged: (name: string) => string; // undo bar "Shed logged for Mango"
  entrySaveFailed: string; // "That entry could not be saved."
  entryRemoveFailed: string; // "That entry could not be removed."
  refusedLast: (n: number) => string; // 1 "Refused the last offer", 3 "Refused the last 3 offers"
  lastShedWhen: (when: string) => string; // "Last shed 4 Dec · 10 days ago"
  lastWeightIs: (weight: string) => string; // "Last weight 1,250 g"
  animalsCount: (n: number) => string; // "3 animals"
  feedingToday: (n: number) => string; // "2 feeding days today" (n animals have their feeding day today)
  pastFeeding: (n: number) => string; // "1 past feeding day"
  settings: string; // button "Settings"
  addAnimal: string; // button "Add animal"
  rosterKicker: (date: string) => string; // "Roster · 27 Dec"
  yourAnimals: string; // title "Your animals"
  recordsOpenFailed: (detail: string) => string; // "Records could not be opened: {detail}"
  loadingRecords: string; // spoken "Loading records"
  emptyTitle: string; // "Label your first enclosure."
  emptyBody: string; // "Tap Fed, Refused, Shed or Weigh on a tile. On this device, no account."
  noEnclosure: string; // "No enclosure label"
  mealFigure: (d: number) => string; // big number on the tile "6d" (keep very short)
  noMealCaption: string; // under "—": "no meal logged"
  sinceMealCaption: string; // under "6d": "since last meal"
  aboutNumbers: string; // section "About these numbers"
  aboutNumbersBody: string; // "Feeding days come only from your own intervals. ScaleRota doesn't assess health; if you're worried, contact a reptile vet."
  freeLimitNote: string; // "Free covers one animal. Pro adds more animals, reminders, export and backup."
  tileHint: string; // spoken "Opens the care log. Actions log fed, refused, shed or weight."

  // Descriptions of the log
  sinceMeal: (d: number | null) => string; // null "No meal logged", negative "Last meal dated in the future", 0 "Ate today", 6 "6 days since last meal"
  feedOverdue: (n: number) => string; // "Feeding day was 2 days ago"
  feedToday: string; // "Feeding day today"
  feedTomorrow: string; // "Next feeding tomorrow"
  feedIn: (n: number) => string; // "Next feeding in 4 days" (n ≥ 2)
  feedUnlogged: string; // "Log a feeding to start your interval"
  feedNoInterval: string; // "No feeding interval set"
  noWeight: string; // "No weight logged"
  weightOn: (weight: string, date: string) => string; // "1,250 g on 4 Dec"
  weightSame: (weight: string) => string; // "80 g · same as previous"
  weightChange: (weight: string, change: string, date: string) => string; // "1,250 g · +50 g (+4.2%) since 1 Oct" (change already signed)
  chartSpoken: (n: number, min: string, max: string, latest: string) => string; // "Weight, 6 weigh-ins from 1,180 g to 1,250 g, latest 1,250 g"
  chartSameSpoken: (n: number, weight: string) => string; // "Weight, 3 weigh-ins, all 1,250 g"
  chartMin: (weight: string) => string; // "min 1,180 g"
  chartMax: (weight: string) => string; // "max 1,250 g"

  // Animal page
  sinceDate: (date: string) => string; // "since 4 Mar 2024" (hatched or acquired)
  everyDays: (n: number) => string; // "Every 7 days (your setting)"
  setIntervalHint: string; // "Set an interval to see feeding days"
  editName: (name: string) => string; // spoken "Edit Mango"
  careLog: string; // "Care log"
  careLogCount: (n: number) => string; // section "Care log · 14"
  statLastMeal: string; // "Last meal"
  eatenWhen: (when: string) => string; // "Eaten 4 Dec · 10 days ago"
  noEatenFeeding: string; // "No eaten feeding logged"
  statNextFeeding: string; // "Next feeding"
  statRefusals: string; // "Refusals in a row"
  none: string; // "None"
  fromLatestFeeding: string; // "From the latest feeding entry"
  statSheds: string; // "Sheds"
  lastShedOn: (date: string) => string; // "Last 4 Dec"
  noShed: string; // "No shed logged"
  shedGaps: (list: string) => string; // "Days between recent sheds: 31 · 28"
  shedGapsHint: string; // "Gaps show after two sheds"
  statWeight: string; // "Weight"
  lastWeighIns: (n: number) => string; // "Last 6 weigh-ins"
  latestVsPrevious: string; // "Latest vs the one before"
  notHealth: string; // "Describes what you logged, not health. If you're worried, contact a reptile vet."
  filterCareLog: string; // spoken "Filter care log"
  all: string; // chip "All"
  showAll: (n: number) => string; // spoken "Show all entries, 14"
  showKind: (kind: string, n: number) => string; // spoken "Show Feeding entries, 9" (kind is an eventKind label)
  nothingLogged: string; // "Nothing logged yet."
  logEntry: string; // button "Log entry"
  logEntrySpoken: string; // "Log an entry"
  entrySpoken: (kind: string, when: string, detail: string) => string; // "Feeding on 4 Dec · 10 days ago: Eaten · 1 × Small rat"
  editEntryHint: string; // spoken "Edit this entry"

  // Animal form
  errInterval: (max: number) => string; // "Feeding interval must be a whole number of days from 1 to 365."
  animalSaveFailed: string; // "This animal could not be saved."
  animalDeleteFailed: string; // "This animal could not be deleted."
  deleteAnimalTitle: (name: string) => string; // "Delete Mango?"
  deleteAnimalBody: (entries: number) => string; // 0 "This cannot be undone." 3 "This also deletes 3 log entries. This cannot be undone."
  addToRoster: string; // spoken "Add to roster"
  name: string; // "Name"
  namePh: string; // "e.g. Mango"
  species: string; // "Species"
  speciesPh: string; // "Optional, e.g. Ball python"
  morph: string; // "Morph" (colour/pattern variety)
  sexLabel: string; // "Sex"
  sinceField: string; // "Hatched or acquired (optional)"
  enclosure: string; // "Enclosure label"
  enclosurePh: string; // "Optional, e.g. Rack A · Tub 3"
  enclosureHelp: string; // "Shown on the tile's label strip."
  interval: string; // "Feeding interval (days)"
  intervalHelp: string; // "Your own schedule, counted from the last feeding. Never suggested."
  notes: string; // "Notes"
  notesPh: string; // "Anything you want on the record"
  deleteAnimal: string; // button "Delete animal"
  deleteAnimalSpoken: string; // "Delete animal and its log"
  deleteAnimalHint: string; // "Removes the whole care log from this device"

  // Entry form
  chooseEntryDate: string; // "Choose the date of this entry."
  errGramsRequired: string; // "Enter the weight in whole grams."
  entryDeleteFailed: string; // "This entry could not be deleted."
  deleteEntryTitle: string; // "Delete this entry?"
  deleteEntryBody: (kind: string, date: string, detail: string) => string; // "Feeding on 4 Dec (Eaten · 1 × Small rat) will be removed. This cannot be undone."
  entryType: string; // "Entry type"
  date: string; // "Date"
  foodItem: string; // "Food item"
  foodItemPh: string; // "Optional, e.g. Small rat"
  howMany: string; // "How many"
  outcomeLabel: string; // "Outcome"
  weightGrams: string; // "Weight (grams)"
  weightPh: (example: string) => string; // "e.g. 1250"
  weightHelp: string; // "Whole grams only."
  lengthCm: string; // "Length (cm)"
  lengthPh: (example: string) => string; // "Optional, e.g. 92.5"
  lengthHelp: string; // "Up to one decimal place."
  note: string; // "Note"
  noteRequired: string; // "Note (required)"
  notePh: string; // "What do you want to remember?"
  deleteEntry: string; // button "Delete entry"
  deleteEntrySpoken: string; // "Delete this entry"

  // Input errors
  errNameRequired: string; // "Give the animal a name."
  errTooLong: (max: number) => string; // "Keep this under 61 characters." (max is the first length NOT allowed)
  errNoteRequired: string; // "Write a note for this entry."
  errGramsFormat: (example: string) => string; // "Enter weight in whole grams, like 1,250."
  errGramsMin: string; // "Weight must be at least 1 g."
  errTooLarge: string; // "That number is too large."
  errLengthFormat: (example: string) => string; // "Enter length in cm with up to one decimal, like 92.5."
  errLengthMin: string; // "Length must be more than 0 cm."
  errCount: (max: number) => string; // "Count must be a whole number from 1 to 99."
  errDate: string; // "Choose a valid date."

  // Date field and messages (components)
  dateHint: string; // spoken "Opens a date picker"
  notSet: string; // spoken "not set"
  chooseDate: string; // "Choose date"
  clearField: (label: string) => string; // spoken "Clear Hatched or acquired"
  dismiss: string; // spoken "Dismiss message"
  undoSpoken: (message: string) => string; // "Undo: Fed logged for Mango"
  undoAvailable: (message: string) => string; // announced "Fed logged for Mango. Undo available."

  // Settings
  recoveryUnreadable: string; // "The recovery copy could not be read."
  remindersOff: string; // "Reminders are off."
  remindersOn: string; // "You will get a reminder on each feeding day, for animals with an interval set."
  notificationsBlocked: string; // "Notifications are turned off for ScaleRota in system settings."
  restoreTitle: string; // "Replace all records?"
  backupHas: (animals: number, entries: number) => string; // "This backup has 2 animals and 14 log entries."
  backupMade: (date: string) => string; // "It was made on 4 Dec 2026."
  restoreReplaces: string; // "Everything currently in ScaleRota will be replaced."
  recoveryNote: string; // "A recovery copy of your current records stays on this device until you discard it."
  replace: string; // alert button "Replace"
  restoreCancelled: string; // "Restore cancelled. Nothing was changed."
  restoredUndo: string; // "Backup restored. Undo it from Recovery copy."
  restored: string; // "Backup restored."
  deleteAllTitle: string; // "Delete all records?"
  deleteAllBody: string; // "Every animal and log entry on this device will be removed. A recovery copy stays on this device until you discard it. Files you exported elsewhere are not affected."
  deleteEverything: string; // alert button "Delete everything"
  deletedUndo: string; // "All records were deleted. Undo it from Recovery copy."
  deleted: string; // "All records were deleted from this device."
  putBackTitle: string; // "Put the recovery copy back?"
  putBackBody: string; // "Your current records will be replaced by the recovery copy. This cannot be undone."
  putBack: string; // alert button "Put back"
  putBackDone: string; // "Recovery copy put back."
  discardTitle: string; // "Discard the recovery copy?"
  discardBody: string; // "You will not be able to undo the last restore or delete."
  discard: string; // button "Discard"
  discarded: string; // "Recovery copy discarded."
  recoveryCopy: string; // section "Recovery copy"
  recoveryLine: (animals: number, entries: number, daysAgo: number | null) => string; // "2 animals and 14 log entries, made today." (1 "made yesterday", 5 "made 5 days ago", null "made recently")
  undoRecoverySpoken: string; // "Undo with the recovery copy"
  discardSpoken: string; // "Discard the recovery copy"
  plan: string; // section "Plan"
  proActive: string; // "ScaleRota Pro is active on this device."
  freePlan: string; // "Free plan: one animal."
  seePro: string; // button "See Pro"
  seeProSpoken: string; // "See ScaleRota Pro"
  restorePurchases: string; // button "Restore purchases"
  reminders: string; // section "Reminders"
  feedingReminders: string; // switch "Feeding-day reminders"
  proOnly: (label: string) => string; // "Export CSV (Pro)" — marks a Pro feature for free users
  remindersNote: string; // "Uses each animal's own interval. No schedules suggested."
  yourRecords: string; // section "Your records"
  recordsStay: string; // "Records stay on this device."
  statisticsNote: string; // "Anonymous usage statistics are on until you turn them off here."
  exportCsv: string; // button "Export CSV"
  exported: (n: number) => string; // "Exported 14 log entries."
  saveBackup: string; // button "Save backup"
  saveBackupSpoken: string; // "Save a backup"
  restoreBackup: string; // button "Restore backup"
  restoreBackupSpoken: string; // "Restore from backup"
  deleteAll: string; // button "Delete all"
  deleteAllSpoken: string; // "Delete all records"
  about: string; // section "About"
  aboutBody: string; // "ScaleRota is a record keeper. It gives no veterinary, health or husbandry advice and doesn't interpret refusals, sheds or weight changes. If you're worried about your animal, contact a reptile veterinarian."
  privacy: string; // button "Privacy"
  support: string; // button "Support"
  version: (v: string) => string; // "Version 1.0.2"

  // Files, backups and reminders
  sharingUnavailable: string; // "File sharing is not available on this device."
  exportTitle: string; // share sheet "Export care log"
  backupTitle: string; // share sheet "Save ScaleRota backup"
  fileTooLarge: string; // "That file is too large to be a ScaleRota backup."
  recoveryUnreadableNothing: string; // "The recovery copy could not be read. Nothing was changed."
  errNotBackup: string; // "This file is not a ScaleRota backup."
  errNewer: string; // "This backup was made by a newer version of ScaleRota."
  errUnsupported: string; // "This backup version is not supported."
  errBackupInvalid: string; // "This backup is damaged or incomplete. Nothing was changed."
  errBackupTooLarge: string; // "This backup is too large."
  channelName: string; // Android notification channel "Feeding days"
  remindTitle: (name: string) => string; // "Feeding day: Mango"
  remindBody: (n: number) => string; // "Your 7-day interval since the last feeding entry ends today."

  // ScaleRota Pro (subscription screen)
  proKicker: string; // "ScaleRota Pro"
  proActiveTitle: string; // "Pro is active."
  proTitle: string; // "Room for the whole rack."
  proReasonAnimals: string; // "Free keeps one animal. Pro adds more."
  perks: {
    animals: readonly [string, string]; // ["The whole collection", "Every animal on the roster. Free covers one."]
    reminders: readonly [string, string]; // ["Feeding-day reminders", "A local notification each feeding day, from your own interval. No account."]
    csv: readonly [string, string]; // ["CSV export", "Feeding, shed, weight and care history in any spreadsheet."]
    backup: readonly [string, string]; // ["Backup & restore", "Save a file you control; restore it on a new phone."]
  };
  proThanks: string; // "Thank you. Everything is unlocked on this device."
  loadingPrices: string; // spoken "Loading prices"
  storeUnreachable: string; // "The store can't be reached right now. Check your connection and try again — your records are safe either way."
  subsUnavailable: string; // "Subscriptions are not available from the store right now. Please try again later — your records are safe either way."
  perYear: (price: string) => string; // button "$19.99 per year"
  perMonth: (price: string) => string; // button "$2.99 per month"
  annualHint: string; // spoken "Starts an annual subscription through your store account"
  monthlyHint: string; // spoken "Starts a monthly subscription through your store account"
  waitingStore: string; // spoken "Waiting for the store"
  legal: (account: string) => string; // "Subscriptions renew automatically at the price shown until cancelled at least 24 hours before the end of the current period. Payment is charged to your {account}. Manage or cancel any time in your store settings. Your records stay on this device whether or not you subscribe."
  appleAccount: string; // "Apple Account" (Apple's own name for it in this language)
  googleAccount: string; // "Google Play account"
  manageSub: string; // link "Manage subscription"
  terms: string; // link "Terms of use"
}
