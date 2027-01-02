/**
 * Every user-facing string in Loanrail. One object per language in `locales/`; a missing key is a type error.
 * Buttons stay at three words or fewer (tests/i18n.test.mjs). Amounts, dates and counts arrive already formatted.
 */
export interface Strings {
  // Calculator
  readonly calcTitle: string;
  readonly monthlyPayment: string;
  /** Under the payment when an extra is set: "plus 100.00 extra". */
  readonly plusExtra: (amount: string) => string;
  readonly principal: string;
  readonly interest: string;
  readonly totalInterest: string;
  readonly totalPaid: string;
  readonly lastPayment: string;
  /** "60 payments" (count is a whole number ≥ 1). */
  readonly payments: (count: number) => string;
  /** The savings line: "Extras save 1,234.56 in interest and 7 payments." */
  readonly saves: (amount: string, payments: number) => string;
  /** When the extra saves interest but no whole payment. */
  readonly savesInterestOnly: (amount: string) => string;
  /** The split bar, spoken: "Principal 83 percent, interest 17 percent". */
  readonly splitSpoken: (principalPercent: number, interestPercent: number) => string;
  readonly nothingBorrowed: string;
  readonly estimateNote: string;

  // Fields
  readonly amount: string;
  readonly rate: string;
  readonly rateHint: string;
  readonly term: string;
  readonly years: string;
  readonly months: string;
  readonly firstPayment: string;
  readonly earlierMonth: string;
  readonly laterMonth: string;
  readonly extraMonthly: string;
  readonly extraHint: string;
  readonly lump: string;
  /** "With payment 12" */
  readonly lumpAt: (n: number) => string;
  readonly earlierPayment: string;
  readonly laterPayment: string;
  /** Shown under a field whose text cannot be read, e.g. the range. */
  readonly amountError: string;
  readonly rateError: string;
  readonly termError: string;

  // Actions (buttons: three words at most)
  readonly schedule: string;
  readonly saveLoan: string;
  readonly savedLoans: string;
  readonly openSettings: string;
  readonly save: string;
  readonly cancel: string;
  readonly delete: string;
  readonly compare: string;
  readonly shareCsv: string;
  readonly exportAll: string;
  readonly backup: string;
  readonly restore: string;
  readonly restoreConfirm: string;
  readonly startOver: string;

  /** "Saved as Car loan" on the calculator when the figures match a saved loan. */
  readonly savedAs: (name: string) => string;

  // Save sheet
  readonly saveTitle: string;
  readonly name: string;
  readonly namePlaceholder: string;
  readonly full: string;

  // Saved loans
  readonly loansEmpty: string;
  readonly loansEmptyHint: string;
  /** One row, spoken: name, payment, rate, term. */
  readonly loanSpoken: (name: string, payment: string, rate: string, term: string) => string;
  /** "5.9 % · 4 years" style term line pieces. */
  readonly ratePerYear: (rate: string) => string;
  readonly termYears: (years: number) => string;
  readonly termMonths: (months: number) => string;
  readonly perMonth: (amount: string) => string;
  readonly pickTwo: string;
  /** "Compare Car loan" toggle, spoken. */
  readonly pickSpoken: (name: string) => string;
  readonly openLoan: string;
  readonly deleteTitle: (name: string) => string;
  readonly deleteMessage: string;

  // Schedule
  readonly scheduleTitle: string;
  readonly yearRow: (year: string) => string;
  readonly balance: string;
  readonly extra: string;
  readonly paymentNo: (n: number) => string;
  /** A schedule row, spoken. */
  readonly rowSpoken: (n: number, month: string, paid: string, interest: string, principal: string, balance: string) => string;

  // Compare
  readonly compareTitle: string;
  readonly cheaper: (name: string, amount: string) => string;
  readonly sameCost: string;
  readonly lowerPayment: (name: string, amount: string) => string;
  readonly samePayment: string;

  // Settings
  readonly settingsTitle: string;
  readonly data: string;
  readonly exportHint: string;
  readonly backupHint: string;
  readonly restoreHint: string;
  readonly backupNever: string;
  readonly backupAge: (days: number) => string;
  readonly restoreTitle: (loans: number) => string;
  readonly restoreMessage: string;
  readonly restoreDone: string;
  readonly restoreBad: string;
  readonly shareFailed: string;
  readonly about: string;
  readonly privacy: string;
  readonly support: string;
  readonly terms: string;
  readonly footer: string;
  readonly unreadable: string;

  // CSV column heads
  readonly csv: {
    readonly n: string;
    readonly month: string;
    readonly paid: string;
    readonly interest: string;
    readonly principal: string;
    readonly extra: string;
    readonly balance: string;
    readonly name: string;
    readonly amount: string;
    readonly rate: string;
    readonly months: string;
    readonly first: string;
    readonly payment: string;
    readonly total: string;
    readonly payoff: string;
  };
}
