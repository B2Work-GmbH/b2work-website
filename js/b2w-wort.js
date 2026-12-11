/* b2work – Startbild Variante «Wort»
   Das Wort «b2work» steht im Feld feiner Linien. Beim Scrollen geht es in sieben Puzzleteile
   auseinander, jedes Teil trägt eine Leistung. Am Schluss fügt es sich wieder zusammen
   und geht in den Claim über (mit Bild dahinter).
   Eigenes Werk, Canvas 2D, ohne Bibliotheken. Gleiche HTML-Struktur wie b2w-lines.js. */
(function () {
  var hero = document.querySelector('.b2w-vhero');
  var cv = document.querySelector('.b2w-canvas');
  if (!hero || !cv) return;
  var ctx = cv.getContext('2d');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  var pitch = document.querySelector('.b2w-vcontent');
  var claim = document.querySelector('.b2w-claim');
  var scrollHint = document.querySelector('.b2w-vscroll');
  var photo = document.querySelector('.b2w-vphoto');
  if (photo) { photo.style.opacity = 0; photo.style.visibility = 'hidden'; }
  var groups = [].slice.call(document.querySelectorAll('.b2w-grp'));
  var GC = groups.map(function (g) { return (g.style.getPropertyValue('--c') || '#4a6f8f').trim(); });
  var WORD = 'b2work', NP = 7;               // sieben Teile = sieben Leistungen
  var cw = 0, ch = 0, mobile = false, T = 0;
  var N = 34;                                // Anzahl Feldlinien
  var INK = '60,67,74', KEY = '74,111,143';
  var FONT = (getComputedStyle(document.documentElement).getPropertyValue('--font-kit-header-font') || '').trim() || 'Questrial';

  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function ease(a, b, p) { var t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); }
  function mix(a, b, t) { return a + (b - a) * t; }
  function hexA(hex, a) {
    var h = hex.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&');
    var n = parseInt(h, 16); return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')';
  }

  // Kurztitel für schmale Bildschirme
  var SHORT = ['Beratung', 'Planung', 'Lichtplanung', 'Nachweise', 'Blitzschutz', 'Brandmelder', 'Bauleitung'];
  function titles() {
    groups.forEach(function (g, k) { var b = g.querySelector('b'); if (!b) return;
      if (!b.dataset.full) b.dataset.full = b.textContent;
      b.textContent = mobile ? (SHORT[k] || b.dataset.full) : b.dataset.full; });
  }

  // ---- Wort und Puzzleteile ----
  var off = document.createElement('canvas'), WW = 0, WH = 0, B = [], KN = 0;
  function build() {
    var fs = cw < 560 ? Math.min(cw * .21, ch * .145) : mobile ? Math.min(cw * .2, ch * .26) : Math.min(cw * .17, ch * .3);
    var octx = off.getContext('2d');
    octx.font = '400 ' + fs + 'px ' + FONT + ', sans-serif';
    var pad = fs * .05;
    WW = octx.measureText(WORD).width + pad * 2; WH = fs * 1.04;
    off.width = Math.ceil(WW * DPR); off.height = Math.ceil(WH * DPR);
    octx = off.getContext('2d');
    octx.setTransform(DPR, 0, 0, DPR, 0, 0);
    octx.font = '400 ' + fs + 'px ' + FONT + ', sans-serif';
    octx.fillStyle = '#3c434a'; octx.textBaseline = 'alphabetic';
    octx.fillText(WORD, pad, fs * .8);
    // Trennlinien mit Puzzle-Nase
    var sw = WW / NP, r = Math.min(WH * .115, sw * .2), th = .62;
    KN = r * (1 + Math.cos(th));
    B = [];
    for (var i = 0; i <= NP; i++) {
      var x = sw * i, pts = [[x, 0]];
      if (i > 0 && i < NP) {
        var dir = i % 2 ? 1 : -1, my = WH * (i % 2 ? .44 : .58), ccx = x + dir * r * Math.cos(th);
        for (var s = 0; s <= 18; s++) {
          var a = Math.PI + th + (2 * Math.PI - 2 * th) * s / 18;
          pts.push([ccx + dir * r * Math.cos(a), my + r * Math.sin(a)]);
        }
      }
      pts.push([x, WH]);
      B.push(pts);
    }
  }
  function piecePath(i) {
    var L = B[i], R = B[i + 1], q;
    ctx.beginPath(); ctx.moveTo(L[0][0], L[0][1]);
    for (q = 0; q < R.length; q++) ctx.lineTo(R[q][0], R[q][1]);
    for (q = L.length - 1; q >= 0; q--) ctx.lineTo(L[q][0], L[q][1]);
    ctx.closePath();
  }

  function size() {
    var r = cv.getBoundingClientRect();
    cw = r.width; ch = r.height;
    cv.width = Math.round(cw * DPR); cv.height = Math.round(ch * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    mobile = cw < 900;
    titles(); build();
  }

  function TH(k) { return 0.2 + k * 0.045; }   // ab wann Leistung k erscheint
  var P = [];                                   // Lage der Teile für die Beschriftung

  function frame(p) {
    ctx.clearRect(0, 0, cw, ch);
    var intro = ease(0.05, 0.2, p);
    var open = ease(0.12, 0.34, p) * (1 - ease(0.68, 0.78, p));   // Teile gehen auseinander und fügen sich vor dem Schluss wieder
    var merge = ease(0.8, 0.94, p);
    var t = reduce ? 0 : T;
    var mob = mobile ? mix(.15, 1, intro) : 1;   // Handy: hinter dem Text zurückhaltend

    // Lage und Grösse des Worts
    var S = mobile ? 1 : mix(.6, 1, intro);
    var cx = mobile ? cw * .5 : mix(cw * .73, cw * .5, intro);
    var cy = mobile ? mix(ch * .76, ch * .5, intro) : ch * .545;
    var col = cw < 560;                          // nur auf dem Handy: Teile untereinander
    var sw = WW / NP, D = Math.min(ch * .075, 58, WH * .5), gapX = col ? 0 : D * .45, lift = D;   // D = wie weit die Teile auseinandergehen
    var sc = col ? mix(1, .6, open) : 1;

    // ---- Feldlinien ----
    ctx.save();
    ctx.globalAlpha = (1 - ease(0.84, 0.93, p)) * mob;
    var R = col ? WH * .7 : WH * S * .6 + open * (lift + (mobile ? 60 : 96));
    var GW = col ? cw * .55 : mobile ? cw * .46 : WW * S * .5 + open * gapX * 3 + 150;
    var x0 = -20, x1 = cw + 20, steps = mobile ? 60 : 110, span = ch * (mobile ? .9 : .82);
    for (var i = 0; i < N; i++) {
      var y0 = ch / 2 - span / 2 + span * (i + .5) / N, d = y0 - cy;
      var sgn = d === 0 ? (i % 2 ? 1 : -1) : (d > 0 ? 1 : -1);
      var amp = (mobile ? 6 : 10) * (1 + .4 * Math.sin(i * 1.7));
      ctx.beginPath();
      for (var j = 0; j <= steps; j++) {
        var x = mix(x0, x1, j / steps);
        var g = Math.exp(-Math.pow((x - cx) / GW, 4));
        var y = cy + sgn * Math.sqrt(d * d + R * R * g);
        y += amp * Math.sin(x * .006 + i * .55 + t * .6) * (1 - g * .8) + 3 * Math.sin(x * .017 - t * 1.1 + i) * (1 - g);
        y = mix(y, cy + (y - cy) * .04, merge);
        x = mix(x, cw / 2 + (x - cw / 2) * (.25 + .75 * (1 - merge)), merge);
        j ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      var base = .1 + .12 * Math.exp(-Math.pow(d / (span * .35), 2));
      ctx.strokeStyle = 'rgba(' + INK + ',' + (base * (1 - merge * .4)) + ')'; ctx.lineWidth = 1; ctx.stroke();
    }
    ctx.restore();

    // ---- Wort in Puzzleteilen ----
    var a = (1 - ease(0.8, 0.9, p)) * mob;
    if (a > .01 && WW > 0) {
      var rowH = ch * .66 / (NP - 1);
      for (var k = 0; k < NP; k++) {
        var up = k % 2 === 0;
        var ax = cx + ((k + .5) * sw - WW / 2) * S, ay = cy;
        // Desktop: jedes Teil in eine eigene Richtung (aussen eher seitlich, innen eher nach oben/unten), nur ein Stück weit
        var u = (k - (NP - 1) / 2) / ((NP - 1) / 2);
        var tx = col ? cw * .2 : ax + u * D * 1.35 + (up ? -1 : 1) * D * .12;
        var ty = col ? ch * .19 + k * rowH : ay + (up ? -1 : 1) * D * (1.05 - .5 * Math.abs(u)) + u * D * .18;
        var px = mix(ax, tx, open), py = mix(ay, ty, open) + (reduce ? 0 : Math.sin(t * .8 + k * 1.3) * 3 * open);
        var rot = (col ? .4 : 1) * [-.07, .05, .03, -.045, .06, -.035, .075][k] * open, k2 = S * sc;
        var vis = ease(TH(k), TH(k) + .05, p) * ease(.25, .7, open);
        P[k] = { x: px, y: py, hw: (sw / 2 + KN) * k2, hh: WH * k2 / 2, up: up };
        ctx.save();
        ctx.globalAlpha = a;
        ctx.translate(px, py); ctx.rotate(rot); ctx.scale(k2, k2); ctx.translate(-(k + .5) * sw, -WH / 2);
        piecePath(k);
        if (open > .01) { ctx.fillStyle = 'rgba(253,252,249,' + (.72 * open) + ')'; ctx.fill(); }
        ctx.save(); ctx.clip(); ctx.drawImage(off, 0, 0, WW, WH); ctx.restore();
        if (open > .01) {
          piecePath(k);
          ctx.lineWidth = 1 / k2;
          ctx.strokeStyle = 'rgba(' + INK + ',' + (.42 * open * (1 - vis)) + ')'; ctx.stroke();
          if (vis > .01) { ctx.strokeStyle = hexA(GC[k] || '#4a6f8f', .9 * vis); ctx.lineWidth = 1.2 / k2; ctx.stroke(); }
        }
        ctx.restore();
        // feine Führungslinie zur Beschriftung
        if (vis > .01) {
          ctx.save(); ctx.globalAlpha = vis * a;
          ctx.strokeStyle = hexA(GC[k] || '#4a6f8f', .8); ctx.fillStyle = hexA(GC[k] || '#4a6f8f', 1); ctx.lineWidth = 1;
          var q = P[k], x1l, y1l, x2l, y2l;
          if (col) { x1l = q.x + q.hw + 4; y1l = q.y; x2l = x1l + 14; y2l = q.y; }
          else { x1l = q.x; y1l = q.y + (up ? -1 : 1) * (q.hh + 5); x2l = q.x; y2l = y1l + (up ? -1 : 1) * 20; }
          ctx.beginPath(); ctx.moveTo(x1l, y1l); ctx.lineTo(x2l, y2l); ctx.stroke();
          ctx.beginPath(); ctx.arc(x1l, y1l, 2.2, 0, 7); ctx.fill();
          ctx.restore();
        }
      }
    }
    // Verschmelzen: ruhiger Kern
    if (merge > .01 && merge < .999) {
      var gg = ctx.createRadialGradient(cw / 2, ch / 2, 0, cw / 2, ch / 2, 40 + 160 * Math.sin(merge * Math.PI));
      gg.addColorStop(0, 'rgba(' + KEY + ',' + (.3 * Math.sin(merge * Math.PI)) + ')'); gg.addColorStop(1, 'rgba(' + KEY + ',0)');
      ctx.fillStyle = gg; ctx.fillRect(0, 0, cw, ch);
    }

    // ---- DOM: Pitch, Beschriftungen, Claim, Bild ----
    if (pitch) { pitch.style.opacity = 1 - intro; pitch.style.transform = 'translate3d(0,' + (-intro * 40) + 'px,0)'; pitch.style.visibility = intro > .99 ? 'hidden' : 'visible'; }
    var gr = groups.length && groups[0].parentNode.getBoundingClientRect(), cr0 = cv.getBoundingClientRect();
    var offX = gr ? cr0.left - gr.left : 0, offY = gr ? cr0.top - gr.top : 0;
    var stride = 2 * (sw * S + gapX);
    groups.forEach(function (gEl, k) {
      var q = P[k]; if (!q) return;
      var vis = ease(TH(k), TH(k) + .05, p) * ease(.25, .7, open) * (1 - merge);
      gEl.classList.toggle('on', vis > .02);
      gEl.style.opacity = vis;
      gEl.style.pointerEvents = vis > .5 ? 'auto' : 'none';
      gEl.style.right = 'auto';
      if (col) {
        gEl.style.textAlign = 'left';
        var lx = q.x + q.hw + 24;
        gEl.style.maxWidth = Math.max(90, cw - lx - 16) + 'px';
        gEl.style.left = (lx + offX) + 'px';
        gEl.style.top = (q.y + offY - (gEl.offsetHeight || 20) / 2) + 'px';
      } else {
        gEl.style.textAlign = 'center';
        gEl.style.maxWidth = Math.max(mobile ? 80 : 150, Math.min(290, stride - 18)) + 'px';
        var w = gEl.offsetWidth || 200, hgt = gEl.offsetHeight || 40;
        gEl.style.left = (q.x - w / 2 + offX) + 'px';
        gEl.style.top = (q.up ? q.y - q.hh - 32 - hgt : q.y + q.hh + 32) + offY + 'px';
      }
    });
    if (claim) {
      var cm = ease(0.86, 0.97, p);
      claim.style.opacity = cm; claim.style.transform = 'translate(-50%,-50%) scale(' + (.6 + .4 * cm) + ')';
      claim.style.pointerEvents = cm > .6 ? 'auto' : 'none';
      claim.style.filter = 'blur(' + (8 * (1 - cm)) + 'px)';
    }
    // Bild: erscheint erst am Schluss hinter dem Claim
    if (photo) { var ph = ease(0.84, 0.97, p); photo.style.opacity = ph; photo.style.transform = 'scale(' + (1 + .06 * (1 - ph)) + ')'; photo.style.visibility = ph < .01 ? 'hidden' : 'visible'; }
    if (scrollHint) scrollHint.style.opacity = p > .05 ? 0 : .7;
  }

  // Stil: Leistungen als ruhige Beschriftung an den Teilen
  (function () {
    var st = document.createElement('style');
    st.textContent = '.b2w-groups .b2w-grp{background:none!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;padding:0!important;width:auto!important;display:block!important;transform:none!important;transition:none!important;border-radius:0!important;text-align:center}'
      + '.b2w-groups .b2w-grp::after,.b2w-groups .b2w-gi,.b2w-groups .b2w-ga{display:none!important}'
      + '.b2w-groups .b2w-grp b{display:block;padding:0!important;font-size:17px!important;line-height:1.2;color:#3c434a;transition:color .25s}'
      + '.b2w-groups .b2w-grp span{display:block!important;padding:0!important;margin-top:3px;font-size:12.5px!important;line-height:1.35;opacity:.6}'
      + '.b2w-groups .b2w-grp b,.b2w-groups .b2w-grp span{text-shadow:0 0 4px #f3efe7,0 0 8px #f3efe7,0 0 14px #f3efe7,0 0 22px #f3efe7}'
      + '.b2w-groups .b2w-grp:hover b{color:var(--c)}'
      + '@media (max-width:900px){.b2w-groups .b2w-grp{text-align:left}.b2w-groups .b2w-grp b{font-size:13.5px!important;hyphens:manual!important;-webkit-hyphens:manual!important;overflow-wrap:normal!important}.b2w-groups .b2w-grp span{display:none!important}}';
    document.head.appendChild(st);
  })();

  var cur = 0, last = performance.now();
  function progress() { var r = hero.getBoundingClientRect(), span = hero.offsetHeight - innerHeight; return clamp(-r.top / Math.max(span, 1)); }
  function loop(now) {
    T += Math.min(.05, (now - last) / 1000); last = now;
    cur += (progress() - cur) * 0.08;
    frame(cur);
    requestAnimationFrame(loop);
  }
  size();
  addEventListener('resize', function () { size(); if (reduce) frame(.6); });
  if (document.fonts && document.fonts.load) document.fonts.load('400 80px ' + FONT).then(function () { build(); if (reduce) frame(.6); });
  if (reduce) frame(.6); else requestAnimationFrame(loop);
})();
