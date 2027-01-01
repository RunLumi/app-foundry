/** Every user-facing string in Furrowlot. Each locale file implements all of it, so a missing string is a type error.
 *  Functions take numbers and already-formatted values (weights, lengths, dates, names, lot codes) and return the
 *  whole phrase, so each language owns its own word order and plural forms. Button labels have at most 3 words.
 *  Unit symbols (kg, lb, m, ft), lot codes and CSV column headers are not translated. */
import type { OutletKind } from '../domain/types.ts';

/** The four short lists: beds, crops, containers and destinations ("outlet"). */
export type ItemKind = 'bed' | 'crop' | 'container' | 'outlet';

export interface ItemStrings {
  editTitle: string; // header: "Edit bed"
  newTitle: string; // header: "New bed"
  deleteLabel: string; // icon button, spoken: "Delete bed"
  saveSpoken: string; // spoken on the Save button: "Save bed"
  placeholder: string; // example name in the empty field: "North 3"
  noId: string; // error: "This bed has no id."
  needName: string; // error: "Give the bed a name."
  nameTaken: (name: string) => string; // error: "There is already a bed called North 3."
  tooMany: (max: number) => string; // error: "That is the most beds Furrowlot keeps (300)."
  gone: string; // error: "That bed is no longer in the records."
}

/** The part of a backup file that is wrong, shown inside `backupUnusable`. Short noun phrases. */
export interface BackupParts {
  'not a backup': string;
  'made by another app': string;
  'made by a newer version': string;
  contents: string;
  time: string;
  day: string;
  bed: string;
  'bed id': string;
  'bed name': string;
  'bed retired': string;
  'bed length': string;
  crop: string;
  'crop id': string;
  'crop name': string;
  'crop retired': string;
  'crop code': string;
  container: string;
  'container id': string;
  'container name': string;
  'container retired': string;
  'container weight': string;
  destination: string;
  'destination id': string;
  'destination name': string;
  'destination retired': string;
  'destination kind': string;
  crate: string;
  'crate id': string;
  'crate crop': string;
  'crate bed': string;
  'crate container': string;
  'crate bed length': string;
  'scale weight': string;
  'container count': string;
  'net weight': string;
  'sent entry': string;
  'sent id': string;
  'sent crop': string;
  'sent destination': string;
  'sent weight': string;
  beds: string;
  crops: string;
  containers: string;
  destinations: string;
  crates: string;
  'sent entries': string;
  'repeated bed': string;
  'repeated crop': string;
  'repeated container': string;
  'repeated destination': string;
  'repeated crate': string;
  'repeated sent entry': string;
  'repeated crop code': string;
  'crate without its bed': string;
  'crate without its crop': string;
  'crate without its container': string;
  'sent entry without its destination': string;
  'sent entry without its lot': string;
  'more sent than harvested': string;
}

export interface Strings {
  // Shared
  cancel: string; // alert button
  delete: string; // alert button; also the keypad's delete key (spoken)
  save: string; // button
  done: string; // button
  send: string; // button and screen title "Send"
  tryAgain: string; // alert body: "Try again."
  didNotWork: string; // alert title: "That did not work"
  notSavedTitle: string; // alert title: "Not saved"
  freeStorage: string; // alert body: the device refused the write
  blockedBody: string; // alert body: saved log unreadable
  unknownCrop: string; // stands in for a crop name
  unknownBed: string; // stands in for a bed name
  unknown: string; // stands in for a destination name
  noCrop: string; // in the folded crate summary: "No crop"
  noBed: string; // "No bed"
  loose: string; // tag: weighed without a container (1 word)
  today: string; // day word, tab label and screen title
  yesterday: string; // day word
  field: string; // tab label and screen title
  season: string; // tab label and name of the season picker
  allSent: string; // status mark: "All sent"
  lotSpoken: (spelled: string) => string; // "Lot C A R - 0 7 1 5"
  showsCodeLarge: string; // accessibility hint
  weighCrate: string; // button (max 3 words)
  leftWeight: (weight: string) => string; // status mark: "3.2 kg left"
  notSentWeight: (weight: string) => string; // "3.2 kg not sent"

  /** Kinds of destination (labels on tags, 1–2 words). */
  kinds: Record<OutletKind, string>;

  // Screen titles (header)
  titleWeigh: string;
  titleLot: string;
  titleAllLots: string;
  titleBed: string;
  titleFarmSetup: string; // also the icon button on Today, spoken
  titleSettings: string; // also the icon button on Today and the icon of the same name
  titleCrateTag: string;

  // Today
  findLot: string; // icon button, spoken
  logUnreadableTitle: string;
  logUnreadableBody: string;
  startEmpty: string; // button (max 3 words)
  startEmptyTitle: string; // alert title
  startEmptyBody: string; // "Season" and "Records" are the names of a tab and a section
  weighedTodaySpoken: (weight: string, crates: number, lots: number) => string; // "11.2 kg weighed today, 2 crates, 1 lot"
  netSummary: (crates: number, lots: number) => string; // "net · 2 crates · 1 lot"
  noBedsOrCropsTitle: string;
  noBedsOrCropsHint: string;
  setUp: string; // button (max 3 words)
  setUpSpoken: string;
  todaysLots: string; // column head
  nothingTodayTitle: string;
  nothingTodayHint: string;
  stillToSend: string; // column head

  // Season
  seasonTitle: (year: number) => string; // "Season 2026"
  nothingWeighedTitle: string;
  nothingWeighedHint: string;
  harvestedSpoken: (weight: string, days: number) => string; // "40 kg harvested on 2 days"
  netHarvestDays: (days: number) => string; // "net · 2 harvest days"
  byCrop: string; // column head
  whereItWent: string; // column head
  everythingSent: string; // status mark
  culledShare: (percent: string) => string; // "6.7% culled"
  allLots: string; // button (max 3 words)
  allLotsSpoken: string;

  // Field
  fieldCaption: (weightUnit: string, lengthUnit: string) => string; // "Green is kg per m, against your best bed."
  addBed: string; // button (max 3 words)
  noBedsDrawnTitle: string;
  noBedsDrawnHint: string;
  bedRowPickedSpoken: (name: string, length: string, weight: string, perLength: string) => string;
  bedRowEmptySpoken: (name: string, length: string) => string;
  notPicked: string; // shown on a bed with no harvest
  mostly: (weight: string, crop: string) => string; // "12 kg · mostly Carrots"

  // Weigh
  correctCrate: string; // header
  deleteCrate: string; // icon button, spoken
  deleteCrateTitle: string; // alert title
  leavesLot: (weight: string) => string; // "11.2 kg leaves its lot."
  nextCrateSpoken: (summary: string) => string; // summary is a comma list: crop, bed, container, day
  crop: string; // column head and picker name
  bed: string; // column head and picker name
  addCrop: string; // icon button, spoken
  inColumn: string; // column head above containers: "In"
  container: string; // picker name
  looseSpoken: string; // "Loose, no container"
  containerEachSpoken: (name: string, weight: string) => string; // "Green crate, 1.8 kg each"
  addContainer: string; // icon button, spoken
  fewerContainers: string; // stepper button, spoken
  moreContainers: string; // stepper button, spoken
  containersStepper: string; // stepper name, spoken: "containers"
  harvested: string; // column head
  harvestDay: string; // picker name
  earlier: string; // button (max 2 words)
  earlierSpoken: string;
  later: string; // button (max 2 words)
  laterSpoken: string;
  scaleNothingSpoken: (net: string) => string; // "Scale shows nothing yet. Net 0 kg"
  scaleShowsSpoken: (reading: string, net: string) => string; // "Scale shows 13 kg. Net 11.2 kg"
  scale: string; // label before the reading
  less: (count: number, tare: string) => string; // "less 2 × 1.8 kg"
  nothingToTakeOff: string;
  net: string; // word after the net weight
  tooHeavy: (max: string) => string; // "More than 2,000 kg. Check the decimal point."
  containersTooHeavy: string;
  decimalPoint: string; // keypad key, spoken
  holdToClear: string; // keypad hint
  saveCrate: string; // button (max 3 words)

  // Send
  emptyLotTitle: string;
  emptyLotHint: string;
  deleteEntryTitle: string; // alert title
  goesBack: (weight: string, code: string) => string; // "5 kg goes back to lot CAR-0715."
  correctEntry: string; // header
  sendTitle: (code: string) => string; // header: "Send CAR-0715"
  deleteEntry: string; // icon button, spoken
  goesTo: string; // column head
  noDestinationsTitle: string;
  noDestinationsHint: string;
  addDestination: string; // button (max 3 words)
  destination: string; // picker name
  sendingNothingSpoken: (room: string) => string; // "Sending nothing yet of 11.2 kg left"
  sendingSpoken: (amount: string, room: string) => string; // "Sending 5 kg of 11.2 kg left"
  toSend: (crop: string) => string; // "Carrots to send"
  onlyLeft: (weight: string) => string;
  moreThanAnyLot: string;
  ofLeft: (weight: string) => string; // "of 11.2 kg left"
  allOfIt: string; // button (max 3 words)
  allSpoken: (weight: string) => string; // "All 11.2 kg"

  // Lot
  harvestedToday: (crop: string) => string; // "Carrots · harvested today"
  harvestedYesterday: (crop: string) => string; // "Carrots · harvested yesterday"
  harvestedOn: (crop: string, date: string) => string; // "Carrots · harvested Thu 24 Dec"
  lotTotalsSpoken: (weighed: string, sent: string, left: string) => string;
  fromBeds: (n: number) => string; // column head: "From this bed" (1) / "From these beds"
  bedLength: (length: string) => string; // "30 m bed"
  crateEntries: (n: number) => string; // column head: "2 crate entries"
  containers: (n: number) => string; // "2 containers"
  looseLower: string; // inside a line note: "loose"
  correctCrateSpoken: (bed: string, weight: string) => string;
  wentTo: string; // column head
  nowhereYet: string; // "Send" is the name of the button
  correctEntrySpoken: (destination: string, weight: string) => string;
  sendPartSpoken: (code: string) => string;

  // All lots
  searchLabel: string; // search field, spoken
  searchPlaceholder: string; // examples of a code, a crop and a bed
  sentTo: string; // picker name
  anywhere: string; // tag (1 word)
  anywhereSpoken: string;
  sentToSpoken: (destination: string) => string;
  lotCount: (n: number) => string; // "3 lots"
  noMatchTitle: string;
  noMatchHint: string;
  noLotsTitle: string;
  noLotsHint: string;
  lotTagLeftSpoken: (
    spelled: string,
    crop: string,
    when: string,
    net: string,
    left: string,
  ) => string;
  lotTagSentSpoken: (spelled: string, crop: string, when: string, net: string) => string;

  // Bed
  bedGoneTitle: string;
  bedGoneHint: string;
  editBed: string; // icon button, spoken
  fromLength: (weight: string, length: string) => string; // "12 kg from 30 m"
  nothingPickedTitle: string;
  noCrateIn: (season: number) => string;
  crates: string; // column head: "Crates"
  cratesNewest: (shown: number, total: number) => string; // "Crates, newest 30 of 45"
  openLotSpoken: (crop: string, when: string, weight: string) => string;
  showOlder: string; // button (max 3 words)
  showOlderSpoken: (n: number) => string; // "Show 15 older crates"

  // Farm setup
  beds: string; // section title
  crops: string;
  containersTitle: string;
  destinations: string;
  bedsHint: string;
  cropsHint: string;
  containersHint: string;
  destinationsHint: string;
  codeNote: (code: string) => string; // "Code CAR"
  emptyWeight: (weight: string) => string; // "1.8 kg empty"
  editRowSpoken: (title: string, note: string) => string;
  deletedInRecords: string; // column head
  restore: (name: string) => string; // icon button, spoken
  restoreHint: string;

  // Add / edit form
  item: Record<ItemKind, ItemStrings>;
  deleteNameTitle: (name: string) => string; // "Delete North 3?"
  deleteUsedBody: string;
  deleteUnusedBody: string;
  name: string; // field label
  length: string; // field label
  newLengthNote: string;
  deletedNote: string; // "Farm setup" is a screen title
  codeLabel: string; // field label
  codePlaceholder: string; // example three-letter code, A–Z and digits only
  codeFixedNote: string;
  codeHelp: string;
  emptyWeightLabel: string; // field label
  kind: string; // column head
  kindName: string; // picker name, spoken
  newKindNote: string;

  // Settings
  units: string; // section
  weightUnit: string; // picker name
  kilograms: string;
  pounds: string;
  lengthUnit: string; // picker name
  metres: string;
  feet: string;
  farm: string; // section
  setupLine: string; // row title
  setupLineNote: string;
  notes: string; // section: notifications
  noteUnsent: string; // switch label
  noteBed: string;
  noteWeek: string;
  phoneNotesOff: string;
  openSettings: string; // button (max 3 words)
  openSettingsSpoken: string;
  noteTime: string; // picker name
  notesCadence: string;
  statistics: string; // section
  startOver: string; // section
  deleteEverything: string; // row title
  deleteEverythingNote: string;
  deleteEverythingTitle: string; // alert title
  deleteEverythingBody: string; // "Season" and "Records" are the names of a tab and a section
  deleteEverythingBodyAside: string; // the same, when unreadable data is also on the device
  deleteAll: string; // alert button
  recordsWhere: string;
  about: string; // section
  privacy: string;
  support: string;
  terms: string;
  disclaimer: string;
  notificationsOffTitle: string; // alert title
  notificationsOffBody: string;

  // Records
  records: string; // section
  loadedTitle: string;
  loadedBody: (entries: number, beds: number) => string; // "3 crate entries on 2 beds."
  replaceTitle: string;
  replaceBody: (inCopy: number, onPhone: number) => string; // crate entries
  replace: string; // alert button
  harvestSheet: string; // row title
  harvestSheetNote: (crates: number) => string; // "3 crates · CSV, every season"
  harvestSheetSpoken: (crates: number) => string;
  sentSheet: string;
  sentSheetNote: (entries: number) => string; // "2 entries · CSV, every season"
  sentSheetSpoken: (entries: number) => string;
  keepCopy: string;
  keepCopyNote: string;
  keepCopySpoken: string;
  loadCopy: string;
  loadCopyNote: string;
  loadCopySpoken: string;
  fileGoes: string;
  copyNever: string;
  copyToday: string;
  copyYesterday: string;
  copyDaysAgo: (days: number) => string; // 2 or more

  // Crate just saved
  savedSentence: (net: string, code: string) => string; // announced: "Saved 11.2 kg. Write CAR-0715 on the crate."
  savedToLotSpoken: (net: string, spelled: string) => string;
  savedWriteOnCrate: (net: string) => string; // "Saved 11.2 kg · write on the crate"
  undoCrate: string; // icon button, spoken

  // Notifications
  channelName: string; // Android notification channel: "Farm notes"
  askNotesTitle: string;
  askNotesBody: string;
  notNow: string; // alert button
  allowNotes: string; // alert button
  nudgeUnsentTitle: (code: string) => string;
  nudgeBedTitle: (bed: string) => string;
  nudgeWeekTitle: string;
  /** Six or more lines per trigger, in a dry, exact voice, never cheering. `days` is 4 or more; `usual` is the
   *  number of days between picks (1 means every day). */
  nudgeLines: {
    unsent: readonly ((code: string, left: string) => string)[];
    bed: readonly ((bed: string, days: number, usual: number, last: string) => string)[];
    week: readonly ((total: string, crop: string, cropTotal: string) => string)[];
  };

  // Refused changes (shown as the body of "Not saved")
  ambiguousNumber: string; // "1,000" could be a thousand or one
  needBedLength: string;
  needContainerWeight: string;
  nameTooLong: (max: number) => string;
  codeShape: string;
  codeOfDeletedCrop: (code: string, crop: string) => string;
  codeInUse: (code: string, crop: string) => string;
  anotherCrop: string; // stands in for a crop name in `codeInUse`
  codeStays: (code: string) => string;
  needKind: string;
  lessLeft: string;
  alreadySent: string;
  crateNoId: string;
  needHarvestDay: string;
  needCrop: string;
  needBed: string;
  needScale: string;
  checkContainers: string;
  needContainer: string;
  checkTime: string;
  containersWeighAll: string;
  checkBedLength: string;
  crateAlreadySaved: string;
  logFull: string; // "Season" and "Records" are the names of a tab and a section
  crateGone: string;
  entryNoId: string;
  lotMissing: string;
  needDestination: string;
  needWeight: string;
  alreadySaved: string;
  entryGone: string;

  // Files and backups
  sharingUnavailable: string;
  backupTooLarge: string;
  notABackup: string;
  backupUnusable: (part: string) => string; // part is one of `backupParts`
  backupParts: BackupParts;
}
