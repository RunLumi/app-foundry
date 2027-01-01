# Rollstone — design brief

**Store title:** Dice Roller: Rollstone · **Bundle:** `app.runlumi.tiniapps.rollstone` · free, offline, no account.
Origin: ASO cohort rank 11 (`docs/research/2026-12-13-offline-aso-top20.md`), keyword `dice roller`; research app
`apps/ideas/dice-roller` (renderer prototype, not reused). Market check: `docs/research/2027-01-02-rollstone-market.md`.
Status: first build (cycle run `20270102-0405`). Every decision below is untested with real users; the name is a
hypothesis, not a cleared brand.

## Audience and accessibility

Tabletop players at the table: D&D and other RPG players and game masters, board gamers who lost a die, families
playing a dice game. Usually in a lit room, phone flat on the table or in one hand, rolling between conversation.
They need the result readable from across the table, the formula they always roll one tap away, and trust that the
dice are fair. Needs:

- a total big enough to read at arm's length (88 pt, tabular), and every die visible, kept and dropped;
- VoiceOver and TalkBack: each die chip is an **adjustable** control ("d6, 2 in the tray"; swipe up adds, down takes
  one away), the result is one summary with a polite live region ("Total 17. 4d6 keep highest 3 … 6, 5, 4, 1
  dropped"), saved rolls roll on activate and edit through an action;
- 44 pt / 48 dp targets everywhere (chips are 64 pt, the Roll bar 64 pt high), system text sizes, light and dark;
- state never by colour alone: a dropped die is a dashed outline, struck through, with the word "dropped"; a natural
  20 is a star, a ring and the words "Natural 20"; a natural 1 a warning symbol and "Natural 1";
- Reduce Motion: dice appear without the tumble;
- RTL (Arabic, Hebrew): the screen mirrors, but dice notation, the dice row and the range bar stay left to right,
  because "2d6 + 3" reads the same at every table.

## Job and success

Job: roll the dice my game calls for — including advantage, keep-highest and bonuses — and read the result at once.
Success: from launch, a saved roll is one tap; a new formula is at most four taps (chips, bonus, Roll); the result,
every die and whether it was a natural 20 are readable without scrolling on a 6.1" phone.

## Thesis

**A dice tray, not a casino.** The screen is a slate tray holding bone dice; the total is the loudest thing on it.
No physics toy to wait for, no felt table, no ads between rolls. The builder speaks tabletop notation, so what you
tap and what you type are the same formula, and the math (range, average) is shown honestly.

## Information architecture and primary interaction

- **Tray (home)**: the well (last roll: total, status, dice, formula, range bar) → the builder (formula line with
  Type and Empty buttons, seven die chips d4–d100, Bonus stepper, Normal / Advantage / Disadvantage when the tray has
  one d20) → Saved rolls (chips; tap rolls, pencil or long-press edits) → the Roll bar fixed at the bottom within
  thumb reach. Header: History and Settings.
- **Type dice** (sheet): any notation (`4d6kh3`, `1d12+1d6-1`, `d%`), checked live with one plain reason when wrong.
- **Save roll / Edit saved roll** (sheet): name + notation, Save, Delete with confirmation.
- **History**: newest first, total in a slate tile, name or formula, time, every face (dropped in brackets); tap a
  row to roll it again; Share CSV; Clear with confirmation.
- **Settings**: Roll click, nudges (three kinds + time of day), Export all, Back up, Restore, backup age, usage
  statistics switch, Privacy, Support, Terms.

Primary interaction: tap chips, tap Roll. The tray keeps its formula between launches, so the usual roll is ready.

## Composition, typography, colour, shape

- Composition: one column, max 720 pt wide on iPad. The dark well sits at the top as the visual anchor; the light
  builder card below; saved rolls as free-flowing chips; the terracotta Roll bar floats over the bottom.
- Type: the system font. Totals and dice in heavy tabular lining figures (88 pt total, die faces scale with size);
  section heads in small tracked capitals; notation always left to right.
- Colour (semantic, `src/palette.ts`, all text pairs ≥ 4.5:1, tested):
  - light: limestone ground `#ECE8E1`, card `#FAF8F4`, slate ink `#1E2226`, muted `#555B60`, accent terracotta
    `#A63D26` with white;
  - dark: ground `#101315`, card `#1A1F23`, ink `#ECE8E1`, accent `#E58468` with near-black;
  - the tray is slate in both themes (`#232A2F` / `#0A0D0F`), dice bone `#F4EEDF` with slate numerals, natural 20
    gold `#E8B949`, natural 1 coral `#F2957A`.
- Shape: the well 28 pt radius, cards 24, chips 18 (squarish, die-like), dice 24 % of their size. Chips in the tray
  turn solid ink with a terracotta count badge.

## Imagery and icons

- `@foundry/icons` only; added `dice` (SF `dice` / Material `casino`), `keepHigh`, `keepLow`. Outline weight for
  idle actions; the Roll bar carries the dice symbol.
- App icon: a bone d20 showing 20 with a terracotta d6 behind, on a slate vignette, drawn by `scripts/draw-icon.mjs`
  (own geometry, numerals as strokes). Banners and screenshot backgrounds: see `docs/improvements/art-log.md`.
- Empty states: the well shows a large dice symbol and "Ready"; Saved rolls a dashed card with the save symbol and one
  line; History a large history symbol, a title and a hint.

## Motion and haptics

- Each die lands with a 280 ms tumble (scale 0.6→1, rotate ±24°→0, fade in; `Easing.back`), staggered 18 ms, native
  driver, transform and opacity only. Reduce Motion: no tumble.
- Haptics: a medium impact when dice land (switch "Roll click", on by default), success on a natural 20 and on save,
  selection on chip, bonus and mode changes. Never on errors.
- Pressed chips scale to 0.94; the Roll bar to 0.98.

## Fairness

Faces come from the OS secure random source (`expo-crypto` `getRandomValues`, 64 words at a time) through rejection
sampling (`fairFrom`), so no face is favoured by modulo bias. Tested in `tests/dice.test.mjs`. The app makes no
claim beyond that: no "certified", no "true random".

## States

- First launch: tray holds 1d20, well shows "Ready". No onboarding.
- Empty tray: formula line says "Tap a die to put it in the tray", Roll and Save are disabled.
- Invalid typed notation: warning symbol + one reason (sides, count, keep, …); Use dice disabled.
- 100 dice: chips that would add more are disabled. More than 24 dice: the well draws 24 and lists the rest as text.
- 100 saved rolls: Save explains the limit.
- Unreadable saved data: a warning card; the data is kept aside under `<key>.unreadable` and never written over.
- Restore: whole file checked first; one bad record refuses it; current data kept under `before-restore`.

## Return nudges

Voice: dry, warm, table-side — the friend who remembers the roll everyone still talks about. Concept: the dice
remember. Three kinds, each true from local data (`src/core/nudge.ts`), offered once after the fifth roll:

- **Game night** (`rhythm`): the weekday the user sat down to roll in at least three of the last five weeks, that
  day at their chosen hour. "Friday again — your dice have been out on 4 of the last five Fridays."
- **Last session** (`recap`): two or more days after a sitting (rolls within 3 h of each other) that had a natural
  20. "Your Friday session had 2 of them in 31 rolls. The dice remember."
- **Unrolled saves** (`preset`): a saved roll made two days ago and never rolled. "Fireball is waiting."

Caps: at most one a day, first at least 3 days out, gap doubling after each; back-off after ignored nudges, full
stop after 4 ignored or 21 days; cancelled and re-planned on every visit; local notifications only. Six or more
lines per kind in every language, never the same line twice in a row. Settings: a switch per kind and Morning /
Midday / Evening.

## Review request

`@foundry/review-request`: a completion is leaving History or saving a roll (natural pauses after play); the prompt
may come only as the tray returns to rest, never during a sheet, and at most once per version and 120 days.

## Backup and restore

Back up writes `rollstone-backup-<date>.json` (saved rolls, history, tray) to the share sheet; Restore reads it
strictly and asks before replacing. Export all writes a CSV (time, name, dice, faces, total) with formula-injection
protection.

## Large text and languages

34 languages in-app (`src/i18n/locales`, typed table, missing strings are type errors; plural rules without
Intl.PluralRules). Labels wrap; chips keep notation which never grows. Not native-reviewed.

## Platform differences

iOS: calendar-hour notification triggers, modal sheets with swipe-down. Android: date triggers on a "nudges"
channel, back gesture, Material symbols. Both: share sheet, document picker.

## Distinctness

Against the closest Foundry apps (Clicktick's digit plate, Gridwell's grid, Stillbell's timer) and the competitors
in the market note:

1. **Information hierarchy**: result-first well with the formula's range and average under every roll; rivals show
   a 3D table and hide the math.
2. **Composition**: dark well over a light builder with a floating Roll bar; not a full-screen felt table, not a grid
   of dice buttons.
3. **Typography**: notation as first-class text, typed or tapped, always left to right.
4. **Shape and density**: squarish die chips with count badges, dashed outlines for dropped dice.
5. **Motion**: a brief tumble that never delays the result (no physics wait, no shake to roll).

## Anti-patterns

No 3D physics wait before the result, no ads or interstitials, no "pro" dice skins, no subscription, no confetti,
no colour-only status, no paragraphs on the tray, no claim of certified randomness, no shake gesture (accelerometer
behaviour cannot be verified here).

## Performance budgets

Cold launch to usable tray < 1.5 s on an iPhone 12 / Pixel 6 class device; tap-to-result < 50 ms for 100 dice; tumble
at 60 fps; history of 500 rolls scrolls with FlashList; JS bundle < 3 MB; download < 30 MB. Not measured yet on a
device (founder waiver 2026-12-12).
