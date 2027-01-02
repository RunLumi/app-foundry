# DryTrace art log

## 2027-01-02 10:51 +07: App Store banners (run 20270102-1048)

Tool: Codex CLI `codex exec -s workspace-write`, imagegen skill, built-in `image_gen` mode. No personal data sent.
Prompt: `store/banners/concepts/prompt.txt` (four directions). Direction from `DESIGN.md`: teal water and dry sand, the
drying curve falling toward a dashed goal line, the droplet over descending steps of the icon. No words, logos, digits
or UI. Codex generated all four images, then lost its connection ("Reconnecting... 5/5", broken pipe) before writing
them to the folder, so the four files were copied from Codex's output folder by hand (same as the ChangeSlip run).

| File                    | Size        | Verdict |
| ----------------------- | ----------- | ------- |
| `concepts/header-a.png` | 1817 x 866  | **Chosen for the product page header.** A bright empty room being dried: an unbranded teal dehumidifier and air mover in the centre 35–65 % of the width, faint tide line on the wall, daylight; calm, not a disaster photo. |
| `concepts/header-b.png` | 1817 x 866  | Rejected for the header: the droplet on descending steps is on-brand, but the subject sits left of centre and much of it falls outside the centred safe band. A candidate for a later Play feature graphic. |
| `concepts/search-a.png` | 1536 x 1024 | Rejected: a clean pin moisture meter with a blank screen, but it says "meter" rather than "drying log" and competes with meter makers' own art. |
| `concepts/search-b.png` | 1536 x 1024 | **Chosen for search results.** Seven glossy teal bars falling to a dashed goal line, the last one dry green, a droplet above the first: the app's drying curve as an object. Reads at thumbnail size. |

Exports by `store/banners/make_banners.py`: `header-3840x1646.png` and `search-3840x2560.png` (centred cover crop, LANCZOS
upscale and a light UnsharpMask). Both RGB, no alpha. Looked at the full header and a 100 % crop of the search bars and
goal line: no false lettering, broken shapes or visible artifacts; slightly soft from the upscale. Not yet seen in App
Store Connect's Preview.
