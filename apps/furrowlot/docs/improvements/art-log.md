# Furrowlot art log

## 2026-12-31 13:15 +07: App Store banners (run 20261231-1312)

Tool: Codex CLI `codex exec` 0.172.0, imagegen skill, built-in `image_gen` mode. No personal data sent.

Prompt 1 (one call, four images): no words, letters, numbers, logos, labels, phone, UI or faces. Palette from
`DESIGN.md`: straw-paper cream, dark soil brown, leaf green, one tag-amber accent; calm editorial still life, early
light. header-a: the field from above, long beds of different lengths with furrow lines, a wooden crate of carrots with
a blank amber kraft tag (punched hole) in the central third. header-b: a wash-and-pack table at dawn with a hanging
scale and stacked crates of chard and beets. search-a: one crate of washed carrots with a blank tag beside three soil
bed strips of different lengths, straight down. search-b: three crates (carrots, beetroot, kale) in a row.

Prompt 2 (refinement of search-a): same idea, crate smaller (about 40% of the width, at most 45% of the height,
centred), the three bed strips running across behind and beside it with tidy furrows, generous straw margin.

| File                                  | Size        | Verdict                                                                                                                                 |
| ------------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `store/banners/concepts/header-a.png` | 1914 x 822  | **Chosen for the product page header.** The field from above with one tagged crate in the centre: the app's thesis, beds and a lot tag. |
| `store/banners/concepts/header-b.png` | 1913 x 822  | Rejected: a pleasant farm scene, but a dial scale reads as "the app weighs" (it does not) and the subject sits left of centre.          |
| `store/banners/concepts/search-a.png` | 1536 x 1024 | Rejected: right idea, but the crate fills 68% of the height and overruns the search safe area.                                          |
| `store/banners/concepts/search-b.png` | 1536 x 1024 | Rejected: three crates on boards read as a grocery shelf, not a farm log; crates outside the safe area.                                 |
| `store/banners/concepts/search-c.png` | 1536 x 1024 | **Chosen for search results.** A tagged crate inside three bed strips of different lengths: a little map like the Field tab.            |

Exports by `store/banners/make_banners.py` (centred crop, LANCZOS upscale, light unsharp mask): `header-3840x1646.png`
and `search-3840x2560.png`, RGB, no alpha. Looked at full size and at 100% crops of the safe areas: no false lettering
or broken shapes; slight softness from the 2x upscale. The tag is blank on purpose. Not yet seen in App Store Connect's
Preview.
