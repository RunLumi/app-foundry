# Zoneflag art log

## 2027-01-01 07:49 +07, App Store banners (app-improve run 20270101-0748)

Tool: Codex CLI `codex exec -s workspace-write`, imagegen skill, built-in `image_gen` mode. No personal data sent.
Prompt: `store/banners/concepts/prompt.txt` (morning lawn, orange marking flags at the heads, evergreen shadows, no words).

| File                    | Size        | Decision                                                                                                                                          |
| ----------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `concepts/header-a.png` | 3840 x 1646 | **Chosen for the product page header.** Five flagged spray heads in a row, about 33–66% of the width, 43–64% of the height: inside the safe area. |
| `concepts/header-b.png` | 3840 x 1646 | Rejected: a ring of flags from above reads as a zone, but the stripes dominate and it is less warm.                                               |
| `concepts/search-a.png` | 1920 x 1280 | Rejected: one flag and one head; pretty, but says "sprinkler" and not what the app adds.                                                          |
| `concepts/search-b.png` | 1920 x 1280 | **Chosen for search results.** Two flags at a valve box lid with a tape measure toward it: the buried part found again.                           |

Exports by `store/banners/make_banners.py`: `header-3840x1646.png` (as delivered) and `search-3840x2560.png` (2x upscale,
lightly sharpened). Both RGB, no alpha. Checked at 100%: no false lettering, no broken shapes; the search image is slightly
soft from the upscale. Not yet seen in App Store Connect's Preview.
