/* eslint-disable @typescript-eslint/no-require-imports -- EAS Metadata reads this file with require(). */
// Loanrail's App Store listing: en-US here, more locales in store-locales.cjs.
// App Privacy, entered by hand: Data Not Linked to You: Identifiers (Device ID), Usage Data (Product Interaction) and
// Location (Coarse Location), purpose Analytics, no tracking. The same three stand in app.json.
// Record: the owner's placeholder "Loan Calculator: Payline" (6855358954, bundle app.runlumi.tiniapps.loancalculator),
// renamed to this title before the first submission (docs/app-store-records.md).
const { appleMetadata } = require('../../scripts/apple-store-metadata.cjs');

module.exports = appleMetadata({
  dir: __dirname,
  slug: 'loanrail',
  name: 'Loanrail',
  free: true,
  automaticRelease: true,
  reminders: false,
  locales: require('./store-locales.cjs'),
  title: 'Loan Calculator: Loanrail',
  subtitle: 'Amortization & extra payments',
  categories: ['FINANCE', 'UTILITIES'],
  promoText:
    'Type amount, rate and term: payment, total interest and payoff month appear as you type. See what paying extra saves, read the schedule, compare two loans. No ads.',
  keywords: ['mortgage', 'car', 'auto', 'emi', 'interest', 'payoff', 'schedule', 'debt', 'compare', 'personal', 'student', 'apr', 'home'],
  tryIt:
    'the calculator opens with a sample loan of 20,000 at 7 % for 5 years and shows the monthly payment (396.02), total interest and last payment month at the top. Change Amount, Rate or Term and the figures update as you type. Type 100 in Extra each month: a line appears with the interest and payments the extra saves. Tap Schedule for every payment grouped by year, with Share CSV. Tap Save loan, name it (for example "Car"), then change the term to 3 years and save it again as "Car 3y". The folder symbol opens Saved loans; tick both and tap Compare to see them side by side with which one costs less. Settings has Export loans, Back up, Restore and the usage statistics switch.',
  purpose:
    'Loanrail is a loan calculator: a person enters the amount, yearly rate and term of a fixed-rate loan (car, personal, student or home), and sees the monthly payment, total interest, payoff month, the full amortization schedule, and what extra payments save. Loans can be saved, compared side by side and exported as CSV.',
  audience:
    'people planning or paying off a car, personal, student or home loan who want to see the payment and interest before talking to a lender, and people deciding whether to pay extra.',
  services:
    'Only our own anonymous usage statistics, described at the end of this answer. No account, login, advertising, AI service, lender, bank connection, credit check or payment processor. The app uses no notifications. The system review prompt may appear after repeat use.',
  regulated:
    'not applicable. Loanrail does not lend money, broker or advertise loans, check credit, collect financial account details or give personalized financial advice. It performs standard amortization arithmetic on numbers the user types and labels results as estimates that can differ from a lender\'s figures.',
  description:
    'A loan calculator that shows the whole loan at a glance.\n\nType the amount, the yearly rate and the term. The monthly payment, the total interest, the total paid and the month of your last payment appear as you type, above a bar that shows how much of what you pay is principal and how much is interest.\n\nSEE WHAT PAYING EXTRA DOES\nAdd an extra amount to every payment, or a one-time extra with any payment. Loanrail shows exactly how much interest that saves and how many payments sooner you are done.\n\nTHE FULL SCHEDULE\nEvery payment, grouped by year: interest, principal, extra and the balance left. Share it as a CSV file for a spreadsheet.\n\nCOMPARE TWO LOANS\nSave loans with a name, like Car 5 years or Dealer offer, and put two side by side: monthly payment, total interest, total paid and payoff month, with a plain sentence saying which costs less.\n\nEXACT TO THE CENT\nEvery figure is worked out in whole cents with the standard fixed-rate formula, and the last payment clears the balance exactly. Works with any currency: amounts are shown with your phone\'s number format.\n\nYOUR NUMBERS STAY YOURS\nNo account, no bank login, no ads, no subscription; everything is free. Saved loans stay on your phone; back them up to a file and restore them any time.\n\nIn 34 languages, light and dark, with screen reader support. Anonymous usage statistics (app opens, session length, feature counts, never your figures) go to our own server unless you turn them off in Settings.\n\nLoanrail gives estimates for fixed-rate loans with monthly payments. Your lender\'s figures can differ because of fees, insurance, day counts or rounding. It is not financial advice.',
});
