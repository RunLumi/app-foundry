# Binweigh — product-specific design brief

Status: 1.0.0 brief, 2027-01-02. Statements are **assumptions** until café managers have used the app on a real shift. Demand is not validated.

**Audience and accessibility needs.** Kitchen managers and shift leads who do the bin round in café, bakery and restaurant kitchens. They move fast, often with wet or gloved hands, in bright light and noise. Needs: one-hand entry, targets of at least 48 pt, text that scales to the largest system sizes without clipping, status that never depends on colour alone, and nothing that needs a network.

**One job the first screen must accomplish.** Show how much food went in the bin today and this week, in weight and in money, and start the next discard in one tap.

**Current alternative and point of improvement.** A paper tally sheet by the bin, or a spreadsheet typed up at the end of the week. Binweigh makes the entry faster at the bin, keeps the totals correct without arithmetic, and exports the week in one action.

**Design thesis.** _A ruled kitchen log, weighed to the gram._ The app reads like the sheet taped to the bin, ruled and dated, with the numbers set large and in tabular figures so columns line up. One accent colour marks the one action that matters and the money. Every reason has a symbol and a word as well as a colour. What should endure: entries are never silently edited, a discard is always a weight with a reason, and the week's total is the first thing read.

**Distinct content hierarchy and primary flow.**

1. **Today** (home): a large figure for today's weight and its estimated cost, then a ruled list of today's discards, newest first. One primary action at the bottom: "Log discard".
2. **Log discard** (sheet, one screen): three stages on one screen, all visible at once as stacked blocks. Item (recent items as large chips, a search field below), weight (a keypad with unit toggle and four quick presets: 100 g, 250 g, 500 g, 1 kg), reason (six chips with symbol and word). One dominant action, "Save discard", enabled when an item and a weight are set. Reason defaults to the one used last for that item.
3. **Week**: the signature bar (below) above a ruled table of reasons with weight, cost and share. Below it, the three costliest items. A segmented control switches between this week and last week. Export as CSV is the only toolbar action.
4. **Items**: a list of items with a price per kilogram (optional) and the last time each was discarded. Editing is a sheet. Deleting an item asks for confirmation and keeps its past discards, which keep their cost at the price they were logged with.
5. **Settings**: units (g or oz), week starts on Monday or Sunday, currency (a short fixed list), reminders, the usage-statistics switch, export CSV, back up (JSON), restore (JSON, confirmed), delete all data (confirmed).

**Signature visual element: the bin bar.** One horizontal stacked bar for the week, each segment a reason in its colour, and beneath each segment its symbol, word and share. The same bar appears small on Today. It is the only chart in the app.

**Composition.** Ruled rows of 56 pt with a 1 pt rule in the rule colour. Numbers right-aligned in columns. Cards are not used; sections are separated by rules and generous space. The accent appears only on the primary action, the cost figure and the selected segment.

**Typography.** System font only (SF Pro on iOS, Roboto on Android), chosen on purpose for legibility at wet-hand distance and for Dynamic Type. Numerals use tabular figures everywhere. Scale: display 56 pt semibold for the day's weight, title 28 pt, body 17 pt, caption 13 pt. Line height at least 1.3.

**Semantic colours (light / dark).**

- Surface: paper `#F6F4EF` / graphite `#15171A`
- Raised surface: `#FFFFFF` / `#1F2226`
- Ink: `#1B1D1F` / `#F2EFE8`
- Secondary ink: `#5B6168` / `#A7ADB4`
- Rule: `#D9D4C7` / `#30353B`
- Accent (primary action, cost, selected): `#B4460F` with white ink / `#FF8A4C` with graphite ink
- Reasons (colour plus symbol plus word): overmade `#5E6B7A` / `#9AA7B6`; spoiled `#7A5C2E` / `#D6A56B`; trim `#3F7A48` / `#8FCB98`; expired `#8B3A62` / `#D98BB3`; dropped `#2F6AA3` / `#8DBDE8`; plate `#8C6A12` / `#E2BE5C`
- Every text and symbol pair meets WCAG AA (4.5:1 for text, 3:1 for graphics). A unit test checks the pairs.

**Shape and density.** Corner radius 4 pt at most. 8 pt grid. Density is a ledger's: about six rows on a phone before scrolling. Nothing is pill-shaped except the reason chips, which are rectangular with a 4 pt radius as well.

**Icons.** `@foundry/icons` only, semantic names mapped to SF Symbols and Material Symbols. Outline for idle, filled for selected. Each reason has its own symbol, given by its name in the `@foundry/icons` registry: overmade: `empty`; spoiled: `drop`; trim: `scissors`; expired: `soon`; dropped: `keepLow`; plate: `feed`. No emoji and no text glyphs in labels.

**Motion.** Sheet presentation uses the platform's native sheet. Bars grow over 200 ms with an ease-out curve. Numbers change without animation so they do not jitter. With Reduce Motion on, bars appear at their final width and nothing slides.

**States.**

- Empty Today: the bin symbol, "Nothing logged today", and the "Log discard" action. No text-only empty state.
- Empty Week: the same bin symbol, one line, and the action.
- Loading: none needed; the data is on the device.
- Error on save or export: a short message with the action that failed and a retry button. A failed save never drops the draft.
- Restore: shows the number of items and discards found, then asks for confirmation before replacing data.

**Platform differences.** iOS: native sheets with a drag indicator, share sheet for export, haptic on a saved discard. Android: bottom sheet with a back gesture, the same share intent, no haptic on older devices.

**Anti-patterns.** No streak counter, no "great job" confetti, no shame copy, no gradient hero, no stock illustration of a bin, no scale-of-justice icon, no food-safety or compliance wording, no cost shown as an exact accounting figure, no account sign-in, no advertising.

## Nudge voice and concepts

Voice: dry and kitchen-literate, short, a little wry, never guilt. It speaks about the bin, the prep and the week, and never about the user's streak or worth. Copy is English only in this build. Concepts, each tied to real local state:

- **Heavy day:** yesterday's total was well above the last seven days' average.
- **Quiet day:** the user logged on each of the last three days, and today has no entry by the usual time.
- **Repeat item:** the same item was discarded three times this week.
- **Sunday recap:** the cost of the last complete week (the one that ended before that Sunday) and its biggest reason. If any discard in it has no price, the weight is given instead.

A line claims only what the app's own data shows, and never names an item.

Sample lines (the code must carry at least six per trigger and never repeat a line twice in a row; braces are filled from the log):

- Heavy day: "Yesterday the bin took {weight}, well above your recent days. Worth a look at the prep list?"
- Quiet day: "Three days of weighing, then nothing today. The bin has questions."
- Repeat item: "One item has hit the bin {count} times this week. Worth making less of it?"
- Sunday recap: "Last week in the bin: {amount}. The biggest reason was {reason}."

Cadence: at most one nudge a day, never within two days of the last one, never in quiet hours (21:00–08:00 local), two ignored nudges double the gap, and silence of three weeks stops them for good. Permission is asked after the first saved discard, with one line of reason.

## Review request

Asked once after the third saved discard on three different local days, when the sheet has closed and the app is idle. One attempt per version and one per 120 days at most. Never on launch, never after an error.

## Differences from the closest Foundry apps

Compared with ColdHold (`apps/coldhold/DESIGN.md`) on the six dimensions the release gate uses:

1. **Information hierarchy:** weight and cost lead Binweigh; ColdHold leads with the out-of-range status.
2. **Screen composition:** ruled ledger rows and one bin bar; ColdHold uses a board of units with band scales.
3. **Typography:** tabular system figures with one display number; ColdHold's own type scale and band labels differ.
4. **Shape and density:** flat rules and no cards; ColdHold uses unit cards with scales.
5. **Imagery:** a symbol set for reasons; ColdHold's thermometer scale is its signature.
6. **Motion and interaction:** a keypad with quick presets for weight; ColdHold uses a temperature keypad with a recheck flow.

Compared with Cutweigh (`apps/cutweigh/DESIGN.md`): Cutweigh is a single-cut yield calculator; Binweigh is a dated log of discards, so hierarchy, composition and interaction differ.

The reviewer must confirm at least four of the six against the two sibling briefs before this design is accepted.

## Performance budgets

The numeric limits are set in the JSON block of `docs/templates/APP-DESIGN-BRIEF.md`. Targets for the slowest supported phone: cold start to the usable Today screen at p90 under 1,500 ms; input to first response at p95 under 100 ms; slow frames under 2 % in the scrolling ledger; peak memory under 180 MiB with a year of data; release download under 30 MiB. Measurements on the signed build are not checked in this run (see the release record).

```json
{
  "ios": {
    "coldStartP90Ms": 1500,
    "feedbackP95Ms": 100,
    "slowFramesPercent": 2,
    "peakMemoryMiB": 180,
    "downloadMiB": 30
  },
  "android": {
    "coldStartP90Ms": 1500,
    "feedbackP95Ms": 100,
    "slowFramesPercent": 2,
    "peakMemoryMiB": 180,
    "downloadMiB": 30
  }
}
```
