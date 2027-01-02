# Loanrail — Loan Calculator

A free, offline loan calculator: monthly payment, total interest, payoff month, the full amortization schedule, what
extra payments save, and two saved loans side by side. No account, no ads.

- **Store title:** Loan Calculator: Loanrail.
- **Identifier:** `app.runlumi.tiniapps.loancalculator` (the owner's existing App Store record 6855358954, created as
  the placeholder "Loan Calculator: Payline").
- **Design:** [DESIGN.md](DESIGN.md) · **QA:** [QA-checklist.md](QA-checklist.md) · **Market check:**
  [docs/research/2027-01-02-loanrail-market.md](../../docs/research/2027-01-02-loanrail-market.md).
- **Data:** the calculator and saved loans are kept on the phone (`expo-sqlite` key-value store). Backup files and CSV
  exports go only where the user sends them. Anonymous usage statistics per `docs/TELEMETRY.md`, switchable in Settings.
- **Languages:** 34 in the app, 38 App Store listings (`store-locales*.cjs`, model-written, native review pending).

## Code

- `src/core/loan.ts` — amortization in whole cents, extras, year totals, compare.
- `src/core/input.ts` — reading typed numbers in any locale.
- `src/core/parse.ts`, `backup.ts`, `csv.ts`, `loans.ts` — stored state, strict backups, CSV, saved loans.
- `app/` — Calculator, Schedule, Save sheet, Saved loans, Compare, Settings.

## Run

```bash
npm run ios -w @foundry/loanrail
npm test -w @foundry/loanrail
```

Screenshot builds set `EXPO_PUBLIC_DEMO_SEED=1` (a car loan with 100 extra and two saved offers); store builds never do.
