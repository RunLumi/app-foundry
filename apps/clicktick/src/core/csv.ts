import type { AppState, Counter, Session } from './types.ts';
import { sessionPace } from './pace.ts';

/** One CSV cell: quoted when needed, and a leading = + - @ tab or CR is neutralised so spreadsheets never run it. */
export function cell(value: string | number): string {
  let s = String(value);
  if (typeof value === 'string' && /^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** ISO 8601 local time with offset, e.g. 2027-01-01T10:29:00+07:00 (readable by every spreadsheet). */
export function isoLocal(ms: number): string {
  const d = new Date(ms);
  const p = (n: number) => String(Math.abs(n)).padStart(2, '0');
  const off = -d.getTimezoneOffset();
  const sign = off >= 0 ? '+' : '-';
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}${sign}${p(Math.floor(Math.abs(off) / 60))}:${p(Math.abs(off) % 60)}`;
}

export interface CsvHeads {
  readonly counter: string;
  readonly started: string;
  readonly ended: string;
  readonly count: string;
  readonly taps: string;
  readonly perMinute: string;
  readonly status: string;
  readonly running: string;
  readonly filed: string;
}

const row = (cells: (string | number)[]) => cells.map(cell).join(',');

function sessionRow(name: string, s: Session, h: CsvHeads): string {
  const pace = sessionPace(s);
  return row([name, isoLocal(s.startedAt), isoLocal(s.endedAt), s.count, s.taps, pace === null ? '' : pace, h.filed]);
}

function runningRow(c: Counter, h: CsvHeads): string | null {
  if (c.count === 0 && c.taps.length === 0) return null;
  const last = c.taps[c.taps.length - 1];
  return row([c.name, c.startedAt === null ? '' : isoLocal(c.startedAt), last ? isoLocal(last.at) : '', c.count, c.taps.length, '', h.running]);
}

/** Every session of the given counters (all when `only` is omitted), oldest first, then each running count. */
export function toCsv(state: AppState, h: CsvHeads, only?: string): string {
  const counters = state.counters.filter((c) => only === undefined || c.id === only);
  const names = new Map(counters.map((c) => [c.id, c.name]));
  const lines = [row([h.counter, h.started, h.ended, h.count, h.taps, h.perMinute, h.status])];
  for (const s of [...state.sessions].sort((a, b) => a.endedAt - b.endedAt)) {
    const name = names.get(s.counterId);
    if (name !== undefined) lines.push(sessionRow(name, s, h));
  }
  for (const c of counters) {
    const r = runningRow(c, h);
    if (r) lines.push(r);
  }
  return `\uFEFF${lines.join('\r\n')}\r\n`;
}

/** A safe file name from a counter name: letters, digits, dashes. */
export function fileName(base: string, day: string): string {
  const slug = base.normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '').slice(0, 30) || 'clicktick';
  return `${slug}-${day}.csv`;
}
