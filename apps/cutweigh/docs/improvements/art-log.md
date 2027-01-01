# Cutweigh art log

## 2027-01-01 04:35 +07: App Store banners (run 20270101-0415), not made

Tool: Codex CLI 0.172.0 `codex exec -s workspace-write`, imagegen skill, built-in `image_gen` mode. Prompt:
`store/banners/concepts/prompt.txt` (four directions from `DESIGN.md`: butcher paper, walnut block, oxblood accent, the
cuts of one piece laid out like the block bar; no words). Codex refused: "Your workspace is out of credits. Ask your
workspace owner to refill in order to continue." Refilling is a payment, so it is left to the founder. No image was
generated. Because AGENTS.md makes both banners a condition of submitting a new product, Cutweigh 1.0.0 is not submitted
for review until they exist. Rerun the same prompt once the workspace has credits.

## 2027-01-01 07:49 +07, App Store banners (app-improve run 20270101-0748)

Codex had credits again. Same prompt (`store/banners/concepts/prompt.txt`), Codex CLI `codex exec -s workspace-write`,
imagegen skill, built-in `image_gen` mode. No personal data sent.

| File                    | Size        | Decision                                                                                                                                                              |
| ----------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `concepts/header-a.png` | 1914 x 822  | **Chosen for the product page header.** The broken-down shoulder in a row on paper squares, like a bar of real cuts; about 29–71% of the width: inside the safe area. |
| `concepts/header-b.png` | 1914 x 822  | Rejected: a rolled roast and knives, too close and too generic for a wide header.                                                                                     |
| `concepts/search-a.png` | 1536 x 1024 | **Chosen for search results.** A cut on a bench scale and the other cuts in a descending row: the cutting test at a glance.                                           |
| `concepts/search-b.png` | 1536 x 1024 | Rejected: parcels and a steak, appetising but says "butcher shop", not the test.                                                                                      |

Exports by `store/banners/make_banners.py`: `header-3840x1646.png` and `search-3840x2560.png` (about 2x and 2.5x
upscales, lightly sharpened). RGB, no alpha. Checked at 100%: no lettering, no artifacts, slightly soft. Not yet seen in
App Store Connect's Preview.
