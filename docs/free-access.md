# US free access check · 2 January 2027

[Package evidence and public links](us-download-prices.csv)

Checked the Android identifiers from 65 Expo projects, excluding the internal gallery and Idea Lab. Four public Play listings (DeskBreak, FlipDeck, IEPBinder and Spendbook) showed Install and USD 0. The other 61 returned HTTP 404, including development IDs and all five subscription products. US Apple lookup returned 32 free downloads.

A blank price means unknown. A 404 can mean the package is unpublished or unavailable in this market. The Apple cross-check matches bundle IDs using the US lookup API and developer catalog. An absent purchase label cannot rule out an external account or checkout. No store prices, purchase rights or product IDs changed.

## Repeat the Android check

From the repo root, run `python3 scripts/pricing/verify_play.py docs/us-download-prices.csv`. The check reads Google Play's US SoftwareApplication offer for the matching package and publisher. It never writes to the store. Exit 1 means a paid download was found, 2 means incomplete coverage, 0 means every checked price was zero. Refresh the package inventory separately when adding products. Run `python3 -m unittest scripts.pricing.test_play_price` for parser tests.

## What works without payment

| Product | Free task with one tracked item |
| --- | --- |
| Acrefolio | Keep a system and its service history |
| RigAtlas | Track one RV, its components and service records |
| HullLedger | Track a vessel, its maintenance items and service records |
| CertOak | Keep one credential, renewal cycle and credit entries |
| ScaleRota | Keep one animal and its dated care history |

Run `node --experimental-strip-types --test scripts/tests/offline-history.test.mjs` on Node 22.15+ from the repo root. For each app the test checks the first-item allowance with no store response, creates real records, writes 25 entries, closes SQLite, reloads, edits one entry and verifies the correction after another reopen. It exercises repository SQL with a Node SQLite adapter. It does not drive a signed app, the native billing bridge or the device UI.

On a device, decline purchase and complete the task from a clean install in airplane mode. Reopen, edit and save. Check that a lapsed plan still allows reading and editing previous entries and that a returning buyer can restore. Record the build and results separately.
