# Clicktick market check: tally counter (2027-01-01)

Primary keyword `tally counter` (secondary `counter`, `click counter`, `clicker`). ASO cohort rank 10
([cohort](../ideas/ASO-COHORT.md), [scan](2026-12-13-offline-aso-top20.md), scan score 6.02). Search popularity is
still not measured. Sources: App Store and Google Play listings and review aggregators found by web search on
2027-01-01; prices vary by storefront and were not all opened.

## Closest competitors

| App | Store | Model | What holds people back (from listings and 1–3★ reviews) |
| --- | --- | --- | --- |
| Tally Counter° (Michael Tigas) | App Store | Free + subscription | Only **one counter** without the subscription; reviewers say rivals give more for free. |
| Tally Counter – Clicker (N. Jakubczyk-Gajewska) | App Store | Subscriptions, lifetime unlock listed at $49.99 | Features behind a paywall; very few ratings. |
| Counter Pro – Tally Tracker | App Store | Ads, "Remove Ads" $1.99, weekly/monthly/yearly plans | Ads plus three subscription tiers for a counter. |
| Counter Tally Count (id1144352844) | App Store | Ads | Full-screen pop-up ads get tapped by mistake and cost counts; reset needs only a light confirmation; deleting a counter has **no confirmation**. |
| Manual Counter (Tally Clicker) | App Store | Ads | Ads play and **stop counting** until they end. |
| Tally Counter – Clicker App (id967632242) | App Store | Ads | Reset button so small that a tap sometimes adds to the count instead. |
| Tally • Quick Counter | App Store | Subscription | Unlimited tally sets and Watch behind Pro. |
| T Counter, Korop "Tally counter" | Google Play | Ads | History export unclear or missing (a 2023 review asks how to export the history). |

Pattern: the core job is trivial, so rivals earn money by **gating the second counter**, **showing ads on the one
screen where a stray tap costs data**, or **gating history and export**. Reviews punish exactly those three.

## How Clicktick will be better

1. **Core task.** The whole plate is the button and it counts on touch-down, so fast tapping never drops a count.
   Every tap is logged with its time: undo takes back the last one, and the session shows pace (per minute) and the
   time since the last tap. Nothing else ever appears over the plate: no ads, no pop-ups.
2. **Safety.** Reset is a press-and-hold away from the plate, it files the session in history instead of wiping it,
   and a six-second undo brings it back. Deleting a counter asks first and names the count that will go.
3. **Free without limits.** Unlimited counters, step sizes, goals, history and CSV export are free. No subscription,
   no ads, no account.
4. **Design.** A mechanical-counter face: each digit sits in its own window like the wheels of a hand clicker, in
   tabular figures so digits never jump. Each counter has its own colour and a goal ring.
5. **Reach.** 34 app languages and 38 store listings from day one; VoiceOver and TalkBack users count with the
   standard swipe up and down of an adjustable control.
6. **Speed.** No network on the counting path; a tap updates the screen in the same frame and is written within
   300 ms and again when the app leaves the foreground.

## Not claimed and not verified

- No volume-button counting and no home-screen widget in 1.0.0 (both need native code this cycle cannot test).
- Pace and timings are from the phone clock; nothing is certified.
- Demand, conversion and retention are unmeasured; this is a hypothesis to test in the stores.
