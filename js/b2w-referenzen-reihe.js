/* b2work – Referenzen als waagrecht scrollbare Reihe.
   Die Filter bleiben unverändert; darunter eine feine Fortschrittslinie und zwei Pfeile.
   Ohne JavaScript bleibt das bisherige Raster stehen. */
(function () {
  var sec = document.getElementById('referenzen');
  if (!sec) return;
  var grid = sec.querySelector('[class*="_grid"]');
  var filters = sec.querySelector('[class*="_filters"]');
  if (!grid) return;
  var INK = '60,67,74';
  var st = document.createElement('style');
  st.textContent = ''
    + '.b2w-row{display:flex!important;gap:20px;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x proximity;scrollbar-width:none;-webkit-overflow-scrolling:touch;'
    + '--bleed:max(24px,calc((100vw - 1250px)/2));margin-right:calc(var(--bleed)*-1);padding-right:var(--bleed);scroll-padding-left:0}'
    + '.b2w-row::-webkit-scrollbar{display:none}'
    + '.b2w-row>*{flex:0 0 clamp(280px,31.5%,404px);scroll-snap-align:start}'
    + '.b2w-row:focus-visible{outline:2px solid #4a6f8f;outline-offset:6px}'
    + '.b2w-rownav{display:flex;align-items:center;gap:22px;margin-top:-14px}'
    + '.b2w-rowbar{position:relative;flex:1;height:1px;background:rgba(' + INK + ',.18)}'
    + '.b2w-rowbar i{position:absolute;left:0;top:-.5px;height:2px;width:20%;background:#4a6f8f;transition:width .3s}'
    + '.b2w-rownav button{all:unset;box-sizing:border-box;width:42px;height:42px;border-radius:50%;border:1px solid rgba(' + INK + ',.3);display:grid;place-items:center;cursor:pointer;font-size:16px;color:rgb(' + INK + ');transition:border-color .25s,opacity .25s,background .25s}'
    + '.b2w-rownav button:hover{border-color:rgb(' + INK + ')}'
    + '.b2w-rownav button:focus-visible{outline:2px solid #4a6f8f;outline-offset:2px}'
    + '.b2w-rownav button[disabled]{opacity:.3;cursor:default;border-color:rgba(' + INK + ',.3)}'
    + '.b2w-rownav.is-fit button{visibility:hidden}'
    + '@media (max-width:900px){.b2w-row{--bleed:20px}.b2w-row>*{flex-basis:min(82%,340px)}}'
    + '@media (max-width:600px){.b2w-rownav button{display:none}}';
  document.head.appendChild(st);
  grid.classList.add('b2w-row');
  grid.setAttribute('tabindex', '0');
  grid.setAttribute('role', 'region');
  grid.setAttribute('aria-label', 'Referenzen, waagrecht scrollbar');

  var nav = document.createElement('div');
  nav.className = 'b2w-rownav';
  nav.innerHTML = '<div class="b2w-rowbar" aria-hidden="true"><i></i></div><button type="button" aria-label="Vorherige Referenzen">←</button><button type="button" aria-label="Weitere Referenzen">→</button>';
  grid.parentNode.insertBefore(nav, grid.nextSibling);
  var bar = nav.querySelector('i'), prev = nav.children[1], next = nav.children[2];

  function update() {
    var max = grid.scrollWidth - grid.clientWidth, x = grid.scrollLeft;
    var seen = max > 1 ? (x + grid.clientWidth) / grid.scrollWidth : 1;
    bar.style.width = (Math.min(1, seen) * 100) + '%';
    prev.disabled = x < 2;
    next.disabled = x > max - 2;
    nav.classList.toggle('is-fit', max < 2);
  }
  function step(dir) {
    var card = [].filter.call(grid.children, function (c) { return c.offsetWidth > 0; })[0];
    var w = card ? card.offsetWidth + 20 : grid.clientWidth * .8;
    var n = Math.max(1, Math.floor(grid.clientWidth / w));
    grid.scrollBy({ left: dir * w * n, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  prev.addEventListener('click', function () { step(-1); });
  next.addEventListener('click', function () { step(1); });
  var tick = false;
  grid.addEventListener('scroll', function () { if (tick) return; tick = true; requestAnimationFrame(function () { tick = false; update(); }); }, { passive: true });
  addEventListener('resize', update);
  if (filters) filters.addEventListener('click', function (e) {
    if (!e.target.closest('button')) return;
    setTimeout(function () { grid.scrollLeft = 0; update(); }, 60);
  });
  update();
  addEventListener('load', update);
})();
