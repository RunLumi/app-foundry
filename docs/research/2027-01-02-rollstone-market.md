# Rollstone market check: `dice roller` (2027-01-02)

Gate B1 of the build cycle (run `20270102-0405`). Primary keyword `dice roller` (secondary `rpg dice`, `d20`,
`dnd dice`), US App Store and Google Play. Sources: two web searches on 2027-01-02 (App Store listings, one
TechRadar roundup, listing snippets and quoted App Store reviews). No store analytics, no device runs of rivals:
everything below about rivals is from listings and reviews, and every comparison is a hypothesis until measured.

## Closest competitors

| App | Store | Price model (from listing) | Comparable because |
| --- | --- | --- | --- |
| Twilight Dice: RPG Dice Roller (id1484035065) | App Store | Free with in-app purchases | RPG polyhedral roller with saved rolls |
| Dice Roller ► (id1178898792) | App Store | Free with ads; ad-removal purchase | General dice roller, top result |
| Dice Pro+ / Dice Roller Pro (id1114861974) | App Store | Weekly, monthly, yearly subscriptions plus "Remove Ads $1.99" | Dice roller with subscription-first pricing |
| Dice Roller 3D: Yahtzee, Ludo (id6504456544) | App Store | Free with "VIP" monthly and lifetime tiers | 3D physics dice, board games |
| D&D Beyond Player Tools (id1501810129) | App Store / Play | Free dice; paid tiers for the rest | The strongest free alternative built into a companion app |
| RPG Simple Dice | Google Play | Free | Popular Android RPG roller (TechRadar) |

## Repeated complaints (small sample, dated 2027-01-02)

- **Ads** between or around rolls: "the ads are extremely annoying" (mRPG review), "comes with ads! I HATE ads"
  (Dice Roller ► review); an aggregator summary of Dice Roller ► lists "excessive ad frequency" (n = 83 reviews, 4.4★).
- **Paying to remove ads does not stick**: failed ad-removal purchases and a subscription problem leaving ads in place
  (mRPG review; Dice Roller ► aggregator summary).
- **Subscription-first pricing** for a simple tool: weekly/monthly/yearly plans on Dice Pro+, VIP tiers on Dice
  Roller 3D, free trials that auto-renew.
- **Waiting for physics**: 3D rollers show a table and a throw before the number (observable from listings; not timed).

Sample size is a handful of reviews; treat as themes, not measured frequencies.

## Where Rollstone is better (buildable, and built in 1.0.0)

1. **Core task speed**: the total appears on the tap (no throw animation to wait for; a 280 ms tumble runs alongside
   the already-shown number). A saved roll is one tap from launch; advantage is one segment tap.
2. **Nothing between rolls**: no ads, no purchases, no subscription, no account — the whole app is free.
3. **Honest math**: range, average (exact, including keep-highest/advantage) and where the total landed, under
   every roll; dropped dice drawn, not hidden. None of the listings above mention this.
4. **Notation and taps are one formula**: tap chips or type `4d6kh3`, `2d20kl1`, `1d12+1d6-1`; live, plain-language
   errors.
5. **Accessibility**: adjustable chips and a spoken result summary for VoiceOver/TalkBack; status never by colour.
6. **Data safety**: history of 500 rolls, CSV export, strict backup/restore — rivals gate or omit export.
7. **34 languages** from day one.

Unverified: search volume for the keyword, rivals' timings on a device, whether players value the range line.
Stop condition: if telemetry shows fewer than 30 installs rolling on three distinct days within 60 days of launch,
revisit the listing before adding features.

Sources: apps.apple.com listings id1484035065, id1178898792, id1114861974, id6504456544, id1501810129,
id1330423639 (mRPG); techradar.com "Best dice roller apps and simulators for playing DND online"; marlvel.ai summary
of Dice Roller ►.
