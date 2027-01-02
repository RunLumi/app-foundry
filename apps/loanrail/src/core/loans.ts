import { MAX_LOANS, MAX_NAME, type AppState, type LoanInput, type SavedLoan } from './types.ts';

/** A name as it will be stored: trimmed, inner whitespace collapsed, at most MAX_NAME characters. */
export function cleanName(name: string): string {
  return Array.from(name.trim().replace(/\s+/g, ' ')).slice(0, MAX_NAME).join('');
}

export type SaveResult = { readonly ok: true; readonly state: AppState } | { readonly ok: false; readonly reason: 'name' | 'full' };

/** Saves the draft as a new loan at the top of the list. */
export function saveLoan(state: AppState, name: string, id: string, now: number): SaveResult {
  const clean = cleanName(name);
  if (clean === '') return { ok: false, reason: 'name' };
  if (state.loans.length >= MAX_LOANS) return { ok: false, reason: 'full' };
  const loan: SavedLoan = { id, name: clean, input: state.draft, savedAt: now };
  return { ok: true, state: { ...state, loans: [loan, ...state.loans] } };
}

export function deleteLoan(state: AppState, id: string): AppState {
  return { ...state, loans: state.loans.filter((l) => l.id !== id) };
}

/** Puts a saved loan on the calculator. */
export function openLoan(state: AppState, id: string): AppState {
  const loan = state.loans.find((l) => l.id === id);
  return loan ? { ...state, draft: loan.input } : state;
}

export function setDraft(state: AppState, draft: LoanInput): AppState {
  return { ...state, draft };
}

/** The saved loan whose figures match the draft exactly, if any (to show "Saved as …"). */
export function matchingLoan(state: AppState): SavedLoan | null {
  const same = (a: LoanInput, b: LoanInput) =>
    a.principal === b.principal && a.rate === b.rate && a.months === b.months && a.extra === b.extra &&
    a.lump === b.lump && (a.lump === 0 || a.lumpAt === b.lumpAt) && a.start.y === b.start.y && a.start.m === b.start.m;
  return state.loans.find((l) => same(l.input, state.draft)) ?? null;
}
