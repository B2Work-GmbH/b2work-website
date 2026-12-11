/* b2work – Ablauf «So arbeiten wir» als feine Linie mit Punkten.
   Die Linie wächst beim Scrollen, die Punkte und Texte werden der Reihe nach aktiv.
   Desktop: waagrechte Linie; Handy: senkrechte Linie links.
   Ohne JavaScript bleiben die bisherigen Karten stehen. */
(function () {
  var ol = document.querySelector('#ablauf .b2w-steps');
  if (!ol) return;
  var items = [].slice.call(ol.children);
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var C = '#4a6f8f', INK = '60,67,74';
  var st = document.createElement('style');
  st.textContent = ''
    + '.b2w-steps.b2w-line{position:relative;gap:0;margin-top:72px;--p:0}'
    + '.b2w-steps.b2w-line::before,.b2w-steps.b2w-line::after{content:"";position:absolute;left:0;top:4px;height:1px}'
    + '.b2w-steps.b2w-line::before{right:0;background:rgba(' + INK + ',.18)}'
    + '.b2w-steps.b2w-line::after{width:calc(var(--p)*100%);background:' + C + '}'
    + '.b2w-steps.b2w-line li{background:none;border-radius:0;padding:40px 32px 0 0}'
    + '.b2w-steps.b2w-line li::after{display:none}'
    + '.b2w-steps.b2w-line li::before{content:"";position:absolute;z-index:1;left:0;top:0;width:9px;height:9px;box-sizing:border-box;border-radius:50%;border:1px solid rgba(' + INK + ',.4);background:#fdfcf9;transition:background .4s,border-color .4s,box-shadow .4s}'
    + '.b2w-steps.b2w-line li.is-on::before{background:' + C + ';border-color:' + C + ';box-shadow:0 0 0 5px rgba(74,111,143,.12)}'
    + '.b2w-steps.b2w-line b{display:block;width:auto;height:auto;border-radius:0;background:none;color:rgba(' + INK + ',.5);font-size:12px;letter-spacing:.16em;transition:color .4s}'
    + '.b2w-steps.b2w-line li.is-on b{color:' + C + '}'
    + '.b2w-steps.b2w-line h3{margin:12px 0 8px;font-size:21px}'
    + '.b2w-steps.b2w-line h3,.b2w-steps.b2w-line p{transition:opacity .5s,transform .5s cubic-bezier(.2,.7,.2,1)}'
    + '.b2w-steps.b2w-line li:not(.is-on) h3{opacity:.35;transform:translateY(6px)}'
    + '.b2w-steps.b2w-line li:not(.is-on) p{opacity:.25;transform:translateY(6px)}'
    + '@media (max-width:900px){'
    + '.b2w-steps.b2w-line{margin-top:44px}'
    + '.b2w-steps.b2w-line::before,.b2w-steps.b2w-line::after{left:4px;top:0;width:1px;height:auto}'
    + '.b2w-steps.b2w-line::before{right:auto;bottom:0}'
    + '.b2w-steps.b2w-line::after{width:1px;height:calc(var(--p)*100%)}'
    + '.b2w-steps.b2w-line li{padding:0 0 34px 34px}.b2w-steps.b2w-line li:last-child{padding-bottom:0}'
    + '.b2w-steps.b2w-line li::before{top:3px}'
    + '}'
    + '@media (prefers-reduced-motion:reduce){.b2w-steps.b2w-line *,.b2w-steps.b2w-line li::before{transition:none!important}}';
  document.head.appendChild(st);
  ol.classList.add('b2w-line');

  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  var cur = -1;
  function update() {
    var r = ol.getBoundingClientRect(), vh = innerHeight, mobile = innerWidth <= 900, p;
    if (reduce) p = 1;
    else if (mobile) p = clamp((vh * .62 - r.top) / Math.max(r.height, 1));
    else p = clamp((vh * .86 - r.top) / (vh * .48));
    if (Math.abs(p - cur) < .001) return;
    cur = p;
    ol.style.setProperty('--p', p.toFixed(4));
    items.forEach(function (li, i) {
      var at = mobile ? li.offsetTop / Math.max(r.height, 1) : i / items.length;
      li.classList.toggle('is-on', p > at + .012 || p >= 1);
    });
  }
  var tick = false;
  function onScroll() { if (tick) return; tick = true; requestAnimationFrame(function () { tick = false; update(); }); }
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  update();
})();
