# ParentLog art log

## 2027-01-01 14:45 +07: App Store banners for 1.0.1

Tool: Codex CLI `codex exec -s workspace-write`, imagegen skill, built-in `image_gen` mode. Prompt:
`store/banners/concepts/prompt.txt`. No personal data sent. No words, people or courtroom items in the pictures.

| File           | Size        | Decision                                                                                                         |
| -------------- | ----------- | ---------------------------------------------------------------------------------------------------------------- |
| `header-a.png` | 3840 x 1646 | **Chosen for the product page header.** Two homes joined by one thread of days, with the handover in the middle. |
| `header-b.png` | 3840 x 1646 | Rejected: handsome, but the brass marker alone does not say two homes.                                           |
| `search-a.png` | 1920 x 1280 | Rejected: the backpack between two doors is small and pale at search-result size.                                |
| `search-b.png` | 1920 x 1280 | **Chosen for search results.** An open log between the keys of two homes: what the app does at a glance.         |

Exports by `store/banners/make_banners.py`: `header-3840x1646.png`, and `search-3840x2560.png` from a centred 1.17x
tighter crop so that the log and keys fill the safe area. RGB, no alpha. Checked at 100% and at search-result size: no
lettering, no broken shapes, slightly soft. Not yet seen in App Store Connect's Preview.
