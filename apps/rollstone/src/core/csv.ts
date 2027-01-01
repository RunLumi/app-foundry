import type { AppState, Roll } from './types.ts';

/** One CSV cell: quoted when needed, and a leading = + - @ tab or CR is neutralised so spreadsheets never run it. */
export function cell(value: string | number): string {
  let s = String(value);
  if (typeof value === 'string' && /^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** ISO 8601 local time with offset, e.g. 2027-01-02T20:15:00+07:00 (readable by every spreadsheet). */
export function isoLocal(ms: number): string {
  const d = new Date(ms);
  const p = (n: number) => String(Math.abs(n)).padStart(2, '0');
  const off = -d.getTimezoneOffset();
  const sign = off >= 0 ? '+' : '-';
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}${sign}${p(Math.floor(Math.abs(off) / 60))}:${p(Math.abs(off) % 60)}`;
}

export interface CsvHeads {
  readonly time: string;
  readonly name: string;
  readonly dice: string;
  readonly faces: string;
  readonly total: string;
}

const row = (cells: (string | number)[]) => cells.map(cell).join(',');

/** Faces of a roll as text: dropped dice in brackets, subtracted groups after a minus: "4 6 [2] | -3". */
export function facesText(r: Roll): string {
  const groups = r.groups.map((g) => `${g.sign === -1 ? '-' : ''}${g.faces.map((v, i) => (g.kept[i] ? String(v) : `[${v}]`)).join(' ')}`);
  return [...groups, ...(r.flat === 0 ? [] : [r.flat > 0 ? `+${r.flat}` : String(r.flat)])].join(' | ');
}

/** Every roll, oldest first. */
export function toCsv(state: AppState, h: CsvHeads): string {
  const lines = [row([h.time, h.name, h.dice, h.faces, h.total])];
  for (const r of state.rolls) lines.push(row([isoLocal(r.at), r.label ?? '', r.notation, facesText(r), r.total]));
  return `\uFEFF${lines.join('\r\n')}\r\n`;
}

export function fileName(day: string): string {
  return `rollstone-${day}.csv`;
}
