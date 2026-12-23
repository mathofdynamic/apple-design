# Verification
How we know this skill reproduces apple.com's marketing design direction. Made with `design-system-extractor` on 23 December 2026.

## 1. What was captured
- Public URLs discovered: 14,032 (365 page templates, mostly country stores). The sample was cut by hand to 78 US English pages that cover every marketing template: homepage, category overviews, product pages, compare, why/switch, services, store, values, newsroom, retail, legal, 404. Left out: country sites, about 270 individual store pages, 2,600 older news posts.
- Captured and analysed: 76 of 78 at 1440px (measurements come from the first 68). `/services/` serves the same page as `/entertainment/`; one page did not load.
- Dashboard screens: none. This version is for marketing pages only.
- Fonts on the reference: SF Pro Display and SF Pro Text (proprietary, not shipped). Used in the skill: Inter with optical sizing. Two blind judges each ranked Inter first of four (Inter, Geist, Instrument Sans, Hanken Grotesk) for display and for body text. Tracking was then tuned to match measured line widths. All judging used Inter.

## 2. Method
- **Generators:** fresh agents with only the skill and a short brief for an invented brand. New brands every round.
- **Judges:** separate fresh agents, shown unlabeled screenshots of a real page and the candidate at the same width, told to ignore brand, wording and specific imagery. Weighted = 0.15 Typography + 0.15 Colour + 0.20 Layout + 0.20 Components + 0.10 Decorative details + 0.20 Gestalt.
- **References:** homepage (A), a category overview (B), a product page (C). A and B were stitched from settled viewports, because the site unloads images off screen. C is one full-page capture with three stretches cut out: a scroll-driven film that cannot render in a still, a repetitive middle part and most of the legal footnotes.
- **Controls each round:** two real overview pages against each other (calibration, must be 85 or more), a generic page (negative, 60 or less) and a real page from a different well-designed site (75 or less).
- **Pass rule:** raw mean 90 or more, or calibrated 95 or more with raw 85 or more; every page 82 or more; every dimension 80 or more; controls in range.

## 3. Rounds
| round | pages × judges | raw mean | calibrated | lowest page | lowest dimension | calibration | negative | different site | main fixes afterwards |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 3 × 2 | 88.1 | 92.3 | 84.9 | D 78.3 | 95.5 | 14.8 | 22.1 | larger product-page type scale, anti-aliased renderer, signature visual, richer reel, no black band on overviews |
| 2 | 3 × 2 | **90.7** | 94.8 | 86.2 | D 82.8 | 95.7 | 17.2 | 23.1 | passed on the raw score |

The pass is narrow: judge noise is about ±3 points, so 90.7 is not clearly different from 90.

## 4. Final round detail
| page | judges | T | C | L | Comp | D | G | weighted |
|---|---|---|---|---|---|---|---|---|
| A | 2 | 92 | 94 | 96 | 94 | 86 | 93 | **93.2** |
| B | 2 | 92 | 96 | 92 | 94 | 88 | 94 | **92.7** |
| C | 2 | 92 | 88 | 86 | 87 | 75 | 86 | **86.2** |
| alt | 2 | 33 | 30 | 20 | 20 | 17 | 20 | **23.1** |
| calib | 2 | 99 | 94 | 95 | 94 | 96 | 97 | **95.7** |
| neg | 2 | 22 | 30 | 14 | 16 | 10 | 12 | **17.2** |

- PASS similarity: raw 90.7 >= 90.0  OR  calibrated 94.8 >= 95.0 with raw >= 85.0
- PASS lowest page 86.2 >= 82.0
- PASS lowest dimension D=82.8 >= 80.0
- PASS calibration 95.7 >= 85 (judges recognise the site's own pages)
- PASS negative control 17.2 <= 60 (judges can tell a generic page apart)
- PASS different-site control 23.1 <= 75 (judges reject good design that is not this style)
- PASS 3 candidate pages >= 3
- PASS every page and control has >= 2 judges
Raw 90.7 · calibration 95.7 · calibrated 94.8 (passed on raw)

**Verdict: PASS**

## 5. Generalisation test
Three fresh agents built one page each for unrelated brands, using only the skill. Two style judges and one originality judge per page. The pages are unedited.

| example | brand / domain / accent | style score | clearly its own brand? | leaks of reference names |
|---|---|---|---|---|
| clinic | Alder & Reed / physiotherapy / terracotta | 90.5 | yes | 0 |
| budget | Penny Loom / shared budgeting app / violet | 87.3 | yes | 0 |
| farm | Greenrill / solar irrigation / green | 94.1 | yes | 0 |

All three originality judges noted that the page structure follows apple.com closely, and that a "More ways to …" footer line echoes the reference. That line came from the skill's templates.

## 6. Changes after the final round
These were not judged in a further round:
- After round 2, before the examples: 80px product stats, larger captions on black, lighter shadows, denser compare tables, a second pair row. The examples include these.
- After the examples: section titles and footer lines in the templates that matched the reference's own wording were rewritten; the curved-tube solid (`bend`) was fixed; the story reel became scrollable with a working play button. The examples were built before these fixes, so their reel buttons do nothing.

## 7. Known gaps
- **Product photography.** This is the biggest gap, and every judge named it. The reference uses photographs, people and film. The skill offers rendered stand-ins and drawn devices, which read as clean 3D, not photos. Decorative details scored 75 on the product page. Your own photography should close most of this.
- **SF Pro** is replaced by Inter, which has slightly wider, rounder letters.
- **Scroll-driven product films** are not reproduced.
- **Structure is close to the reference,** especially on homepages. Reorder and drop sections to suit the brand.
- The renderer needs WebGL. Without it a soft tint appears instead of the object. Objects with many solids are slow on machines without a graphics chip.
- Mobile layouts were checked by eye at 390px, not judged.
