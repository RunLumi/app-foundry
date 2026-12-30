# Patchyard art log

## 2026-12-31 04:40 +07: App Store banners (run 20261231-0343)

Tool: Codex CLI `codex exec`, imagegen skill, built-in `image_gen` mode. No personal data sent.

Prompt (one call, four images): no words, letters, numbers, logos or UI. A deep green ruled cutting mat; a pieced quilt of
crisp geometric blocks (half-square-triangle pinwheels, flying geese, a simple star) in indigo, cream, brick red and
mustard gold cotton; one thin magenta stitch or marker line as the only accent; soft daylight, top-down. header-a: a
quilt top on the mat with cut strips beside it, key subject in the central third. header-b: one pinwheel block and its
cut triangles in a row, magenta line under them. search-a: a small pinwheel quilt centred on the mat with folded
fabrics. search-b: strips cut to width beside finished blocks.

| File                                  | Size        | Verdict                                                                                                                             |
| ------------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `store/banners/concepts/header-a.png` | 1914 x 822  | **Chosen for the product page header.** One focal quilt in the centre, strips framing it. Sampler of block types: art, not a claim. |
| `store/banners/concepts/header-b.png` | 1914 x 822  | Rejected: strongest idea, but the block sits at the far left, outside Apple's header safe area.                                     |
| `store/banners/concepts/search-a.png` | 1536 x 1024 | **Chosen for search results.** One repeated block with sashing, cornerstones and a border: what the app plans.                      |
| `store/banners/concepts/search-b.png` | 1536 x 1024 | Rejected: reads as a fabric swatch board, not a quilt.                                                                              |

Exports by `store/banners/make_banners.py` (centred crop, LANCZOS upscale, light unsharp mask):
`header-3840x1646.png` and `search-3840x2560.png`, RGB, no alpha. Looked at full size and at 100% crops: no false
lettering, broken shapes or visible upscale artifacts; slight softness from the 2x upscale. Not yet seen in App Store
Connect's Preview.
