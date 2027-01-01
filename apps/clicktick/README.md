# Clicktick: tally counter

A free, offline tally counter. The whole screen is the button and counts on touch-down; each digit sits in its own
window like the wheels of a hand clicker. Every tap is logged, so undo takes back the last one and the session shows
its pace. Reset is a press-and-hold that files the session in history, with a six-second undo.

- **Status:** first build, cycle run `20270101-1029`. Store title "Tally Counter: Clicktick". Demand not validated; the
  name is a working name, not cleared. See `DESIGN.md`, `QA-checklist.md`, `publishing_status.json`.
- **Identifier:** `app.runlumi.tiniapps.clicktick`.
- **Origin:** ASO cohort rank 10 (`docs/ideas/ASO-COHORT.md`); market check `docs/research/2027-01-01-clicktick-market.md`.
- **Languages:** 34 in the app, 38 App Store listings.
- **Exports:** CSV per counter or for everything; a JSON backup file that Restore reads back (strictly: one damaged
  record refuses the whole file, and the data on the phone is copied aside before a restore).

## Where things are

| Path | What it holds |
| --- | --- |
| `src/core/counters.ts` | Every change to a counter: bump, undo, reset (files a session), undo reset, edit, delete |
| `src/core/parse.ts`, `backup.ts` | Reading saved state and backup files, record by record |
| `src/core/pace.ts`, `csv.ts`, `digits.ts` | Pace and clocks, CSV with formula protection, digit windows |
| `src/core/nudge.ts` | Pure nudge planner: triggers, spacing, back-off, silence, line rotation |
| `src/store.ts`, `bell.ts`, `backupFile.ts`, `share.ts` | Storage, local notifications, backup/restore and CSV sharing |
| `src/i18n/` | Typed strings in 34 languages (`locales/`, `nudges/`, `data/`) |
| `app/` | Counters, the counter plate, Edit, History, Settings |
| `scripts/draw-icon.mjs` | Draws the icons (no fonts, no traced art) |

## Rules the code keeps

- The count equals the sum of the session's logged taps; it never goes below 0 or above 999 999 999.
- A reset never deletes: it files the session. Deleting a counter asks first and names what goes.
- Text that could not be read is kept under `clicktick.state.v1.unreadable` and never written over.
- Nudges only after a yes in the app, at most one a day, at least three days apart, fewer when ignored, none after
  three weeks without a visit; every line comes from the user's own counts.
- The review prompt is never shown on the counting screen.
