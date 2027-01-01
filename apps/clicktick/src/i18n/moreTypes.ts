/**
 * Strings added in 1.0.0 (2): quick count on cards, the History chart and the backup status. One file per language
 * in `more/`; a missing string is a type error. Numbers arrive formatted unless the parameter is a number.
 */
export interface MoreStrings {
  /** Spoken name of the icon button on a Counters card: "Add 1 to Laps". Both arguments must appear. */
  quickAdd: (step: string, name: string) => string;
  /** Under the History chart, beside a trophy-like symbol: "Best 64". */
  best: (count: string) => string;
  /** Under the History chart: "Average 41". */
  average: (count: string) => string;
  /** Spoken summary of the chart: "Last 12 sessions. Best 64, average 41." (plural form for `sessions`). */
  chartSpoken: (sessions: number, best: string, average: string) => string;
  /** Settings status when data exists and no backup file was ever made on this phone: "No backup file yet". */
  backupNever: string;
  /**
   * Settings status: when the last backup file was made, by calendar day. 0 → "Backup file made today",
   * 1 → "Backup file made yesterday", n → "Backup file made 3 days ago" (plural form; the number must appear).
   */
  backupAge: (days: number) => string;
}
