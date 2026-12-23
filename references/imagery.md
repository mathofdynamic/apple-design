# Imagery: photos, devices and studio stand-ins

## Slots and what fits them
| Slot | Best picture | Notes |
|---|---|---|
| `.tile .art`, `.promo .art` | one cut-out object, bottom aligned | fills 55 to 75% of the height; may be cropped by the bottom edge on purpose |
| `.model .pic`, `.chapters` | the same object at the same angle for every model | consistency matters more than drama |
| `.high`, `.media.bleed`, `.shot-card` | full-bleed photo, dark set or close-up | keep the copy area calm |
| `.shot-col .pic` | portrait crop, one detail each | vary light and dark cards |
| `.banner .art`, `.pair .art`, `.side .art` | object at three-quarter view | on the card's own ground |

## Studio renderer
`<canvas class="studio" data-object="NAME" aria-label="…"></canvas>` renders once, just before it is visible or when the page is idle, then stays a still image. Before a screenshot, wait for `await STUDIO.ready` (all canvases drawn; slow without a GPU). It needs WebGL; without it the canvas shows a soft tint.

| Attribute | Values |
|---|---|
| `data-color`, `data-color2` | any CSS colour. Default: the accent and a warm white |
| `data-set` | none (transparent, for tiles) · `light` (flat pale ground) · `dark` (falls to pure black at the edges, so it blends into black sections) · `accent` (full-bleed set, for media cards) |
| `data-view` | `yaw,pitch` in degrees. Pitch 6 to 16 looks like product photography; over 30 looks like a map |
| `data-zoom`, `data-pan` | 1.6 to 2.6 with a pan makes a macro shot. `data-pan="0,.7"` moves the object down |
| `data-air` | 0.1 seats the object lower with more white above; use with `data-zoom=".88"` in `.model .pic` |
| `data-wall` | colour of the wall for `accent` and `dark` sets |

### Define the real product
Place this in a script **after** the studio.js script. Units: about 2 units tall, floor at y = 0, front faces +z.
```html
<script>
STUDIO.define('kettle', { view: [28, 10], parts: [
  { s: 'cone', at: [0, .75, 0], r1: .78, r2: .5, h: 1.3, e: .14, c: 'accent', rough: .3 },
  { s: 'cyl',  at: [0, 1.44, 0], r: .46, h: .1, e: .04, c: 'dark' },
  { s: 'ball', at: [0, 1.56, 0], r: .1, c: 'dark' },
  { s: 'pill', at: [-.82, 1.1, 0], rot: [0, 0, 38], r: .09, h: .8, c: 'accent', rough: .3 },
  { s: 'torus', at: [.62, .95, 0], r: .42, t: .07, c: 'dark' }
] });
</script>
```
- Solids: `box {size:[w,h,d], r}`, `cyl {r,h,e}`, `ball {r}`, `pill {r,h}`, `torus {r,t}`, `cone {r1,r2,h,e}`, `bend {from:[x,y,z], via:[x,y,z], to:[x,y,z], r}` (a smooth tube pulled toward `via`; no `at` or `rot`: spouts, handles, cables, straps, necks). Never build a curve from several straight pills. `rot` is in degrees. `cut: true` carves the solid out of everything before it.
- Colours `c`: accent, second, dark, light, metal, glass, glow or any hex. `rough` 0.15 gloss, 0.35 satin, 0.75 matte or fabric. `metal: 1` for bare metal, 0.4 for anodised.
- Rules for believable objects: 4 to 12 solids; real proportions; round every edge (`r`, `e` at least 0.03); two or three materials; one small contrasting detail (a cap, a ring, a button); parts must touch or overlap.
- More than about 14 solids gets slow. For a detailed object, open the page once, save the canvas with `canvas.toDataURL('image/webp')` and use the still image.
- Keep one object per canvas, about 12 to 20 canvases per page.
- Give each object one level of real detail: a seam, a vent of small holes (`cut`), a dial with marks, a label, a foot, a cable. Bare primitives look like toys.
- Look at each render. If a stranger could not name the object, simplify it or change the angle.

## Devices for software
```html
<div class="dev phone" style="--s:.9"><div class="screen">…live HTML…</div></div>
```
`phone` 320×660, `tablet` 760×540, `laptop` 820×532 (times `--s`). Set all sizes inside in `em` so they scale. Inside the screen use a real layout (header, list, chart, input) with specific content, a white or black ground, and the accent once or twice. Put a device in `.art` and let the bottom edge crop it.

## Diagrams and icons
Line icons only, from `assets/icons.svg`: `<svg class="i"><use href="#i-leaf"/></svg>`. Available: search, bag, menu, next, prev, plus, pluso, play, pause, check, leaf, cycle, bolt, box, truck, card, chat, shield, lock, heart, wave, drop, sun, moon, wifi, battery, clock, gear, person, people, home, pin, gift, swap, ruler, spark, chart, cap, hand. Icons support facts at 44 to 52px. They never replace a tile's picture.
