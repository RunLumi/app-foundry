/** Counter colours. Each has a plate colour and a text colour with at least 4.5:1 on it (see `palette.ts`). */
export const COLOR_IDS = ['brass', 'signal', 'teal', 'cobalt', 'moss', 'plum'] as const;
export type ColorId = (typeof COLOR_IDS)[number];

/** Step sizes offered in Edit. */
export const STEPS = [1, 2, 5, 10] as const;
export type Step = (typeof STEPS)[number];

export const MAX_COUNT = 999_999_999;
export const MAX_GOAL = 999_999;
export const MAX_NAME = 40;
/** Taps kept per session for pace and undo. The count itself is always exact. */
export const MAX_TAPS = 20_000;
/** Sessions kept per counter in history (oldest dropped first). */
export const MAX_SESSIONS = 1_000;
export const MAX_COUNTERS = 200;

/** One change to a count: when, and by how much (+step or −step). */
export interface Tap {
  readonly at: number;
  readonly delta: number;
}

export interface Counter {
  readonly id: string;
  readonly name: string;
  readonly color: ColorId;
  readonly step: Step;
  /** A positive whole number, or null for no goal. */
  readonly goal: number | null;
  readonly count: number;
  /** Time of the first tap of the running session, or null while the session is empty. */
  readonly startedAt: number | null;
  /** The running session's taps, oldest first, at most MAX_TAPS. */
  readonly taps: readonly Tap[];
  readonly createdAt: number;
}

/** A finished session, filed by a reset. */
export interface Session {
  readonly id: string;
  readonly counterId: string;
  readonly count: number;
  readonly startedAt: number;
  readonly endedAt: number;
  /** Number of taps in the session (both directions). */
  readonly taps: number;
}

export const NUDGE_KINDS = ['open', 'close', 'rhythm'] as const;
export type NudgeKind = (typeof NUDGE_KINDS)[number];
/** Nudges come at one of these full hours, on the phone's clock (never in quiet hours). */
export const NUDGE_HOURS = [9, 13, 18] as const;
export type NudgeHour = (typeof NUDGE_HOURS)[number];

export interface Prefs {
  readonly haptics: boolean;
  readonly keepAwake: boolean;
  readonly nudges: Readonly<Record<NudgeKind, boolean>>;
  readonly nudgeHour: NudgeHour;
}

export interface AppState {
  readonly counters: readonly Counter[];
  readonly sessions: readonly Session[];
  readonly prefs: Prefs;
}

export const DEFAULT_PREFS: Prefs = { haptics: true, keepAwake: true, nudges: { open: true, close: true, rhythm: true }, nudgeHour: 18 };
export const EMPTY_STATE: AppState = { counters: [], sessions: [], prefs: DEFAULT_PREFS };
