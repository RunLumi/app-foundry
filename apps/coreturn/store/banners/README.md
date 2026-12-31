# Coreturn: App Store banners

Made on 2026-12-31 with the Codex `imagegen` skill (built-in mode). Promotional art, not a screenshot. No words, so one file serves every language.

| File                   | Placement           | Size        |
| ---------------------- | ------------------- | ----------- |
| `header-3840x1646.png` | Product page header | 3840 x 1646 |
| `search-1920x1280.png` | Search results      | 1920 x 1280 |

Header: the hazard bar of the board as a steel rail, with the core tag of the app icon hanging from it. Search: an old alternator on a workbench with the tag tied to it.

Two directions were compared for each placement. The header was then edited once from further away, so that the bar and the tag fit Apple's safe area. `source-*.png` are the originals; `python3 apps/coreturn/store/banners/make_banners.py` (needs Pillow) makes the exports: crop, enlarge with Lanczos, sharpen, fine grain.

Looked at: full size, search-result size and Apple's preview: search page on iPhone (light), product page on iPhone (light and dark) and iPad (dark). Not every combination was looked at.

## Prompts

Header: Wide panoramic banner (it will be cropped to 21:9). A sculptural relief of one very long horizontal bar crossing a near-black enamel wall from edge to edge: brushed steel along its length, and in the centre a glowing section of raised hazard-yellow and near-black slanted stripes, with one blank yellow tag with an eyelet clipped to it. Graphic, minimal, dramatic studio light, fine enamel and metal texture.

Header, edit: Pull the camera back about 25 percent so that the whole striped section, its steel end caps and the hanging tag become smaller and are centred together as one group inside the central 42 percent of the width and 38 percent of the height. The steel bar still runs to both edges. Give the tag a perforated tear line and near-black slanted stripes on its lower stub, like the app icon. Keep the style, light, materials and colours. Add fine enamel texture and a soft light falloff on the wall. No words, letters, numbers or logos.

Search: Landscape 3:2 picture that explains getting a deposit back for an old car part, at thumbnail size. One old car alternator, clean simplified form in dark steel, with a big blank hazard-yellow tag tied to it by a white wire; the tag's square stub has bold slanted near-black stripes behind a perforated tear line. It stands on a pale grey workshop bench against near-black. Bold, simple, instantly readable, refined 3D illustration.

Rules: opaque, full-bleed artwork, NO words, letters, numbers, logos, user interface, phone or device mockup, faces or badges. One focal point centred: the whole main subject fits in the middle 42 percent of the width and 40 percent of the height; calm background art continues naturally to every edge with no border, so the outer edges can be cropped. Palette: near-black ink #14191C, floor grey #DDE2E5, steel, and one strong hazard yellow #FFC629 as the only bright accent. Premium, original, award-level art direction; crisp clean shapes, no artifacts. Largest landscape size and highest quality the tool offers.
