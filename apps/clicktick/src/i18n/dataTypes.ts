/** Backup and restore copy for one language. Button labels one to three words. Numbers arrive formatted. */
export interface DataStrings {
  backup: string; // button "Back up"
  backupHint: string; // one line: "All counters and history in one file you keep."
  restore: string; // button "Restore"
  restoreHint: string; // one line: "Replace what is here with a backup file."
  /** Confirmation title: "Restore 4 counters and 12 sessions?" (both numbers must appear; plural forms). */
  restoreTitle: (counters: number, sessions: number) => string;
  restoreMessage: string; // "Everything on this phone now is replaced. A copy of it is kept on the phone."
  restoreConfirm: string; // destructive button, 1–2 words: "Replace"
  restoreBad: string; // alert: "This file is not a Clicktick backup, or it is damaged. Nothing was changed."
  restoreDone: string; // alert: "Backup restored."
}
