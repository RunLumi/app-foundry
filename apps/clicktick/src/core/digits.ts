/** The digit windows of a count: at least `min` windows, leading zeros marked as dim. Western digits only. */
export interface Window {
  readonly digit: string;
  readonly dim: boolean;
}

export function windows(count: number, min = 4): Window[] {
  const safe = Number.isFinite(count) && count > 0 ? Math.floor(count) : 0;
  const text = String(safe);
  const pad = Math.max(0, min - text.length);
  return [
    ...Array.from({ length: pad }, () => ({ digit: '0', dim: true })),
    ...[...text].map((digit) => ({ digit, dim: false })),
  ];
}
