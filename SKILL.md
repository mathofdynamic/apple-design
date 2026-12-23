---
name: apple-design
description: A complete design direction for landing pages, modeled on apple.com's 2026 marketing design and adapted to ANY brand and product. A calm product stage of full-width light-grey tiles 12px apart, one large lit object per tile, 600-weight Inter headlines at 48-96px that end in a full stop, flat filled and outlined pill buttons in one accent, 28px-radius borderless cards on white/#f5f5f7 bands, galleries that bleed off the right edge, black chapters, dense quiet footnotes. Ships CSS, three page templates (homepage, line-up overview, product detail), an icon sprite and an original canvas "studio" renderer for product stand-ins when no photos exist. Use when building a landing page, homepage, product, category, services, values, compare or news page and no other design system is specified, when the user wants "Apple-like" design, or when this skill is named. It produces the user's own brand and content in this style, never a copy of Apple.
---

# Product stage design direction (modeled on apple.com)

This skill gives any product a proven, high-quality design direction. It borrows **how the reference designs**: staging, rhythm, type, components, colour discipline and restraint. It does not borrow **what it says or sells**. A visitor should feel "this is as polished as Apple", never "this is Apple".

## Step 0: scope
Marketing pages only: anything that sells or explains to a prospective customer. This version has **no dashboard mode**. For screens inside a logged-in product, say so and use another design system; do not stretch these components into an app.

## Step 1: the brand brief (write it down before building)
- **Brand:** name, logo (theirs, or a simple abstract mark) and **one accent colour**, set once in the BRAND block (`--accent`). White 17px text must be readable on it (4.5:1). If the brand colour is too light, darken it for `--accent` and use the original only in art.
- **Product and domain:** what it does, for whom.
- **Voice:** short declarative headlines of 2 to 6 words that end in a full stop. Often two beats ("Less lamp. More light."). Then one plain sentence. Numbers instead of adjectives, each with a footnote.
- **Information architecture:** 7 to 10 one-word nav items, the product line-up, two actions per product (learn, buy), footer groups.
- **The hero object:** the one thing each tile or chapter shows. See Imagery. Decide this before writing HTML.

## Step 2: build
1. Copy the closest template from `assets/` to your output file: `assets/template-home.html`, `assets/template-overview.html` (a category or line-up), `assets/template-product.html` (one product, service or app in depth). Keep the PASTE and INLINE markers untouched. Set the BRAND block.
2. Pick a recipe below. Keep, remove, reorder or add sections by **role** (each has a ROLE comment); more patterns are in `references/sections.md`. Exact values are in `references/design-rules.md`.
3. **Rewrite every word.** No template sentence survives unless it is true for this product.
4. Give every tile and card its own picture (Imagery). An empty card is a defect.
5. Run `python3 <skill-dir>/scripts/build.py your-page.html` to inline CSS, JS and icons.
6. Go through the checklist. Screenshot at 1440 and 390 and look at the result.

## Page recipes (top to bottom, by role)
- **Homepage:** nav → ribbon (news) → 3 full-width tiles (moment, flagship, second line split) → 2-column promo grid of 6 (three rows: one black, one with its copy below the picture) → reel (stories or media) → footnotes and footer. No feature lists, no testimonials, no logo wall: the homepage is a shop window.
- **Line-up / category / plans:** (light bands only, no black section) nav → ribbon → 80px category name + picture nav → line-up scroller with tabs → reasons to buy (white cards) → help me choose banner → one or two pair rows → works-together accordion → link index → footer.
- **Product / feature / app:** nav → sticky local nav with Buy → hero with price bar → highlights with dot pill and play button → closer look → **signature visual** with the first chapter headline → 4 to 7 chapters (alternate white, grey and at most two black) → side by side → bento → reasons to buy → compare → responsibility cards → link index → footer.
- **Services / bundle:** black hero with 80px centred headline and 21px paragraph → one full-bleed media band per service (copy bottom left, white pill + outlined pill) each followed by a small bleeding row → bundle banner → footer.
- **Values / report:** local nav → full-bleed scene hero → highlight cards → chapters with a `.mark` highlighted phrase in the headline → stat pictures (3 tall cards) → `.newslist` → values cards → footer.
- **News:** local nav → `.news` grid (one lead, then halves and thirds) on grey → stories on white → `.newslist`.
- **Compare:** centred 56px title + two links → `.compare` with 3 columns → facts.

## Adapting to any domain
**Changes per brand:** accent, logo, every word, nav and footer IA, objects and pictures, icons, which sections appear.

**Never changes (this is the direction):**
- Neutral bands only: white, #f5f5f7, #fafafc, black. The accent never fills a section background.
- One subject per tile, large (55 to 75% of the tile height), on an empty ground with a soft contact shadow.
- Inter 600 headlines, centred in tiles and chapters, left aligned over galleries. Body 17px. Paragraphs in chapters are 21px/600 grey with the key phrase dark.
- Flat pills: filled accent, then outlined accent, then a chevron text link. No gradients, borders or shadows on controls.
- Cards: 28px radius, no border, no shadow; they separate by background only (white on grey, grey on white). Homepage tiles have square corners.
- Air: 144px above and below every section, 12px between homepage tiles, 20px between cards.
- Galleries start on the content edge and are cut by the right edge of the page.
- Claims have superscript numbers and real footnotes in a dense 12px footer.

## Imagery: the product is the design
The reference depends on excellent product photography, and no stylesheet can replace that. In order of preference:
1. **The user's own product pictures.** Ask for them. Best: cut-outs with transparent background, front or three-quarter view, soft light from the upper left, at least 1600px. Put them in place of a canvas: `<img src="…" alt="…">`. Photos of people or places go full-bleed inside `.shot-card`, `.high`, `.media.bleed` or `.shot-col .pic`, with the subject away from the copy.
2. **Software:** the product's own screens in the drawn devices (`.dev.phone`, `.dev.tablet`, `.dev.laptop`, scale with `--s`), built as live HTML with believable content. Show one screen large rather than three small. Crop the device with the tile's bottom edge.
3. **Stand-ins from the studio renderer** (`assets/studio.js`): lit 3D objects drawn on a canvas from simple solids. `<canvas class="studio" data-object="lamp">`. Presets: speaker, bottle, lamp, mug, jar, box, camera, buds, plant, card, slab, chip, chair, forms. If none fits, **define the product itself** from 4 to 12 solids with `STUDIO.define()`; see `references/imagery.md`. Do not show a mug for a company that does not sell mugs.
4. **The signature visual (product pages):** one large original picture of what the product *does*: light falling, sound spreading, heat rising, water moving, hours passing. Draw it full-bleed in SVG or canvas from fine lines, soft blur and the `--art-*` colours, put the first chapter headline inside it (`.signature`), and let it run into the next section. Invent a new motif for each brand; do not reuse the template's arcs and do not put a ring around the headline.
5. **Atmosphere:** `.scene`, `.scene.night`, `.scene.day` for media with no object. At most two per page.

Tell the user which pictures are stand-ins and should be replaced with photography before launch. For local services, show the tools, the place or the result as objects, not generic icons.

## Restraint
- No gradients on sections or buttons, no glass cards, no glows, no drop shadows on cards, no hairline boxes, no decorative blobs or grids, no emoji.
- No uppercase eyebrows, no pill badges above headlines, no logo walls, no star ratings, no stock testimonials.
- The accent appears on actions, links and a few facts. Headlines are near-black; a `.hue` line is allowed once per page. No bar charts or rows of coloured blocks: show a stat as one big near-black number between small grey labels, under a hairline. Everything else is neutral.
- Vary the pictures: object, close-up, dark set, scene, interface. In the reel at most one card in three is black; the others use saturated sets (`data-set="accent" data-wall="#…"`) with large `.word` titles. On pale cards leave the ground flat; no grey vignettes. No flat vector landscapes or clip-art illustrations. The same render twice on a page (outside a line-up) looks cheap.
- **Don't clone Apple:** no Apple names, slogans, logo shapes, device designs or interface copies. Do not reuse its stock section titles and link lines either (the usual highlights, closer-look, line-up, help-choosing, trade-in and store-line wordings): name each section after what *this* brand would say.

## Non-negotiable rules
- Use the foundation's classes. Do not redefine type sizes, tracking, radii, section padding or button shapes. The only other CSS you add is for the product's own art.
- Product pages use `<body class="product">`, which switches to the larger scale (96px chapters, 56px section heads, 24px intros, 160px padding). Homepage and overview pages do not.
- Type steps: 96/100, 80/84, 64/68, 56/60, 48/52, 40/44, 32/36, 28/32, 24/28, 21/29, 19/23, 17/25, 14/20, 12/16. Nothing between.
- Headlines at most two lines at 1440px. Subheads at most two lines and 40 characters a line in tiles.
- Buttons: 44px high on tiles and heroes, 36px in promo tiles, 24px in the local nav. Two actions at most.
- At least three background changes on every long page; never two identical section layouts in a row.
- Font: Inter from Google Fonts. On request, a brand can put `-apple-system` first in `--font`; judge the design with Inter, because that is what most visitors see.
- Motion: 0.2s colour changes, smooth gallery scrolling. Nothing is hidden until scroll.
- 390px: nav collapses to logo, search, bag, menu; tiles stack at 32px headlines; grids become one column; scrollers show 1.1 cards.

## Checklist (run before you hand over)
- [ ] Brand brief written; one accent set in the BRAND block; white on it passes 4.5:1.
- [ ] Built from a template; markers inlined by `scripts/build.py`.
- [ ] No leftover template copy or names (search for "Fellmark"), nothing from the reference.
- [ ] Every tile, card and chapter has a picture that shows this product or its world; no object cut off by accident; no empty cards.
- [ ] Headlines are short, end in a full stop, and wrap to two lines at most.
- [ ] Section backgrounds alternate; no coloured bands; one or two black moments.
- [ ] Every row of cards has at least four, uses `.scroll`, bleeds right, and has paddles below it (`.cards3` is only for the three responsibility cards).
- [ ] Every number has a footnote. Footer columns hold two link groups each where the brand has them, and end with one helpful contact sentence in the brand's own words.
- [ ] The reel has five large cards, its dots and play button; the highlight row keeps its dot pill and play button; section heads carry a chevron link where there is somewhere to go.
- [ ] Buttons are flat pills; cards have no border or shadow.
- [ ] Screenshots at 1440px and 390px look right; no horizontal page scroll.
- [ ] The user knows which pictures are stand-ins.
