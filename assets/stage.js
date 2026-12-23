/* stage.js: tabs, scroller paddles, "closer look" pills. No scroll-triggered hiding: content is always visible. */
(function () {
  var $ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  $('.tabs').forEach(function (t) { // <div class="tabs" data-for="panel-group"> buttons map to [data-group="panel-group"] children
    var b = $('button', t), g = t.dataset.for && document.querySelector('[data-group="' + t.dataset.for + '"]');
    t.setAttribute('role', 'tablist');
    b.forEach(function (x, i) { x.setAttribute('role', 'tab'); x.onclick = function () { b.forEach(function (y) { y.setAttribute('aria-selected', y === x); }); if (g) [].forEach.call(g.children, function (p, k) { p.hidden = k !== i; }); }; });
  });
  $('.paddles').forEach(function (p) { // paddles drive the .scroll element just before them
    var s = p.previousElementSibling, b = $('button', p); if (!s || b.length < 2) return;
    var step = function (d) { s.scrollBy({ left: d * (s.firstElementChild.offsetWidth + 20), behavior: 'smooth' }); };
    var upd = function () { b[0].disabled = s.scrollLeft < 8; b[1].disabled = s.scrollLeft + s.clientWidth > s.scrollWidth - 8; };
    b[0].onclick = function () { step(-1); }; b[1].onclick = function () { step(1); }; s.addEventListener('scroll', upd, { passive: true }); upd();
  });
  // reel rows start centred; a play button advances its gallery and the dots follow. Nothing moves until it is pressed.
  $('.reel .row').forEach(function (r) { r.scrollLeft = (r.scrollWidth - r.clientWidth) / 2; });
  $('.reel > .dot-btn, .player .dot-btn').forEach(function (b) {
    var reel = b.closest('.reel'), g = reel ? $('.row', reel)[0] : b.closest('.player').previousElementSibling, d = $('.dots i', reel || b.closest('.player')), timer = 0;
    if (!g || !g.children.length) return;
    var at = function () { var m = g.scrollLeft + g.clientWidth / 2, best = 0; [].forEach.call(g.children, function (c, i) { if (Math.abs(c.offsetLeft - g.offsetLeft + c.offsetWidth / 2 - m) < Math.abs(g.children[best].offsetLeft - g.offsetLeft + g.children[best].offsetWidth / 2 - m)) best = i; }); return best; };
    var mark = function () { var i = at(); d.forEach(function (x, k) { x.classList.toggle('on', k === i); }); };
    var go = function () { var n = (at() + 1) % g.children.length, c = g.children[n]; g.scrollTo({ left: c.offsetLeft - g.offsetLeft - (g.clientWidth - c.offsetWidth) / 2, behavior: 'smooth' }); };
    if (d.length > g.children.length) d.slice(g.children.length).forEach(function (x) { x.remove(); });
    g.addEventListener('scroll', mark, { passive: true }); mark();
    b.onclick = function () { var on = !timer; if (on) { go(); timer = setInterval(go, 4000); } else { clearInterval(timer); timer = 0; } b.setAttribute('aria-label', on ? 'Pause' : 'Play'); var u = b.querySelector('use'); if (u) u.setAttribute('href', on ? '#i-pause' : '#i-play'); };
  });
  $('.closer ul').forEach(function (u) { var b = $('button', u); b.forEach(function (x) { x.onclick = function () { var o = x.getAttribute('aria-expanded') === 'true'; b.forEach(function (y) { y.setAttribute('aria-expanded', 'false'); }); x.setAttribute('aria-expanded', !o); }; }); });
})();
