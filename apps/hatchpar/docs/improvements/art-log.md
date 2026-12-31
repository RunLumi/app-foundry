# Hatchpar art log

## 2026-12-31 18:18 +07: App Store banners (run 20261231-1815)

Tool: Codex CLI 0.172.0 `codex exec -s workspace-write`, imagegen skill, built-in `image_gen` mode. No personal data
sent. Prompts: `store/banners/concepts/prompt.txt` (four directions) and `prompt-refine.txt` (one refinement round).
Direction from `DESIGN.md`: the pans on the counter. Hotel pans on brushed steel in a food truck at early-morning prep,
steel grey and navy ink, orange for food still to make, teal green for food that is made. No words, logos or UI.

| File                         | Size        | Verdict                                                                                                                  |
| ---------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------ |
| `concepts/header-a.png`      | 1914 x 822  | Best idea (a row of pans at different levels, the app's own board), but the outer pans fall outside the header safe area. |
| `concepts/header-b.png`      | 1914 x 822  | Rejected: one pan of stew says "food", not "how much to make".                                                            |
| `concepts/search-a.png`      | 1536 x 1024 | Best search idea (levels rising like a bar chart), but the pans fill 90% of the width, outside the search safe area.       |
| `concepts/search-b.png`      | 1536 x 1024 | Rejected: top-down grid reads as a buffet; the odd empty pan breaks the grid.                                             |
| `concepts/header-c.png`      | 3840 x 1646 | **Chosen for the product page header.** Refinement of header-a: five pans in about 26–74% of the width, 43–63% of the height. |
| `concepts/search-c.png`      | 1536 x 1024 | **Chosen for search results.** Refinement of search-a: three pans, levels low, medium, full, in 24–76% by 40–62%.         |

Exports by `store/banners/make_banners.py`: `header-3840x1646.png` (header-c as delivered) and `search-3840x2560.png`
(search-c, LANCZOS 2.5x, UnsharpMask 1.6/35/3; a stronger mask gave halos and was dropped). Both RGB, no alpha. Looked at
full size, at 100% crops and at search-thumbnail size: no false lettering, broken shapes or visible artifacts; the search
export is slightly soft from the upscale. Not yet seen in App Store Connect's Preview.
