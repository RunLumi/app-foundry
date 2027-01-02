import type { FieldName, Strings } from './types.ts';

/**
 * Maps the English messages that the domain, backup reader and file services throw onto the current language.
 * Unknown messages come back unchanged, so a library or database error still shows its own text.
 */

type Phrase = (s: Strings) => string;

const FIXED: ReadonlyMap<string, Phrase> = new Map<string, Phrase>([
  ['A reading cannot be dated in the future', (s) => s.errorMessages.futureReading],
  ['This job is already closed', (s) => s.errorMessages.jobAlreadyClosed],
  ['Some points are not at goal. Confirm closing early to continue', (s) => s.errorMessages.closeNeedsEarly],
  ['A job cannot close before the loss date', (s) => s.errorMessages.closeBeforeLoss],
  ['Dates must look like 2026-12-05', (s) => s.errorMessages.dateFormat],
  ['That date does not exist', (s) => s.errorMessages.dateNotExist],
  ['Enter a number with at most one decimal place, like 12.5', (s) => s.errorMessages.decimalFormat],
  ['Order is not valid', (s) => s.errorMessages.orderInvalid],
  ['An edited reading needs both its edit time and original value', (s) => s.errorMessages.editNeedsOriginal],
  ['Equipment type is not valid', (s) => s.errorMessages.equipmentTypeInvalid],
  ['A unit cannot be removed before it was placed', (s) => s.errorMessages.unitRemovedBeforePlaced],
  ['Room belongs to another job', (s) => s.errorMessages.roomOtherJob],
  ['File sharing is not available on this device.', (s) => s.errorMessages.fileSharingUnavailable],
  ['That file is too large to be a DryTrace backup.', (s) => s.errorMessages.fileTooLarge],
  ['This file is not a DryTrace backup', (s) => s.errorMessages.notABackup],
  ['This backup was made by a newer version of DryTrace', (s) => s.errorMessages.backupNewer],
  ['This backup version is not supported', (s) => s.errorMessages.backupVersion],
  ['Backup is incomplete', (s) => s.errorMessages.backupIncomplete],
  ['Backup is too large', (s) => s.errorMessages.backupTooLarge],
  ['Backup has rooms for a missing job', (s) => s.errorMessages.backupRoomNoJob],
  ['Backup has points in a missing room', (s) => s.errorMessages.backupPointNoRoom],
  ['Backup has points linked to the wrong job', (s) => s.errorMessages.backupPointWrongJob],
  ['Backup has readings for a missing point', (s) => s.errorMessages.backupReadingNoPoint],
  ['Backup has readings linked to the wrong job', (s) => s.errorMessages.backupReadingWrongJob],
  ['Backup has two readings for one point on one day', (s) => s.errorMessages.backupReadingDuplicate],
  ['Backup has equipment for a missing job', (s) => s.errorMessages.backupEquipmentNoJob],
  ['Backup has equipment in a room of another job', (s) => s.errorMessages.backupEquipmentWrongRoom],
  ['This job is no longer in your records.', (s) => s.missing.job],
  ['Your records could not be opened.', (s) => s.recordsCouldNotOpen],
]);

/** Every field and record name the domain writes into a message. */
const FIELD_NAMES: readonly FieldName[] = [
  'Job', 'Room', 'Point', 'Reading', 'Equipment', 'Backup',
  'Job name', 'Address', 'Category label', 'Class label', 'Notes', 'Room name', 'Material', 'Location',
  'Meter mode', 'Dry goal', 'Original reading', 'Edit time', 'Recorded time', 'Unit ID',
];

const COLLECTIONS = ['jobs', 'rooms', 'points', 'readings', 'equipment'] as const;

function asFieldName(value: string): FieldName | null {
  return (FIELD_NAMES as readonly string[]).includes(value) ? (value as FieldName) : null;
}

type Template = readonly [RegExp, (s: Strings, m: RegExpExecArray) => string | null];

const TEMPLATES: readonly Template[] = [
  [/^(.+) is required$/, (s, m) => withField(cap(m, 1), (f) => s.errorMessages.fieldRequired(s.fieldNames[f]))],
  [/^(.+) must be (\d+) characters or fewer$/, (s, m) => withField(cap(m, 1), (f) => s.errorMessages.fieldTooLong(s.fieldNames[f], Number(cap(m, 2))))],
  [/^(.+) must be between 0 and 9999\.9$/, (s, m) => withField(cap(m, 1), (f) => s.errorMessages.fieldRange(s.fieldNames[f]))],
  [/^(.+) id is not valid$/, (s, m) => withField(cap(m, 1), (f) => s.errorMessages.idNotValid(s.fieldNames[f]))],
  [/^(.+) is not a valid time$/, (s, m) => withField(cap(m, 1), (f) => s.errorMessages.timeNotValid(s.fieldNames[f]))],
  [/^(.+) is not valid$/, (s, m) => withField(cap(m, 1), (f) => s.errorMessages.recordNotValid(s.fieldNames[f]))],
  [/^Backup has duplicate (jobs|rooms|points|readings|equipment)$/, (s, m) => {
    const collection = COLLECTIONS.find((c) => c === cap(m, 1));
    return collection ? s.errorMessages.backupDuplicate(s.collectionNames[collection]) : null;
  }],
  [/^Backup field (\S+) is missing$/, (s, m) => s.errorMessages.backupFieldMissing(cap(m, 1))],
  [/^Backup field (\S+) is not text$/, (s, m) => s.errorMessages.backupFieldNotText(cap(m, 1))],
  [/^Backup field (\S+) is not a number$/, (s, m) => s.errorMessages.backupFieldNotNumber(cap(m, 1))],
  [/^Backup field (\S+) is not true or false$/, (s, m) => s.errorMessages.backupFieldNotBoolean(cap(m, 1))],
];

/** The text of one capture group; the patterns always have it, so the empty fallback never shows. */
function cap(m: RegExpExecArray, index: number): string {
  return m[index] ?? '';
}

/** Runs `build` only when the captured text is a known field or record name. */
function withField(captured: string, build: (f: FieldName) => string): string | null {
  const field = asFieldName(captured);
  return field === null ? null : build(field);
}

/** Returns the message in the language of `s`, or the message unchanged when it is not one of the known texts. */
export function localizeError(message: string, s: Strings): string {
  const fixed = FIXED.get(message);
  if (fixed) return fixed(s);
  for (const [pattern, build] of TEMPLATES) {
    const match = pattern.exec(message);
    if (match) {
      const out = build(s, match);
      if (out !== null) return out;
    }
  }
  return message;
}
