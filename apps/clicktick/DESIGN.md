# Clicktick — design brief

**Store title:** Tally Counter: Clicktick · **Bundle:** `app.runlumi.tiniapps.clicktick` · free, offline, no account.
Origin: ASO cohort rank 10 (`docs/research/2026-12-13-offline-aso-top20.md`), keyword `tally counter`; research app
`apps/ideas/tally-counter` (renderer prototype, not reused). Market check: `docs/research/2027-01-01-clicktick-market.md`.
Status: first build (cycle run `20270101-1029`). Every decision below is untested with real users; the name is a
hypothesis, not a cleared brand.

## Audience and accessibility

People who count by hand and cannot look down for long: door and event staff counting people in, coaches and
swimmers counting laps and reps, birders and survey volunteers, stocktakers, knitters counting rows, teachers taking
a headcount. Often one-handed, standing, outdoors, sometimes wearing gloves. Needs:

- a tap target as large as the screen allows, which counts on touch-down;
- eyes-free confirmation (a haptic click, on by default, switchable);
- VoiceOver and TalkBack: the plate is an **adjustable** control, so swipe up adds a step and swipe down takes one
  away; it speaks "Laps, 42 of 100";
- screen readers also hear "Goal reached" at the change that crosses the goal and the limit when it is reached
  (`src/core/announce.ts`); minus and undo say the new count;
- Dynamic Type everywhere except the digit windows, which scale to fit the plate;
- contrast 4.5:1 for every text pair in both themes; counter colours are never the only carrier of meaning (each
  counter has its name, and the goal shows a number as well as a ring);
- RTL layout in Arabic and Hebrew with the digit windows kept left to right.

## Job and success

Job: *keep an exact count of one or more things while my eyes are on the things.* Success: after a session the
number on screen equals the number of taps, a mistaken tap can be taken back, and yesterday's totals are still there
and can be sent to a spreadsheet.

## Thesis

**A hand clicker that keeps a diary.** The counting screen is one big plate that looks like the face of a mechanical
tally counter: every digit in its own window. Nothing ever covers it. Behind the plate, every tap is written down
with its time, so the app can undo, show the pace and file the session in history when you reset.

## Information architecture and primary interaction

- **Counters** (home, `app/index.tsx`): one card per counter: colour strip, name, digit windows, goal bar when a goal
  is set. Tapping the card opens it. One dominant action: **Add counter**. Settings in the header.
  Since 1.0.0 (2) each card has a quick-count disc (plus, 48 pt) in its name row: it adds the counter's step without
  opening it (full press, not press-in, so a scroll never counts). Screen readers get it as a custom action on the card.
- **Counter** (`app/count/[id].tsx`): the plate fills the screen between a slim top row (back, name, undo, minus,
  edit) and a slim bottom row (session facts and the reset button). Touching the plate adds the counter's step.
- **Reset** asks for a press-and-hold of about 0.6 s on its own button (never on the plate). It files the session
  in history and shows a banner "Saved to history" with **Undo** for six seconds.
- **Edit** (`app/edit.tsx`, sheet): name, step (1, 2, 5, 10), goal (none or a number with a stepper), colour
  (six swatches), delete with a confirmation that names the count.
- **History** (`app/history/[id].tsx`): past sessions, newest first: date, duration, total, pace. Share as CSV.
  From two sessions on, a bar chart of the last 14 sessions sits on top (newest on the right, also in RTL; bars in
  the plate colour, older ones at 55 %), with "Best" and "Average" under it and one spoken summary (`src/core/chart.ts`).
- **Settings** (`app/settings.tsx`; since 1.0.0 (2) a backup status line, "No backup file yet" or "Backup file made
  N days ago", check symbol up to 14 days, warning symbol after, `src/core/backupAge.ts`): tap click (haptics), keep screen awake while counting, nudges (three kinds and
  the time of day), export everything as CSV, back up, restore, usage statistics switch, privacy, support, terms.

## Composition, typography, colour, shape

- **Plate:** a rounded slab (radius 32) in the counter's colour, with the digit windows centred: each digit a dark
  rounded window (radius 10) with a cream numeral, tabular lining figures, heavy weight. The count has at least four
  windows (leading zeros shown dimmed, like a clicker wheel), more as it grows. Under them a goal bar (a thin track
  that fills, always beside the number "Goal 100"): a bar, not a ring, because it needs no drawing library.
- **Type:** system font (SF Pro / Roboto). Digits 900 weight with tabular figures; names 600; captions 13–15.
- **Colour:** warm paper ground (`#F3EFE6` light, `#121110` dark). Six counter colours (brass, signal red, teal,
  cobalt, moss, plum), each with a text colour that reaches 4.5:1 on it. Digit windows `#17140F` with cream
  `#F6EEDC` numerals in both themes, like the real thing.
- **Shape and density:** large, calm, few elements. Cards radius 24, controls 44 pt minimum, 48 dp on Android.

## Imagery and icons

`@foundry/icons` only, outline at rest, filled when active: `add` (new counter), `decrement` (minus one), `undo`,
`edit`, `history`, `exportTable`, `settings`, `target` (goal), `clock`, `haptics`, `delete`, `number`. App icon: a
brass tally-counter face with four digit windows and the ring of the thumb button, drawn in SVG (no text).

App Store banners (2027-01-02): header = one brass counter on warm charcoal; search = a thumb on the plunger at a
running track. No words. Sources, prompt and export script in `store/banners/`.

## Motion and haptics

- A touch darkens the plate for the length of the press (no spring that could lag fast tapping).
- The goal bar fills as the count grows. With reduced motion everything changes instantly.
- **Haptics — a deliberate exception.** AGENTS.md says no haptic on every tap; for a clicker the click *is* the
  confirmation when the eyes are elsewhere, as on a mechanical counter. So: a light impact on each count, on by
  default, one switch in Settings turns it off. A success haptic when a goal is reached. None on errors.

## States

- **No counters:** a large `number` symbol, "Count anything", one line, **Add counter**.
- **New counter:** created as "Counter 1" (next free number) with step 1, opens directly on the plate.
- **Goal reached:** the bar is full and a check symbol with "Goal reached" appears under the digits.
- **Below zero:** the minus button is disabled at 0 (counts never go negative).
- **History empty:** `history` symbol, "No sessions yet", one line on how reset files a session.
- **Unreadable saved data:** the raw value is kept under `<key>.unreadable` (never overwritten) and the app opens
  empty with a one-line warning; nothing is written over it.
- **Limits:** a count stops at 999 999 999; a session keeps its last 20 000 taps for pace (the total is always
  exact); history keeps the last 1 000 sessions per counter.

## Return nudges

Concept: **the counter remembers what you left on it.** A hand clicker left in a drawer still shows 26; Clicktick
notices the same thing and says it plainly, with your own names and numbers. Three triggers, each tied to real local
state (`src/core/nudge.ts`, pure and tested):

- **Count left running** — a count above zero, untouched for two days: "Laps stopped at 26 · Last tap on Tuesday."
- **Goal within reach** — at least 75 % of a goal, not reached, untouched for a day: "4 to go · Laps is at 26 of 30."
- **Usual day** — three or more sessions of one counter on the same weekday in the last five weeks, nudged on that
  weekday: "Thursday again · Your last Thursday count for Rows was 64." This is the unconventional one: the app
  notices a habit the user never told it about.

Rules: offered once in the app after the first saved session ("Nudge me" / "Not now"), the system permission asked
only after "Nudge me". At most one a day at the chosen hour (9:00, 13:00 or 18:00; never in quiet hours), the first
no sooner than three days out, the gap doubling with each nudge not followed by a visit, none after 21 days without
a visit, none after four ignored in a row until Settings is touched. Every visit cancels and replans. Each kind and
the hour are in Settings. Demo builds schedule nothing. Local notifications only.

Voice: dry, exact, a little wry, like the instrument itself. Use the user's counter name and number. No "we miss
you", no guilt, no streak threats, no emoji, no exclamation marks. Six lines per kind per language (written natively
per language, not translated word for word), rotated so a line never comes twice in a row. English lines live in
`src/i18n/nudges/en.ts`; for example: "{count} and holding · {name}, untouched since {day}. Finished? File it. Not
yet? Carry on." and "Almost a full bar · {name}, {count} of {goal}. {left} left."

## Backup and restore

Back up writes one JSON file (counters, history, settings) and opens the share sheet. Restore reads a picked file
strictly: one damaged or unknown record refuses the whole file and nothing changes. Before replacing, the data on the
phone is copied to `clicktick.state.v1.before-restore`. The device's own settings stay as they are.

## Large text and languages

34 languages (same set as Swapscale), chosen from the device; numbers use Western digits and the device's grouping
in lists. Long names wrap to two lines on cards and truncate on the plate header. Arabic and Hebrew flip the layout
but keep the digit windows left to right.

## Platform differences

iOS: large title on Counters, sheets for Edit. Android: Material symbols, back gesture, 48 dp targets. Both: the
counter screen hides the header and uses its own top row so the plate gets the height.

## Distinctness

Against Foundry apps (closest by interaction: Swapscale's keypad, Stillbell's single big control) and the rivals in
the market check:

1. **Information hierarchy:** one number per screen, nothing else competes; rivals put ads, menus and many buttons
   around it.
2. **Composition:** a full-bleed plate with a slim frame; Swapscale stacks plates and a keypad, Stillbell a dial.
3. **Typography:** digits in separate mechanical windows with dimmed leading zeros; rivals show a plain large number.
4. **Shape and density:** one slab per screen, one colour per counter; cards echo the plate in miniature.
5. **Motion and interaction:** counts on touch-down, adjustable accessibility control, hold-to-reset on a separate
   button, reset that files instead of wiping.

## Anti-patterns

No ads, pop-ups or review prompts while counting (the review request only runs on the Counters screen, after a reset
and after repeat use). No tiny reset next to the plate. No delete without confirmation. No colour-only status. No
confetti. No gamification streaks.

## Performance budgets

- Cold launch to first usable tap: ≤ 1.5 s on a mid-range phone (release build).
- Tap to updated digits: same frame (≤ 16 ms of JS work per tap; no layout change on tap).
- Writes: debounced 300 ms, flushed when the app leaves the foreground; a write never blocks a tap.
- Peak memory ≤ 150 MB with 50 counters and 1 000 sessions; download ≤ 25 MB.
- Measured: none yet (no device in this cycle). Record measurements when a device run happens.
