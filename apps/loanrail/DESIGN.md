# Loanrail — design brief

**Store title:** Loan Calculator: Loanrail · **Bundle:** `app.runlumi.tiniapps.loancalculator` · free, offline, no account.
Origin: ASO cohort rank 13 (`docs/research/2026-12-13-offline-aso-top20.md`), keyword `loan calculator`; research app
`apps/ideas/loan-calculator` (renderer prototype, not reused). Market check: `docs/research/2027-01-02-loanrail-market.md`.
The App Store record is the owner's placeholder "Loan Calculator: Payline" (6855358954); the bundle ID follows that
record, not the folder name, so no second record is made. "Payline" was dropped because Payline Data is a US payments
company. Status: first build (cycle run `20270102-1516`). Every decision below is untested with real users; the name
is a hypothesis, not a cleared brand.

## Audience and accessibility

People about to sign, or already paying, a car, personal, student or home loan: at a dealer's desk, on a sofa with a
bank offer open, or deciding whether to pay extra this year. They want the payment and the real cost of the loan in
seconds, in their own number format, without an account or a sales funnel. Needs:

- the monthly payment as the loudest thing on screen (52 pt heavy tabular figures), the total interest next to it;
- VoiceOver and TalkBack: each field is labelled with its unit ("Rate, % per year"); a field that cannot be read says
  why (accessibility hint and a polite live line); the split bar is one image spoken as "Principal 83 percent,
  interest 17 percent"; each schedule row is spoken in full; steppers are adjustable controls;
- 44 pt / 48 dp targets (buttons 56 pt, steppers 48 pt), system text sizes, light and dark;
- never by colour alone: interest is ochre **and** hatched, with a label and amount beside the bar; the lower value in
  Compare carries a check mark and heavier weight; an unreadable field shows a warning symbol and text;
- no motion beyond system transitions, so Reduce Motion needs no special case;
- RTL (Arabic, Hebrew): the layout mirrors, while amounts, number fields and the split bar stay left to right.

## Job and success

Job: know what this loan costs me each month and in total, and what paying extra or choosing another offer changes.
Success: from a cold launch the payment for a new loan is three fields away and updates on every keystroke; the
effect of an extra payment is one field; two offers are compared in four taps from the calculator.

## Thesis

**A ledger, not a lead form.** One page reads like a lender's statement: the payment on a deep green panel (the
"rail"), the split of principal and interest under it, then the four numbers that decide a loan. No ads between
calculations, no "get pre-approved" buttons, no bank login. Exact to the cent, honest that it is an estimate.

## Information architecture and primary interaction

- **Calculator (home)**: the rail (payment, "plus N extra", split bar with legend, total interest, total paid, last
  payment month, number of payments, savings line when extras are set) → fields card (Amount, Rate % per year, Term
  with Years/Months switch, First payment month stepper, divider, Extra each month, One-time extra and its payment
  number) → Schedule and Save loan → "Saved as …" when the figures match a saved loan → estimate note → Start over.
  Header: Saved loans and Settings.
- **Schedule**: every payment grouped under a year header with the year's interest, principal and closing balance;
  Share CSV in the header.
- **Save loan** (sheet): a summary of what is saved, a name, Save / Cancel.
- **Saved loans**: cards with name, payment, amount, rate and term; tap opens on the calculator; tick two and the
  floating Compare button opens the comparison; delete asks first.
- **Compare**: two plain sentences (which costs less in interest and by how much, which has the lower payment), then
  a two-column table: payment, total interest, total paid, last payment, term, rate, amount.
- **Settings**: Export loans (CSV), backup age, Back up, Restore, usage statistics switch, Privacy, Support, Terms.

Primary interaction: type. Every keystroke that reads cleanly recalculates at once (well under 1 ms for 600 rows);
text that does not read keeps the last good figures and says why.

## Composition, typography, colour, shape

- Composition: one column, max 720 pt wide on iPad. The dark green rail at the top is the visual anchor; a paper
  card of fields below; two equal buttons; quiet notes at the foot.
- Type: the system font; all figures heavy, tabular and lining so columns never jump; field labels 15 pt semibold
  with a muted unit; schedule year headers 22 pt heavy.
- Colour (`src/palette.ts`, every text pair ≥ 4.5:1 and bar segments ≥ 3:1, tested): paper ground `#F3EFE6`, forest
  ink `#1C2321`, deep green rail `#173F34` (both themes), cream principal `#F5EFE2`, ochre interest `#D99A32` with
  darker ochre text `#7A4E0E` / `#E6B565` for interest figures, one green action colour (`#1F5C4A` light,
  `#7FC8A9` dark). Warnings in burnt orange.
- Shape: 28 pt rail, 24 pt cards, 14 pt fields, fully rounded buttons; the split bar 14 pt with rounded ends.
- Icons: `@foundry/icons` only (money, number, calendar, today, add, coins, target, list, save, archive, swap,
  finishFlag, trend, info, warning, check, ok).
- Icon art: six equal payment bars on deep green, interest (ochre) shrinking and principal (cream) growing under a
  cream rail: what an amortization schedule is. Drawn in code (`scripts/draw-icon.mjs`).

## States

- First launch: a sample loan (20,000 at 7 % for 5 years, first payment next month) so the page is never blank.
- Nothing borrowed (amount 0): the rail says "Enter an amount to see the payment."; Schedule and Save are disabled.
- A field that cannot be read: warning symbol, one line with the allowed range, the figures keep their last good
  value; leaving the field restores the stored value.
- No saved loans: designed empty state with the folder symbol and one line on how to save.
- 50 saved loans: Save is disabled with the reason shown.
- Unreadable stored data: a warning card; the text is kept aside under `loanrail.state.v1.unreadable` and never
  written over.

## Calculation (see `src/core/loan.ts`)

Fixed rate, monthly payments, monthly rate = yearly rate / 12. Money in whole cents, rates in thousandths of a
percent. Scheduled payment = the annuity payment rounded to the cent; each month's interest = balance × monthly rate
rounded to the cent; extra money goes to principal after the month's interest and scheduled principal; the last
payment clears the balance exactly (rounding never adds a month). Lenders can differ (fees, insurance, day counts,
their own rounding): the app says so on the calculator, in Compare, the store text and the support page.

## Platform differences

iOS: large-title-free stack header, modal save sheet, decimal pad. Android: same layout, material ripple-free pressed
tints, edge-to-edge. Both: system share sheet for CSV and backup files, document picker for restore.

## Distinctness

Against the closest Foundry apps (SpendBook: expense ledger; Swapscale and AmpBench: calculators) and the top
"loan calculator" results (grey form + result table, ads, "pro" upsells):
1. Hierarchy: payment and total cost first, fields second (rivals put the form first and the result at the bottom).
2. Composition: a single continuous page, no "Calculate" button, no tabs.
3. Colour: ledger paper with a forest-green rail and ochre interest, unlike SpendBook's and the rivals' blue/white.
4. Imagery: the split bar and the payment-bars icon show the principal/interest shift instead of a pie chart.
5. Interaction: recalculation on every keystroke with forgiving number reading in any locale.
6. Comparison as sentences ("Car loan B costs 812.40 less in interest") rather than two tables to diff by eye.

## Anti-patterns (never)

Ads, lead forms, "get pre-approved", affiliate links, bank or credit connections, accounts, push notifications,
fake urgency, rate "deals", claims of accuracy beyond the arithmetic, advice on which loan to take.

## Performance budgets

Devices (assumed): iPhone SE (3rd gen) on iOS 26 and Pixel 6a on Android 16. Dataset: 50 saved loans, a 600-payment
schedule. Flow: cold start to the payment on screen, type a new rate, open the schedule and scroll it. Recalculation
measured in headless tests at well under 1 ms in Node; nothing measured on a device yet (founder waiver 2026-12-12).
No network use except the anonymous usage statistics.

```json
{
  "ios": { "coldStartP90Ms": 1500, "feedbackP95Ms": 100, "slowFramesPercent": 2, "peakMemoryMiB": 200, "downloadMiB": 30 },
  "android": { "coldStartP90Ms": 2200, "feedbackP95Ms": 150, "slowFramesPercent": 4, "peakMemoryMiB": 240, "downloadMiB": 30 }
}
```

## Review request

`review.completed()` after saving a loan and on leaving the schedule or a comparison; the prompt is asked only when the
calculator comes back to rest (`useReviewAtRest`), never over a sheet.
