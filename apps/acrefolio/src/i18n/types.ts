import type { DueStatus, SystemKind, WorkKind } from '../domain/property.ts';

/**
 * Every user-facing string in Acrefolio. Each locale file fills all of it; a missing key is a type error.
 * Comments give the English text. Functions take numbers so each language can choose its own plural forms.
 * System names, contractors and notes come from the owner and are never translated. Arguments typed `string`
 * arrive already formatted for the language (dates "4 Dec 2026", costs "1.250,00").
 * "Acrefolio" and "Acrefolio Pro" are product names: keep them in Latin letters.
 * Acrefolio is a record keeper. No string may give water-safety, health, legal or code-compliance advice, and no
 * string may suggest a service interval.
 */
export interface Strings {
  // Screen titles
  titleSystems: string; // "Systems"
  titleSystem: string; // "System" (system form)
  titleService: string; // "Service" (service form)
  titleSettings: string; // "Settings"

  // Shared words
  save: string; // button "Save"
  saveChanges: string; // spoken "Save changes"
  cancel: string; // alert button "Cancel"
  delete: string; // alert button "Delete"
  close: string; // button "Close"
  back: string; // button "Back"
  backToSystems: string; // spoken "Back to all systems"
  optional: string; // placeholder "Optional"
  notInRecords: string; // "This system is no longer in your records."
  somethingWrong: string; // "Something went wrong."
  discardTitle: string; // alert title "Discard changes?"
  discardBody: string; // "Your edits on this screen have not been saved."
  keepEditing: string; // alert button "Keep editing"
  discard: string; // alert button "Discard"
  dismissMessage: string; // spoken "Dismiss message"

  // Record labels
  systemKind: Record<SystemKind, string>; // Septic, Private well, Propane, Generator, Sump pump, Water softener, Other
  workKind: Record<WorkKind, string>; // Pumped, Inspected, Tested, Repaired, Serviced, Other (what was done, past tense)
  status: Record<DueStatus, string>; // stamp, shown in capitals: Overdue, Due soon, On track, No date

  // Due wording. Numbers are whole days.
  overdueBy: (days: number) => string; // 1 "Overdue by 1 day", 5 "Overdue by 5 days"
  dueToday: string; // "Due today"
  dueTomorrow: string; // "Due tomorrow"
  dueIn: (days: number) => string; // "Due in 12 days" (days is 2 or more)
  noDueDate: string; // "No due date set"

  // Home ("passport")
  parcelKicker: (date: string) => string; // shown in capitals: "Parcel log · 27 Dec 2026"
  homeTitle: string; // "Property systems"
  settings: string; // spoken "Settings"
  addSystem: string; // button "Add system"
  recordsOpenFailed: (detail: string) => string; // "Records could not be opened: {detail}"
  recordsOpenFailedPlain: string; // "Your records could not be opened."
  loadingRecords: string; // spoken "Loading records"
  emptyTitle: string; // "Start with one system."
  emptyBody: string; // "Septic, well, propane or generator. Kept on this device, no account."
  tallySystems: (n: number) => string; // label under a number, shown in capitals: "systems" (n = that number)
  tallyOverdue: (n: number) => string; // label under a number, shown in capitals: "overdue"
  tallySoon: (n: number) => string; // label under a number, shown in capitals, very short: "due ≤30 days"
  tallySystemsSpoken: (n: number) => string; // "3 systems"
  tallyOverdueSpoken: (n: number) => string; // "2 overdue"
  tallySoonSpoken: (n: number) => string; // "2 due within 30 days"
  byDueDate: string; // section "By due date"
  noServiceYet: string; // "No service logged yet"
  lastService: (work: string, date: string) => string; // "Last: pumped 4 Dec 2026" (work is a workKind label)
  freeLimitNote: string; // "Free covers one system. Pro adds more systems, reminders, export and backup."
  cardHint: string; // spoken hint "Opens the service history"

  // System detail
  editSystem: (name: string) => string; // spoken "Edit Back field tank"
  nextDue: string; // label, shown in capitals: "Next due"
  notSet: string; // "Not set"
  planSetByYou: string; // "Date set by you"
  planRepeats: (months: number) => string; // "Repeats every 36 months"
  planNone: string; // "No repeat interval set"
  dueSpoken: (date: string | null, status: string, due: string, plan: string) => string; // "Next due 4 December 2029. On track. Due in 300 days. Repeats every 36 months." (date null → "Next due not set.")
  historyCount: (n: number) => string; // section "Service history · 3"
  noServices: string; // empty state "No services yet."
  logService: string; // button "Log service"
  logServiceSpoken: string; // spoken "Log a service"
  recordedSpend: (amount: string) => string; // "Recorded spend: 1,250.00"
  entrySpoken: (work: string, date: string, contractor: string, cost: string, note: string) => string; // "Pumped on 4 December 2026 by Joe's Septic, cost 425.00. Lid cracked" (contractor, cost and note may be "", then leave out their part)
  editServiceHint: string; // spoken hint "Edit this service"

  // System form
  nameLabel: string; // field "Name or location"
  namePlaceholder: string; // "e.g. Back field septic tank"
  systemType: string; // field "System type"
  repeatLabel: string; // field "Repeat every (months)"
  repeatHelp: string; // "Use your contractor's or manual's schedule. Acrefolio suggests none."
  dueLabel: string; // field "Next due date (optional)"
  dueRule: string; // "A set date applies until you log a service on or after it."
  notesLabel: string; // field "Notes"
  notesPlaceholder: string; // "Tank size, lid location, permit number…"
  deleteSystem: string; // button "Delete system"
  deleteSystemSpoken: string; // spoken "Delete system and its history"
  deleteSystemTitle: (name: string) => string; // alert "Delete Back field tank?"
  deleteSystemWithServices: (n: number) => string; // "This also deletes 3 logged services. This cannot be undone." (n ≥ 1)
  cannotUndo: string; // "This cannot be undone."
  systemSaveFailed: string; // "This system could not be saved."
  systemDeleteFailed: string; // "This system could not be deleted."

  // Service form
  workDate: string; // field "Date of work"
  whatWasDone: string; // field "What was done"
  contractorLabel: string; // field "Contractor"
  useContractor: string; // chip group label and spoken prefix "Use" (as in "Use Joe's Septic")
  costLabel: string; // field "Cost"
  costPlaceholder: (example: string) => string; // "Optional, e.g. 425.00"
  costHelp: string; // "Your own currency, exact to the cent."
  noteLabel: string; // field "Note"
  notePlaceholder: string; // "Invoice number, findings, parts replaced…"
  deleteService: string; // button "Delete service"
  deleteServiceSpoken: string; // spoken "Delete this service"
  deleteServiceTitle: string; // alert "Delete this service?"
  deleteServiceBody: (work: string, date: string) => string; // "Pumped on 4 Dec 2026 will be removed. This cannot be undone."
  chooseWorkDate: string; // "Choose the date the work was done."
  workDateFuture: string; // "The work date can't be in the future."
  serviceSaveFailed: string; // "This service could not be saved."
  serviceDeleteFailed: string; // "This service could not be deleted."
  serviceSaved: (due: string | null) => string; // spoken "Service saved. Next due 4 December 2029." / due null: "Service saved. No next due date set."
  serviceDeleted: (due: string | null) => string; // spoken "Service deleted. Next due 4 December 2029." / "Service deleted. No next due date set."

  // Date field
  chooseDate: string; // "Choose a date"
  dateFieldSpoken: (label: string, date: string | null) => string; // "Date of work: 4 December 2026" / null: "Date of work: not set"
  datePickerHint: string; // spoken hint "Opens a date picker"
  clearField: (label: string) => string; // spoken "Clear Next due date (optional)"

  // Input errors
  errNameRequired: string; // "Name is required."
  errTooLong: (max: number) => string; // "Keep this to 60 characters or fewer."
  errInterval: (max: number) => string; // "Repeat interval must be a whole number from 1 to 240."
  errCostFormat: (a: string, b: string) => string; // "Enter a cost like 350 or 1,250.00." (a, b are examples in the language's style)
  errCostLarge: string; // "That cost is too large."
  errDate: string; // "That date does not exist."

  // Settings
  plan: string; // section "Plan"
  proActive: string; // "Acrefolio Pro is active on this device."
  freePlan: string; // "Free plan: one system, unlimited service history."
  seePro: string; // button "See Pro"
  seeProSpoken: string; // spoken "See Acrefolio Pro"
  restorePurchases: string; // button "Restore purchases"
  reminders: string; // section "Reminders"
  dueReminders: string; // switch "Due-date reminders"
  proOnly: (label: string) => string; // "Export CSV (Pro)"
  remindersOff: string; // "Reminders are off."
  remindersOn: string; // "You will be reminded a week before and on each due date."
  notificationsBlocked: string; // "Notifications are turned off for Acrefolio in system settings."
  yourRecords: string; // section "Your records"
  recordsStay: string; // "Your records stay on this device. Sharing a file is separate."
  statisticsNote: string; // "The switch below controls anonymous usage statistics used to count monthly active installs; records are not included."
  exportCsv: string; // button "Export CSV"
  exported: (n: number) => string; // "Exported 12 services."
  saveBackup: string; // button "Backup"
  saveBackupSpoken: string; // spoken "Save a backup"
  restoreBackup: string; // button "Restore backup"
  restoreBackupSpoken: string; // spoken "Restore from backup"
  deleteAll: string; // button "Delete all"
  deleteAllSpoken: string; // spoken "Delete all records"
  replaceTitle: string; // alert "Replace all records?"
  replaceBody: (holds: string) => string; // "{holds}. Everything currently in Acrefolio will be replaced. This cannot be undone."
  backupHolds: (systems: number, services: number) => string; // "2 systems and 14 services"
  backupHoldsDated: (systems: number, services: number, date: string) => string; // "2 systems and 14 services, saved 4 Dec 2026"
  backUpFirst: string; // alert button "Back up first"
  replace: string; // alert button "Replace"
  restoreCancelled: string; // "Restore cancelled. Nothing was changed."
  backupFirstDone: string; // "Nothing was replaced. Restore again once your backup is saved."
  restored: string; // "Backup restored."
  deleteAllTitle: string; // alert "Delete all records?"
  deleteAllBody: string; // "Every system and service entry on this device will be removed. Files you exported or backed up elsewhere are not affected. This cannot be undone."
  deleteEverything: string; // alert button "Delete everything"
  allDeleted: string; // "All records were deleted from this device."
  about: string; // section "About"
  disclaimer: string; // "A record keeper, not advice on water safety, health or code. Follow your contractor and local authority."
  privacy: string; // button "Privacy"
  support: string; // button "Support"
  version: (v: string) => string; // "Version 1.0.1"

  // Files
  sharingUnavailable: string; // "File sharing is not available on this device."
  exportDialog: string; // share sheet title "Export service history"
  backupDialog: string; // share sheet title "Save Acrefolio backup"

  // Backup errors
  errNotBackup: string; // "This file is not an Acrefolio backup."
  errNewer: string; // "This backup was made by a newer version of Acrefolio."
  errBackupIncomplete: string; // "This backup is incomplete."
  errBackupTooLarge: string; // "This backup is too large."
  errBackupDuplicate: string; // "This backup lists the same record twice."
  errBackupOrphan: string; // "This backup has services for a system it does not include."
  errBackupInvalid: string; // "This backup is damaged and was not restored."

  // Reminders (local notifications)
  reminderChannel: string; // Android channel name "Service due dates"
  reminderToday: (name: string) => string; // title "Back field tank is due today"
  reminderWeek: (name: string) => string; // title "Back field tank is due in a week"
  reminderBody: (kind: string, date: string) => string; // "Septic · due 4 Dec 2026. Log the service in Acrefolio when it's done."

  // Pro
  proKicker: string; // shown in capitals: "Acrefolio Pro" (product name, keep Latin letters)
  proTitleActive: string; // "Pro is active."
  proTitle: string; // "Keep it all on record."
  proReasonSystems: string; // "Free keeps one system. Pro adds the rest."
  perkSystems: string; // "Every system"
  perkSystemsText: string; // "Free covers one."
  perkReminders: string; // "Due-date reminders"
  perkRemindersText: string; // "Local, a week before and on the day."
  perkExport: string; // "CSV export"
  perkExportText: string; // "Full history for a buyer or inspector."
  perkBackup: string; // "Backup & restore"
  perkBackupText: string; // "A file you control."
  proThanks: string; // "Thank you. Everything is unlocked."
  loadingPrices: string; // spoken "Loading prices"
  storeUnreachable: string; // "The store can't be reached right now. Check your connection and try again — your records are safe either way."
  subsUnavailable: string; // "Subscriptions are not available from the store right now. Please try again later — your records are safe either way."
  perYear: (price: string) => string; // button "$19.99 per year" (keep within three words)
  perMonth: (price: string) => string; // button "$2.99 per month" (keep within three words)
  annualHint: string; // spoken hint "Starts an annual subscription through your store account"
  monthlyHint: string; // spoken hint "Starts a monthly subscription through your store account"
  waitingStore: string; // spoken "Waiting for the store"
  legal: (account: string) => string; // "Subscriptions renew automatically at the price shown until cancelled at least 24 hours before the end of the current period. Payment is charged to your {account}. Manage or cancel any time in your store settings. Your records stay on this device whether or not you subscribe."
  appleAccount: string; // Apple's official name in this language: "Apple Account"
  googleAccount: string; // "Google Play account"
  manageSub: string; // link "Manage subscription"
  terms: string; // link "Terms of use"
}
