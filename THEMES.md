# GhostLORD-Void — Theme Studio

Customize the profile's visual identity without rewriting its content.

> **GitHub README limitation:** GitHub renders Markdown/HTML but does not execute JavaScript or read `theme.json` as runtime variables. This repository therefore keeps a canonical token file plus copy-ready preset values. After choosing a preset, apply its values to the image URLs in `README.md` and update `theme.json` to match.

## Presets

| Preset | Background | Accent | Secondary | Mood |
|---|---|---|---|---|
| **Void Purple** (default) | `0D1117` | `A78BFA` | `C4B5FD` | Dark, precise, futuristic |
| **Cyber Neon** | `080D0A` | `39FF14` | `00DFA2` | Terminal, high-energy |
| **Arctic** | `F4F8FC` | `2563EB` | `0EA5E9` | Clean, technical, bright |
| **Crimson Ops** | `12090D` | `FB3158` | `FF718D` | Tactical, bold |
| **Matrix** | `050B07` | `00FF66` | `A3FFBF` | Minimal terminal green |

## Design tokens

Edit `theme.json` first. It stores the active preset and all available palette values:

- `background` — stats-card background
- `accent` — primary highlight, icon, ring, and badge color
- `secondary` — title and secondary highlight
- `text` — main readable text
- `muted` — supporting labels and dates
- `banner` — banner asset path

Use six-digit hex values without the leading `#`.

## Apply a preset in README.md

Find the GitHub stats image URLs under **05 / GITHUB SIGNAL** and replace these query values:

| URL parameter | Token |
|---|---|
| `bg_color` / `background` | `background` |
| `title_color` / `ring` / `fire` / `icon_color` | `secondary` or `accent` |
| `text_color` / `sideLabels` | `text` |
| `dates` | `muted` |

For the typing headline, change its `color` parameter to the active `accent`. For the focus badge, change its badge color to the active `accent`. Keep contrast readable; for light backgrounds, use dark text and check that the stats provider supports the selected background.

## Customize beyond color

- **Banner:** replace `assets/ghostlord-void-banner-v2.svg` or edit that SVG.
- **Typography:** change the `font` parameter in the typing SVG URL.
- **Headline:** edit the `lines` parameter in that URL (spaces are encoded as `+`).
- **Badges:** edit the shields.io labels and colors.
- **Stats:** adjust `show_icons`, `layout`, `hide_border`, and the card dimensions.
- **Content layout:** reorder the numbered sections in `README.md`; keep project links and descriptions accurate.

## Theme change checklist

1. Choose a preset or edit the tokens in `theme.json`.
2. Update the README image URL parameters using the mapping above.
3. Adjust badge colors and banner artwork to match.
4. Preview the profile on GitHub desktop and mobile widths.
5. Commit the README and config together so they stay in sync.

Current active preset: **Void Purple**.
