/* Erzeugt aus tools/views (views.src.js, views.css, kanal.json) mit build.py. Nicht von Hand ändern. */
/* Flondy Views – Ansichten, Karten-Designs und Effekte für den Flondy Store und Flondy.Dev.
   Ansichten wie in App Vault und Cine Wave: Kacheln, Bogen, Cover Flow, Karussell, Regal, Kanäle, Posterwand, Symbole, Liste, Tabelle.
   Karten: Glow, Neon, Shiny, Liquid Glass, Hologramm, Glitzer, Klar. Effekte lassen sich abschalten.
   Nutzung: const v = FlondyViews.create({bar:'#bar', box:'#box', page:'store', lang:'de', vars:{…}, tx, cat}); v.set([{title, sub, apps}]) */
(function () {
  'use strict';
  var BASE = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '');
  var root = document.documentElement;
  var CALM = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)').matches : false;

  // [id, Deutsch, Englisch, Symbol]
  var VIEWS = [
    ['raster', 'Kacheln', 'Tiles', 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z'],
    ['bogen', 'Bogen', 'Arc', 'M9.500 6h5v9h-5zM3 9l4-1v8l-3.400 1.400zM21 9l-4-1v8l3.400 1.400zM3 20c5.500-2.400 12.500-2.400 18 0'],
    ['coverflow', 'Cover Flow', 'Cover Flow', 'M8.500 5h7v14h-7zM3 7l3 1.500v7L3 17zM21 7l-3 1.500v7l3 1.500z'],
    ['karussell', 'Karussell', 'Carousel', 'M9 7h6v8H9zM12 21c-5 0-9-1.800-9-4M12 21c5 0 9-1.800 9-4M3 9v5l3 .8V8.200zM21 9v5l-3 .8V8.200z'],
    ['regal', 'Regal', 'Shelf', 'M4 4v13M7.500 4v13M11 4v13M14 5l3.500-1 3 12.500M3 20h18'],
    ['kanaele', 'Kanäle', 'Channels', 'M3 5h8v6H3zM13 5h8v6h-8zM3 13h8v6H3zM13 13h8v6h-8z'],
    ['wand', 'Posterwand', 'Poster wall', 'M3 4h5v7H3zM9.500 4h5v7h-5zM16 4h5v7h-5zM3 13h5v7H3zM9.500 13h5v7h-5zM16 13h5v7h-5z'],
    ['symbole', 'Symbole', 'Icons', 'M7 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM7 20a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 20a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'],
    ['liste', 'Liste', 'List', 'M9 6h12M9 12h12M9 18h12M3.500 5h2v2h-2zM3.500 11h2v2h-2zM3.500 17h2v2h-2z'],
    ['tabelle', 'Tabelle', 'Table', 'M3 4h18v16H3zM3 9.500h18M3 15h18M9 4v16']
  ];
  var STAGE = ['bogen', 'coverflow', 'karussell', 'regal'], COVERED = STAGE.concat('wand');
  var CARDS = [['glow', 'Glow', 'Glow'], ['neon', 'Neon', 'Neon'], ['shiny', 'Shiny', 'Shiny'], ['glass', 'Liquid Glass', 'Liquid Glass'], ['holo', 'Hologramm', 'Hologram'], ['glitzer', 'Glitzer', 'Glitter'], ['klar', 'Klar', 'Plain']];
  var SIZES = [60, 70, 80, 90, 100, 115, 130, 145, 160];
  var COVERS = 'ai-trade-lab alltags-kompass app-vault basketball-pro check-your-love christmas-magic cinewave dayora diskatlas drop-it ema-mind fachkunde flondy-coloring-book flondy-hub geburtstage gw2-rotation-trainer gx-launcher hexora lingo live-wallpapers lumina-ai medtracker-pro metro-dash my-lamp my-notes pumpkin-hollow raid-mentor riff russisch screenshot-sorting-pro snap-chronik sound-wave spukwerkstatt trainora tresor-pro velvet-hearts webstudio-pro wembi winter-arcade'.split(' ');
  // Breite Bilder für „Kanäle“ (aus der Werbe-Bibliothek)
  var KANAL = {"check-your-love":{"de":"werbung/check-your-love/play-vorstellungsgrafik-de-1024x500-93fbc7cd.jpg","en":"werbung/check-your-love/play-vorstellungsgrafik-en-1024x500-696d3955.jpg"},"app-vault":{"de":"werbung/app-vault/play-vorstellungsgrafik-de-1024x500-1a2a7991.jpg","en":"werbung/app-vault/play-vorstellungsgrafik-en-1024x500-cf719d29.jpg"},"drop-it":{"de":"werbung/drop-it/dropit-1-2-vorstellungsgrafik-1024x500-d-1ab3c7ed.jpg"},"basketball-pro":{"de":"werbung/basketball-pro/vorstellungsgrafik-1024x500-de-60112ad7.jpg"},"ai-trade-lab":{"de":"werbung/ai-trade-lab/vorstellungsgrafik-de-1024x500-11a0cc29.jpg","en":"werbung/ai-trade-lab/vorstellungsgrafik-en-1024x500-866b2836.jpg"},"diskatlas":{"de":"werbung/diskatlas/box-vorstellungsgrafik-de-1024x500-8311b237.jpg","en":"werbung/diskatlas/box-vorstellungsgrafik-en-1024x500-ee1dc90d.jpg"},"flondy-coloring-book":{"de":"werbung/flondy-coloring-book/feature_de-56d411bc.jpg"},"christmas-magic":{"de":"werbung/christmas-magic/feature-4afbe69e.jpg"},"metro-dash":{"de":"werbung/metro-dash/play-vorstellungsgrafik-de-1024x500-0feb04e1.jpg","en":"werbung/metro-dash/play-vorstellungsgrafik-en-1024x500-4053ae2b.jpg"},"wembi":{"de":"werbung/wembi/play-vorstellungsgrafik-de-1024x500-c7c2bcaf.jpg","en":"werbung/wembi/play-vorstellungsgrafik-en-1024x500-b0800253.jpg"},"my-lamp":{"de":"werbung/my-lamp/play-vorstellungsgrafik-de-1024x500-a5957193.jpg","en":"werbung/my-lamp/play-vorstellungsgrafik-en-1024x500-a46628e6.jpg"},"my-notes":{"de":"werbung/my-notes/box-vorstellungsgrafik-de-1024x500-e4b51fc6.jpg","en":"werbung/my-notes/box-vorstellungsgrafik-en-1024x500-21f4128f.jpg"},"medtracker-pro":{"de":"werbung/medtracker-pro/play-vorstellungsgrafik-de-1024x500-e20bfa05.jpg","en":"werbung/medtracker-pro/play-vorstellungsgrafik-en-1024x500-74089997.jpg"},"lumina-ai":{"de":"werbung/lumina-ai/play_vorstellungsgrafik_de_1024x500-3e085a96.jpg","en":"werbung/lumina-ai/play_vorstellungsgrafik_en_1024x500-f05d6b22.jpg"},"lingo":{"de":"werbung/lingo/play-vorstellungsgrafik-de-1024x500-3a76fb7a.jpg"},"fachkunde":{"de":"werbung/fachkunde/play-vorstellungsgrafik-de-1024x500-08c79994.jpg","en":"werbung/fachkunde/play-vorstellungsgrafik-en-1024x500-82b3792b.jpg"},"trainora":{"de":"werbung/trainora/vorstellungsgrafik-de-fdddd0e0.jpg","en":"werbung/trainora/vorstellungsgrafik-en-ee41a0c7.jpg"},"live-wallpapers":{"de":"werbung/live-wallpapers/box-vorstellungsgrafik-de-1024x500-f19f3caa.jpg","en":"werbung/live-wallpapers/box-vorstellungsgrafik-en-1024x500-12ddee13.jpg"},"screenshot-sorting-pro":{"de":"werbung/screenshot-sorting-pro/play-vorstellungsgrafik-de-1024x500-ea805bfd.jpg","en":"werbung/screenshot-sorting-pro/play-vorstellungsgrafik-en-1024x500-4fac683a.jpg"},"russisch":{"de":"werbung/russisch/play-vorstellungsgrafik-de-1024x500-3c0f14ea.jpg","en":"werbung/russisch/play-vorstellungsgrafik-en-1024x500-8f333b01.jpg"},"pumpkin-hollow":{"de":"werbung/pumpkin-hollow/play-vorstellungsgrafik-de-1024x500-32f293af.jpg","en":"werbung/pumpkin-hollow/play-vorstellungsgrafik-en-1024x500-06fe52fd.jpg"},"alltags-kompass":{"de":"werbung/alltags-kompass/play-vorstellungsgrafik-de-1024x500-33995a84.jpg","en":"werbung/alltags-kompass/play-vorstellungsgrafik-en-1024x500-4ec17eda.jpg"},"sound-wave":{"de":"werbung/sound-wave/play-vorstellungsgrafik-de-1024x500-e2316c9c.jpg","en":"werbung/sound-wave/play-vorstellungsgrafik-en-1024x500-d535dfe7.jpg"},"gx-launcher":{"de":"werbung/gx-launcher/box-vorstellungsgrafik-de-1024x500-3fc420dc.jpg","en":"werbung/gx-launcher/box-vorstellungsgrafik-en-1024x500-076f8e8d.jpg"},"dayora":{"de":"werbung/dayora/play-vorstellungsgrafik-de-1024x500-d031b1d1.jpg","en":"werbung/dayora/play-vorstellungsgrafik-en-1024x500-c3594de4.jpg"},"cinewave":{"de":"werbung/cinewave/play-vorstellungsgrafik-de-1024x500-9b7d1ed9.jpg","en":"werbung/cinewave/play-vorstellungsgrafik-en-1024x500-36462374.jpg"},"hexora":{"de":"werbung/hexora/play-vorstellungsgrafik-de-1024x500-1d3cc634.jpg","en":"werbung/hexora/play-vorstellungsgrafik-en-1024x500-10e989aa.jpg"},"riff":{"de":"werbung/riff/play-vorstellungsgrafik-de-1024x500-76e7a0e1.jpg","en":"werbung/riff/play-vorstellungsgrafik-en-1024x500-822325c4.jpg"},"snap-chronik":{"de":"werbung/snap-chronik/play-vorstellungsgrafik-de-1024x500-44640fbc.jpg"},"velvet-hearts":{"de":"werbung/velvet-hearts/play-vorstellungsgrafik-de-1024x500-a4afe002.jpg"},"tresor-pro":{"de":"werbung/tresor-pro/vorstellungsgrafik-de-1024x500-868d4556.jpg","en":"werbung/tresor-pro/feature-en-1024x500-a56f1fb5.jpg"},"webstudio-pro":{"de":"werbung/webstudio-pro/vorstellungsgrafik-de-1024x500-8fc22f2f.jpg","en":"werbung/webstudio-pro/feature-en-1024x500-54998213.jpg"}};

  var ICO = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 3.500v17a1 1 0 0 0 1.500.860l14.200-8.500a1 1 0 0 0 0-1.720L6.500 2.640A1 1 0 0 0 5 3.500z"/></svg>',
    ios: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="6" y="2.500" width="12" height="19" rx="3"/><path d="M10.500 18.500h3"/></svg>',
    ms: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 5.500 10.500 4.500v7H3zM11.500 4.400 21 3v8.500h-9.500zM3 12.500h7.500v7L3 18.500zM11.500 12.500H21V21l-9.500-1.400z"/></svg>',
    web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.500 3 14.500 0 18M12 3c-3 3.500-3 14.500 0 18"/></svg>',
    l: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>',
    r: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>',
    fx: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M10 2l1.900 6.100L18 10l-6.100 1.900L10 18l-1.900-6.100L2 10l6.100-1.900zM18.500 14l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/></svg>'
  };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  // ---------- gemerkte Auswahl (gilt für Store und Flondy.Dev gemeinsam) ----------
  var KEY = 'flondy-look', S = {};
  try { S = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { S = {}; }
  S.view = S.view || {}; S.size = S.size || {};
  var qs = new URLSearchParams(location.search);
  var has = function (list, k) { return list.some(function (x) { return x[0] === k; }); };
  if (has(CARDS, qs.get('karte'))) S.card = qs.get('karte');
  if (qs.get('effekte') === 'aus') S.fx = false; if (qs.get('effekte') === 'an') S.fx = true;
  if (!has(CARDS, S.card)) S.card = 'neon';
  if (typeof S.fx !== 'boolean') S.fx = !CALM;
  if (['poster', 'box', 'icon'].indexOf(S.cover) < 0) S.cover = 'poster';
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  var look = function () { root.dataset.card = S.card; root.dataset.fx = S.fx ? 'on' : 'off'; };
  look();

  // ---------- Farben: Text muss auf jeder App-Farbe lesbar bleiben ----------
  var rgb = function (h) { h = String(h || '#3bf05a').replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16) || 0; }); };
  var lum = function (c) { var a = c.map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; };
  var con = function (a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  var mix = function (a, b, t) { return a.map(function (v, i) { return Math.round(v + (b[i] - v) * t); }); };
  var css3 = function (c) { return 'rgb(' + c.join(',') + ')'; };
  var tone = {};
  function tones(c) {
    if (tone[c]) return tone[c];
    var o = rgb(c), d = o, l = o, t = 0;
    while (con(d, [255, 255, 255]) < 5.4 && t < 1) { t += 0.04; d = mix(o, [8, 8, 16], t); }
    t = 0; while (con(l, [7, 9, 11]) < 7.5 && t < 1) { t += 0.04; l = mix(o, [255, 255, 255], t); }
    return (tone[c] = '--c:' + c + ';--cd:' + css3(d) + ';--cl:' + css3(l));
  }

  // ---------- Gestaltung ----------
  function style() {
    if (document.getElementById('fv-css')) return;
    var st = document.createElement('style'); st.id = 'fv-css';
    st.textContent = CSS; document.head.appendChild(st);
    // Glitzer-Kachel einmal zeichnen: zwei Punktmuster, die sich gegeneinander verschieben, funkeln wie echter Glitter
    var tile = function (n, max, seed) {
      var c = document.createElement('canvas'); c.width = c.height = 220; var x = c.getContext('2d'), r = seed;
      var rnd = function () { r = (r * 16807) % 2147483647; return r / 2147483647; };
      for (var i = 0; i < n; i++) { x.fillStyle = 'rgba(255,255,255,' + (0.35 + rnd() * 0.65) + ')'; var s = 0.5 + rnd() * max; x.beginPath(); x.arc(rnd() * 220, rnd() * 220, s, 0, 7); x.fill(); }
      return 'url(' + c.toDataURL('image/png') + ')';
    };
    root.style.setProperty('--fv-t1', tile(1500, 0.75, 71)); root.style.setProperty('--fv-t2', tile(620, 3.6, 133));
  }

  // ---------- Glitzer im Hintergrund, Funken am Zeiger ----------
  var FX = (function () {
    var bg, top, bx, tx, w = 0, h = 0, stars = [], sparks = [], sprites = [], raf = 0, last = 0, ready = false, colKey = '';
    function sprite(col) {
      var c = document.createElement('canvas'); c.width = c.height = 48; var x = c.getContext('2d'), g = x.createRadialGradient(24, 24, 0, 24, 24, 11);
      g.addColorStop(0, col); g.addColorStop(1, 'transparent'); x.globalAlpha = 0.55; x.fillStyle = g; x.fillRect(0, 0, 48, 48); x.globalAlpha = 1;
      x.translate(24, 24); x.fillStyle = '#fff'; x.beginPath();
      for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4, r = i % 2 ? 2.4 : 22; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.shadowColor = col; x.shadowBlur = 7; x.fill(); return c;
    }
    function colours() {
      var s = getComputedStyle(root), c = [1, 2, 3, 4].map(function (i) { return (s.getPropertyValue('--g' + i) || '').trim() || '#3bf05a'; }), k = c.join();
      if (k !== colKey) { colKey = k; sprites = c.map(sprite); }
    }
    function star(any) { return { x: Math.random() * w, y: any ? Math.random() * h : h + 20, s: 5 + Math.random() * 15, v: 0.08 + Math.random() * 0.32, p: Math.random() * 6.28, f: 0.02 + Math.random() * 0.05, c: Math.floor(Math.random() * 4) }; }
    function size() {
      w = innerWidth; h = innerHeight;
      [bg, top].forEach(function (c) { c.width = w; c.height = h; });
      var n = Math.min(110, Math.round(w * h / 21000)); while (stars.length < n) stars.push(star(true)); stars.length = n;
    }
    function init() {
      if (ready) return; ready = true;
      bg = document.createElement('canvas'); top = document.createElement('canvas'); bg.className = 'fv-sky'; top.className = 'fv-sparks'; bg.setAttribute('aria-hidden', 'true'); top.setAttribute('aria-hidden', 'true');
      document.body.prepend(bg); document.body.appendChild(top); bx = bg.getContext('2d'); tx = top.getContext('2d'); size(); addEventListener('resize', size);
      var t0 = 0;
      addEventListener('pointermove', function (e) {
        if (!S.fx || e.pointerType === 'touch' || e.timeStamp - t0 < 38) return;
        if (!e.target.closest || !e.target.closest('.fv-tilt,.stage-on,.fv-spark')) return; t0 = e.timeStamp; add(e.clientX, e.clientY, 1, 0.7);
      }, { passive: true });
      addEventListener('click', function (e) { if (S.fx && e.target.closest && e.target.closest('.fv-tilt,.fv-bar button,.fv-spark')) add(e.clientX, e.clientY, 16, 3.4); }, true);
      new MutationObserver(function () { colours(); }).observe(root, { attributes: true, attributeFilter: ['data-skin'] });
    }
    function add(x, y, n, sp) {
      for (var i = 0; i < n; i++) { var a = Math.random() * 6.28, v = sp * (0.3 + Math.random()); sparks.push({ x: x + (Math.random() - 0.5) * 16, y: y + (Math.random() - 0.5) * 16, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 0.3, s: 7 + Math.random() * 13, l: 1, d: 0.02 + Math.random() * 0.03, c: Math.floor(Math.random() * 4) }); }
      if (sparks.length > 220) sparks.splice(0, sparks.length - 220);
    }
    var wasSpark = false, tick = 0, sum = 0, cnt = 0;
    function draw(now) {
      raf = requestAnimationFrame(draw);
      // Ist der Rechner zu langsam, ruhen die Dauer-Animationen der Karten. Glitzer und Neigung bleiben.
      if (document.hidden) tick = 0; else { if (tick && now - tick < 400) { sum += now - tick; cnt++; } tick = now; if (cnt >= 100) { if (sum / cnt > 42) root.dataset.slow = '1'; sum = cnt = 0; } } if (document.hidden || now - last < 31) return; last = now;
      bx.clearRect(0, 0, w, h);
      for (var i = 0; i < stars.length; i++) {
        var p = stars[i]; p.y -= p.v; p.p += p.f; p.x += Math.sin(p.p * 0.4) * 0.14; if (p.y < -20) stars[i] = p = star(false);
        var t = Math.max(0, Math.sin(p.p)), s = p.s * (0.45 + t * 0.75); bx.globalAlpha = t * t * 0.85; if (bx.globalAlpha > 0.02) bx.drawImage(sprites[p.c], p.x - s / 2, p.y - s / 2, s, s);
      }
      if (sparks.length || wasSpark) {
        tx.clearRect(0, 0, w, h);
        for (i = sparks.length - 1; i >= 0; i--) { var q = sparks[i]; q.x += q.vx; q.y += q.vy; q.vy += 0.045; q.l -= q.d; if (q.l <= 0) { sparks.splice(i, 1); continue; } var z = q.s * (0.5 + Math.sin(q.l * 9) * 0.3 + 0.3); tx.globalAlpha = Math.min(1, q.l * 1.6); tx.drawImage(sprites[q.c], q.x - z / 2, q.y - z / 2, z, z); }
        wasSpark = sparks.length > 0; if (!wasSpark) tx.clearRect(0, 0, w, h);
      }
    }
    return {
      sync: function () {
        cancelAnimationFrame(raf); if (S.fx) { init(); colours(); raf = requestAnimationFrame(draw); }
        else if (ready) { bx.clearRect(0, 0, w, h); tx.clearRect(0, 0, w, h); sparks = []; }
      }
    };
  })();

  // Karten neigen sich zum Zeiger, das Licht wandert mit
  function tilt() {
    var cur = null;
    var off = function () { if (cur) { cur.style.setProperty('--rx', '0deg'); cur.style.setProperty('--ry', '0deg'); cur.classList.remove('hot'); cur = null; } };
    document.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return; var el = e.target.closest ? e.target.closest('.fv-tilt') : null;
      if (el !== cur) { off(); cur = el; if (el) el.classList.add('hot'); } if (!el) return;
      var b = el.getBoundingClientRect(), x = Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)), y = Math.min(1, Math.max(0, (e.clientY - b.top) / b.height));
      el.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      if (S.fx) { var k = b.width > 500 ? 4 : 11; el.style.setProperty('--ry', ((x - 0.5) * k).toFixed(2) + 'deg'); el.style.setProperty('--rx', ((0.5 - y) * k).toFixed(2) + 'deg'); }
    }, { passive: true });
    document.addEventListener('pointerleave', off);
  }

  // Nur was zu sehen ist, bewegt sich
  var eye = window.IntersectionObserver ? new IntersectionObserver(function (l) { l.forEach(function (e) { e.target.classList.toggle('vis', e.isIntersecting); }); }, { rootMargin: '80px' }) : null;
  function watch(box) { if (!eye) return; eye.disconnect(); [].forEach.call(box.querySelectorAll('.fv-cell'), function (c) { eye.observe(c); }); }

  var started = false;
  function start() { if (started) return; started = true; style(); tilt(); FX.sync(); }

  // ---------- Bausteine ----------
  function create(o) {
    start();
    var L = o.lang === 'en' ? 'en' : 'de', t = function (de, en) { return L === 'en' ? en : de; };
    var tx = o.tx || function (a, k) { return a[k]; }, cat = o.cat || function (a) { return a.category; };
    var bar = document.querySelector(o.bar), box = document.querySelector(o.box), page = o.page || 'seite', groups = [], stage = null, sort = { c: '', up: true };
    bar.classList.add('fv-bar'); box.classList.add('fv-box');
    Object.keys(o.vars || {}).forEach(function (k) { root.style.setProperty('--fv-' + k, 'var(' + o.vars[k] + ')'); });
    if (has(VIEWS, qs.get('ansicht'))) S.view[page] = qs.get('ansicht');
    var view = function () { return has(VIEWS, S.view[page]) ? S.view[page] : (o.def || 'raster'); };
    var iconOf = function (a) { return a.icon || BASE + 'icons/' + a.id + '.webp'; };
    var kind = function (a) { return a.type === 'game' ? t('Spiel', 'Game') : a.type === 'web' ? t('Web-App', 'Web app') : 'App'; };
    var fresh = function (a) { return a.updated && Date.now() - new Date(a.updated).getTime() < 14 * 864e5; };
    var shops = function (a) {
      return [['play', 'Google Play', 'Android'], ['ios', 'App Store', 'Apple'], ['ms', 'Microsoft Store', 'Windows'], ['web', t('Im Browser öffnen', 'Open in browser'), 'Browser']].filter(function (x) { return a[x[0]]; });
    };
    var cover = function (a, s, eager) {
      var ok = COVERS.indexOf(a.id) >= 0, ld = eager ? 'eager' : 'lazy', ov = '<i class="fv-ov"></i>';
      if (s === 'icon') return '<span class="fv-cv fv-cv-icon"><img src="' + iconOf(a) + '" alt="" draggable="false" loading="' + ld + '">' + ov + '</span>';
      if (!ok) return '<span class="fv-cv fv-cv-poster fv-cv-gen"><img src="' + iconOf(a) + '" alt="" draggable="false" loading="' + ld + '"><b>' + esc(a.name) + '</b><small>' + esc(tx(a, 'tagline')) + '</small><em>Flondy Dev.</em>' + ov + '</span>';
      return '<span class="fv-cv fv-cv-' + s + '"><img src="' + BASE + 'cover/' + (s === 'box' ? 'box3d' : 'covers') + '/' + a.id + '.webp" alt="" draggable="false" loading="' + ld + '">' + (s === 'box' ? '' : ov) + '</span>';
    };
    var pills = function (a, short) {
      return shops(a).map(function (x) { return '<a class="fv-pill" href="' + esc(a[x[0]]) + '" target="_blank" rel="noopener" title="' + x[1] + '" aria-label="' + esc(a.name) + ': ' + x[1] + '">' + ICO[x[0]] + '<span>' + (short ? x[2] : x[1]) + '</span></a>'; }).join('');
    };
    var badge = function (a) { return a.status === 'dev' ? '<span class="fv-badge dev">' + t('In Entwicklung', 'In development') + '</span>' : fresh(a) ? '<span class="fv-badge">Update</span>' : ''; };
    var cell = function (a, i, cls, inner) { return '<div class="fv-cell ' + cls + '" data-id="' + a.id + '" style="' + tones(a.color) + ';--n:' + Math.min(i, 24) + ';--i:' + (i % 7) + '">' + inner + '</div>'; };
    var hit = function (a) { return '<button class="fv-hit" type="button" data-open="' + a.id + '" aria-label="' + esc(a.full || a.name) + ' – Details"></button>'; };

    var tile = {
      raster: function (a, i) {
        return cell(a, i, '', '<article class="fv-card fv-tilt"><i class="fv-rim"><b></b></i><i class="fv-ov"></i>' + hit(a) +
          '<span class="fv-top"><img class="fv-ic" src="' + iconOf(a) + '" alt="" width="84" height="84" loading="lazy" draggable="false"><span class="fv-k">' + kind(a) + ' · ' + esc(cat(a)) + badge(a) + '</span></span>' +
          '<h3>' + esc(a.name) + '</h3><p>' + esc(tx(a, 'tagline')) + '</p><span class="fv-pills">' + pills(a, true) + '</span></article>');
      },
      wand: function (a, i) { return cell(a, i, '', '<div class="fv-poster fv-tilt">' + cover(a, S.cover) + hit(a) + '</div>'); },
      symbole: function (a, i) { return cell(a, i, '', '<div class="fv-sym fv-tilt">' + cover(a, 'icon') + '<b>' + esc(a.name) + '</b>' + hit(a) + '</div>'); },
      kanaele: function (a, i) {
        var k = KANAL[a.id], p = k && (k[L] || k.de || k.en);
        return cell(a, i, '', '<div class="fv-chan"><span class="fv-ch fv-tilt">' + (p ? '<img src="' + BASE + p + '" alt="" loading="lazy" draggable="false">' : '<span class="fv-chg"><img src="' + iconOf(a) + '" alt="" loading="lazy"><b>' + esc(a.name) + '</b></span>') + '<i class="fv-ov"></i>' + hit(a) + '</span><span class="fv-cap"><img src="' + iconOf(a) + '" alt="" width="26" height="26" loading="lazy"><b>' + esc(a.name) + '</b><small>' + esc(cat(a)) + '</small></span></div>');
      },
      liste: function (a, i) {
        return cell(a, i, '', '<div class="fv-card fv-row"><i class="fv-rim"><b></b></i><i class="fv-ov"></i>' + hit(a) + '<img class="fv-ic" src="' + iconOf(a) + '" alt="" width="64" height="64" loading="lazy"><span class="fv-rt"><h3>' + esc(a.name) + badge(a) + '</h3><p>' + esc(tx(a, 'tagline')) + '</p></span><span class="fv-pills">' + pills(a, true) + '</span></div>');
      }
    };
    var COLS = [['name', 'Name'], ['cat', t('Kategorie', 'Category')], ['plat', t('Plattformen', 'Platforms')], ['upd', t('Aktualisiert', 'Updated')], ['state', 'Status']];
    var state = function (a) { return a.status === 'dev' ? t('In Entwicklung', 'In development') : a.status === 'web' ? t('Im Browser', 'In the browser') : 'Live'; };
    var val = function (a, c) { return c === 'name' ? a.name : c === 'cat' ? cat(a) : c === 'plat' ? shops(a).map(function (x) { return x[2]; }).join(' ') : c === 'upd' ? a.updated || '' : state(a); };
    function table(apps) {
      var rows = sort.c ? apps.slice().sort(function (a, b) { return val(a, sort.c).localeCompare(val(b, sort.c), L) * (sort.up ? 1 : -1); }) : apps;
      return '<div class="fv-tw"><table class="fv-table"><thead><tr>' + COLS.map(function (c) { return '<th aria-sort="' + (sort.c === c[0] ? (sort.up ? 'ascending' : 'descending') : 'none') + '"><button type="button" data-sort="' + c[0] + '">' + c[1] + (sort.c === c[0] ? (sort.up ? ' ▲' : ' ▼') : '') + '</button></th>'; }).join('') + '<th></th></tr></thead><tbody>' +
        rows.map(function (a, i) {
          return '<tr data-id="' + a.id + '" data-open="' + a.id + '" style="' + tones(a.color) + ';--n:' + Math.min(i, 24) + '"><td><span class="fv-tn"><img src="' + iconOf(a) + '" alt="" width="40" height="40" loading="lazy"><button type="button" data-open="' + a.id + '"><b>' + esc(a.name) + '</b><small>' + esc(tx(a, 'tagline')) + '</small></button></span></td><td>' + kind(a) + ' · ' + esc(cat(a)) + '</td><td>' + shops(a).map(function (x) { return '<span class="fv-tag">' + x[2] + '</span>'; }).join(' ') + '</td><td>' + (a.updated ? new Date(a.updated + 'T12:00').toLocaleDateString(L === 'en' ? 'en-GB' : 'de-DE') : '') + '</td><td>' + state(a) + '</td><td><span class="fv-pills">' + pills(a) + '</span></td></tr>';
        }).join('') + '</tbody></table></div>';
    }

    // ---------- Bühne: Bogen, Cover Flow, Karussell, Regal (gleiche Formeln wie GX Launcher und Flondy Hub) ----------
    function place3d(v, d, W) {
      var ad = Math.abs(d), s = Math.sign(d), x;
      if (v === 'bogen') { x = s * (ad <= 1 ? ad * W * 1.06 : W * 1.06 + (ad - 1) * W * 0.78 - Math.max(0, ad - 3) * W * 0.1); return ['translate3d(' + x + 'px,' + (ad * 6 + ad * ad * 5.5) + 'px,' + (-ad * 45 - Math.max(0, ad - 1) * 20) + 'px) rotateY(' + -s * Math.min(ad * 12, 40) + 'deg) rotateZ(' + s * Math.min(ad * 3.2, 16) + 'deg) scale(' + (1 + Math.max(0, 1 - ad) * 0.12) + ')', 1, 9]; }
      if (v === 'coverflow') { x = s * (ad <= 1 ? ad * W * 1.02 : W * 1.02 + (ad - 1) * W * 0.4); return ['translate3d(' + x + 'px,0,' + (-Math.min(ad, 1) * 230 - Math.max(0, ad - 1) * 6) + 'px) rotateY(' + -s * Math.min(ad, 1) * 62 + 'deg) scale(' + (1 + Math.max(0, 1 - ad) * 0.08) + ')', 1, 14]; }
      if (v === 'karussell') { var a = d * 17, R = W * 4.3; return ['translateZ(' + -R + 'px) rotateY(' + a + 'deg) translateZ(' + R + 'px) scale(' + (1 + Math.max(0, 1 - ad) * 0.08) + ')', Math.max(0, Math.min(1, (96 - ad * 17) / 40)), 6]; }
      var k = Math.min(1, ad); return ['translate3d(' + s * (k * W * 0.78 + Math.max(0, ad - 1) * W * 0.2) + 'px,' + (1 - k) * -14 + 'px,' + ((1 - k) * 110 - k * 40) + 'px) rotateY(' + -s * k * 78 + 'deg)', 1, 30];
    }
    function Stage(apps, v) {
      apps = apps.filter(function (a) { return a.status !== 'dev'; }).concat(apps.filter(function (a) { return a.status === 'dev'; }));
      var n = apps.length, FIT = { bogen: 0.68, coverflow: 0.72, karussell: 0.7, regal: 0.64 }[v], ratio = S.cover === 'poster' ? 2 / 3 : S.cover === 'box' ? 0.74 : 1, AIR = 80, loop = n >= 12;
      box.innerHTML = '<div class="fv-stagewrap"><div class="fv-stage stage-on st-' + v + ' cs-' + S.cover + '" tabindex="0" role="listbox" aria-label="' + t('Apps durchblättern, Pfeiltasten benutzen', 'Browse apps, use the arrow keys') + '"><div class="fv-aura"></div><div class="fv-slot">' +
        apps.map(function (a, i) { return '<div class="fv-si" data-i="' + i + '" data-id="' + a.id + '" style="' + tones(a.color) + '">' + cover(a, S.cover, i < 16) + '</div>'; }).join('') +
        '</div><button class="fv-nav l" type="button" aria-label="' + t('Zurück', 'Previous') + '">' + ICO.l + '</button><button class="fv-nav r" type="button" aria-label="' + t('Weiter', 'Next') + '">' + ICO.r + '</button></div>' +
        '<div class="fv-info"><div class="fv-title" aria-live="polite"></div><input type="range" min="0" max="' + (n - 1) + '" aria-label="Position"><span class="fv-pos"></span></div></div>';
      var wrap = box.firstChild, el = wrap.querySelector('.fv-stage'), items = [].slice.call(wrap.querySelectorAll('.fv-si')), title = wrap.querySelector('.fv-title'), range = wrap.querySelector('input'), posEl = wrap.querySelector('.fv-pos'), nl = wrap.querySelector('.l'), nr = wrap.querySelector('.r');
      var pos = 0, target = 0, sel = -1, raf = 0, W = 200, drag = null, clamp = function (x) { return loop ? x : Math.max(0, Math.min(n - 1, x)); }, idx = function (x) { return ((Math.round(x) % n) + n) % n; };
      // kürzester Weg im Kreis
      var way = function (i, from) { var d = i - from; return loop ? d - Math.round(d / n) * n : d; };
      function dims() {
        var h = el.clientHeight, w = el.clientWidth, z = (S.size[v] || 100) / 100, box3 = S.cover === 'box', H = Math.max(120, Math.min(h * (box3 ? FIT * 1.32 : S.cover === 'poster' ? FIT : 0.56) * z, h * FIT * (box3 ? 1.44 : 1.16), w * 0.62 / ratio)); W = H * ratio;
        items.forEach(function (x) { x.style.width = W + 2 * AIR + 'px'; x.style.height = H + 2 * AIR + 'px'; x.style.marginLeft = -W / 2 - AIR + 'px'; x.style.marginTop = -H / 2 - AIR + 'px'; }); place();
      }
      function place() {
        for (var i = 0; i < n; i++) {
          var d = way(i, pos), ad = Math.abs(d), p = place3d(v, d, W); if (loop) p[2] = Math.min(p[2], n / 2 - 1); var off = ad > p[2] + 0.5 || p[1] <= 0.01, x = items[i];
          x.style.visibility = off ? 'hidden' : 'visible'; if (off) continue;
          x.style.transform = p[0]; x.style.opacity = ad > p[2] - 0.5 ? Math.max(0, p[2] + 0.5 - ad) * p[1] : p[1]; x.style.zIndex = 1000 - Math.round(ad * 10); x.classList.toggle('on', ad < 0.5);
        }
      }
      function run() { cancelAnimationFrame(raf); (function step() { var d = target - pos; if (CALM || !S.fx || Math.abs(d) < 0.002) { pos = target; place(); return; } pos += d * 0.17; place(); raf = requestAnimationFrame(step); })(); }
      function pick(i) {
        i = loop ? idx(i) : clamp(Math.round(i)); if (i === sel) return; sel = i; var a = apps[i]; wrap.style.cssText = tones(a.color); range.value = i; posEl.textContent = (i + 1) + ' / ' + n; nl.disabled = !loop && i <= 0; nr.disabled = !loop && i >= n - 1;
        title.innerHTML = '<h2>' + esc(a.name) + badge(a) + '</h2><p>' + esc(tx(a, 'tagline')) + '</p><span class="fv-pills">' + pills(a) + '<button class="fv-pill ghost" type="button" data-open="' + a.id + '">Details</button></span>';
      }
      function go(i) { target = clamp(Math.round(i)); pick(target); run(); }
      nl.onclick = function () { go(target - 1); }; nr.onclick = function () { go(target + 1); }; range.oninput = function () { go(target + way(+range.value, target)); };
      el.addEventListener('wheel', function (e) { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) && !e.shiftKey) return; e.preventDefault(); var d = e.deltaX || e.deltaY; if (Math.abs(d) > 4 && e.timeStamp - (el._t || 0) > 70) { el._t = e.timeStamp; go(target + Math.sign(d)); } }, { passive: false });
      el.addEventListener('pointerdown', function (e) { if (e.target.closest('.fv-nav')) return; drag = { x: e.clientX, at: pos, last: e.clientX, v: 0, moved: false }; });
      el.addEventListener('pointermove', function (e) {
        if (!drag) return; if (!drag.moved && Math.abs(e.clientX - drag.x) > 6) { drag.moved = true; el.setPointerCapture(e.pointerId); cancelAnimationFrame(raf); } if (!drag.moved) return;
        drag.v = drag.v * 0.6 + (e.clientX - drag.last) * 0.4; drag.last = e.clientX; var u = v === 'regal' ? W * 0.3 : v === 'coverflow' ? W * 0.45 : W * 0.85;
        pos = drag.at - (e.clientX - drag.x) / u; if (!loop) pos = Math.max(-0.4, Math.min(n - 0.6, pos)); target = pos; place(); pick(pos);
      });
      var up = function () { if (drag && drag.moved) go(pos - drag.v * 6 / Math.max(60, W)); setTimeout(function () { drag = null; }, 0); };
      el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
      el.addEventListener('click', function (e) { var x = e.target.closest('.fv-si'); if (!x || (drag && drag.moved)) return; var i = +x.dataset.i; if (i === idx(target)) open(apps[i].id); else go(target + way(i, target)); });
      var key = function (e) {
        if (!document.contains(el)) return removeEventListener('keydown', key);
        if (e.altKey || e.ctrlKey || e.metaKey || (e.target.closest && e.target.closest('input,textarea,select,dialog'))) return; var r = el.getBoundingClientRect(); if (r.bottom < 80 || r.top > innerHeight - 80) return;
        if (e.key === 'ArrowRight') go(target + 1); else if (e.key === 'ArrowLeft') go(target - 1); else if (e.key === 'Enter' && document.activeElement === el) open(apps[idx(target)].id); else return; e.preventDefault();
      };
      addEventListener('keydown', key);
      var ro = new ResizeObserver(dims); ro.observe(el); dims();
      pos = -2.5; go(loop ? 0 : Math.min(n - 1, 2));
      return { kill: function () { ro.disconnect(); cancelAnimationFrame(raf); removeEventListener('keydown', key); }, go: function (id) { var i = apps.findIndex(function (a) { return a.id === id; }); if (i >= 0) go(target + way(i, target)); } };
    }

    // ---------- Zeichnen ----------
    function render() {
      if (stage) { stage.kill(); stage = null; }
      var v = view(), seen = {}, all = groups.reduce(function (r, g) { return r.concat(g.apps); }, []).filter(function (a) { return seen[a.id] ? false : (seen[a.id] = 1); }); box.dataset.view = v; box.style.setProperty('--vs', (S.size[v] || 100) / 100);
      if (!all.length) { box.innerHTML = o.empty ? o.empty() : ''; return; }
      if (STAGE.indexOf(v) >= 0) { stage = Stage(all, v); return; }
      if (v === 'tabelle') { box.innerHTML = table(all); return; }
      // kleine Gruppen teilen sich eine Reihe, damit rechts nichts leer bleibt
      var M = cols(v), out = [], open = null;
      groups.forEach(function (g) { var n = g.apps.length; if (v !== 'liste' && n <= M / 2) { if (!open || open.n + n > M) { open = { n: 0, g: [] }; out.push(open); } open.n += n; open.g.push(g); } else { open = null; out.push({ n: n, g: [g] }); } });
      box.innerHTML = out.map(function (o) { return '<div class="fv-rowset">' + o.g.map(function (g) {
        return '<section class="fv-sec" style="--w:' + (o.g.length > 1 ? g.apps.length : 1) + '" data-n="' + g.apps.length + '">' + (g.title ? '<div class="fv-h"><h2>' + esc(g.title) + '</h2><p>' + esc(g.sub || '') + '</p></div>' : '') + '<div class="fv-grid fv-g-' + v + ' cs-' + S.cover + '">' + g.apps.map(tile[v]).join('') + '</div></section>';
      }).join('') + '</div>'; }).join('');
      fit(); watch(box);
    }
    // Spalten so wählen, dass die letzte Reihe möglichst voll wird
    var MIN = { raster: 276, kanaele: 330, wand: 168, symbole: 132 }, GAP = { raster: 18, kanaele: 20, wand: 16, symbole: 12 };
    function cols(v, w) {
      if (!MIN[v]) return 3; w = w || box.clientWidth; var big = innerWidth >= 2200 ? 1.18 : 1, small = innerWidth <= 640 ? { raster: 999, kanaele: 999, wand: 104, symbole: 82 }[v] : 0;
      var m = (small || MIN[v] * big) * (small > 900 ? 1 : (S.size[v] || 100) / 100); return Math.max(1, Math.floor((w + GAP[v]) / (m + GAP[v])));
    }
    function fit() {
      var v = view(); if (!MIN[v]) return;
      [].forEach.call(box.querySelectorAll('.fv-sec'), function (s) {
        var n = +s.dataset.n, g = s.querySelector('.fv-grid'), M = cols(v, g.clientWidth), best = M, miss = 1e9;
        if (n < M) best = Math.max(n, Math.ceil(M / 2)); else for (var c = M; c >= Math.max(1, Math.ceil(M * (v === 'wand' || v === 'symbole' ? 0.8 : 0.66))); c--) { var e = (c - n % c) % c; if (e < miss) { miss = e; best = c; } }
        g.style.gridTemplateColumns = 'repeat(' + best + ',minmax(0,1fr))';
      });
    }
    var fw = 0; new ResizeObserver(function () { if (Math.abs(box.clientWidth - fw) < 2) return; var a = fw && cols(view(), fw) !== cols(view()); fw = box.clientWidth; if (a && MIN[view()]) render(); else fit(); }).observe(box);
    function drawBar() {
      var v = view(), z = S.size[v] || 100, h = '<div class="fv-line"><span class="fv-lab">' + t('Ansicht', 'View') + '</span><div class="fv-seg fv-views" role="group" aria-label="' + t('Ansicht', 'View') + '">' +
        VIEWS.map(function (x) { return '<button type="button" data-v="' + x[0] + '" aria-pressed="' + (x[0] === v) + '" title="' + x[L === 'en' ? 2 : 1] + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.900" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="' + x[3] + '"/></svg><span>' + x[L === 'en' ? 2 : 1] + '</span></button>'; }).join('') + '</div>' +
        (v !== 'liste' && v !== 'tabelle' ? '<div class="fv-seg fv-size" role="group" aria-label="' + t('Größe', 'Size') + '"><button type="button" data-z="-1" aria-label="' + t('Kleiner', 'Smaller') + '"' + (z <= 60 ? ' disabled' : '') + '>−</button><button type="button" data-z="0" title="' + t('Zurück auf 100 %', 'Back to 100%') + '">' + z + ' %</button><button type="button" data-z="1" aria-label="' + t('Größer', 'Bigger') + '"' + (z >= 160 ? ' disabled' : '') + '>+</button></div>' : '') +
        (COVERED.indexOf(v) >= 0 ? '<div class="fv-seg" role="group" aria-label="Cover">' + [['poster', 'Poster'], ['box', t('3D-Box', '3D box')], ['icon', 'Icon']].map(function (x) { return '<button type="button" data-c="' + x[0] + '" aria-pressed="' + (S.cover === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>' : '') +
        '</div><div class="fv-line"><span class="fv-lab">' + t('Karten', 'Cards') + '</span><div class="fv-seg fv-designs" role="group" aria-label="' + t('Karten-Design', 'Card design') + '">' + CARDS.map(function (x) { return '<button type="button" data-k="' + x[0] + '" aria-pressed="' + (S.card === x[0]) + '"><i class="fv-sw sw-' + x[0] + '"></i>' + x[L === 'en' ? 2 : 1] + '</button>'; }).join('') + '</div>' +
        '<button type="button" class="fv-fx" data-fxsw aria-pressed="' + S.fx + '" title="' + t('Glitzer und Animationen an oder aus', 'Glitter and animations on or off') + '">' + ICO.fx + t('Effekte', 'Effects') + '</button></div>';
      bar.innerHTML = h;
    }
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var v = view(), d = b.dataset;
      if (d.v) { S.view[page] = d.v; save(); drawBar(); render(); }
      else if (d.c) { S.cover = d.c; save(); drawBar(); render(); }
      else if (d.z) { var z = S.size[v] || 100, i = SIZES.indexOf(z); if (i < 0) i = 4; S.size[v] = d.z === '0' ? 100 : SIZES[Math.max(0, Math.min(8, i + (+d.z)))]; save(); drawBar(); render(); }
      else if (d.k) { S.card = d.k; delete root.dataset.slow; save(); look(); drawBar(); }
      else if ('fxsw' in d) { S.fx = !S.fx; save(); look(); delete root.dataset.slow; FX.sync(); drawBar(); }
      var q = d.v ? '[data-v="' + d.v + '"]' : d.k ? '[data-k="' + d.k + '"]' : d.c ? '[data-c="' + d.c + '"]' : d.z ? '[data-z="' + d.z + '"]' : '[data-fxsw]', f = bar.querySelector(q); if (f) f.focus({ preventScroll: true });
    });
    box.addEventListener('click', function (e) {
      if (e.target.closest('a')) return; var s = e.target.closest('[data-sort]');
      if (s) { if (sort.c === s.dataset.sort) sort.up = !sort.up; else sort = { c: s.dataset.sort, up: s.dataset.sort !== 'upd' }; render(); return; }
      var b = e.target.closest('[data-open]'); if (b) open(b.dataset.open);
    });

    // ---------- Detailkarte ----------
    var dlg = document.createElement('dialog'); dlg.className = 'fv-dlg'; dlg.setAttribute('aria-labelledby', 'fv-dn'); document.body.appendChild(dlg);
    function open(id, quiet) {
      var a = (o.apps || []).find(function (x) { return x.id === id; }); if (!a) return;
      var has2 = COVERS.indexOf(a.id) >= 0;
      dlg.style.cssText = tones(a.color);
      dlg.innerHTML = '<div class="fv-dg"><div class="fv-dp"><div class="fv-tilt fv-poster">' + cover(a, has2 ? 'poster' : 'poster', true) + '</div></div><div class="fv-db"><button class="fv-x" type="button" data-close aria-label="' + t('Schließen', 'Close') + '">×</button>' +
        '<span class="fv-k">' + kind(a) + ' · ' + esc(cat(a)) + badge(a) + '</span><h2 id="fv-dn"><img src="' + iconOf(a) + '" alt="" width="64" height="64">' + esc(a.full || a.name) + '</h2><p class="fv-dt">' + esc(tx(a, 'tagline')) + '</p>' +
        '<div class="fv-pills big">' + pills(a) + (a.landing ? '<a class="fv-pill ghost" href="' + esc(a.landing) + '" target="_blank" rel="noopener">' + t('Website ansehen', 'Visit website') + '</a>' : '') + '</div>' +
        '<p>' + esc(tx(a, 'about')) + '</p><h3>' + (a.type === 'game' ? t('Das kann das Spiel', 'What the game offers') : t('Das kann die App', 'What the app offers')) + '</h3><ul>' + ((tx(a, 'features') || a.features || []).map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('')) + '</ul>' +
        (tx(a, 'note') ? '<p class="fv-note">' + esc(tx(a, 'note')) + '</p>' : '') +
        '<div class="fv-dl">' + (a.privacy ? '<a href="' + esc(a.privacy) + '" target="_blank" rel="noopener">' + t('Datenschutz', 'Privacy') + '</a>' : '') + '<a href="mailto:flondy.dev@gmail.com?subject=' + encodeURIComponent(a.full || a.name) + '">Support</a><a href="#app=' + a.id + '" data-share>' + t('Link kopieren', 'Copy link') + '</a></div></div></div>';
      if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; if (!quiet) history.replaceState(null, '', '#app=' + a.id);
    }
    dlg.addEventListener('close', function () { if (location.hash.indexOf('#app=') === 0) history.replaceState(null, '', location.pathname + location.search); });
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg || e.target.closest('[data-close]')) return dlg.close(); var s = e.target.closest('[data-share]');
      if (s) { e.preventDefault(); var u = location.href.split('#')[0] + s.getAttribute('href'); (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { s.textContent = t('Link kopiert', 'Link copied'); }, function () { s.textContent = u; }); }
    });
    var hash = function () { var m = location.hash.match(/^#app=([\w-]+)/); if (m) open(m[1], true); };
    addEventListener('hashchange', hash);

    drawBar();
    return {
      set: function (g) { groups = g.filter(function (x) { return x.apps.length; }); render(); },
      open: open, hash: hash,
      // springt zu einer App in der aktuellen Ansicht
      focus: function (id) {
        if (stage) { stage.go(id); box.scrollIntoView({ block: 'center', behavior: CALM ? 'auto' : 'smooth' }); return; }
        var el = box.querySelector('[data-id="' + id + '"]'); if (!el) return; el.scrollIntoView({ block: 'center', behavior: CALM ? 'auto' : 'smooth' }); el.classList.remove('fv-flash'); void el.offsetWidth; el.classList.add('fv-flash');
      }
    };
  }

  var CSS = "canvas.fv-sky{position:fixed;inset:0;z-index:-1;pointer-events:none}canvas.fv-sparks{position:fixed;inset:0;z-index:9000;pointer-events:none}:root[data-fx=\"off\"] canvas.fv-sky,:root[data-fx=\"off\"] canvas.fv-sparks{display:none}.fv-bar button,.fv-box button,.fv-dlg button{font-family:inherit;color:inherit}.fv-bar{display:grid;gap:10px;margin:20px 0 22px}.fv-line{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.fv-lab{font:700 13px var(--fv-body);color:var(--fv-soft);min-width:56px}.fv-seg{display:flex;flex-wrap:wrap;gap:3px;padding:4px;border:1px solid var(--fv-line);border-radius:16px;background:color-mix(in srgb,var(--fv-panel) 72%,transparent)}.fv-seg button,.fv-fx{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:38px;padding:0 13px;border:0;border-radius:12px;background:transparent;color:var(--fv-soft);font:700 13.5px/1 var(--fv-body);cursor:pointer;white-space:nowrap;transition:color .2s,background .2s,box-shadow .2s}.fv-seg button svg{width:18px;height:18px;flex:none}.fv-seg button:hover:not(:disabled){color:var(--fv-fg);background:color-mix(in srgb,var(--fv-brand) 14%,transparent)}.fv-seg button[aria-pressed=\"true\"],.fv-fx[aria-pressed=\"true\"]{background:var(--fv-brand);color:var(--fv-on);box-shadow:0 0 20px -3px var(--fv-brand)}.fv-seg button:disabled{opacity:.35;cursor:default}.fv-size button{min-width:38px;padding:0 10px;font-variant-numeric:tabular-nums}.fv-fx{border:1px solid var(--fv-line);border-radius:16px;min-height:46px;padding:0 16px}.fv-fx svg{width:18px;height:18px}.fv-sw{width:20px;height:20px;border-radius:7px;flex:none;position:relative;overflow:hidden}.sw-glow{background:radial-gradient(circle,#3bf05a 10%,#0b2a12 75%);box-shadow:0 0 9px #3bf05a}.sw-neon{background:#07090b;box-shadow:inset 0 0 0 2px #22d3ee,0 0 8px #22d3ee}.sw-shiny{background:linear-gradient(160deg,#ffb3d9 0 18%,#d946ef 45%,#5b21b6)}.sw-glass{background:linear-gradient(135deg,rgb(255 255 255 / .85),rgb(160 210 255 / .35) 45%,rgb(255 255 255 / .6));box-shadow:inset 0 0 0 1px rgb(255 255 255 / .8)}.sw-holo{background:linear-gradient(120deg,#ff9ad5,#ffe27a 28%,#8dffcf 52%,#7ab8ff 76%,#d79bff)}.sw-glitzer{background:#8a6400 var(--fv-t1);box-shadow:inset 0 0 0 1px #ffe49a}.sw-klar{background:var(--fv-panel);box-shadow:inset 0 0 0 1.5px var(--fv-soft)}.fv-box{position:relative}.fv-rowset{display:flex;flex-wrap:wrap;gap:0 34px}.fv-sec{flex:var(--w) 1 0;min-width:min(100%,300px);padding:8px 0 26px}.fv-h{display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin:6px 0 16px}.fv-h h2{font:800 28px/1.1 var(--fv-display);letter-spacing:-.025em;margin:0}.fv-h p{margin:0;color:var(--fv-soft);font-size:15px}.fv-grid{display:grid;gap:18px}.fv-g-raster{grid-template-columns:repeat(auto-fill,minmax(min(100%,calc(276px*var(--vs,1))),1fr))}.fv-g-wand{grid-template-columns:repeat(auto-fill,minmax(calc(168px*var(--vs,1)),1fr));gap:16px}.fv-g-symbole{grid-template-columns:repeat(auto-fill,minmax(calc(132px*var(--vs,1)),1fr));gap:18px 12px}.fv-g-kanaele{grid-template-columns:repeat(auto-fill,minmax(min(100%,calc(330px*var(--vs,1))),1fr));gap:24px 20px}.fv-g-liste{grid-template-columns:repeat(auto-fill,minmax(min(100%,560px),1fr));gap:12px}.fv-cell{position:relative;min-width:0;animation:fvin .55s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--n)*24ms)}@keyframes fvin{from{opacity:0;transform:translateY(22px) scale(.95)}}.fv-tilt{transform:perspective(1000px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .3s cubic-bezier(.2,.8,.2,1),box-shadow .3s;transform-style:flat}.fv-tilt.hot{transition:transform .08s linear,box-shadow .3s}.fv-hit{position:absolute;inset:0;z-index:2;border:0;background:none;cursor:pointer;border-radius:inherit}.fv-hit:focus-visible{outline:3px solid var(--fv-brand);outline-offset:3px}.fv-flash>*{animation:fvflash 1.6s ease-out}@keyframes fvflash{0%,45%{box-shadow:0 0 0 4px var(--fv-brand),0 0 60px var(--fv-brand)}}.fv-card{--tx:var(--fv-fg);--ts:var(--fv-soft);position:relative;isolation:isolate;height:100%;display:flex;flex-direction:column;gap:6px;padding:20px;border-radius:26px;border:1px solid var(--fv-line);background:var(--fv-panel);color:var(--tx)}.fv-top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:12px}.fv-ic{width:84px;height:84px;border-radius:23%;flex:none;box-shadow:0 14px 26px -12px rgb(0 0 0 / .7);transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s}.fv-card:hover .fv-ic{transform:translateY(-3px) scale(1.06) rotate(-2deg);box-shadow:0 0 0 2px rgb(255 255 255 / .75),0 0 26px var(--c)}.fv-k{display:inline-flex;flex-wrap:wrap;justify-content:flex-end;gap:6px;align-items:center;font:600 12.5px/1.3 var(--fv-body);color:var(--ts);text-align:right}.fv-badge{font:800 11px/1 var(--fv-body);padding:4px 8px;border-radius:999px;background:var(--fv-brand);color:var(--fv-on);margin-left:8px;vertical-align:middle;letter-spacing:0}.fv-k .fv-badge{margin-left:0}.fv-badge.dev{background:transparent;color:inherit;box-shadow:inset 0 0 0 1px currentColor}.fv-card h3{margin:0;font:800 calc(21px*var(--fv-scale,1))/1.18 var(--fv-display);letter-spacing:-.02em;color:var(--th,var(--tx));overflow-wrap:break-word}.fv-card p{margin:0;color:var(--ts);font-size:15px;line-height:1.4;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.fv-pills{display:flex;flex-wrap:wrap;gap:7px;position:relative;z-index:3}.fv-card>.fv-pills{margin-top:auto;padding-top:14px}.fv-pill{display:inline-flex;align-items:center;gap:7px;min-height:34px;padding:0 13px;border-radius:999px;font:700 13px/1 var(--fv-body);text-decoration:none;color:var(--fv-fg);background:color-mix(in srgb,var(--c,var(--fv-brand)) 20%,var(--fv-panel));border:1px solid color-mix(in srgb,var(--c,var(--fv-brand)) 45%,transparent);cursor:pointer;transition:background .2s,box-shadow .2s,transform .2s}.fv-pill svg{width:15px;height:15px;flex:none}.fv-pill:hover{transform:translateY(-1px);box-shadow:0 0 18px -2px var(--c,var(--fv-brand));background:color-mix(in srgb,var(--c,var(--fv-brand)) 38%,var(--fv-panel))}.fv-pill.ghost{background:transparent;border-color:var(--fv-line)}.fv-ov{position:absolute;inset:0;border-radius:inherit;overflow:hidden;pointer-events:none;z-index:1}.fv-card>.fv-ov{z-index:-1}.fv-ov::after{content:\"\";position:absolute;top:-30%;bottom:-30%;left:-70%;width:42%;transform:rotate(16deg);background:linear-gradient(90deg,transparent,rgb(255 255 255 / .3),transparent);opacity:0}:root[data-fx=\"on\"] .fv-tilt:hover .fv-ov::after,:root[data-fx=\"on\"] .fv-row:hover .fv-ov::after{animation:fvsweep .95s ease-out}@keyframes fvsweep{0%{left:-70%;opacity:1}100%{left:130%;opacity:1}}.fv-row{flex-direction:row;align-items:center;gap:16px;padding:14px 18px;border-radius:22px}.fv-row .fv-ic{width:64px;height:64px}.fv-rt{flex:1;min-width:0}.fv-row h3{font-size:calc(18px*var(--fv-scale,1))}.fv-row p{-webkit-line-clamp:2;font-size:14.5px;margin-top:3px}.fv-row>.fv-pills{margin:0;padding:0;justify-content:flex-end;max-width:44%}.fv-cv{position:relative;display:block;width:100%;height:100%;border-radius:16px}.fv-cv img{display:block;width:100%;height:100%;object-fit:cover;border-radius:inherit;user-select:none;-webkit-user-drag:none}.fv-cv-icon{border-radius:23%}.fv-cv-box img{object-fit:cover;border-radius:0;filter:drop-shadow(0 16px 20px rgb(0 0 0 / .45))}.fv-cv-gen{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4%;padding:10%;text-align:center;color:#fff;container-type:inline-size;background:radial-gradient(90% 60% at 50% 30%,color-mix(in srgb,var(--c) 45%,#050706),#050706 75%)}.fv-cv-gen img{width:46%;height:auto;border-radius:22%;box-shadow:0 0 0 .8cqw rgb(255 255 255 / .85),0 0 12cqw var(--c)}.fv-cv-gen b{font:800 calc(11cqw*var(--fv-scale,1))/1.1 var(--fv-display);color:var(--cl)}.fv-cv-gen small{font-size:5.6cqw;line-height:1.35;opacity:.85}.fv-cv-gen em{position:absolute;bottom:5%;font:600 5cqw var(--fv-body);opacity:.6}.fv-poster{position:relative;aspect-ratio:2/3;border-radius:16px}.cs-box .fv-poster{aspect-ratio:.74}.cs-icon .fv-poster{aspect-ratio:1}.cs-icon .fv-poster{border-radius:23%}.fv-cv:not(.fv-cv-box){box-shadow:0 12px 26px -10px rgb(0 0 0 / .7);transition:box-shadow .25s}.fv-poster:hover{z-index:2}.fv-poster:hover .fv-cv:not(.fv-cv-box),.fv-sym:hover .fv-cv{box-shadow:0 0 0 3px rgb(255 255 255 / .9),0 0 38px 4px var(--c)}.fv-sym{position:relative;display:flex;flex-direction:column;align-items:center;gap:11px;padding:12px 6px;border-radius:20px}.fv-sym .fv-cv{width:calc(94px*var(--vs,1));height:calc(94px*var(--vs,1))}.fv-sym b{font:700 14px/1.25 var(--fv-body);text-align:center}.fv-ch{position:relative;display:block;aspect-ratio:1024/500;border-radius:24px;background:#0a0d0c;box-shadow:0 0 0 2px rgb(255 255 255 / .55),0 14px 30px -10px rgb(0 0 0 / .6)}.fv-ch>img,.fv-chg{width:100%;height:100%;object-fit:cover;display:block;border-radius:inherit}.fv-ch.hot{box-shadow:0 0 0 3px #fff,0 0 40px 4px var(--c),0 18px 36px -10px rgb(0 0 0 / .6)}.fv-chg{display:flex;align-items:center;justify-content:center;gap:20px;color:#fff;background:radial-gradient(120% 90% at 80% 10%,var(--cd),color-mix(in srgb,var(--cd) 45%,#050706) 55%,#050706)}.fv-chg img{width:92px;height:92px;border-radius:23%;box-shadow:0 0 0 2px rgb(255 255 255 / .8),0 0 30px var(--c)}.fv-chg b{font:800 calc(clamp(20px,1.7vw,30px)*var(--fv-scale,1))/1.1 var(--fv-display)}.fv-cap{display:flex;align-items:center;gap:10px;padding:12px 6px 0}.fv-cap img{width:26px;height:26px;border-radius:7px}.fv-cap b{font:700 15.5px var(--fv-body)}.fv-cap small{margin-left:auto;color:var(--fv-soft);font-size:13px}.fv-tw{overflow-x:auto;border:1px solid var(--fv-line);border-radius:22px;background:color-mix(in srgb,var(--fv-panel) 85%,transparent);margin-bottom:26px}.fv-table{width:100%;border-collapse:collapse;font-size:15px}.fv-table th{text-align:left;border-bottom:1px solid var(--fv-line)}.fv-table th button{border:0;background:none;padding:15px 18px;font:700 14px var(--fv-body);color:var(--fv-soft);cursor:pointer}.fv-table th button:hover{color:var(--fv-fg)}.fv-table td{padding:11px 18px;border-top:1px solid var(--fv-line);font-variant-numeric:tabular-nums}.fv-table tbody tr{cursor:pointer;transition:background .2s;animation:fvin .4s both;animation-delay:calc(var(--n)*14ms)}.fv-table tbody tr:hover{background:color-mix(in srgb,var(--c) 16%,transparent)}.fv-tn{display:flex;align-items:center;gap:14px;min-width:240px}.fv-tn img{border-radius:23%}.fv-tn button{border:0;background:none;padding:0;text-align:left;cursor:pointer}.fv-tn b{display:block;font:700 16px/1.2 var(--fv-body)}.fv-tn small{color:var(--fv-soft);font-size:13.5px}.fv-tag{font:600 12.5px var(--fv-body);padding:4px 9px;border-radius:8px;background:color-mix(in srgb,var(--fv-fg) 9%,transparent);white-space:nowrap}.fv-table .fv-pills{flex-wrap:nowrap;justify-content:flex-end}.fv-table .fv-pill{white-space:nowrap}.fv-stagewrap{margin-bottom:26px}.fv-stage{margin-inline:calc(-1*var(--fv-rand,16px));-webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent);mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}.fv-stage{position:relative;height:clamp(420px,68vh,900px);overflow:hidden;perspective:1300px;perspective-origin:50% 42%;touch-action:pan-y;cursor:grab;user-select:none}.fv-stage:active{cursor:grabbing}.fv-aura{position:absolute;inset:0;background:radial-gradient(52% 62% at 50% 46%,color-mix(in srgb,var(--c) 42%,transparent),transparent 72%);transition:opacity .4s}.fv-slot{position:absolute;left:50%;top:46%;width:0;height:0;transform-style:preserve-3d}.fv-si{position:absolute;left:0;top:0;will-change:transform;backface-visibility:hidden;pointer-events:none}.fv-si .fv-cv{position:absolute;inset:80px;width:auto;height:auto;pointer-events:auto;cursor:pointer}.st-bogen .fv-cv,.st-coverflow .fv-cv{-webkit-box-reflect:below 6px linear-gradient(transparent 74%,rgb(0 0 0 / .3))}.fv-si.on .fv-cv:not(.fv-cv-box){box-shadow:0 0 0 3px rgb(255 255 255 / .95),0 0 46px 6px var(--c),0 24px 50px rgb(0 0 0 / .55)}:root[data-fx=\"on\"] .fv-si.on .fv-cv:not(.fv-cv-box){animation:fvpulse 2.4s ease-in-out infinite}@keyframes fvpulse{50%{box-shadow:0 0 0 3px #fff,0 0 76px 14px var(--c),0 24px 50px rgb(0 0 0 / .55)}}:root[data-fx=\"on\"] .fv-si.on .fv-ov::after{animation:fvsweep2 4.2s ease-in-out .6s infinite}@keyframes fvsweep2{0%{left:-70%;opacity:1}26%,100%{left:130%;opacity:1}}.fv-si.on .fv-cv-box img{filter:drop-shadow(0 0 26px var(--c)) drop-shadow(0 22px 26px rgb(0 0 0 / .5))}.fv-nav{position:absolute;top:calc(46% - 30px);z-index:1200;width:60px;height:60px;border-radius:50%;display:grid;place-items:center;cursor:pointer;border:2px solid var(--fv-brand);background:color-mix(in srgb,var(--fv-bg) 70%,transparent);backdrop-filter:blur(8px);color:var(--fv-ink);box-shadow:0 0 18px -2px var(--fv-brand);transition:opacity .2s,background .2s}.fv-nav svg{width:26px;height:26px}.fv-nav.l{left:max(5%,22px)}.fv-nav.r{right:max(5%,22px)}.fv-nav:hover:not(:disabled){background:var(--fv-brand);color:var(--fv-on)}.fv-nav:disabled{opacity:.2;cursor:default}.fv-info{display:flex;flex-direction:column;align-items:center;gap:14px;padding:12px 0 6px;text-align:center}.fv-title h2{margin:0;font:800 calc(clamp(26px,2.4vw,44px)*var(--fv-scale,1))/1.12 var(--fv-display);letter-spacing:-.03em}.fv-title p{margin:8px 0 14px;color:var(--fv-soft);font-size:17px}.fv-title .fv-pills{justify-content:center}.fv-info input{width:min(620px,82%);accent-color:var(--fv-brand)}.fv-pos{color:var(--fv-soft);font-variant-numeric:tabular-nums;font-size:14px;margin-top:-8px}.fv-dlg{border:0;padding:0;margin:auto;width:min(1180px,100% - 28px);max-height:min(92vh,980px);overflow:auto;border-radius:32px;color:var(--fv-fg);background:radial-gradient(90% 70% at 0% 0%,color-mix(in srgb,var(--c) 30%,var(--fv-panel)),var(--fv-panel) 70%);box-shadow:0 0 0 1px color-mix(in srgb,var(--c) 55%,transparent),0 0 90px -10px var(--c),0 40px 120px -20px rgb(0 0 0 / .7)}.fv-dlg::backdrop{background:rgb(3 6 5 / .68);backdrop-filter:blur(8px)}.fv-dlg[open]{animation:fvsheet .42s cubic-bezier(.2,.8,.2,1)}@keyframes fvsheet{from{opacity:0;transform:translateY(30px) scale(.96)}}.fv-dg{display:grid;grid-template-columns:minmax(260px,.62fr) 1fr;gap:38px;padding:38px}.fv-dp .fv-poster{position:sticky;top:0}.fv-db{position:relative;min-width:0}.fv-db .fv-k{justify-content:flex-start;text-align:left;color:var(--fv-soft);font-size:14px;padding-right:60px}.fv-db h2{display:flex;align-items:center;gap:16px;margin:14px 0 8px;font:800 calc(clamp(24px,2.6vw,38px)*var(--fv-scale,1))/1.14 var(--fv-display);letter-spacing:-.03em}.fv-db h2 img{width:64px;height:64px;border-radius:23%;flex:none;box-shadow:0 0 0 2px rgb(255 255 255 / .8),0 0 24px var(--c)}.fv-dt{margin:0 0 18px;font-size:18px;color:var(--fv-soft)}.fv-pills.big{margin-bottom:22px;gap:10px}.fv-pills.big .fv-pill{min-height:46px;padding:0 19px;font-size:15px}.fv-pills.big .fv-pill:not(.ghost){background:var(--cd);color:#fff;border-color:color-mix(in srgb,var(--cl) 60%,transparent)}.fv-pills.big svg{width:18px;height:18px}.fv-db p{margin:0;line-height:1.55}.fv-db h3{margin:22px 0 10px;font:700 15px var(--fv-body);color:var(--fv-soft)}.fv-db ul{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px 20px}.fv-db li{position:relative;padding-left:22px;line-height:1.4}.fv-db li::before{content:\"\";position:absolute;left:2px;top:7px;width:9px;height:9px;border-radius:50%;background:var(--c);box-shadow:0 0 10px var(--c)}.fv-db .fv-note{margin-top:18px;padding:12px 16px;border-radius:14px;background:color-mix(in srgb,var(--fv-fg) 7%,transparent);color:var(--fv-soft);font-size:14.5px}.fv-dl{display:flex;flex-wrap:wrap;gap:18px;margin-top:22px;font-size:14.5px}.fv-dl a{color:var(--fv-soft)}.fv-dl a:hover{color:var(--fv-fg)}.fv-x{position:absolute;top:-10px;right:-10px;width:44px;height:44px;border-radius:50%;border:0;background:color-mix(in srgb,var(--fv-fg) 12%,transparent);font-size:24px;line-height:1;cursor:pointer;z-index:4}.fv-x:hover{background:var(--fv-brand);color:var(--fv-on)}:root[data-card=\"glow\"] .fv-card{background:radial-gradient(85% 75% at 12% 0%,color-mix(in srgb,var(--c) 34%,var(--fv-panel)),var(--fv-panel) 72%);border-color:color-mix(in srgb,var(--c) 42%,var(--fv-line));box-shadow:0 0 30px -8px color-mix(in srgb,var(--c) 75%,transparent)}:root[data-card=\"glow\"] .fv-tilt.hot,:root[data-card=\"glow\"] .fv-row:hover{box-shadow:0 0 0 1px var(--c),0 0 58px -4px var(--c)}:root[data-card=\"glow\"] .fv-card::before{content:\"\";position:absolute;inset:0;z-index:-2;border-radius:inherit;box-shadow:0 0 54px -4px var(--c);opacity:0;pointer-events:none}:root[data-card=\"glow\"][data-fx=\"on\"] .fv-card::before{will-change:opacity;animation:fvglow 3.8s ease-in-out infinite;animation-delay:calc(var(--i)*-.6s)}@keyframes fvglow{50%{opacity:.85}}:root[data-card=\"neon\"] .fv-card{--tx:#f3f7f4;--ts:#b9c4bd;--th:var(--cl);background:linear-gradient(180deg,#0a0d10,#050708);border:2px solid var(--cl);box-shadow:0 0 7px var(--cl),0 0 30px -4px var(--c),inset 0 0 22px -8px var(--c),inset 0 0 4px -1px var(--cl)}:root[data-card=\"neon\"] .fv-card h3{text-shadow:0 0 6px color-mix(in srgb,var(--c) 85%,transparent),0 0 20px var(--c)}:root[data-card=\"neon\"] .fv-card .fv-pill{color:#f3f7f4;background:color-mix(in srgb,var(--c) 14%,#07090b);border-color:var(--cl)}:root[data-card=\"neon\"] .fv-tilt.hot,:root[data-card=\"neon\"] .fv-row:hover{box-shadow:0 0 10px var(--cl),0 0 62px 0 var(--c),inset 0 0 34px -8px var(--c)}:root[data-card=\"neon\"][data-fx=\"on\"] .fv-card:hover h3{animation:fvflick .7s steps(1) 1}@keyframes fvflick{0%{opacity:1}12%{opacity:.35}18%{opacity:1}34%{opacity:.5}40%{opacity:1}62%{opacity:.7}68%{opacity:1}}:root[data-card=\"neon\"] .fv-cv:not(.fv-cv-box),:root[data-card=\"neon\"] .fv-ch{box-shadow:0 0 0 2px var(--cl),0 0 9px 2px var(--cl),0 0 34px -2px var(--c)}.fv-rim{display:none}:root[data-card=\"neon\"][data-fx=\"on\"] .fv-rim{display:block;position:absolute;inset:-2px;border-radius:inherit;padding:2px;overflow:hidden;pointer-events:none;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}.fv-rim b{position:absolute;left:50%;top:50%;width:150%;aspect-ratio:1;margin:-75% 0 0 -75%;background:conic-gradient(transparent 0 66%,#fff 80%,transparent 90%);will-change:transform}:root[data-card=\"neon\"][data-fx=\"on\"] .vis .fv-rim b{animation:fvturn 5s linear infinite;animation-delay:calc(var(--i)*-.8s)}@keyframes fvturn{to{transform:rotate(360deg)}}:root[data-card=\"shiny\"] .fv-card{--tx:#fff;--ts:rgb(255 255 255 / .9);border:0;background:linear-gradient(158deg,color-mix(in srgb,var(--cd) 86%,#fff) 0%,var(--cd) 34%,color-mix(in srgb,var(--cd) 62%,#000) 100%);box-shadow:inset 0 1.5px 0 rgb(255 255 255 / .6),inset 0 -18px 34px -20px rgb(0 0 0 / .75),0 18px 36px -18px var(--c)}:root[data-card=\"shiny\"] .fv-card>.fv-ov::before{content:\"\";position:absolute;left:-12%;right:-12%;top:-46%;height:82%;border-radius:0 0 50% 50%/0 0 34% 34%;background:linear-gradient(180deg,rgb(255 255 255 / .3),rgb(255 255 255 / .05))}:root[data-card=\"shiny\"] .fv-card .fv-pill{color:#fff;background:rgb(0 0 0 / .34);border-color:rgb(255 255 255 / .35)}:root[data-card=\"shiny\"] .fv-card .fv-badge:not(.dev){background:#fff;color:#111}:root[data-card=\"shiny\"] .fv-tilt.hot{box-shadow:inset 0 1.5px 0 rgb(255 255 255 / .8),inset 0 -18px 34px -20px rgb(0 0 0 / .75),0 26px 52px -16px var(--c)}:root[data-card=\"shiny\"][data-fx=\"on\"] .fv-ov::after{animation:fvsweep2 6.5s ease-in-out infinite;animation-delay:calc(var(--i,0)*.55s)}:root[data-card=\"shiny\"] .fv-cv:not(.fv-cv-box)>.fv-ov::before,:root[data-card=\"shiny\"] .fv-ch>.fv-ov::before{content:\"\";position:absolute;inset:0;background:linear-gradient(155deg,rgb(255 255 255 / .22),rgb(255 255 255 / .03) 30%,transparent 42%)}:root[data-card=\"glass\"] .fv-cell::before{content:\"\";position:absolute;z-index:0;width:76%;aspect-ratio:1;left:-8%;top:-10%;border-radius:50%;background:radial-gradient(circle,var(--c),transparent 68%);opacity:.75;pointer-events:none}:root[data-card=\"glass\"] .fv-cell::after{content:\"\";position:absolute;z-index:0;width:58%;aspect-ratio:1;right:0;bottom:-10%;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--c) 45%,var(--g2,#22d3ee)),transparent 68%);opacity:.6;pointer-events:none}:root[data-card=\"glass\"] .fv-g-wand .fv-cell::before,:root[data-card=\"glass\"] .fv-g-wand .fv-cell::after,:root[data-card=\"glass\"] .fv-g-symbole .fv-cell::before,:root[data-card=\"glass\"] .fv-g-symbole .fv-cell::after,:root[data-card=\"glass\"] .fv-g-kanaele .fv-cell::before,:root[data-card=\"glass\"] .fv-g-kanaele .fv-cell::after{display:none}:root[data-card=\"glass\"][data-fx=\"on\"] .fv-cell::before{animation:fvin .55s both,fvdrift 9s steps(130) infinite alternate;animation-delay:calc(var(--n)*24ms),calc(var(--i)*-1.3s)}:root[data-card=\"glass\"][data-fx=\"on\"] .fv-cell::after{animation:fvdrift2 11s steps(150) infinite alternate;animation-delay:calc(var(--i)*-1.7s)}@keyframes fvdrift{to{translate:34% 26%}}@keyframes fvdrift2{to{translate:-46% -30%}}:root[data-card=\"glass\"] .fv-card{z-index:1;--ts:color-mix(in srgb,var(--fv-fg) 82%,transparent);border:1px solid rgb(255 255 255 / .26);background:linear-gradient(140deg,rgb(255 255 255 / .2),rgb(255 255 255 / .05) 38%,rgb(255 255 255 / .1)),color-mix(in srgb,var(--fv-panel) 42%,transparent);backdrop-filter:blur(22px) saturate(1.8);-webkit-backdrop-filter:blur(22px) saturate(1.8);box-shadow:inset 0 1.5px 0 rgb(255 255 255 / .75),inset 1.5px 0 0 rgb(255 255 255 / .22),inset 0 -1px 0 rgb(255 255 255 / .2),inset 0 -22px 34px -26px rgb(255 255 255 / .8),0 22px 44px -22px rgb(0 0 0 / .7)}:root[data-card=\"glass\"] .fv-card>.fv-ov::before{content:\"\";position:absolute;inset:0;background:radial-gradient(240px circle at var(--mx,20%) var(--my,0%),rgb(255 255 255 / .38),transparent 65%);opacity:.55;transition:opacity .3s}:root[data-card=\"glass\"] .fv-card.hot>.fv-ov::before{opacity:1}:root[data-card=\"glass\"] .fv-card .fv-pill{color:var(--fv-fg);background:rgb(255 255 255 / .14);border-color:rgb(255 255 255 / .34);backdrop-filter:blur(8px);box-shadow:inset 0 1px 0 rgb(255 255 255 / .5)}:root[data-card=\"glass\"] .fv-cv:not(.fv-cv-box),:root[data-card=\"glass\"] .fv-ch{box-shadow:0 0 0 5px rgb(255 255 255 / .16),0 0 0 6px rgb(255 255 255 / .3),0 20px 38px -14px rgb(0 0 0 / .7)}:root[data-card=\"glass\"] .fv-cv:not(.fv-cv-box)>.fv-ov::before,:root[data-card=\"glass\"] .fv-ch>.fv-ov::before{content:\"\";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 2px 1px rgb(255 255 255 / .8),inset 0 -14px 26px -16px rgb(255 255 255 / .9),inset 3px 0 6px -3px rgb(255 255 255 / .6);background:radial-gradient(180px circle at var(--mx,24%) var(--my,4%),rgb(255 255 255 / .3),transparent 70%)}@media (prefers-color-scheme:light){:root[data-card=\"glass\"]:not([data-theme=\"dark\"]) .fv-card{border-color:rgb(255 255 255 / .9);background:linear-gradient(140deg,rgb(255 255 255 / .75),rgb(255 255 255 / .38) 45%,rgb(255 255 255 / .6))}:root[data-card=\"glass\"]:not([data-theme=\"dark\"]) .fv-card .fv-pill{background:rgb(255 255 255 / .6);border-color:rgb(0 0 0 / .12)}}:root[data-card=\"glass\"][data-theme=\"light\"] .fv-card{border-color:rgb(255 255 255 / .9);background:linear-gradient(140deg,rgb(255 255 255 / .75),rgb(255 255 255 / .38) 45%,rgb(255 255 255 / .6))}:root[data-card=\"glass\"][data-theme=\"light\"] .fv-card .fv-pill{background:rgb(255 255 255 / .6);border-color:rgb(0 0 0 / .12)}:root[data-card=\"holo\"] .fv-card{--tx:#fff;--ts:rgb(255 255 255 / .88);border:1px solid rgb(255 255 255 / .35);background:linear-gradient(160deg,color-mix(in srgb,var(--cd) 55%,#0b0d14),#0b0d14 80%)}:root[data-card=\"holo\"] .fv-ov::before{content:\"\";position:absolute;inset:0;border-radius:inherit;background:repeating-linear-gradient(115deg,rgb(255 90 190 / .55) 0 6%,rgb(255 220 90 / .55) 12%,rgb(90 255 190 / .55) 20%,rgb(90 170 255 / .55) 28%,rgb(200 110 255 / .55) 36%,rgb(255 90 190 / .55) 42%);background-size:240% 240%;background-position:var(--mx,50%) var(--my,50%);mix-blend-mode:color-dodge;opacity:.34;transition:opacity .3s}:root[data-card=\"holo\"][data-fx=\"on\"] :not(.hot)>.fv-ov::before{animation:fvholo 9s steps(150) infinite alternate;animation-delay:calc(var(--i,0)*-1.2s)}@keyframes fvholo{from{background-position:0% 20%}to{background-position:100% 80%}}:root[data-card=\"holo\"] .hot>.fv-ov::before,:root[data-card=\"holo\"] .hot .fv-ov::before{opacity:.62}:root[data-card=\"holo\"] .fv-card .fv-pill{color:#fff;background:rgb(0 0 0 / .46);border-color:rgb(255 255 255 / .4)}:root[data-card=\"holo\"] .fv-tilt.hot{box-shadow:0 0 0 1px #fff,-8px -6px 40px -8px #ff7ad9,8px 6px 40px -8px #5fd8ff}:root[data-card=\"glitzer\"] .fv-card{--tx:#fff;--ts:rgb(255 255 255 / .92);border:1px solid color-mix(in srgb,var(--cl) 70%,transparent);background:linear-gradient(165deg,color-mix(in srgb,var(--cd) 92%,#fff),color-mix(in srgb,var(--cd) 70%,#000));box-shadow:0 14px 34px -16px var(--c)}:root[data-card=\"glitzer\"] .fv-ov::before{content:\"\";position:absolute;inset:0;border-radius:inherit;background-image:var(--fv-t1);background-size:220px;opacity:.72;-webkit-mask-image:var(--fv-t2);mask-image:var(--fv-t2);-webkit-mask-size:260px;mask-size:260px;-webkit-mask-position:var(--mx,0) var(--my,0);mask-position:var(--mx,0) var(--my,0)}:root[data-card=\"glitzer\"][data-fx=\"on\"] .fv-ov::before{animation:fvglit 8s steps(88) infinite}@keyframes fvglit{to{background-position:220px 220px;-webkit-mask-position:-260px 520px;mask-position:-260px 520px}}:root[data-card=\"glitzer\"] .fv-card .fv-pill{color:#fff;background:rgb(0 0 0 / .4);border-color:rgb(255 255 255 / .4)}:root[data-card=\"glitzer\"] .fv-card h3,:root[data-card=\"glitzer\"] .fv-card p{text-shadow:0 1px 6px rgb(0 0 0 / .65)}:root[data-card=\"glitzer\"] .fv-card .fv-badge:not(.dev){background:#fff;color:#111}:root[data-card=\"glitzer\"] .fv-tilt.hot{box-shadow:0 0 0 1px var(--cl),0 20px 52px -14px var(--c)}:root[data-card=\"shiny\"] .fcard>.fv-ov::before,:root[data-card=\"glass\"] .fcard>.fv-ov::before{content:\"\";position:absolute;left:-12%;right:-12%;top:-46%;height:78%;border-radius:0 0 50% 50%/0 0 34% 34%;background:linear-gradient(180deg,rgb(255 255 255 / .36),rgb(255 255 255 / .05))}:root[data-card=\"glass\"] .fcard{box-shadow:inset 0 2px 0 rgb(255 255 255 / .8),inset 0 -26px 40px -28px rgb(255 255 255 / .9),0 24px 48px -22px var(--c)}:root[data-card=\"neon\"] .fcard .h{text-shadow:0 0 8px rgb(255 255 255 / .55),0 0 30px var(--c),0 2px 6px rgb(0 0 0 / .5)}:root[data-card=\"klar\"] .fv-tilt.hot,:root[data-card=\"klar\"] .fv-row:hover{box-shadow:0 0 0 2px var(--c)}.fv-panel{position:relative}:root[data-card=\"glass\"] .fv-panel{background:linear-gradient(140deg,rgb(255 255 255 / .13),rgb(255 255 255 / .03) 45%,rgb(255 255 255 / .08)),color-mix(in srgb,var(--fv-panel) 45%,transparent)!important;border:1px solid rgb(255 255 255 / .24)!important;backdrop-filter:blur(20px) saturate(1.7);box-shadow:inset 0 1.5px 0 rgb(255 255 255 / .55),0 22px 44px -24px rgb(0 0 0 / .7)!important}:root[data-card=\"neon\"] .fv-panel{border:2px solid var(--fv-brand)!important;box-shadow:0 0 8px var(--fv-brand),0 0 34px -6px var(--fv-brand),inset 0 0 26px -12px var(--fv-brand)!important}:root[data-card=\"glow\"] .fv-panel{box-shadow:0 0 46px -14px var(--fv-brand)!important}:root[data-card=\"holo\"] .fv-panel{box-shadow:-10px 0 50px -18px #ff7ad9,10px 0 50px -18px #5fd8ff!important}:root[data-card=\"shiny\"] .fv-panel{box-shadow:inset 0 1.5px 0 rgb(255 255 255 / .4),inset 0 26px 40px -30px rgb(255 255 255 / .6),0 20px 40px -24px var(--fv-brand)!important}:root[data-card=\"glass\"] body::before{content:\"\";position:fixed;inset:-10%;z-index:-2;pointer-events:none;background:radial-gradient(38% 42% at 18% 24%,color-mix(in srgb,var(--g1) 26%,transparent),transparent 70%),radial-gradient(36% 40% at 82% 18%,color-mix(in srgb,var(--g2) 24%,transparent),transparent 70%),radial-gradient(42% 46% at 72% 82%,color-mix(in srgb,var(--g3) 24%,transparent),transparent 70%),radial-gradient(34% 38% at 24% 86%,color-mix(in srgb,var(--g4) 18%,transparent),transparent 70%)}:root[data-card=\"glass\"][data-fx=\"on\"] body::before{animation:fvsky 26s ease-in-out infinite alternate}@keyframes fvsky{to{transform:translate(4%,-4%) scale(1.120)}}@media (min-width:2200px){.fv-g-raster{grid-template-columns:repeat(auto-fill,minmax(calc(320px*var(--vs,1)),1fr))}.fv-g-wand{grid-template-columns:repeat(auto-fill,minmax(calc(210px*var(--vs,1)),1fr))}.fv-g-kanaele{grid-template-columns:repeat(auto-fill,minmax(calc(400px*var(--vs,1)),1fr))}}@media (max-width:1500px){.fv-views button{padding:0 11px}.fv-lab{display:none}}@media (max-width:1240px){.fv-views button:not([aria-pressed=\"true\"]) span{display:none}}@media (max-width:820px){.fv-dg{grid-template-columns:1fr;gap:20px;padding:24px 20px}.fv-dp{display:none}.fv-x{top:-6px;right:-4px}.fv-db h2 img{width:54px;height:54px}}@media (max-width:640px){.fv-views,.fv-designs{width:100%}.fv-views{display:grid;grid-template-columns:repeat(5,1fr)}.fv-views button,.fv-views button:not([aria-pressed=\"true\"]){flex-direction:column;gap:5px;min-height:54px;padding:6px 2px;font-size:10.5px}.fv-views button:not([aria-pressed=\"true\"]) span{display:block}.fv-line{gap:8px}.fv-designs{display:grid;grid-template-columns:repeat(4,1fr)}.fv-designs button{flex-direction:column;gap:6px;min-height:56px;padding:6px 2px;font-size:11px}.fv-h{flex-direction:column;gap:2px}.fv-g-raster{grid-template-columns:1fr}.fv-g-wand{grid-template-columns:repeat(auto-fill,minmax(calc(104px*var(--vs,1)),1fr));gap:12px}.fv-g-symbole{grid-template-columns:repeat(auto-fill,minmax(calc(82px*var(--vs,1)),1fr))}.fv-sym .fv-cv{width:calc(70px*var(--vs,1));height:calc(70px*var(--vs,1))}.fv-sym b{font-size:12px}.fv-row{flex-wrap:wrap;gap:10px 14px;padding:14px}.fv-row>.fv-pills{max-width:none;width:100%;justify-content:flex-start}.fv-stage{height:clamp(360px,58vh,520px)}.fv-nav{width:48px;height:48px;top:calc(46% - 24px)}.fv-nav.l{left:4px}.fv-nav.r{right:4px}.fv-table td:nth-child(2),.fv-table th:nth-child(2),.fv-table td:nth-child(4),.fv-table th:nth-child(4),.fv-table td:nth-child(5),.fv-table th:nth-child(5){display:none}.fv-table td{padding:10px 12px}.fv-tn{min-width:170px}.fv-tn small{display:none}.fv-table .fv-pill span{display:none}.fv-table .fv-pill{padding:0 10px}}:root[data-slow] .fv-cell .fv-rim b,:root[data-slow] .fv-cell .fv-ov::before,:root[data-slow] .fv-cell::before,:root[data-slow] .fv-cell::after,:root[data-slow] .fv-card::before,:root[data-slow] body::before{animation-play-state:paused!important}:root[data-fx=\"on\"] .fv-cell:not(.vis) *,:root[data-fx=\"on\"] .fv-cell:not(.vis)::before,:root[data-fx=\"on\"] .fv-cell:not(.vis)::after{animation-play-state:paused}@media (prefers-reduced-motion:reduce){.fv-cell,.fv-table tbody tr{animation:none}}";
  window.FlondyViews = { create: create, start: start, VIEWS: VIEWS, CARDS: CARDS };
})();
