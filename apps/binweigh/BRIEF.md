# Binweigh brief

Status: building (launch-factory run 20270102-142422-93167, 2027-01-02). **Demand not validated.** The owner authorized one new product per run, labeled as not validated. The name is not cleared: originality and trademark checks are still needed before any listing.

## Queue position

- app-foundry top-250 rank 2, reference Q26-A01, "Kitchen food waste log", family Professional. The strategy (`strategy.md`, 23 December 2026) names it as a starting point. Rank 1 (Cash Drawer Count) and rank 3 (Equipment Checkout Ledger) already have prototypes under `apps/ideas/`, so rank 2 is the first unbuilt entry in rank order.
- Overlaps checked on origin/main at dc6938dd: no existing app, prototype, branch or PR for food waste.

## User, job, search

- **User:** café, bakery and restaurant kitchen managers and shift leads who do the bin round.
- **Job:** weigh each discard, give it a reason and a cost, and see the week's total by reason and by item. Keep the record and export it.
- **Primary search phrase (en-US):** "kitchen food waste log". Supporting modifiers (two to four, used only where the app delivers them): offline, no account, café.

## Closest alternatives

Found by web search on 2027-01-02. Store pages were not opened in this run, so dates, review counts and prices are **unknown**.

1. Chill | Food Waste, https://apps.apple.com/app/id6504923762 (App Store)
2. FIT Food Waste Tech, https://apps.apple.com/app/id1672538839 (App Store). Its listing claims a 35 % food-waste reduction. That is the vendor's claim, not verified.
3. Stop Waste, https://apps.apple.com/us/app/id1632986754 (App Store). Aimed at hotels and restaurants; logs each waste stream.
4. BonAppify, https://apps.apple.com/app/bonappify/id6759264092 (App Store). Food waste shown beside water, energy and carbon.
5. WasteCostTracker, https://apps.apple.com/mx/app/wastecosttracker/id6757250556 (App Store). Focus on losses and unsold goods; the page carries Spanish text.

- Enterprise systems, not opened: FAO Optiwaste, https://www.fao.org/platform-food-loss-waste/food-waste/fao-optiwaste/en (an Android app per the FAO page); Winnow and Leanpath (B2B systems with no verified consumer app).
- Closest sibling in this repo: ColdHold (food-service temperature logs, same audience, different job: readings instead of weights and costs). Cutweigh (single-cut yield calculator) shares the weigh-and-cost idea but not the job. Neither is a mode to extend, so this is a standalone listing. The owner can revisit that decision.

## Recurring complaint

**Unknown.** This run did not read any 1–3 star reviews. Store text must not name a complaint until reviews for at least three of the competitors above have been read and dated.

## Our measurable advantage (hypothesis, not measured)

- Logging one discard of an item used recently takes at most three taps and under 10 seconds, with no network and no account.
- The week's total weight and cost is the first number on the Week screen, and one action exports the week as CSV.
- Competitor tap counts and times are **unknown** (not measured). The advantage stays a hypothesis until someone runs the same task on a phone.

## Stop condition

Stop, record the reason, and do not submit if any of these holds:

1. A recently used item cannot be logged in three taps in the reviewer's walk-through.
2. The unit tests cannot confirm the weight, cost and week totals.
3. The design review finds fewer than four of six distinguishing dimensions against ColdHold (see `DESIGN.md`).
4. The build or the repo checks cannot be run in this session.

## Scope and limits

- **Languages:** English only in this build. Other locales are not built. This is a recorded scope decision.
- **Cost** is an estimate from a price per kilogram that the user types for each item. It is not an accounting figure.
- No food-safety, compliance, medical, legal or tax claims.
- Storage is on the device only. Telemetry is the mandatory anonymous usage statistics through `@foundry/telemetry`, nothing else.
