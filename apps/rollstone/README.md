# Rollstone: dice roller

A free, offline dice roller for tabletop games. Tap dice into a slate tray (d4–d100, a bonus, advantage or
disadvantage) or type any notation, tap Roll, and read the total with every die under it — dropped dice outlined,
natural 20s marked, and the formula's range and average below.

- **Status:** first build, cycle run `20270102-0405`. Store title "Dice Roller: Rollstone". Demand not validated; the
  name is a working name, not cleared. See `DESIGN.md`, `QA-checklist.md`, `publishing_status.json`.
- **Identifier:** `app.runlumi.tiniapps.rollstone`.
- **Origin:** ASO cohort rank 11 (`docs/ideas/ASO-COHORT.md`); market check `docs/research/2027-01-02-rollstone-market.md`.
- **Languages:** 34 in the app, 38 App Store listings.
- **Exports:** CSV of every roll; a JSON backup file that Restore reads back strictly.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/core/dice.ts` | Notation parser, canonical form, fair roller, keep/drop, natural 20/1, range and exact average |
| `src/core/tray.ts` | Tray builder (chips, bonus, advantage), rolling into history, saved rolls |
| `src/core/parse.ts`, `backup.ts`, `csv.ts` | Reading saved state and backups record by record, CSV with formula protection |
| `src/core/nudge.ts` | Pure nudge planner: game night, last session, unrolled saves; spacing, back-off, rotation |
| `src/random.ts` | OS secure random source (`expo-crypto`) feeding the fair roller |
| `src/store.ts`, `bell.ts`, `backupFile.ts`, `share.ts` | Storage, local notifications, backup/restore and CSV sharing |
| `src/i18n/` | Typed strings in 34 languages |
| `app/` | Tray, Type dice, Save roll, History, Settings |
| `scripts/draw-icon.mjs` | Draws the icons (own geometry, no fonts) |

## Rules the code keeps

- A roll's total always equals its kept faces plus its flat numbers; a saved roll whose total does not match is
  dropped on load and refuses a restore.
- At most 100 dice, 12 parts, sides 2–1000, numbers up to 1000 in one formula.
- History keeps the newest 500 rolls.

## Run

```sh
npm ci
npm run ios -w @foundry/rollstone
npm test -w @foundry/rollstone
```
