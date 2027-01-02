/**
 * Every user-facing English string in DryTrace. Each language implements all of it, so a missing string is a type error.
 *
 * Plain strings are `string`. A phrase that mixes values and words is a function that returns the whole sentence, so each
 * language owns its word order and plural forms. Numbers are passed as numbers. Dates are `YYYY-MM-DD` text and numbers
 * are formatted by the existing helpers. Text the user typed (job names, rooms, materials, locations, meter modes, unit IDs)
 * is never translated.
 */
import type { PointStatus, Trend } from '../domain/drying';
import type { EquipmentKind } from '../domain/model';

/** Field and record names as the domain writes them. The English name is the key `localizeError` matches on. */
export type FieldName =
  | 'Job' | 'Room' | 'Point' | 'Reading' | 'Equipment' | 'Backup'
  | 'Job name' | 'Address' | 'Category label' | 'Class label' | 'Notes' | 'Room name' | 'Material' | 'Location'
  | 'Meter mode' | 'Dry goal' | 'Original reading' | 'Edit time' | 'Recorded time' | 'Unit ID';

/** Backup collection names, as the backup reader writes them in "Backup has duplicate ...". */
export type BackupCollection = 'jobs' | 'rooms' | 'points' | 'readings' | 'equipment';

/** Screens that say "This ... is no longer in your records." */
export type MissingKind = 'job' | 'room' | 'roomOrPoint' | 'point' | 'jobOrPoint' | 'pointOrReading' | 'jobOrEquipment';

export interface Strings {
  // ───────────── Shared words and record names ─────────────
  /** Status tag words. Upper case in English, shown by StatusTag and spoken on point rows. */
  status: Readonly<Record<PointStatus, string>>;
  /** Trend words inside sentences, e.g. "Trend falling." */
  trend: Readonly<Record<Trend, string>>;
  /** Equipment type names, e.g. "Dehumidifier", "Air mover". */
  equipment: Readonly<Record<EquipmentKind, string>>;
  /** Field and record names used inside validation messages, keyed by the English name. */
  fieldNames: Readonly<Record<FieldName, string>>;
  /** Backup collection names used inside "Backup has duplicate ...". */
  collectionNames: Readonly<Record<BackupCollection, string>>;
  /** Shown in place of a record that was deleted while its screen was open. Full sentence. */
  missing: Readonly<Record<MissingKind, string>>;
  /** Validation and file-reading messages. Matched from the English messages the domain and services throw. */
  errorMessages: ErrorMessages;
  /** Joins full sentences into one line. English: "A. B." (adds the final full stop). */
  joinSentences: (parts: readonly string[]) => string;
  /** Material and location on one line, e.g. "Drywall, North wall". Both are user text. */
  pointWhere: (material: string, location: string) => string;
  /** "Label: value" for a field's spoken state, e.g. "Loss date: not set". */
  fieldValue: (label: string, value: string) => string;
  /** Spoken suggestion chip, e.g. "Category: Clean water". Option text is a stored starter value. */
  chipSpoken: (group: string, option: string) => string;
  /** Close button on the missing-record screen. Visible label, 1 word. */
  close: string;
  /** Back button on the job screen when the job is gone. Button label, max 3 words. */
  backToJobs: string;
  /** Cancel button in alerts. 1 word. */
  cancel: string;
  /** Generic failure text when an error has no message. */
  somethingWrong: string;
  /** Shown when the records database cannot be opened. */
  recordsCouldNotOpen: string;
  /** Fallback banner text when a save or delete fails and the error has no message. Says entries are kept. */
  saveFailed: string;

  // ───────────── Shared controls ─────────────
  /** Shown in a date button when an optional date is empty. Visible and spoken. */
  dateNotSet: string;
  /** Placeholder in a date button before a date is chosen, e.g. "Choose a date". */
  chooseDate: string;
  /** VoiceOver hint on a date button. */
  opensDatePicker: string;
  /** Clear button beside an optional date. Visible label, 1 word. */
  clear: string;
  /** Spoken name of the clear button, e.g. "Clear Removed". */
  clearField: (label: string) => string;
  /** Banner dismiss button. Visible label, 1 word. */
  dismiss: string;
  /** Spoken name of the banner dismiss button. */
  dismissMessage: string;
  /** Spoken label on the loading spinner of the jobs list. */
  loadingJobs: string;
  /** Edit link on a header or card, visible label, 1 word. */
  edit: string;
  /** Hint for an opened card or row, e.g. "Opens the job". */
  opensJob: string;
  /** Hint for an opened point row: "Opens the reading history". */
  opensHistory: string;
  /** Hint for an opened equipment row: "Opens the equipment record". */
  opensEquipment: string;
  /** Hint on a time button: "Opens a time picker". */
  opensTimePicker: string;

  // ───────────── Stack screen titles (app/_layout.tsx) ─────────────
  /** Title of the jobs list. "Jobs". */
  titleJobs: string;
  /** Title of the job form. "Job". */
  titleJob: string;
  /** Title of a moisture point screen and its form. "Moisture point". */
  titlePoint: string;
  /** Title of the room form. "Room". */
  titleRoom: string;
  /** Title of the readings walk-through. "Today's readings". */
  titleReadings: string;
  /** Title of a reading form. "Reading". */
  titleReading: string;
  /** Title of the equipment form. "Equipment". */
  titleEquipment: string;
  /** Title of the settings screen. "Settings". */
  titleSettings: string;

  // ───────────── Jobs list (app/index.tsx) and job cards ─────────────
  /** Large title on the jobs list. "Drying jobs". */
  jobsTitle: string;
  /** One-line purpose under the jobs title. */
  jobsNote: string;
  /** Header link to settings. 1 word. */
  settingsLink: string;
  /** Section header for jobs in progress. "Active". */
  sectionActive: string;
  /** Section header for closed jobs. "Closed". */
  sectionClosed: string;
  /** Empty-state headline when there are no jobs. "Start a job". */
  emptyJobsTitle: string;
  /** Empty-state hint explaining how to start. */
  emptyJobsHint: string;
  /** Footer button when jobs exist. Max 3 words. */
  startJob: string;
  /** Footer button when there are no jobs yet. Max 3 words: "Start first job". */
  startFirstJob: string;
  /** Job card: points not read today, e.g. "3 not read today". */
  notReadToday: (n: number) => string;
  /** Job card and job screen: closed state. "Closed 2027-01-02" or "Closed 2027-01-02, early". */
  closedOnCard: (date: string, early: boolean) => string;
  /** Job progress, e.g. "1 of 4 points at goal". */
  jobProgress: (atGoal: number, total: number) => string;
  /** Job progress with no points yet. "No moisture points yet". */
  noPointsYet: string;
  /** Days since loss, zero: "Loss today". */
  lossToday: string;
  /** Days since loss, one or more: "Loss 4 days ago". */
  lossDaysAgo: (n: number) => string;
  /** Drying has not started. "Drying not started". */
  dryingNotStarted: string;
  /** Drying day number, e.g. "Drying day 4". */
  dryingDay: (n: number) => string;

  // ───────────── Job screen (app/job/[id].tsx) ─────────────
  /** Eyebrow above a job title, e.g. "Loss 2027-01-01". */
  lossOn: (date: string) => string;
  /** Spoken name of the edit link on a job, e.g. "Edit job Smith kitchen". */
  editJobSpoken: (name: string) => string;
  /** Closed note on the job screen, e.g. "Closed 2027-01-02." */
  closedDetail: (date: string, early: boolean) => string;
  /** Section header for rooms. "Rooms". */
  sectionRooms: string;
  /** Empty state title for a job without rooms. "No rooms yet". */
  noRoomsYet: string;
  /** Empty state hint for a job without rooms. */
  noRoomsHint: string;
  /** Button in the no-rooms empty state. Max 3 words: "Add first room". */
  addFirstRoom: string;
  /** Button to add a room. Max 3 words: "Add a room". */
  addRoom: string;
  /** Spoken name of a room's add-point button, e.g. "Add a moisture point to Kitchen". */
  addPointTo: (room: string) => string;
  /** Add-point button in a room with no points yet. Visible, 3-4 words. */
  addPointInRoom: string;
  /** Add-point button in a room that has points. Visible, 3 words. */
  addAnotherPoint: string;
  /** Spoken name of a room's edit link, e.g. "Edit room Kitchen". */
  editRoomSpoken: (name: string) => string;
  /** Room at-goal line, e.g. "4 of 11 at goal". */
  atGoalCount: (atGoal: number, total: number) => string;
  /** Empty-state title for a room with no points. "No points yet". */
  noPointsInRoom: string;
  /** Empty-state hint for a room with no points. */
  noPointsInRoomHint: string;
  /** Section header for equipment. "Equipment". */
  sectionEquipment: string;
  /** Equipment totals line, e.g. "Dehumidifier: 2 units, 6 equipment-days." */
  equipmentTotal: (kind: string, units: number, days: number) => string;
  /** Equipment empty line on the job. */
  noEquipmentYet: string;
  /** Button to place equipment. Max 3 words. */
  placeEquipment: string;
  /** Section header for the drying log. "Drying log". */
  sectionDryingLog: string;
  /** Explains sharing the log: files only when tapped, user picks the destination. */
  dryingLogNote: string;
  /** Button to share a PDF of the job. */
  sharePdf: string;
  /** Hint on the PDF button. */
  sharePdfHint: string;
  /** Button to share one job's readings as CSV. Max 3 words. */
  shareReadingsCsv: string;
  /** Button to share one job's equipment as CSV. Max 3 words. */
  shareEquipmentCsv: string;
  /** Section header when the job is closed. "Reopen". */
  sectionReopen: string;
  /** Section header when the job is open. "Finish". */
  sectionFinish: string;
  /** Button to reopen a closed job. */
  reopenJob: string;
  /** Button to close a job. */
  closeJob: string;
  /** Hint on the close button. */
  closeJobHint: string;
  /** Footer button when points can be read. Max 3 words: "Take today's readings". */
  takeReadings: string;
  /** Footer button when the job has no points yet. Max 3 words: "Add point first". */
  addPointFirst: string;
  /** Alert title: close a job where every point is at goal. */
  closeJobTitle: string;
  /** Alert body: close a job where every point is at goal. */
  closeJobBody: string;
  /** Alert title: close a job with points above goal. */
  closeEarlyTitle: string;
  /** Alert body: close early. Counts are numbers. */
  closeEarlyBody: (notAtGoal: number, total: number) => string;
  /** Alert button that closes early. */
  closeEarly: string;
  /** Alert button that closes at goal. */
  closeJobConfirm: string;
  /** Banner after closing a job. */
  jobClosed: string;
  /** Alert title: reopen a job. */
  reopenTitle: string;
  /** Alert body: reopen a job. */
  reopenBody: string;
  /** Alert button that reopens. 1 word. */
  reopen: string;
  /** Banner after reopening a job. */
  jobReopened: string;
  /** Banner after exporting readings. Count is a number. */
  exportedReadings: (n: number) => string;
  /** Banner after exporting equipment. Count is a number. */
  exportedUnits: (n: number) => string;

  // ───────────── Job form (app/job-form.tsx) ─────────────
  /** Field label: "Job name". */
  labelJobName: string;
  /** Placeholder: "Customer or reference". */
  placeholderJobName: string;
  /** Field label: "Address". */
  labelAddress: string;
  /** Placeholder: "Loss address". */
  placeholderAddress: string;
  /** Field label: "Loss date". */
  labelLossDate: string;
  /** Field label: "Category label". */
  labelCategory: string;
  /** Placeholder on optional fields: "Optional". */
  placeholderOptional: string;
  /** Help under the category label. */
  helpCategory: string;
  /** Spoken group name for category chips. "Category". */
  suggestionCategory: string;
  /** Field label: "Class label". */
  labelClass: string;
  /** Help under the class label. */
  helpClass: string;
  /** Spoken group name for class chips. "Class". */
  suggestionClass: string;
  /** Field label: "Notes". */
  labelNotes: string;
  /** Placeholder for notes. */
  placeholderNotes: string;
  /** Field label: "First room (optional)". */
  labelFirstRoom: string;
  /** Help under the first room field. */
  helpFirstRoom: string;
  /** Footer button when adding a job. Max 3 words: "Start job". */
  startJobButton: string;
  /** Footer button when saving an existing record. Max 3 words: "Save changes". */
  saveChanges: string;
  /** Button to delete a job. Max 3 words: "Delete this job". */
  deleteThisJob: string;
  /** Alert title: delete a job. */
  deleteJobTitle: string;
  /** Alert body: delete a job. The name is the user's own text. */
  deleteJobBody: (name: string) => string;
  /** Alert button that deletes a job. */
  deleteJobConfirm: string;
  /** Error when a job cannot be deleted. */
  jobNotDeleted: string;
  /** Note under the job form when adding a job. */
  readingsStayNote: string;

  // ───────────── Room form (app/room-form.tsx) ─────────────
  /** Field label: "Room name". */
  labelRoomName: string;
  /** Placeholder for the room name. */
  placeholderRoomName: string;
  /** Footer button to add a room. Max 3 words: "Add room". */
  addRoomButton: string;
  /** Button to delete a room. Max 3 words: "Delete this room". */
  deleteThisRoom: string;
  /** Alert title: delete a room. */
  deleteRoomTitle: string;
  /** Alert body: delete a room. Point count is a number. */
  deleteRoomBody: (name: string, pointCount: number) => string;
  /** Alert button that deletes a room. */
  deleteRoomConfirm: string;
  /** Error when a room cannot be deleted. */
  roomNotDeleted: string;

  // ───────────── Point form (app/point-form.tsx) ─────────────
  /** Footer button to add a point. Max 3 words: "Add point". */
  addPointButton: string;
  /** Footer button when saving an existing point. Max 3 words: "Save changes". */
  savePointChanges: string;
  /** Button to delete a point. Max 3 words: "Delete this point". */
  deleteThisPoint: string;
  /** Alert title: delete a point. */
  deletePointTitle: string;
  /** Alert body: delete a point. Reading count is a number. */
  deletePointBody: (material: string, readingCount: number) => string;
  /** Alert button that deletes a point. */
  deletePointConfirm: string;
  /** Error when a point cannot be deleted. */
  pointNotDeleted: string;
  /** Field label above the room chips: "Room". */
  labelRoom: string;
  /** Field label: "Material". */
  labelMaterial: string;
  /** Placeholder for material, e.g. "e.g. Drywall, subfloor, stud". */
  placeholderMaterial: string;
  /** Field label: "Location". */
  labelLocation: string;
  /** Placeholder for location. */
  placeholderLocation: string;
  /** Field label: "Meter mode". */
  labelMeterMode: string;
  /** Help under meter mode for a new point. */
  helpMeterModeNew: string;
  /** Help under meter mode for an existing point. */
  helpMeterModeEdit: string;
  /** Spoken group name for meter mode chips. "Meter mode". */
  suggestionMeterMode: string;
  /** Field label: "Dry goal". */
  labelDryGoal: string;
  /** Help under the dry goal. */
  helpDryGoal: string;
  /** Placeholder for the dry goal. `value` is a localised example number, e.g. "12.0" or "12,0". */
  goalExample: (value: string) => string;

  // ───────────── Readings walk-through (app/readings.tsx) ─────────────
  /** Step counter, e.g. "Point 3 of 15 · 2027-01-02". */
  pointOf: (step: number, total: number, date: string) => string;
  /** Spoken label of the reading field, e.g. "Reading for Drywall, mode %MC". */
  readingFor: (material: string, mode: string) => string;
  /** Previous reading line, e.g. "Previous 12.0 on 2026-12-30". */
  previousReading: (value: string, date: string) => string;
  /** Previous line when there is no earlier reading. */
  noEarlierReading: string;
  /** Goal part of a reading's note, e.g. "goal 12.0". */
  goalValue: (value: string) => string;
  /** Goal part of a reading's note when no goal is set, lowercase: "no goal set". */
  noGoalSet: string;
  /** Note under the entry: previous line, goal part, and an optional already-read line. */
  entryNote: (previous: string, goal: string, alreadyRead: string | null) => string;
  /** Added to the note when the point was already read today. */
  alreadyReadToday: string;
  /** Live goal status: the reading is at or below goal. "At or below goal". */
  entryAtGoal: string;
  /** Live goal status: the reading is above goal by a value, e.g. "0.5 above goal". */
  entryAboveGoal: (value: string) => string;
  /** Live goal status with no goal set. "No goal set". */
  entryNoGoal: string;
  /** Live status line: goal status and change, e.g. "At or below goal · down 0.5 since 2026-12-30". */
  entryStatusLine: (goal: string, change: string) => string;
  /** Change since the previous reading, down. */
  changeDown: (value: string, since: string) => string;
  /** Change since the previous reading, up. */
  changeUp: (value: string, since: string) => string;
  /** No change since the previous reading. */
  changeSame: (since: string) => string;
  /** First reading for a point. "first reading". */
  changeFirst: string;
  /** Footer button to save and go on. Max 3 words: "Save and next". */
  saveAndNext: string;
  /** Footer button on the last point. Max 3 words: "Save and finish". */
  saveAndFinish: string;
  /** Button on the last point to skip. Max 3 words: "Skip and finish". */
  skipAndFinish: string;
  /** Button to skip this point. Max 3 words: "Skip this point". */
  skipPoint: string;
  /** VoiceOver hint on skip. */
  skipHint: string;
  /** Button to go back one point. "Previous point". */
  previousPoint: string;

  // ───────────── Reading form (app/reading-form.tsx) ─────────────
  /** Field label above the reading date picker. "Date of reading". */
  labelDateOfReading: string;
  /** Read-only date line on an existing reading, e.g. "Date: 2026-12-30". */
  dateLine: (date: string) => string;
  /** Banner when the day already has a reading. */
  sameDayWarning: string;
  /** Field label for the reading value, with its meter mode, e.g. "Reading (%MC)". */
  labelReading: (mode: string) => string;
  /** Help text once a reading has been edited. */
  editedAlready: (first: string) => string;
  /** Help text for a new or edited reading. */
  changesTimestamped: string;
  /** Placeholder example, e.g. "e.g. 14.2". `value` is a localised example number. */
  readingExample: (value: string) => string;
  /** Footer button when editing. Max 3 words: "Save change". */
  saveChange: string;
  /** Footer button when adding. Max 3 words: "Save reading". */
  saveReading: string;
  /** Button to delete a reading. Max 3 words: "Delete this reading". */
  deleteThisReading: string;
  /** Alert title: delete a reading. */
  deleteReadingTitle: string;
  /** Alert body: delete a reading. */
  deleteReadingBody: (date: string, value: string, mode: string) => string;
  /** Alert button that deletes a reading. */
  deleteReadingConfirm: string;
  /** Error when a reading cannot be deleted. */
  readingNotDeleted: string;

  // ───────────── Equipment form (app/equipment-form.tsx) and equipment rows ─────────────
  /** Field label: "Type". */
  labelType: string;
  /** Field label: "Unit ID". */
  labelUnitId: string;
  /** Placeholder for the unit ID. */
  placeholderUnitId: string;
  /** Room chip for equipment not in a room. "No room". */
  noRoom: string;
  /** Field label: "Placed". */
  labelPlaced: string;
  /** Field label: "Removed". */
  labelRemoved: string;
  /** Help under the removed date. */
  helpRemoved: string;
  /** Preview line of equipment days, e.g. "Equipment days: (today − placed) + 1 = 3 + 1 = 4 days". */
  equipmentDaysPreview: (formula: string) => string;
  /** Footer button when editing equipment. Max 3 words: "Save changes". */
  saveEquipment: string;
  /** Button to delete an equipment record. Max 3 words: "Delete this record". */
  deleteThisRecord: string;
  /** Alert title: delete equipment. */
  deleteEquipmentTitle: string;
  /** Alert body: delete equipment. kindName is the translated type, label the user's unit ID. */
  deleteEquipmentBody: (kindName: string, label: string) => string;
  /** Alert button that deletes equipment. */
  deleteRecordConfirm: string;
  /** Error when an equipment record cannot be deleted. */
  equipmentNotDeleted: string;
  /** Equipment row with a removal date: "Placed 2026-12-03, removed 2026-12-10". */
  placedRemoved: (placed: string, removed: string) => string;
  /** Equipment row still on site: "Placed 2026-12-03, still on site". */
  placedStillOnSite: (placed: string) => string;
  /** Spoken sentence for one equipment unit, e.g. "Dehumidifier D-1 in Kitchen, placed 2026-12-03, still on site, 3 days." */
  equipmentSpoken: (name: string, room: string | null, placed: string, state: string, days: number) => string;
  /** Equipment name with its unit ID, e.g. "Dehumidifier D-1". */
  equipmentNamed: (kind: string, label: string) => string;
  /** Equipment state with a removal date, e.g. "removed 2026-12-10". */
  removedOn: (date: string) => string;
  /** Equipment state still on site. "still on site". */
  stillOnSite: string;
  /** Unit after the big day number on an equipment row: "day" or "days". */
  daysUnit: (n: number) => string;
  /** Formula with the arithmetic shown, e.g. "(removed 2026-12-10 − placed 2026-12-03) + 1 = 7 + 1 = 8 days". */
  equipmentFormula: (removed: boolean, end: string, placed: string, diff: number) => string;
  /** Formula when the placed date is after the end: "placed 2026-12-05 is after today: 0 days so far". */
  equipmentPlacedAfterEnd: (placed: string, removed: boolean) => string;

  // ───────────── Point screen (app/point/[id].tsx) and point rows ─────────────
  /** Spoken name of the edit link on a point. "Edit point and goal". */
  editPointSpoken: string;
  /** Point row figure with a latest reading, e.g. "13.0 %MC · goal 12.0". */
  latestFigure: (value: string, mode: string, goal: string) => string;
  /** Point row figure with no reading, e.g. "No reading · %MC · goal 12.0". */
  noReadingFigure: (mode: string, goal: string) => string;
  /** Goal shown in a point row when none is set: "no goal". */
  noGoalShort: string;
  /** Goal line when none is set: "No dry goal set yet. Mode %MC." */
  noGoalYet: (mode: string) => string;
  /** Goal line when set: "Dry goal 12.0 %MC, from your own reference reading." */
  dryGoalFrom: (value: string, mode: string) => string;
  /** Trend line with an optional formula: "Trend: falling. latest − goal = ...". */
  trendLine: (trend: string, formula: string | null) => string;
  /** Formula when the latest reading is at or below the goal. */
  atOrBelowGoalFormula: (latest: string, goal: string, mode: string) => string;
  /** Formula when the latest reading is above the goal. */
  aboveGoalFormula: (latest: string, goal: string, diff: string, mode: string) => string;
  /** Section header for readings. "Reading history". */
  readingHistory: string;
  /** Empty history line. */
  noReadingsHistory: string;
  /** Footer button to add a reading. Max 3 words: "Add a reading". */
  addReading: string;
  /** Verdict in a reading row: "At or below goal". */
  atOrBelowGoal: string;
  /** Verdict in a reading row: "Above goal". */
  aboveGoalWord: string;
  /** Day label in a reading row, e.g. "Day 4". */
  dayNumber: (n: number) => string;
  /** VoiceOver hint on a reading row. */
  editReadingHint: string;
  /** Edited note on a reading row, e.g. "Edited 2026-12-30 09:00 UTC, first value 12.0". */
  editedNote: (when: string, first: string) => string;
  /** Spoken sentence for one reading row, e.g. "Day 4, 2026-12-30. 12.0 %MC. At or below goal." */
  readingSpoken: (day: number, date: string, value: string, verdict: string | null, edit: string | null) => string;
  /** Spoken point sentence on the point screen, built from pointSpoken inputs. */
  pointSpoken: (where: string, reading: string, goal: string, status: string, trend: string) => string;
  /** Spoken latest reading, e.g. "Latest 13.0 %MC on 2026-12-05". */
  latestReadingOn: (value: string, mode: string, date: string) => string;
  /** Spoken state when no reading exists. "No readings yet". */
  noReadingsYet: string;
  /** Spoken goal, e.g. "goal 12.0". */
  goalSentence: (value: string) => string;

  // ───────────── Settings (app/settings.tsx) and reminder row ─────────────
  /** Section header. "Reminders". */
  sectionReminders: string;
  /** Body under Reminders. */
  remindersBody: string;
  /** Section header. "Your records". */
  sectionYourRecords: string;
  /** Body under Your records. */
  yourRecordsBody: string;
  /** Button to export every job's readings. Max 3 words: "Export drying CSV". */
  exportReadingsCsv: string;
  /** Hint on the readings export button. */
  exportReadingsHint: string;
  /** Button to export every job's equipment. Max 3 words: "Export equipment CSV". */
  exportEquipmentCsv: string;
  /** Hint on the equipment export button. */
  exportEquipmentHint: string;
  /** Button to save a backup. Max 3 words: "Save a backup". */
  saveBackup: string;
  /** Button to restore a backup. Max 3 words: "Restore from backup". */
  restoreFromBackup: string;
  /** Button to delete everything. Max 3 words: "Delete all records". */
  deleteAllRecords: string;
  /** Section header. "About". */
  sectionAbout: string;
  /** About paragraph: what DryTrace is and is not. */
  aboutBody: string;
  /** Button to open the privacy page. 1 word. */
  privacy: string;
  /** Button to open support. 1 word. */
  support: string;
  /** Version line, e.g. "Version 1.0.0". */
  version: (v: string) => string;
  /** Alert title: replace all records on restore. */
  restoreTitle: string;
  /** Alert body: what a restore replaces. Counts are numbers. */
  restoreBody: (jobs: number, points: number, readings: number) => string;
  /** Alert button that replaces records. 1 word. */
  replace: string;
  /** Banner after a restore was cancelled. */
  restoreCancelled: string;
  /** Banner after a restore. */
  backupRestored: string;
  /** Alert title: delete all records (first step). */
  deleteAllTitle: string;
  /** Alert body: delete all records (first step). */
  deleteAllBody: string;
  /** Alert title: delete all records (final step). */
  deleteAllFinalTitle: string;
  /** Alert body: delete all records (final step). */
  deleteAllFinalBody: string;
  /** Alert button that moves to the final delete step. 1 word: "Continue". */
  continueAction: string;
  /** Alert button that keeps records. Max 3 words: "Keep my records". */
  keepRecords: string;
  /** Alert button that deletes everything. Max 3 words: "Delete everything". */
  deleteEverything: string;
  /** Banner after deleting everything. */
  allRecordsDeleted: string;
  /** Reminder banner when switched off. */
  reminderOff: string;
  /** Reminder banner when switched on, with the time. */
  reminderOn: (time: string) => string;
  /** Reminder banner when notifications are off in system settings. */
  notificationsOff: string;
  /** Reminder banner when the change failed. */
  reminderFailed: string;
  /** Reminder banner when the time could not be saved. */
  reminderTimeFailed: string;
  /** Switch label. "Daily reading reminder". */
  dailyReminder: string;
  /** Label of the reminder time row. "Reminder time". */
  reminderTime: string;
  /** Spoken label of the reminder time button, e.g. "Reminder time 17:00". */
  reminderTimeSpoken: (time: string) => string;

}

/** Validation and file messages. Matched from the English text by `localizeError`. */
export interface ErrorMessages {
  futureReading: string;
  jobAlreadyClosed: string;
  closeNeedsEarly: string;
  closeBeforeLoss: string;
  /** "Dates must look like 2026-12-05". */
  dateFormat: string;
  /** "That date does not exist". */
  dateNotExist: string;
  /** "Enter a number with at most one decimal place, like 12.5". */
  decimalFormat: string;
  /** "Order is not valid". */
  orderInvalid: string;
  /** "An edited reading needs both its edit time and original value". */
  editNeedsOriginal: string;
  /** "Equipment type is not valid". */
  equipmentTypeInvalid: string;
  /** "A unit cannot be removed before it was placed". */
  unitRemovedBeforePlaced: string;
  /** "Room belongs to another job". */
  roomOtherJob: string;
  /** "File sharing is not available on this device." */
  fileSharingUnavailable: string;
  /** "That file is too large to be a DryTrace backup." */
  fileTooLarge: string;
  /** "This file is not a DryTrace backup". */
  notABackup: string;
  /** "This backup was made by a newer version of DryTrace". */
  backupNewer: string;
  /** "This backup version is not supported". */
  backupVersion: string;
  /** "Backup is incomplete". */
  backupIncomplete: string;
  /** "Backup is too large". */
  backupTooLarge: string;
  backupRoomNoJob: string;
  backupPointNoRoom: string;
  backupPointWrongJob: string;
  backupReadingNoPoint: string;
  backupReadingWrongJob: string;
  backupReadingDuplicate: string;
  backupEquipmentNoJob: string;
  backupEquipmentWrongRoom: string;
  /** "Job name is required". `field` is the translated field name. */
  fieldRequired: (field: string) => string;
  /** "Notes must be 500 characters or fewer". */
  fieldTooLong: (field: string, max: number) => string;
  /** "Reading must be between 0 and 9999.9". */
  fieldRange: (field: string) => string;
  /** "Job id is not valid". `kind` is the translated record name. */
  idNotValid: (kind: string) => string;
  /** "Job is not valid" for a backup record that is not an object. */
  recordNotValid: (kind: string) => string;
  /** "Edit time is not a valid time". */
  timeNotValid: (field: string) => string;
  /** "Backup has duplicate jobs". `collection` is the translated collection name. */
  backupDuplicate: (collection: string) => string;
  /** "Backup field lossDate is missing". `key` is the technical key, kept as written. */
  backupFieldMissing: (key: string) => string;
  /** "Backup field notes is not text". */
  backupFieldNotText: (key: string) => string;
  /** "Backup field tenths is not a number". */
  backupFieldNotNumber: (key: string) => string;
  /** "Backup field closedEarly is not true or false". */
  backupFieldNotBoolean: (key: string) => string;
  /** Screen-level: choose a loss date before saving. */
  chooseLossDate: string;
  /** Screen-level: choose the date an equipment unit was placed. */
  choosePlacedDate: string;
  /** Screen-level: choose the date of a reading. */
  chooseReadingDate: string;
  /** Screen-level: enter a reading or skip the point. */
  enterReadingOrSkip: string;
  /** Screen-level: enter a reading, with an example. */
  enterReading: string;
}
