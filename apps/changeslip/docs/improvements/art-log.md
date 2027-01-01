# ChangeSlip art log

## 2027-01-01 15:29 +07: App Store banners (run 20270101-1518)

Tool: Codex CLI `codex exec -s workspace-write`, imagegen skill, built-in `image_gen` mode. No personal data sent.
Prompt: `store/banners/concepts/prompt.txt` (four directions). Direction from `DESIGN.md`: the carbon-copy slip with a
torn zig-zag edge, warm yellow paper, graphite, plywood; one approval green used once as a stamp shape. No words,
logos or UI. The first attempt hung waiting on stdin and was restarted with stdin closed; the second lost its
connection after generating, so the four files were copied from Codex's output folder by hand.

| File                    | Size        | Verdict |
| ----------------------- | ----------- | ------- |
| `concepts/header-1.png` | 1914 x 822  | Rejected: pad and pencil on a workbench read well, but the empty ring stamp says nothing at a glance. |
| `concepts/header-2.png` | 1914 x 822  | **Chosen for the product page header.** Clipboard on a stud wall, fanned slips with zig-zag edges, one green check; centred, calm blurred framing. The clip sits above the vertical safe band; the slips and check sit inside it. |
| `concepts/search-1.png` | 1536 x 1024 | **Chosen for search results.** Three fanned slips, a bold green check inside the safe area (about 49–72% x 34–63%); reads at thumbnail size. Top edges are torn rough, not zig-zag. |
| `concepts/search-2.png` | 1536 x 1024 | Rejected: an empty ring is ambiguous and the tape measure is cut off at the edge. |

No refinement round was run this time (time budget); a later run may refine the header so the clip also sits in the safe band.

Exports by `store/banners/make_banners.py`: `header-3840x1646.png` and `search-3840x2560.png` (LANCZOS upscale and a light
UnsharpMask). Both RGB, no alpha. Looked at full preview size and a 100% crop of the search check: no false lettering,
broken shapes or visible artifacts; slightly soft from the upscale. Not yet seen in App Store Connect's Preview.
