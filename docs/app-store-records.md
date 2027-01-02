# App Store Connect records

Every app here that already has an app record at Apple. **Look here before creating a record or registering a bundle ID:** use
the bundle ID and Apple ID from this table, and do not create a second record.

Read back from the App Store Connect API on 2027-01-01: 54 records, 10 of them created that day as empty placeholders
(marked "new") on the owner's request. Clicktick (6854968401) was added the same day by build cycle run `20270101-1029`; Rollstone (6855245626) on
2027-01-02 by build cycle run `20270102-0405`. The nine former previews (see Notes) were added on 2027-01-02 as empty placeholders on the
owner's request, read in App Store Connect in the browser.

## What a placeholder is

- It holds the name, bundle ID and SKU. It has no build, store text, pictures, privacy answers, price or countries.
- It is **not** permission to submit. Every release gate, hold and title check that applied before still applies.
- The name can change until the first submission, the bundle ID only until the first build is uploaded, the SKU never.
- Placeholder names are not trademark-cleared.

## A new app

1. Bundle ID `app.runlumi.tiniapps.<slug without hyphens>`, SKU `tiniapps-<slug>`, primary language English (U.S.), full access.
2. Register the bundle ID through the API, create the record in the browser, then add a row here and `ascAppId` in the app's
   `eas.json` in the same pull request.
3. If Apple says the name is in use, use the store title from `store.config.js` ("Name: What it does", 30 characters at most).

## Records

| Folder                            | App Store name                 | Bundle ID                                      | Apple ID   | SKU                                  |
| --------------------------------- | ------------------------------ | ---------------------------------------------- | ---------- | ------------------------------------ |
| `acrefolio`                       | Septic & Well Log: Acrefolio   | `app.runlumi.tiniapps.acrefolio`               | 6843021694 | `tiniapps-acrefolio`                 |
| `ampbench`                        | AmpBench: Electric Calculator  | `app.runlumi.tiniapps.ampbench`                | 6843359726 | `EX1796481398988`                    |
| `arraytag`                        | Arraytag: Solar Serial Map     | `app.runlumi.tiniapps.arraytag`                | 6853750430 | `tiniapps-arraytag`                  |
| `baby-feeding-log` (new)          | Nest Baby Log                  | `app.runlumi.tiniapps.babyfeedinglog`          | 6855340875 | `tiniapps-baby-feeding-log`          |
| `beadmark`                        | BeadMark: Weld Inspection Log  | `app.runlumi.tiniapps.beadmark`                | 6843360142 | `EX1796481477909`                    |
| `bidwalk`                         | BidWalk: Remodel Estimates     | `app.runlumi.tiniapps.bidwalk`                 | 6843527524 | `EX1796520778400`                    |
| `boltrun` (new)                   | Boltrun: Upholstery Fabric     | `app.runlumi.tiniapps.boltrun`                 | 6854799854 | `tiniapps-boltrun`                   |
| `borderbook`                      | BorderBook: Day Counter        | `app.runlumi.tiniapps.borderbook`              | 6849541935 | `tiniapps-borderbook`                |
| `cabquote`                        | CabQuote: Quotes & Invoices    | `app.runlumi.tiniapps.cabquote`                | 6843527166 | `EX1796520692765`                    |
| `careledger`                      | CareLedger: Bills & Care Log   | `app.runlumi.tiniapps.careledger`              | 6848629273 | `tiniapps-careledger`                |
| `certoak`                         | IT Cert & CPE Tracker: CertOak | `app.runlumi.tiniapps.certoak`                 | 6843022222 | `tiniapps-certoak`                   |
| `chairflow` (new)                 | ChairFlow: Seated Exercises    | `app.runlumi.tiniapps.chairflow`               | 6854800999 | `tiniapps-chairflow`                 |
| `changeslip`                      | ChangeSlip: Change Order Log   | `app.runlumi.tiniapps.changeslip`              | 6843360536 | `EX1796481606187`                    |
| `cleaning-schedule` (new)         | Tempo Household                | `app.runlumi.tiniapps.cleaningschedule`        | 6855340792 | `tiniapps-cleaning-schedule`         |
| `clicktick`                       | Tally Counter: Clicktick       | `app.runlumi.tiniapps.clicktick`               | 6854968401 | `tiniapps-clicktick`                 |
| `countdown-widget` (new)          | Orbit Countdown                | `app.runlumi.tiniapps.countdownwidget`         | 6855341229 | `tiniapps-countdown-widget`          |
| `elderly-routine` (new)           | Daylight Routine               | `app.runlumi.tiniapps.elderlyroutine`          | 6855341249 | `tiniapps-elderly-routine`           |
| `medication-checklist` (new)      | Clarity Medication Log         | `app.runlumi.tiniapps.medicationchecklist`     | 6855341292 | `tiniapps-medication-checklist`      |
| `mileage-log` (new)               | Ledger Mileage                 | `app.runlumi.tiniapps.mileagelog`              | 6855341294 | `tiniapps-mileage-log`               |
| `pet-medication` (new)            | Companion Pet Care: Med Log    | `app.runlumi.tiniapps.petmedication`           | 6855341354 | `tiniapps-pet-medication`            |
| `plant-watering` (new)            | Canopy Plant Care: Watering    | `app.runlumi.tiniapps.plantwatering`           | 6855341455 | `tiniapps-plant-watering`            |
| `rollstone`                       | Dice Roller: Rollstone         | `app.runlumi.tiniapps.rollstone`               | 6855245626 | `tiniapps-rollstone`                 |
| `coilnote`                        | CoilNote: HVAC Superheat Log   | `app.runlumi.tiniapps.coilnote`                | 6843296352 | `EX1796463529534`                    |
| `coldhold`                        | ColdHold: Food Temperature Log | `app.runlumi.tiniapps.coldhold`                | 6843360735 | `EX1796481650309`                    |
| `coreturn`                        | Coreturn: Core Return Tracker  | `app.runlumi.tiniapps.coreturn`                | 6851992339 | `tiniapps-coreturn`                  |
| `crateback`                       | Crateback: Crate Tracker       | `app.runlumi.tiniapps.crateback`               | 6851717563 | `tiniapps-crateback`                 |
| `cutweigh` (new)                  | Cutweigh: Meat Yield Test      | `app.runlumi.tiniapps.cutweigh`                | 6854800013 | `tiniapps-cutweigh`                  |
| `deskbreak`                       | DeskBreak: Seated Stretches    | `app.runlumi.tiniapps.deskbreak`               | 6849111048 | `deskbreak`                          |
| `drytrace`                        | DryTrace: Water Damage Drying  | `app.runlumi.tiniapps.drytrace`                | 6843359197 | `EX1796481281210`                    |
| `eyerest` (new)                   | EyeRest: Eye Break Reminder    | `app.runlumi.tiniapps.eyerest`                 | 6854801155 | `tiniapps-eyerest`                   |
| `flarecheck`                      | FlareCheck: Fire Inspection    | `app.runlumi.tiniapps.flarecheck`              | 6843296289 | `EX1796463484985`                    |
| `flipdeck`                        | Offline Flashcards: Flipdeck   | `app.runlumi.tiniapps.flipdeck`                | 6846722976 | `tini-flipdeck`                      |
| `furrowlot`                       | Furrowlot: Farm Harvest Log    | `app.runlumi.tiniapps.furrowlot`               | 6851717116 | `tiniapps-furrowlot`                 |
| `gridwell`                        | Sudoku Offline: Gridwell       | `app.runlumi.tiniapps.gridwell`                | 6846694038 | `tini-gridwell`                      |
| `hatchpar`                        | Hatchpar: Food Truck Prep List | `app.runlumi.tiniapps.hatchpar`                | 6851716593 | `tiniapps-hatchpar`                  |
| `hireshot` (new)                  | Hireshot: Rental Return Photos | `app.runlumi.tiniapps.hireshot`                | 6854800077 | `tiniapps-hireshot`                  |
| `hoistlog`                        | HoistLog: Elevator Maintenance | `app.runlumi.tiniapps.hoistlog`                | 6843361133 | `EX1796481780896`                    |
| `hullledger`                      | Boat Maintenance: HullLedger   | `app.runlumi.tiniapps.hullledger`              | 6843022064 | `tiniapps-hullledger`                |
| `iepbinder`                       | IEPBinder: School & Therapy    | `app.runlumi.tiniapps.iepbinder`               | 6848627827 | `tiniapps-iepbinder`                 |
| `labtrend`                        | LabTrend: Lab Result Tracker   | `app.runlumi.tiniapps.labtrend`                | 6848671701 | `tiniapps-labtrend`                  |
| `leafcue`                         | Leafcue: Plant Watering        | `app.runlumi.tiniapps.leafcue`                 | 6846710496 | `tini-leafcue`                       |
| `liftsheet`                       | LiftSheet: Car Inspection      | `app.runlumi.tiniapps.liftsheet`               | 6843527369 | `EX1796520738468`                    |
| `loanrail`                        | Loan Calculator: Loanrail      | `app.runlumi.tiniapps.loancalculator`          | 6855358954 | `tiniapps-loan-calculator`           |
| `neckease` (new)                  | NeckEase: Neck Stretch         | `app.runlumi.tiniapps.neckease`                | 6854801242 | `tiniapps-neckease`                  |
| `offline-voice-transcriber` (new) | Offline Voice Transcriber      | `app.runlumi.tiniapps.offlinevoicetranscriber` | 6854801388 | `tiniapps-offline-voice-transcriber` |
| `paintbid`                        | PaintBid: Painting Quotes      | `app.runlumi.tiniapps.paintbid`                | 6848756679 | `tiniapps-paintbid`                  |
| `parentlog`                       | Co-Parenting Log: ParentLog    | `app.runlumi.tiniapps.parentlog`               | 6849541477 | `tiniapps-parentlog`                 |
| `patchyard`                       | Patchyard: Quilt Block Planner | `app.runlumi.tiniapps.patchyard`               | 6851716341 | `tiniapps-patchyard`                 |
| `pitchsquare`                     | PitchSquare: Roof Estimator    | `app.runlumi.tiniapps.pitchsquare`             | 6843358841 | `EX1796481247540`                    |
| `pricerung`                       | Pricerung: Supplier Prices     | `app.runlumi.tiniapps.pricerung`               | 6851716478 | `tiniapps-pricerung`                 |
| `rigatlas`                        | RV Maintenance: RigAtlas       | `app.runlumi.tiniapps.rigatlas`                | 6843021907 | `tiniapps-rigatlas`                  |
| `scalerota`                       | Reptile Tracker: ScaleRota     | `app.runlumi.tiniapps.scalerota`               | 6843022451 | `tiniapps-scalerota`                 |
| `shelfdue`                        | Shelfdue: Shelf Expiry Tracker | `app.runlumi.tiniapps.shelfdue`                | 6851717214 | `tiniapps-shelfdue`                  |
| `shift-calendar` (new)            | Tini Shift Calendar            | `app.runlumi.tiniapps.shiftcalendar`           | 6854800886 | `tiniapps-shift-calendar`            |
| `skeinlot`                        | Skeinlot: Yarn Stash Tracker   | `app.runlumi.tiniapps.skeinlot`                | 6851705263 | `tiniapps-skeinlot`                  |
| `sololedger`                      | SoloLedger: Income & Expenses  | `app.runlumi.tiniapps.sololedger`              | 6849541967 | `tiniapps-sololedger`                |
| `spendbook`                       | Expense Tracker: Spendbook     | `app.runlumi.tiniapps.spendbook`               | 6846874417 | `tini-spendbook`                     |
| `standflow` (new)                 | StandFlow: Sit Stand Reminder  | `app.runlumi.tiniapps.standflow`               | 6854801296 | `tiniapps-standflow`                 |
| `stillbell`                       | Meditation Timer: Stillbell    | `app.runlumi.tiniapps.stillbell`               | 6846739128 | `tini-stillbell`                     |
| `swapscale`                       | Unit Converter: Swapscale      | `app.runlumi.tiniapps.swapscale`               | 6849541234 | `tiniapps-swapscale`                 |
| `sweepproof`                      | SweepProof: Cleaning Log       | `app.runlumi.tiniapps.sweepproof`              | 6849541577 | `tiniapps-sweepproof`                |
| `taillog`                         | TailLog: Aircraft Maintenance  | `app.runlumi.tiniapps.taillog`                 | 6843360098 | `EX1796481516020`                    |
| `unitminute`                      | UnitMinute: Therapy Unit Timer | `app.runlumi.tiniapps.unitminute`              | 6849240539 | `tiniapps-unitminute`                |
| `warranty-tracker` (new)          | Archive Warranty               | `app.runlumi.tiniapps.warrantytracker`         | 6855341360 | `tiniapps-warranty-tracker`          |
| `wingcall`                        | Wingcall: Recital Planner      | `app.runlumi.tiniapps.wingcall`                | 6851981676 | `tiniapps-wingcall`                  |
| `zoneflag` (new)                  | Zoneflag: Sprinkler Zone Map   | `app.runlumi.tiniapps.zoneflag`                | 6854800286 | `tiniapps-zoneflag`                  |

## No record yet

The ideas in `apps/ideas/` have no records. They are unvalidated and use numbered bundle IDs.

## Notes

- **Nine former previews:** `baby-feeding-log`, `cleaning-schedule`, `countdown-widget`, `elderly-routine`, `medication-checklist`,
  `mileage-log`, `pet-medication`, `plant-watering` and `warranty-tracker` still have a development bundle ID
  (`com.streamentry.foundry.<name>.dev`) and a name ending in "Preview" in `app.json`. Change both to the values above before the first
  build for the store.
- **Loanrail** uses the owner's placeholder record 6855358954, created as "Loan Calculator: Payline" for the research idea
  `loan-calculator` (one of the owner's later placeholders, not listed above). Its bundle ID (`loancalculator`) differs from the folder
  name so that no second record is made; build cycle run `20270102-1516` renames the record to the store title before the first
  submission ("Payline" is a US payments company's name).
- "Companion Pet Care" and "Canopy Plant Care" are in use by other developers, so those records carry a longer name.
- `plant-watering` covers the same need as the released Leafcue: Plant Watering. Settle that overlap before any submission.
