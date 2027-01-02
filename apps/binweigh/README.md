# Binweigh

An offline kitchen food waste log for café, bakery and restaurant kitchens. Log each discard (item, weight, reason) with an estimated cost, and see the week by reason and by item. English only. Free, no account. See `BRIEF.md` (demand not validated, name not cleared) and `DESIGN.md`.

## Commands

```sh
npm test -w @foundry/binweigh          # pure domain tests
npm run typecheck -w @foundry/binweigh
npm run art -w @foundry/binweigh       # redraw assets/ from scripts/draw-art.mjs
npm start -w @foundry/binweigh
```

## Data and privacy

- The log (items, discards, settings) is one versioned JSON file in the app's documents folder. Weights are integer grams; costs are integer minor units, fixed at the price in force when logged.
- Export as CSV, back up and restore as JSON, or delete everything from Settings. There is no account, and what you enter stays on the device unless you export it.
- The app sends anonymous usage statistics through `@foundry/telemetry` (app opens, session length and feature counts, never anything typed). "Share anonymous usage statistics" in Settings turns it off.
- Reminders are local notifications, asked about after the first saved discard. At most one a day, at least two days apart, none between 21:00 and 08:00.

## Known limits

- Only one reminder is scheduled at a time. The next one is planned when the app is next opened, so after a reminder has fired nothing more arrives until then.
- A log file that cannot be opened is left unchanged and Today offers "Try again" and "Restore backup". Restoring first keeps a copy of the file beside the new one.
- Currencies are labels only: nothing is converted.
- Site pages (`site/src/pages/binweigh/`), screenshots, banners and an App Store record do not exist yet.
