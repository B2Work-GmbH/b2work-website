/* b2work – Ingenieurleistungen als «Leistungsplan»
   Schlichte Liste mit feinen Linien: sechs Gruppen, die sich aufklappen lassen.
   Eigenes Werk, reines SVG/CSS, ohne Bibliotheken und ohne Bilder.
   Ersetzt die Kachelübersicht (#elektro); ohne JavaScript bleibt die Kachelübersicht stehen. */
(function () {
  var old = document.getElementById('elektro');
  if (!old) return;
  var host = old.closest('section') || old;
  var L = 'leistungen/';
  var G = [
    { k: 'A', c: '#4a6f8f', t: 'Beratung und Bauherrenvertretung', cap: 'Projektperimeter', items: [
      ['Beratung und Projektentwicklung', 'Für Bauherrschaften, Architekten und Unternehmer – von der ersten Idee an.', 'bauherrenvertretung.html'],
      ['Projektmanagement', 'Koordination der Beteiligten, Termine und Kosten im Griff.', 'bauherrenvertretung.html'],
      ['Bauherrenvertretung', 'Unabhängige Vertretung der Bauherrschaft im Gewerk Elektro.', 'bauherrenvertretung.html'],
      ['Beurteilungen und Expertisen', 'Zustandsanalysen, Gutachten und Zweitmeinungen.', 'bauherrenvertretung.html']] },
    { k: 'B', c: '#3c5a74', t: 'Planung und Ausschreibung', cap: 'Steigzone, Verteilungen, Trassen', items: [
      ['Anlagen- und Systemplanung', 'Stark- und Schwachstrom über alle Planungsphasen.', 'elektroplanung.html'],
      ['CAD-Zeichnungen', 'Pläne, Schemata und Dokumentation in sauberer Qualität.', 'elektroplanung.html'],
      ['Ausschreibungen und Vergleiche', 'Leistungsverzeichnis, Offertvergleich und Vergabe.', 'elektroplanung.html']] },
    { k: 'C', c: '#6f8ca6', t: 'Berechnungen und Nachweise', cap: 'Netzanschluss und Hauptverteilung', items: [
      ['Netzberechnungen und Analysen', 'Kurzschluss, Selektivität, Spannungsfall und Leistungsbilanz.', 'elektroplanung.html'],
      ['Energienachweise', 'Erstellung der elektrischen Energienachweise.', 'elektroplanung.html']] },
    { k: 'D', c: '#b0976b', t: 'Lichtplanung', cap: 'Leuchten und Lichtverteilung', items: [
      ['Lichtplanung', 'Spezialisiert auf Beleuchtungssanierungen – dazu Konzepte und Berechnungen.', 'lichtplanung.html']] },
    { k: 'E', c: '#8c6f4e', t: 'Blitzschutz und Brandmeldeanlagen', cap: 'Fangleitung, Ableitungen, Erder, Melder', items: [
      ['Blitzschutz nach VKF', 'Risikoanalyse, Projektierung, Abnahme und periodische Kontrollen.', 'blitzschutz.html'],
      ['Überspannungsschutz', 'Schutzkonzepte für Energie-, Daten- und PV-Leitungen.', 'blitzschutz.html'],
      ['Brandmeldeanlagen', 'Zertifizierte Fachplanung nach VKF.', 'brandmeldeanlagen.html']] },
    { k: 'F', c: '#5b6670', t: 'Ausführung und Abnahme', cap: 'Prüfpunkte je Geschoss', items: [
      ['Fachbauleitung', 'Begleitung und Koordination der Ausführung auf der Baustelle.', 'bauherrenvertretung.html'],
      ['Inbetriebnahmen und Abnahmen', 'Messungen, Protokolle und geordnete Übergabe.', 'elektroplanung.html'],
      ['Integrale Tests', 'Gewerkübergreifende Tests von Sicherheits- und Gebäudetechnikanlagen.', 'bauherrenvertretung.html']] }
  ];
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  // ---------- Legende ----------
  var total = 0, n = 0;
  var rows = G.map(function (g, i) {
    total += g.items.length;
    var body = g.items.map(function (it) {
      n++;
      return '<a class="lp-item" href="' + L + it[2] + '"><span class="lp-it"><b>' + esc(it[0]) + '</b><span>' + esc(it[1]) + '</span></span><i aria-hidden="true">→</i></a>';
    }).join('');
    return '<div class="lp-row" data-k="' + g.k + '" style="--c:' + g.c + '">'
      + '<button class="lp-head" type="button" aria-expanded="false" aria-controls="lp-b' + i + '"><span class="lp-title">' + esc(g.t) + '</span><span class="lp-plus" aria-hidden="true"></span></button>'
      + '<div class="lp-body" id="lp-b' + i + '"><div class="lp-bodyin">' + body + '</div></div></div>';
  }).join('');

  var css = ''
    + '.lp{--ink:60,67,74;background:#fdfcf9;color:rgb(var(--ink));padding:130px 24px;font-family:var(--font-kit-text-font),sans-serif}'
    + '.lp-in{max-width:1250px;margin:0 auto;display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);column-gap:96px;align-items:start}'
    + '.lp-top{position:sticky;top:120px}'
    + '.lp-eyebrow{display:flex;align-items:center;gap:14px;font-size:11px;letter-spacing:.24em;text-transform:uppercase;opacity:.55}'
    + '.lp-eyebrow::before{content:"";width:44px;height:1px;background:currentColor}'
    + '.lp h2{font-family:var(--font-kit-header-font);font-weight:400;font-size:clamp(32px,3.6vw,52px);line-height:1.06;letter-spacing:-.02em;margin:22px 0 18px;max-width:13ch}'
    + '.lp-lead{font-size:clamp(16px,1.3vw,19px);line-height:1.55;opacity:.75;max-width:40ch;margin:0}'
    + '.lp-list{border-top:1px solid rgba(var(--ink),.3)}'
    + '.lp-row{border-bottom:1px solid rgba(var(--ink),.14)}'
    + '.lp-head{all:unset;box-sizing:border-box;width:100%;display:grid;grid-template-columns:1fr 18px;align-items:baseline;gap:14px;padding:19px 2px;cursor:pointer}'
    + '.lp-head:focus-visible{outline:2px solid #4a6f8f;outline-offset:2px}'
    + '.lp-key{font-size:11px;letter-spacing:.18em;opacity:.5;transition:color .3s,opacity .3s}'
    + '.lp-title{font-family:var(--font-kit-header-font);font-size:clamp(18px,1.55vw,22px);line-height:1.2;letter-spacing:0;transition:color .3s,transform .4s cubic-bezier(.2,.7,.2,1)}'
    + '.lp-count{font-size:11px;letter-spacing:.12em;opacity:.4;font-variant-numeric:tabular-nums}'
    + '.lp-plus{position:relative;width:11px;height:11px;align-self:center;opacity:.6}'
    + '.lp-plus::before,.lp-plus::after{content:"";position:absolute;left:0;top:5px;width:11px;height:1px;background:rgb(var(--ink));transition:transform .35s}'
    + '.lp-plus::after{transform:rotate(90deg)}'
    + '.lp-row.is-open .lp-plus::after{transform:rotate(0)}'
    + '.lp-row.is-hot .lp-title,.lp-row.is-open .lp-title{color:var(--c)}'
    + '.lp-row.is-hot .lp-title{transform:translateX(4px)}'
    + '.lp-row.is-hot .lp-key,.lp-row.is-open .lp-key{color:var(--c);opacity:1}'
    + '.lp-body{display:grid;grid-template-rows:0fr;transition:grid-template-rows .5s cubic-bezier(.2,.7,.2,1)}'
    + '.lp-row.is-open .lp-body{grid-template-rows:1fr}'
    + '.lp-bodyin{overflow:hidden;min-height:0;visibility:hidden;transition:visibility .5s}.lp-row.is-open .lp-bodyin{visibility:visible}'
    + '.lp-item{display:grid;grid-template-columns:1fr 20px;gap:14px;align-items:baseline;padding:10px 2px 10px 0;margin-left:0;border-top:1px solid rgba(var(--ink),.08);text-decoration:none;color:inherit}'
    + '.lp-item:last-child{margin-bottom:18px}'
    + '.lp-no{font-size:11px;letter-spacing:.12em;opacity:.5;font-variant-numeric:tabular-nums}'
    + '.lp-it b{display:block;font-weight:400;font-size:15.5px;line-height:1.3;transition:color .25s}'
    + '.lp-it span{display:block;font-size:13.5px;line-height:1.5;opacity:.55;margin-top:2px}'
    + '.lp-item i{font-style:normal;opacity:0;transform:translateX(-6px);transition:opacity .25s,transform .25s;color:var(--c)}'
    + '.lp-item:hover b,.lp-item:focus-visible b{color:var(--c)}.lp-item:hover i,.lp-item:focus-visible i{opacity:1;transform:none}'
    + '.lp-cta{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-top:36px}.lp-cta small{font-size:14px;opacity:.55}'
    + '@media (max-width:980px){.lp{padding:84px 20px}.lp-in{grid-template-columns:1fr}.lp-top{position:static;margin-bottom:36px}.lp-svg{max-height:62vh}'
    + '.lp-lead{margin-bottom:28px}.lp-head{grid-template-columns:1fr 14px;gap:10px;padding:17px 0}.lp-item{grid-template-columns:1fr 16px;gap:10px}'
    + '@media (prefers-reduced-motion:reduce){.lp *{transition:none!important;animation:none!important}}';

  var sec = document.createElement('section');
  sec.className = 'lp';
  sec.id = 'elektro';
  sec.innerHTML = '<style>' + css + '</style><div class="lp-in">'
    + '<div class="lp-top"><span class="lp-eyebrow">Ingenieurleistungen</span><h2>Elektroengineering und Beratung</h2>'
    + '<p class="lp-lead">Normensichere Planung und Beratung rund um elektrische Anlagen.</p>'
    + '<div class="lp-cta"><a class="b2w-btn b2w-btn-light" href="#kontakt">Projekt besprechen <span>→</span></a><small>Wir melden uns persönlich.</small></div></div>'
    + '<div class="lp-list">' + rows + '</div>'
    + '</div>';
  old.removeAttribute('id');
  host.parentNode.replaceChild(sec, host);

  // ---------- Verhalten ----------
  var rowsEl = [].slice.call(sec.querySelectorAll('.lp-row'));
  var layers = [].slice.call(sec.querySelectorAll('.lp-l'));
  var open = null;
  layers.forEach(function (l) { var g = G.filter(function (g) { return g.k === l.dataset.k; })[0]; l.style.setProperty('--c', g.c); });
  function show(k) {
    var g = G.filter(function (g) { return g.k === k; })[0];
    layers.forEach(function (l) { l.classList.toggle('is-on', l.dataset.k === k); });
    rowsEl.forEach(function (r) { r.classList.toggle('is-hot', r.dataset.k === k); });
  }
  function setOpen(k) {
    if (k === open) k = null;          // nochmals anklicken klappt wieder zu
    open = k;
    rowsEl.forEach(function (r) {
      var on = r.dataset.k === k;
      r.classList.toggle('is-open', on);
      r.querySelector('.lp-head').setAttribute('aria-expanded', on ? 'true' : 'false');
    });
    show(k);
  }
  rowsEl.forEach(function (r) {
    var k = r.dataset.k, h = r.querySelector('.lp-head');
    h.addEventListener('click', function () { setOpen(k); });
    h.addEventListener('mouseenter', function () { show(k); });
    h.addEventListener('focus', function () { show(k); });
  });
  sec.querySelector('.lp-list').addEventListener('mouseleave', function () { show(open); });
  // alle Gruppen starten zugeklappt
})();
