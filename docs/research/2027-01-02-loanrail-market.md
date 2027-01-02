# Loanrail market check (B1), 2027-01-02

Primary keyword: `loan calculator` (ASO cohort rank 13). Secondary: amortization, extra payment, mortgage, car loan, EMI.
Method: web search of App Store and Google Play listings and public review aggregators on 2027-01-02. Search
popularity was not measured; ratings and prices are what the listings showed and may change.

## Closest competitors

| App (store) | Model | What the listing or reviews say |
| --- | --- | --- |
| Loan Calculator - Debt Planner (iOS) | Free with ads; $2.99 remove ads, $6.99 unlock all | Reviews: "Ads on Steroids!", uninstalls over ads; key features behind the unlock tier. |
| Loan Calculator Professional (iOS) | Paid / IAP | Reviews: extra-payment fields not calculating correctly; one-time extra left the schedule off when two loans shared a start date. |
| Loan Calculator + (iOS) | Free with IAP | Review: extra costs were added as a payment into the first payment. |
| Loan Master (iOS) | Paid, reviewers fear a move to subscription | Praised for saving loans and showing interest saved. |
| Mortgage / EMI calculators on Google Play (EMI Calculator: Loan, SIP, Tax; Loan EMI Calculator & Planner; Emify) | Free with ads | Broad "all finance calculators" apps; schedules and PDF export, ad-supported, India-focused EMI wording. |

## Top complaints

1. Ads between calculations and "remove ads" upsells.
2. Extra payments calculated wrongly or applied to the wrong month.
3. Key features (schedule export, saving loans, compare) behind a paywall.
4. Cluttered all-in-one finance tools where the loan task is one of many.

## How Loanrail is better on the core task

- **Correct extras, tested**: extra each month and a one-time extra on any payment, worked in whole cents; tests prove
  the schedule repays exactly the principal, that savings equal the difference from the same loan without extras,
  and that an extra larger than the balance stops at the balance (`tests/loan.test.mjs`).
- **Result as you type**: no Calculate button; the payment, total interest, total paid and payoff month update on every
  keystroke, with forgiving reading of "20,000", "20.000" and "6,5" in any locale.
- **Everything free**: schedule, CSV, saved loans, compare, backup — no ads, no unlock tier, no account.
- **Compare in sentences**: which loan costs less in interest and by how much, which has the lower payment.
- **Design and speed**: one page, payment first; a 600-payment schedule computes in well under a millisecond; icons
  and labels on every control; 34 languages; light and dark; screen reader labels on every figure.

## Unverified

Search volume for the keyword; rivals' current prices and ad load (from listings and dated reviews); how a real user
compares the flow against rivals on a device. Honest limit: Loanrail handles fixed-rate monthly loans only (no
biweekly, variable rate, fees or taxes); this is stated in the app and the listing.
