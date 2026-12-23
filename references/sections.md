# Section patterns
Every pattern exists in the templates or below. Copy the markup from the template named in the table, then rewrite it.

| Pattern | Class | Role, when to use | Where |
|---|---|---|---|
| Global nav, ribbon | `.gnav` `.ribbon` | every page; ribbon only with real news | all |
| Local nav | `.lnav` | product, service, values, news pages | product |
| Lead tile | `.tile.art-first` | the campaign or season | home |
| Flagship tile | `.tile` | one product, art from the bottom | home |
| Split tile | `.tile.split` (`.flip`) | rhythm break, one per page | home |
| Black tile | `.tile.dark` `.promo.dark` | the dramatic product, one per page | home |
| Promo grid | `.promos > .promo` (`.foot` puts copy below) | products, services, offers | home |
| Reel | `.reel` `.shot-card` | stories and media | home |
| Page head, picture nav | `.page-head` `.chapters` | category pages | overview |
| Line-up | `.scroll > .model` | models, plans, treatments, rooms | overview |
| Reason cards | `.scroll > .card` (four or more, with `.pic`); `.cards3` for three responsibility cards | why buy, services, values | overview |
| Banner | `.banner` (`.center`) | one invitation with a picture | overview |
| Pair | `.pair` | two equal programmes | overview |
| Works together | `.faqpanel` `.acc` | relations, or a short FAQ | overview |
| Link index | `.index` | before the footer | overview |
| Hero | `.hero` (`.xl` `.tint` `.dark` `.top.center`) + `.pricebar` | product pages | product |
| Highlights | `.scroll.big > .high` (`.night` `.mid`) | 3 to 6 claims with pictures | product |
| Closer look | `.closer` | anatomy of an object or a screen | product |
| Signature visual | `.signature > svg + .chapter` | the first chapter: what the product does, drawn large | product |
| Chapter | `.chapter` + `.media` (`.cut` = huge object cropped by the section edge) + `.stats` or `.caps` | the spine | product |
| Caption gallery | `.scroll > .shot-col` (`.w2`) | details | product |
| Side by side | `.side` | the feature that needs a paragraph | product |
| Bento | `.bento` (`.s6` `.s8`) | short facts | product |
| Compare | `.compare` with `--cols` | 2 or 3 models or plans | product |

## Plans or treatments instead of models
Use `.model` with a device, object or scene in `.pic`, leave out `.sw`, and put the price in `.price`: "$18 per month". Name the one difference in `.line`. For a feature table use `.compare` with `.facts`.

## Services hero and media band
```html
<section class="sec dark" style="text-align:center"><div class="chapter" style="margin-bottom:0"><h1 class="t-96">Every class.<br>One pass.</h1><p class="intro">Swim, climb, stretch and lift at <b>forty studios</b> with a single membership.</p><div class="btns" style="justify-content:center;margin-top:32px"><a class="btn" href="#">Swim a week on us</a></div></div></section>
<section class="shot-card" style="height:548px"><canvas class="studio" data-object="forms" data-set="dark"></canvas>
  <div class="bar" style="left:var(--gutter);right:var(--gutter)"><span class="t-40">Swim before work.<br>Climb after.</span><a class="btn" href="#">Find a class</a></div></section>
```

## Values headline with a highlighted phrase
```html
<header class="chapter"><h2><span class="mark">Grown, milled</span><br>and packed nearby.</h2><p class="intro" style="color:var(--ink)">Nothing in this box travelled more than ninety miles.</p></header>
```

## Stat pictures (three tall cards)
```html
<div class="cards3"><figure class="shot-col"><div class="pic tall night"><canvas class="studio" data-object="bottle" data-set="dark"></canvas><p class="over bot t-28" style="text-align:center">43% less water.</p></div><p><b>Water.</b> We reuse the rinse three times before it leaves the building.</p></figure> … </div>
```

## News grid and list
```html
<section class="sec alt" style="padding-top:52px"><div class="text"><h2 class="t-32" style="margin-bottom:24px">Latest news</h2></div><div class="news">
<a class="lead" href="#"><div class="pic"><canvas class="studio" data-object="lamp" data-set="dark"></canvas></div><div class="copy"><p class="cat">Update</p><h3>A new workshop opens in Portland</h3><time>December 17, 2026</time></div></a>
<a class="half" href="#">…</a><a class="half" href="#">…</a><a href="#">…</a><a href="#">…</a><a href="#">…</a></div></section>
<div class="newslist"><a href="#"><div class="pic">…</div><div><p class="t-12 muted">PRESS RELEASE</p><h3 class="t-17">Headline of the story</h3><time class="t-14 muted">April 16, 2026</time></div></a></div>
```

## Quote (rare)
A customer quote is a chapter: the sentence at `.t-48`, centred, in quotation marks, and the name in `.t-17.muted` below. One per page, only if it is real.

## Contact, booking or waitlist
Centred `.t-56` title, one sentence, then a 480px column of 56px fields (1px #86868b line, 12px radius) and one 44px pill. No illustration beside the form.
