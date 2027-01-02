/** Dice the tray offers as one-tap chips. Any size from MIN_SIDES to MAX_SIDES can be typed in notation. */
export const TRAY_DICE = [4, 6, 8, 10, 12, 20, 100] as const;

export const MIN_SIDES = 2;
export const MAX_SIDES = 1000;
/** Dice in one roll, across all its groups. */
export const MAX_DICE = 100;
/** Groups and flat numbers in one formula. */
export const MAX_TERMS = 12;
export const MAX_FLAT = 1000;
export const MAX_NAME = 40;
export const MAX_NOTATION = 80;
/** Rolls kept in history (oldest dropped first). */
export const MAX_ROLLS = 500;
export const MAX_PRESETS = 100;

/** Keep only the highest or lowest `n` dice of a group (advantage is 2d20 keep highest 1). */
export interface Keep {
  readonly high: boolean;
  readonly n: number;
}

/** A group of identical dice in a formula: 3d6, 2d20kh1. `sign` is −1 for a subtracted group. */
export interface DiceTerm {
  readonly kind: 'dice';
  readonly sign: 1 | -1;
  readonly count: number;
  readonly sides: number;
  readonly keep: Keep | null;
}

/** A flat number added or taken away (+3, −1). The value carries the sign. */
export interface FlatTerm {
  readonly kind: 'flat';
  readonly value: number;
}

export type Term = DiceTerm | FlatTerm;

export interface Formula {
  readonly terms: readonly Term[];
}

/** One rolled group: every face, and whether it counts toward the total. */
export interface RolledGroup {
  readonly sign: 1 | -1;
  readonly sides: number;
  readonly keep: Keep | null;
  readonly faces: readonly number[];
  readonly kept: readonly boolean[];
}

export interface Roll {
  readonly id: string;
  readonly at: number;
  /** Canonical notation of the formula rolled, e.g. "2d6+1d8-1". */
  readonly notation: string;
  /** The saved roll's name when it came from one, else null. */
  readonly label: string | null;
  readonly groups: readonly RolledGroup[];
  /** Sum of the flat numbers. */
  readonly flat: number;
  readonly total: number;
}

/** A saved roll: a name and a formula, rolled with one tap. */
export interface Preset {
  readonly id: string;
  readonly name: string;
  readonly notation: string;
  readonly createdAt: number;
  readonly lastRolledAt: number | null;
}

export const NUDGE_KINDS = ['rhythm', 'recap', 'preset'] as const;
export type NudgeKind = (typeof NUDGE_KINDS)[number];
/** Nudges come at one of these full hours, on the phone's clock (never in quiet hours). */
export const NUDGE_HOURS = [9, 13, 18] as const;
export type NudgeHour = (typeof NUDGE_HOURS)[number];

export interface Prefs {
  readonly haptics: boolean;
  readonly nudges: Readonly<Record<NudgeKind, boolean>>;
  readonly nudgeHour: NudgeHour;
}

export interface AppState {
  /** What is in the tray now, as canonical notation ("" when empty). */
  readonly tray: string;
  readonly presets: readonly Preset[];
  /** Newest last. */
  readonly rolls: readonly Roll[];
  readonly prefs: Prefs;
}

export const DEFAULT_PREFS: Prefs = { haptics: true, nudges: { rhythm: true, recap: true, preset: true }, nudgeHour: 18 };
export const EMPTY_STATE: AppState = { tray: '1d20', presets: [], rolls: [], prefs: DEFAULT_PREFS };
