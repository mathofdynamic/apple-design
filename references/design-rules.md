# Measured spec
Measured on 68+ pages of the reference at 1440px (computed styles, checked against zoomed pixels). "Accent" replaces the reference's action colour everywhere.

## Essence
1. A stage: one large lit object per block on empty light grey. 2. Short 600-weight headlines with a full stop. 3. Flat pill pairs in one action colour. 4. Borderless 28px cards and galleries that run off the page. 5. Dense, honest footnotes under very airy sections.

## Tokens
| Token | Value |
|---|---|
| Grounds | #fff · #f5f5f7 (alt) · #fafafc (index) · #000 · #161617 / #1d1d1f (dark cards) |
| Text | #1d1d1f · #6e6e73 secondary · #86868b tertiary and dark-mode secondary · #f5f5f7 on black |
| Rules | #d2d2d7 · nav and footer hairline rgb(0 0 0 / .16) |
| Wells | #e8e8ed (tabs, pills, price bar at 80%) |
| "New" flag | #b64400, 14px/600, sentence case |
| Radii | 28px cards and media · 18px line-up picture cards · 980px buttons · 18px news cards · 0 homepage tiles |
| Shadows | none on cards or buttons |
| Widths | 1260 wide · 980 text, nav and footer · 1440+ bleed |
| Section padding | 144px on overview and values pages · 160px on product pages · 120px above a line-up |
| Gaps | 12px homepage tiles · 20px cards · 24–32px editorial |
| Breakpoints | 1068px and 734px |

## Type (Inter; tracking tuned so line widths match the reference)
| Role | Size/line | Weight | Tracking |
|---|---|---|---|
| Product page chapter | 96/100 | 600 | −.028em |
| Overview page name, big claims | 80/84 | 600 | −.026em |
| Product hero | 64/68 to 80/84 | 600 | −.018 to −.026em |
| Tile headline, compare title | 56/60 | 600 | −.017em |
| Section headline (56/60 on product pages) | 48/52 | 600 | −.016em |
| Promo tile | 40/44 | 600 | −.015em |
| Banner, pair | 32/36 | 600 | −.015em |
| Card title, model name | 28/32 | 600 | −.014em |
| Tile subhead | 28/32 | 400 | −.022em |
| Promo subhead | 21/25 | 400 | −.017em |
| Chapter paragraph | 24/32 on product pages, else 21/29 | 600, grey with dark key phrase | −.012em |
| Body | 17/25 (cards 17/21) | 400 | −.017em |
| Caption, promise line | 17/21 | 600 | −.012em |
| Price, small | 14/20 | 400 | −.012em |
| Nav, footer | 12/16 | 400, heads 600 | −.004 to −.012em |

Sentence case everywhere; the only capitals are 12px news categories. Headlines balance over one or two lines and end in a full stop, except product names.

## Layout
- **Homepage:** ribbon 52px; three tiles 692px high, 12px of white between; promo grid of two 702px columns, 580px high, 12px gap and page margin; reel with 930×523 and 417×234 cards.
- **Tile:** headline starts 56px from the top (53px in promos), subhead 6px below, buttons 17px below that, art fills the rest and touches the bottom.
- **Overview and product:** 90px side margins at 1440; left section heads with an optional text link on the right, 48px above content (72px on product pages).
- **Chapters:** centred 980px column; eyebrow, headline, paragraph up to 817px, picture 980×596 or 1260×710, then stats or icon captions.

## Components
- **Global nav:** 44px, 1024px max, 12px labels at 80% black, 17px line icons. Same ground as what follows it. Black over black heroes.
- **Local nav:** sticky, 52px, name 21/600 left, 12px links, 24px pill right, hairline inside 980px, blurred rgb(250 250 252 / .8).
- **Buttons:** flat fill, no gradient, inner line or shadow (checked in pixels). 44px high with 22px sides at 17px; 36px with 16px sides at 14px; 24px with 11px sides at 12px. Weight 400. Outlined pair: 1px accent line that fills on hover. On photos: white pill with black text.
- **Text link:** accent with a small chevron, no underline until hover.
- **Round buttons:** 36px, rgb(210 210 215 / .64), chevron or plus drawn 2.7 units thick at 56% black.
- **Tabs:** #e8e8ed track, 44px high, selected one is ink with white text.
- **Price bar:** 59px pill, #ededf1, price 17/600, 39px button inside.
- **Cards:** white on grey, 28px radius, 30px padding, 387px high, round plus at the bottom right.
- **Model column:** 372px; picture card 254px; 12px swatches; name; one-line promise; price; filled pill plus text link.
- **Accordion:** 28/600 rows, #d2d2d7 rules, grey chevron, one open.
- **Stats:** ink hairline, 19px grey label, 80/600 number, 19px grey label, 315px wide, two across (`.stats.three` for three at 64px). Outside product pages 14px and 48px.
- **Forms (when needed):** 56px fields, 1px #86868b line, 12px radius, 17px text, white at 80%.
- **Footer:** #f5f5f7, notes 12/16 at 56% black, five columns, legal line above a hairline.

## Dark
Whole pages or single chapters turn black, never dark grey or tinted. Cards on black are #1d1d1f. Links use a lighter accent. Headline #f5f5f7, paragraph #86868b.

## Motion
Colour changes 0.2s; panels 0.32s cubic-bezier(.4,0,.6,1); galleries scroll smoothly. The reference also has scroll-driven product films; this skill does not copy them, because they need produced footage.

## Responsive
At 734px and below: headline 56→32, subhead 28→19, chapter 80→40; single column; scroller cards about 309px; nav 48px with a menu button.
