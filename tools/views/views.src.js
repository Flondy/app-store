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
  var KANAL = /*KANAL*/{}/*ENDE*/;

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

  var BARS = [];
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
    var kind = o.kind || function (a) { return a.type === 'game' ? t('Spiel', 'Game') : a.type === 'web' ? t('Web-App', 'Web app') : 'App'; };
    // Eigene Karten statt Apps (z. B. Seiten in der Flondy Zentrale): o.kind, o.pills, o.cols, o.val, o.detail, o.fresh, o.words
    var fresh = o.fresh || function (a) { return a.updated && Date.now() - new Date(a.updated).getTime() < 14 * 864e5; };
    var shops = function (a) {
      return [['play', 'Google Play', 'Android'], ['ios', 'App Store', 'Apple'], ['ms', 'Microsoft Store', 'Windows'], ['web', t('Im Browser öffnen', 'Open in browser'), 'Browser']].filter(function (x) { return a[x[0]]; });
    };
    var cover = function (a, s, eager) {
      var ok = COVERS.indexOf(a.id) >= 0, ld = eager ? 'eager' : 'lazy', ov = '<i class="fv-ov"></i>';
      if (s === 'icon') return '<span class="fv-cv fv-cv-icon"><img src="' + iconOf(a) + '" alt="" draggable="false" loading="' + ld + '">' + ov + '</span>';
      if (!ok) return '<span class="fv-cv fv-cv-poster fv-cv-gen"><img src="' + iconOf(a) + '" alt="" draggable="false" loading="' + ld + '"><b>' + esc(a.name) + '</b><small>' + esc(tx(a, 'tagline')) + '</small><em>' + esc(o.foot ? o.foot(a) : 'Flondy Dev.') + '</em>' + ov + '</span>';
      return '<span class="fv-cv fv-cv-' + s + '"><img src="' + BASE + 'cover/' + (s === 'box' ? 'box3d' : 'covers') + '/' + a.id + '.webp" alt="" draggable="false" loading="' + ld + '">' + (s === 'box' ? '' : ov) + '</span>';
    };
    var pills = o.pills || function (a, short) {
      return shops(a).map(function (x) { return '<a class="fv-pill" href="' + esc(a[x[0]]) + '" target="_blank" rel="noopener" title="' + x[1] + '" aria-label="' + esc(a.name) + ': ' + x[1] + '">' + ICO[x[0]] + '<span>' + (short ? x[2] : x[1]) + '</span></a>'; }).join('');
    };
    var badge = function (a) { return a.status === 'dev' ? '<span class="fv-badge dev">' + t('In Entwicklung', 'In development') + '</span>' : fresh(a) ? '<span class="fv-badge">' + (o.words && o.words.fresh || 'Update') + '</span>' : ''; };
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
    var COLS = o.cols || [['name', 'Name'], ['cat', t('Kategorie', 'Category')], ['plat', t('Plattformen', 'Platforms')], ['upd', t('Aktualisiert', 'Updated')], ['state', 'Status']];
    var state = function (a) { return a.status === 'dev' ? t('In Entwicklung', 'In development') : a.status === 'web' ? t('Im Browser', 'In the browser') : 'Live'; };
    var val = o.val || function (a, c) { return c === 'name' ? a.name : c === 'cat' ? cat(a) : c === 'plat' ? shops(a).map(function (x) { return x[2]; }).join(' ') : c === 'upd' ? a.updated || '' : state(a); };
    function table(apps) {
      var rows = sort.c ? apps.slice().sort(function (a, b) { return val(a, sort.c).localeCompare(val(b, sort.c), L) * (sort.up ? 1 : -1); }) : apps;
      return '<div class="fv-tw"><table class="fv-table"><thead><tr>' + COLS.map(function (c) { return '<th aria-sort="' + (sort.c === c[0] ? (sort.up ? 'ascending' : 'descending') : 'none') + '"><button type="button" data-sort="' + c[0] + '">' + c[1] + (sort.c === c[0] ? (sort.up ? ' ▲' : ' ▼') : '') + '</button></th>'; }).join('') + '<th></th></tr></thead><tbody>' +
        rows.map(function (a, i) {
          return '<tr data-id="' + a.id + '" data-open="' + a.id + '" style="' + tones(a.color) + ';--n:' + Math.min(i, 24) + '"><td><span class="fv-tn"><img src="' + iconOf(a) + '" alt="" width="40" height="40" loading="lazy"><button type="button" data-open="' + a.id + '"><b>' + esc(a.name) + '</b><small>' + esc(tx(a, 'tagline')) + '</small></button></span></td>' + (o.cells ? o.cells(a) + '<td><span class="fv-pills">' + pills(a, true) + '</span></td></tr>' : '<td>' + kind(a) + ' · ' + esc(cat(a)) + '</td><td>' + shops(a).map(function (x) { return '<span class="fv-tag">' + x[2] + '</span>'; }).join(' ') + '</td><td>' + (a.updated ? new Date(a.updated + 'T12:00').toLocaleDateString(L === 'en' ? 'en-GB' : 'de-DE') : '') + '</td><td>' + state(a) + '</td><td><span class="fv-pills">' + pills(a) + '</span></td></tr>');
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
      box.innerHTML = '<div class="fv-stagewrap"><div class="fv-stage stage-on st-' + v + ' cs-' + S.cover + '" tabindex="0" role="listbox" aria-label="' + (o.words && o.words.browse || t('Apps durchblättern, Pfeiltasten benutzen', 'Browse apps, use the arrow keys')) + '"><div class="fv-aura"></div><div class="fv-slot">' +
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
        return '<section class="fv-sec"' + (g.id ? ' id="' + g.id + '"' : '') + ' style="--w:' + (o.g.length > 1 ? g.apps.length : 1) + '" data-n="' + g.apps.length + '">' + (g.title ? '<div class="fv-h"><h2>' + esc(g.title) + '</h2><p>' + esc(g.sub || '') + '</p></div>' : '') + '<div class="fv-grid fv-g-' + v + ' cs-' + S.cover + '">' + g.apps.map(tile[v]).join('') + '</div></section>';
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
      else if (d.k) { S.card = d.k; delete root.dataset.slow; save(); look(); BARS.forEach(function (f) { f(); }); }
      else if ('fxsw' in d) { S.fx = !S.fx; save(); look(); delete root.dataset.slow; FX.sync(); BARS.forEach(function (f) { f(); }); }
      var q = d.v ? '[data-v="' + d.v + '"]' : d.k ? '[data-k="' + d.k + '"]' : d.c ? '[data-c="' + d.c + '"]' : d.z ? '[data-z="' + d.z + '"]' : '[data-fxsw]', f = bar.querySelector(q); if (f) f.focus({ preventScroll: true });
    });
    box.addEventListener('click', function (e) {
      if (e.target.closest('a')) return; var s = e.target.closest('[data-sort]');
      if (s) { if (sort.c === s.dataset.sort) sort.up = !sort.up; else sort = { c: s.dataset.sort, up: ['upd'].concat(o.desc || []).indexOf(s.dataset.sort) < 0 }; render(); return; }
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
        '<div class="fv-pills big">' + pills(a) + (a.landing && !o.detail ? '<a class="fv-pill ghost" href="' + esc(a.landing) + '" target="_blank" rel="noopener">' + t('Website ansehen', 'Visit website') + '</a>' : '') + '</div>' +
        (o.detail ? o.detail(a) + '</div></div>' : '<p>' + esc(tx(a, 'about')) + '</p><h3>' + (a.type === 'game' ? t('Das kann das Spiel', 'What the game offers') : t('Das kann die App', 'What the app offers')) + '</h3><ul>' + ((tx(a, 'features') || a.features || []).map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('')) + '</ul>' +
        (tx(a, 'note') ? '<p class="fv-note">' + esc(tx(a, 'note')) + '</p>' : '') +
        '<div class="fv-dl">' + (a.privacy ? '<a href="' + esc(a.privacy) + '" target="_blank" rel="noopener">' + t('Datenschutz', 'Privacy') + '</a>' : '') + '<a href="mailto:flondy.dev@gmail.com?subject=' + encodeURIComponent(a.full || a.name) + '">Support</a><a href="#app=' + a.id + '" data-share>' + t('Link kopieren', 'Copy link') + '</a></div></div></div>');
      if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; if (!quiet && !o.detail) history.replaceState(null, '', '#app=' + a.id); if (o.onOpen) o.onOpen(a);
    }
    dlg.addEventListener('close', function () { if (location.hash.indexOf('#app=') === 0) history.replaceState(null, '', location.pathname + location.search); });
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg || e.target.closest('[data-close]')) return dlg.close(); var s = e.target.closest('[data-share]');
      if (s) { e.preventDefault(); var u = location.href.split('#')[0] + s.getAttribute('href'); (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { s.textContent = t('Link kopiert', 'Link copied'); }, function () { s.textContent = u; }); }
    });
    var hash = function () { if (o.detail) return; var m = location.hash.match(/^#app=([\w-]+)/); if (m) open(m[1], true); };
    addEventListener('hashchange', hash);

    drawBar(); BARS.push(drawBar);
    return {
      set: function (g) { groups = g.filter(function (x) { return x.apps.length; }); render(); },
      open: open, hash: hash, close: function () { if (dlg.open) dlg.close(); }, view: view, render: render,
      // springt zu einer App in der aktuellen Ansicht
      focus: function (id) {
        if (stage) { stage.go(id); box.scrollIntoView({ block: 'center', behavior: CALM ? 'auto' : 'smooth' }); return; }
        var el = box.querySelector('[data-id="' + id + '"]'); if (!el) return; el.scrollIntoView({ block: 'center', behavior: CALM ? 'auto' : 'smooth' }); el.classList.remove('fv-flash'); void el.offsetWidth; el.classList.add('fv-flash');
      }
    };
  }

  var CSS = /*CSS*/''/*ENDE*/;
  window.FlondyViews = { create: create, start: start, VIEWS: VIEWS, CARDS: CARDS };
})();
