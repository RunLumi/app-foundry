# Boltrun art log

## 2027-01-01 02:00 +07: App Store banners (run 20270101-0151)

Tool: Codex CLI 0.172.0 `codex exec -s workspace-write`, imagegen skill, built-in `image_gen` mode. No personal data
sent. Prompt: `store/banners/concepts/prompt.txt` (four directions, one round). Direction from `DESIGN.md` ("chalk on a
cutting table"): a fern-print upholstery cloth unrolled on a blue-grey table, cream paper pattern pieces, the yellow
tape (#F3C22F) as the one warm accent. No words, numbers, logos or UI. Codex upscaled the header concepts to 3840 x 1646
itself; the search concepts are 1920 x 1280, Apple's smallest accepted search size, so they were not upscaled.

| Concept  | Verdict                                                                                                                                                                                              |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| header-a | **Chosen for the product page header** (`header-3840x1646.png`): the unrolled bolt with three pattern pieces and the tape along the selvedge, in about 26–73% of the width and 33–68% of the height. |
| header-b | Rejected: a standing bolt with shears is pretty but says "fabric shop", not "how much to order".                                                                                                     |
| search-a | **Chosen for search results** (`search-1920x1280.png`): four pieces staggered on chalk repeat lines, the tape at the edge: the app's own layout, at a glance. Subject in about 23–75% by 28–72%.     |
| search-b | Rejected: a finished armchair is the strongest picture, but it shows the result, not the job, and fills the frame outside the safe area.                                                             |

Rejected concepts were deleted after review (they are described here). Both exports are RGB PNG without alpha, looked
at full size and at thumbnail size: no false lettering, broken shapes or visible artifacts. Not yet seen in App Store
Connect's Preview.
