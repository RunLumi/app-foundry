import { validInput } from './loan.ts';
import { MAX_LOANS, MAX_NAME, emptyState, type AppState, type LoanInput, type SavedLoan, type TermUnit } from './types.ts';

/** Stored state format version. */
export const VERSION = 1;

export interface Parsed {
  readonly state: AppState;
  /** False when text existed but was not a Loanrail state at all (the caller keeps it aside). */
  readonly ok: boolean;
  /** Saved loans that were damaged and left out. */
  readonly dropped: number;
}

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);

function readInput(x: unknown): LoanInput | null {
  if (!isObj(x) || !isObj(x.start)) return null;
  const n = (v: unknown) => (typeof v === 'number' ? v : NaN);
  const input: LoanInput = {
    principal: n(x.principal),
    rate: n(x.rate),
    months: n(x.months),
    extra: n(x.extra),
    lump: n(x.lump),
    lumpAt: n(x.lumpAt),
    start: { y: n(x.start.y), m: n(x.start.m) },
  };
  return validInput(input) ? input : null;
}

function readLoan(x: unknown): SavedLoan | null {
  if (!isObj(x)) return null;
  const { id, name, savedAt } = x;
  const input = readInput(x.input);
  if (typeof id !== 'string' || id.length === 0 || id.length > 64) return null;
  if (typeof name !== 'string' || name.trim().length === 0 || name.length > MAX_NAME) return null;
  if (typeof savedAt !== 'number' || !Number.isFinite(savedAt) || savedAt < 0) return null;
  return input ? { id, name, input, savedAt } : null;
}

/**
 * Reads stored text record by record: a damaged saved loan is dropped (and counted), a damaged draft falls back to
 * the default loan. Text that is not a Loanrail state at all returns ok: false.
 */
export function parseState(raw: string | null, now: number = Date.now()): Parsed {
  const empty = emptyState(now);
  if (raw === null) return { state: empty, ok: true, dropped: 0 };
  let x: unknown;
  try {
    x = JSON.parse(raw);
  } catch {
    return { state: empty, ok: false, dropped: 0 };
  }
  if (!isObj(x) || x.v !== VERSION) return { state: empty, ok: false, dropped: 0 };
  const list = Array.isArray(x.loans) ? x.loans : [];
  const loans: SavedLoan[] = [];
  const ids = new Set<string>();
  let dropped = Array.isArray(x.loans) ? 0 : x.loans === undefined ? 0 : 1;
  for (const item of list) {
    const loan = readLoan(item);
    if (!loan || ids.has(loan.id) || loans.length >= MAX_LOANS) {
      dropped++;
      continue;
    }
    ids.add(loan.id);
    loans.push(loan);
  }
  const unit: TermUnit = isObj(x.prefs) && x.prefs.termUnit === 'months' ? 'months' : 'years';
  return { state: { draft: readInput(x.draft) ?? empty.draft, loans, prefs: { termUnit: unit } }, ok: true, dropped };
}

export function serialize(state: AppState): string {
  return JSON.stringify({ v: VERSION, draft: state.draft, loans: state.loans, prefs: state.prefs });
}
