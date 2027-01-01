import type { Counter, Session, Tap } from './types.ts';

const MINUTE = 60_000;

/** Counts added in the last minute before `now` (net of minus taps, never below 0). */
export function lastMinute(taps: readonly Tap[], now: number): number {
  let sum = 0;
  for (let i = taps.length - 1; i >= 0; i -= 1) {
    const t = taps[i];
    if (!t || now - t.at > MINUTE) break;
    sum += t.delta;
  }
  return Math.max(0, sum);
}

/** Average counts per minute over a span; null when the span is under ten seconds (too short to mean anything). */
export function perMinute(count: number, from: number, to: number): number | null {
  const span = to - from;
  if (span < 10_000 || count <= 0) return null;
  return Math.round((count / span) * MINUTE * 10) / 10;
}

export function sessionPace(s: Session): number | null {
  return perMinute(s.count, s.startedAt, s.endedAt);
}

/** Pace of the running session up to its last tap. */
export function runningPace(c: Counter): number | null {
  const last = c.taps[c.taps.length - 1];
  if (c.startedAt === null || !last) return null;
  return perMinute(c.count, c.startedAt, last.at);
}

/** Milliseconds since the last tap, or null. */
export function sinceLastTap(c: Counter, now: number): number | null {
  const last = c.taps[c.taps.length - 1];
  return last ? Math.max(0, now - last.at) : null;
}

/** "1:05:09" or "4:07" for a duration; whole seconds, never negative. */
export function clock(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}
