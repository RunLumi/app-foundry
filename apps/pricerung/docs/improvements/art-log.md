# Pricerung art log

## 2026-12-31 23:15 +07: App Store banners (run 20261231-2313)

Tool: Codex CLI 0.172.0 `codex exec -s workspace-write`, imagegen skill, built-in `image_gen` mode. No personal data
sent. Prompts: `store/banners/concepts/prompt.txt` (four directions) and `prompt-refine.txt` (one refinement round).
Direction from `DESIGN.md`: the ladder drawn to scale, printed on carton paper; warm kraft, black print, green only for
the top rung. No words, logos or UI.

| File                    | Size        | Verdict                                                                                                           |
| ----------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------- |
| `concepts/header-a.png` | 1817 x 866  | Best scene (a carton in a store room), but the one-rail mark reads as the letter E: false lettering. Rejected.      |
| `concepts/header-b.png` | 1817 x 866  | Rejected: a painted step stool; outside the header safe area, and the uneven rungs do not read.                     |
| `concepts/search-a.png` | 1536 x 1024 | Rejected: one-rail mark reads as E.                                                                                |
| `concepts/search-b.png` | 1536 x 1024 | Rejected: cut-card mark reads as F.                                                                                |
| `concepts/header-c.png` | 1914 x 822  | **Chosen for the product page header.** header-a's scene with the app icon's two-rail ladder; mark in 42–58% x 36–69%. |
| `concepts/search-c.png` | 1536 x 1024 | **Chosen for search results.** One carton on warm paper with the same mark; mark in about 43–64% x 37–72%.           |

The refinement prompt asked for the icon's mark (two rails, a wide green top rung, two black rungs). Codex removed rail
stubs above the green rung in a second pass of the same round; the files above are that pass.

Exports by `store/banners/make_banners.py`: `header-3840x1646.png` and `search-3840x2560.png` (LANCZOS upscale and a
light UnsharpMask). Both RGB, no alpha. Looked at full size, at a 100% crop of the search export and at thumbnail size: no
false lettering, broken shapes or visible artifacts; slightly soft from the upscale. Not yet seen in App Store Connect's
Preview.
