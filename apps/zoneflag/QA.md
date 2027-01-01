# Zoneflag: what was checked and what was not

2026-12-25, launch-factory run, branch `launch/20261225-zoneflag`, code at `7b6fcdc0`. **Built in code. Never run on a
simulator, an emulator or a device. Not release-ready.** `QA-checklist.md` is the master plus ZF-01 to ZF-40; no case is
ticked and no rubric has a score.

## Ran, with Node 24.22.2

| Command                                     | Result                                                                                                                          |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `npm test -w @foundry/zoneflag`             | exit 0, 103 of 103 pass                                                                                                         |
| `tsc --noEmit` in the app                   | exit 0                                                                                                                          |
| `npm run check`                             | exit 0                                                                                                                          |
| `npm run lint`                              | exit 0                                                                                                                          |
| `npm run doctor`                            | exit 0; nine packages of this app are excluded from it, see below                                                               |
| `npm run format:check`                      | exit 1; 2,850 or so older files. Of those touched here `docs/ideas/top-250.md` and `docs/release-queue.md`, which failed before |
| `npm run site:build`, `npm run site:verify` | exit 0, 138 pages                                                                                                               |
| `expo export --platform ios`, and `android` | exit 0 each, 4.9 and 5.0 MB of bytecode. Shows that Metro bundles it, not that it runs                                          |

The tests run the real storage, files, nudge and review code over a pretend phone with a real SQLite. The door chart was
printed from its HTML with Chromium: one page with 6 and with 48 stations. The system printers of iOS and Android were not
used.

**Web preview, not evidence of the app.** The pages were drawn in a headless browser with react-native-web and with every
native module, gesture and animation replaced by a stand-in. That found jumping layouts and unlabelled tools, now fixed.
Switching views in it showed an empty picture, while opening the same view directly was right. The likely reason is how
the browser measures under a simulated clock, but this is not proven: switch views first on a real build.

## 2027-01-01: first run on a simulator (app-improve run 20270101-0748)

Release simulator build (`EXPO_PUBLIC_DEMO_SEED=1`, no statistics variables), `app-foundry-builds/zoneflag/sim/`, BUILD
SUCCEEDED; pod install needs a UTF-8 locale (`LANG=en_US.UTF-8`). The app ran for the first time. On an iPhone 17 Pro
Max and an iPad Pro 13 simulator (made by `capture-screenshots.mjs` and removed afterwards) Yard, Walk (station 2, front
yard), Valve box (card with the two tapes), Door chart, Repairs and Season opened with the made-up yard: light for the
first four, dark for the last two. Nothing was tapped: the pages were opened by the `-DemoRoute` launch argument.

- **Fixed:** the clock and battery were black on the dark bar of Yard and Walk and on every page in dark mode. The native
  stack draws the status bar itself, so `expo-status-bar` was ignored; each page now names `statusBarStyle` (light on
  Yard and Walk, by the scheme elsewhere). Seen fixed on the rebuilt app in all six captures.
- **Earlier worry, not seen:** the web preview showed an empty picture after switching views. Opened directly, Yard and
  Walk draw the photo with its flags; switching views by hand was not tried.
- Still not checked: every tap, pinch, long press, the keypad, camera, album, share sheet, PDF printing, notifications,
  backup and restore, VoiceOver, Dynamic Type, RTL, Android, a physical device.

## Not checked

- Every screen, gesture, haptic, camera, photo picker, share sheet, notification, permission and review request on a device.
- VoiceOver, TalkBack, right to left, largest text, reduced motion on a device. Performance budgets. Backup near 80 MB.
- Android closing the app while the camera is open: the picture is then lost and has to be taken again.
- Screenshots: six iPhone 6.9" and six iPad 13" from the simulator run above, English only. Settings is not among them.
- No rival was installed. No homeowner has seen the app. The nudge lines were not read aloud by anybody else.
- No native or signed build, no `release:check`, no store record looked for.

## Independent review

One separate agent read the code and attacked it with scripts. It found nine faults. All are fixed; the five that can be
tested without a screen have a test in `tests/reviewed.test.mjs` that failed first. The fixes were not reviewed again.

1. Critical: a double tap on Save view could store one picture twice, and the yard then refused to open.
2. Slow taps (over a third of a second) were swallowed. 3. Show on picture could show the wrong view.
3. A station on which nothing came up could not be finished. 5. A season date could come twice on one day.
4. Nudge words did not fit parts without a picture and sketch views. 7. No slash on the keyboard for sixteenths.
5. Two field pairs did not stack at large text. 9. A head seen again stayed marked as not popping up.

Numbers 2, 3, 7 and 8 are code only and wait for a device.

## Decisions to look at

- **Gesture packages.** `react-native-gesture-handler` 3.5.1, `reanimated` 4.8.1 and `worklets` 0.14.1 are what the repository
  already installs for expo-router. Expo 58 names 3.3, 4.7.1 and 0.13.0. A second copy in this app would be worse, so the
  installed ones are declared and excluded from `doctor`. Their own files allow React Native 0.88. A native build has to
  confirm it.
- **Season dates outlive the 21 days of silence.** AGENTS.md asks for a full stop. A date for October set in May would never
  come, so a date the owner picked is kept, once. Everything else stops. Easy to change in `src/nudge/plan.ts`.
- **English only.** Below the wish for more languages; the words are not collected in one place yet.
- **Costs have no currency.** One home has one.
- A photo that is not used any more is deleted at the next start, not at once.

## Likeness to siblings (Apple 4.3)

Share of 8-token runs of this app's code that also occur in the sibling: Crateback 4.3%, Skeinlot 4.5%. For comparison,
Skeinlot against Crateback by the same count: 5.7%. Most alike: `src/phone/review.ts` (two lines around the shared package),
`src/ids.ts`, `src/ui/useToday.ts`, `src/ui/useUnsaved.ts`, `app/_layout.tsx`. Whether the apps look alike can only be judged on
running builds (ZF-38).
