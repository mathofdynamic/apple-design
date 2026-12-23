# apple-design

A design-direction skill for AI coding agents (Claude Code and others that read `SKILL.md`). It makes landing pages in a style modeled on **apple.com**'s marketing design: a calm product stage of full-width grey tiles, one large lit object per tile, short headlines that end in a full stop, flat pill pairs, borderless rounded cards and galleries that run off the page. It works for **any brand and product**, and does not copy Apple's content or brand.

## Examples
Built by fresh agents that had only this skill and a one-paragraph brief, for three unrelated brands. Every picture is an original render or live HTML made with the skill, not photography.

| Alder & Reed, physiotherapy clinic | Penny Loom, shared budgeting app | Greenrill, solar irrigation |
|---|---|---|
| ![Alder & Reed](examples/clinic-top.jpg) | ![Penny Loom](examples/budget-top.jpg) | ![Greenrill](examples/farm-top.jpg) |

Full pages and HTML are in [`examples/`](examples/).

## How well does it match?
Blind visual judges compared pages built with this skill against real apple.com pages, ignoring brand and wording. Final score: **90.7 / 100 raw, 94.8 calibrated** (two of the site's own pages score 95.7 against each other; the target is 90 raw or 95 calibrated). That is a narrow pass. Method, controls, every round and the known gaps: [VERIFICATION.md](VERIFICATION.md).

## Install
```bash
git clone https://github.com/mathofdynamic/apple-design ~/.claude/skills/apple-design
```
Then ask for a page, for example: "Build a landing page for a dental clinic called Brightsmile, teal accent, using apple-design."

## Bring your own pictures
This style lives on product photography, which a skill cannot ship. Use your own cut-outs and photos if you have them. Without them, `assets/studio.js` renders original stand-in objects on a canvas from simple shapes, in your colours. They look good, but they are not photographs: replace them before launch.

## What adapts and what stays
| Changes per brand | Stays (the direction) |
|---|---|
| Accent colour, logo, every word, navigation | Neutral bands, flat pills, one accent used for actions |
| Objects, photos, app screens, signature visual | One large subject per tile, soft light, empty ground |
| Which sections appear and in what order | Type scale, spacing, 28px cards, bleeding galleries, footnotes |

## Contents
- `SKILL.md`: brand brief, workflow, page recipes, rules, checklist
- `assets/`: `stage.css`, `stage.js`, `studio.js` (renderer), `icons.svg`, three page templates
- `references/`: measured design rules, section patterns, imagery guide
- `scripts/build.py`: inlines the assets into a page

Marketing pages only. There is no dashboard mode yet.

## Disclaimer
Not affiliated with or endorsed by Apple. This skill describes a visual direction in original code; it contains no Apple logos, copy, images or proprietary fonts. Use it to make your own brand look great, not to imitate Apple.

License: MIT.
