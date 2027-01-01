import type { Session } from './types.ts';

/** Sessions shown in the History chart. */
export const CHART_SESSIONS = 14;

export interface Bar {
  readonly id: string;
  readonly count: number;
  /** 0…1 of the tallest bar; a session with a count above 0 is never drawn below 0.04, so it stays visible. */
  readonly ratio: number;
}

export interface Chart {
  /** Oldest first, so the newest session is on the reading end. */
  readonly bars: readonly Bar[];
  /** Highest count among the charted sessions. */
  readonly best: number;
  /** Mean count of the charted sessions, rounded to a whole number. */
  readonly average: number;
}

/**
 * The last CHART_SESSIONS sessions of one counter as bars. `sessions` may be in any order; the newest are kept.
 * Returns null with fewer than two sessions: one bar says nothing a row does not.
 */
export function sessionChart(sessions: readonly Session[], max: number = CHART_SESSIONS): Chart | null {
  if (sessions.length < 2 || max < 2) return null;
  const recent = [...sessions].sort((a, b) => a.endedAt - b.endedAt || a.id.localeCompare(b.id)).slice(-max);
  const best = recent.reduce((m, s) => Math.max(m, s.count), 0);
  const total = recent.reduce((sum, s) => sum + s.count, 0);
  const bars = recent.map((s) => ({
    id: s.id,
    count: s.count,
    ratio: best === 0 ? 0 : s.count === 0 ? 0 : Math.max(0.04, s.count / best),
  }));
  return { bars, best, average: Math.round(total / recent.length) };
}
