/*!
 * hub04_mischief_lab.js
 * Hub 04 — Mischief & Hook Lab (#mischief-lab)
 * 4 Playful 3-Poke Traps (M1–M4) inside the 1:1 Live-App Plan Window.
 * Strict FlowMascotSVG rig gotchas obeyed · Zero blue/purple hex literals.
 * Zero live blur · Zero hue shift · Zero shadow filter · 0.0% idle CPU at rest.
 */
(function () {
  'use strict';

  var mount = document.getElementById('mischief-lab');
  if (!mount) return;
  var SVG_API = window.FlowMascotSVG;
  if (!SVG_API || !Array.isArray(SVG_API.TOP10_META)) {
    mount.innerHTML = '<div class="card card-body"><p>FlowMascotSVG library unavailable.</p></div>';
    return;
  }

  // ---- Pure-2D Math & Strict Volume Conservation (sx * sy === 1.0000) ----
  var uidSeq = 0;
  function escHtml(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function clampDt(ms) { return Math.min(Math.max(ms, 0) / 1000, 0.033); }
  function volScale(a) {
    var sy = clamp(1 + a, 0.78, 1.28);
    return { sx: 1 / sy, sy: sy };
  }
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInCubic(t) { return t * t * t; }
  function easeInOutSine(t) { return 0.5 - 0.5 * Math.cos(Math.PI * t); }
  function easeOutBack(t, ov) {
    var c1 = typeof ov === 'number' ? ov : 1.18;
    var c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }
  function quadBezier(p0, p1, p2, t) {
    var u = 1 - t;
    return {
      x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
      y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y
    };
  }
  function quadTangentDeg(p0, p1, p2, t) {
    var dx = 2 * (1 - t) * (p1.x - p0.x) + 2 * t * (p2.x - p1.x);
    var dy = 2 * (1 - t) * (p1.y - p0.y) + 2 * t * (p2.y - p1.y);
    return Math.atan2(dy, dx) * (180 / Math.PI);
  }
  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function getTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }
  function fmtClock(totalMins) {
    var m = ((totalMins % 1440) + 1440) % 1440;
    var hh = Math.floor(m / 60);
    var mm = m % 60;
    var ap = hh >= 12 ? 'PM' : 'AM';
    var h12 = hh % 12;
    if (h12 === 0) h12 = 12;
    return (h12 < 10 ? '0' : '') + h12 + ':' + (mm < 10 ? '0' : '') + mm + ' ' + ap;
  }
  function fmtTotalDur(mins) {
    var h = Math.floor(mins / 60);
    var m = mins % 60;
    if (h <= 0) return m + 'm';
    return h + 'h ' + (m < 10 ? '0' : '') + m + 'm';
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  // ---- Rig Helpers (Strictly obeys FlowMascotSVG gotchas!) ----
  var svgCache = {};
  function renderMascot(id, theme, slotKey) {
    var key = id + '|' + theme + '|' + (slotKey || 'base');
    if (!svgCache[key]) {
      uidSeq += 1;
      svgCache[key] = SVG_API.render(id, { theme: theme, uid: 'mh' + uidSeq });
    }
    return svgCache[key];
  }
  function mountMascot(hostEl, id, theme, slotKey) {
    if (!hostEl) return null;
    hostEl.innerHTML = renderMascot(id, theme, slotKey);
    var svg = hostEl.querySelector('svg');
    if (svg) {
      var uId = String(id || '').toUpperCase();
      var isMischief = ['E13','E3','E74','E5','E28','V2_019','E172','V2_067','E168'].indexOf(uId) !== -1;
      if (!isMischief) {
        // Explicit inline transform-origin override beats mascot_svg_replica.js default 128px 49px
        var leafOrigin = uId === 'E14' ? '142px 63px' : (uId === 'E11' ? '106px 63px' : '128px 49px');
        var ll = svg.querySelector('.fm-leaf-l');
        var lr = svg.querySelector('.fm-leaf-r');
        if (ll) ll.style.transformOrigin = leafOrigin;
        if (lr) lr.style.transformOrigin = leafOrigin;
        if (uId === 'E19') {
          var st = svg.querySelector('.fm-scarf-tail');
          if (st) st.style.transformOrigin = '184px 176px';
        }
        var bw = svg.querySelector('.fm-body-wrap');
        if (bw) bw.style.transformOrigin = uId === 'V2_095' ? '127.5px 236px' : '128px 241px';
      }
    }
    return svg;
  }
  function setRigTf(svg, sel, tf) {
    if (!svg) return;
    var el = svg.querySelector(sel);
    if (el) el.style.transform = tf;
  }
  function applyPupils(svg, id, dx, dy) {
    if (!svg) return;
    if (id === 'E12') {
      // Lid stroke lives inside .fm-pupil-*: shift ONLY inner <g> horizontally!
      var cx = clamp(dx, -17, 1.5);
      setRigTf(svg, '.fm-pupil-l > g', 'translate(' + cx.toFixed(2) + 'px, 0px)');
      setRigTf(svg, '.fm-pupil-r > g', 'translate(' + cx.toFixed(2) + 'px, 0px)');
      return;
    }
    var limX = id === 'E11' ? 2.6 : 2.2;
    var limY = id === 'E11' ? 2.2 : 1.8;
    var px = clamp(dx, -limX, limX);
    var py = clamp(dy, -limY, limY);
    setRigTf(svg, '.fm-pupil-l', 'translate(' + px.toFixed(2) + 'px, ' + py.toFixed(2) + 'px)');
    setRigTf(svg, '.fm-pupil-r', 'translate(' + px.toFixed(2) + 'px, ' + py.toFixed(2) + 'px)');
  }
  function applyLeafDrag(svg, degL, degR, skewL) {
    if (!svg) return;
    var sk = typeof skewL === 'number' ? ' skewX(' + skewL.toFixed(2) + 'deg)' : '';
    setRigTf(svg, '.fm-leaf-l', 'rotate(' + degL.toFixed(2) + 'deg)' + sk);
    setRigTf(svg, '.fm-leaf-r', 'rotate(' + degR.toFixed(2) + 'deg)');
  }
  function applyBodyVol(svg, a, rotDeg, tx, ty) {
    if (!svg) return;
    var vs = volScale(a);
    var tf = '';
    if (tx || ty) tf += 'translate(' + (tx || 0).toFixed(2) + 'px,' + (ty || 0).toFixed(2) + 'px) ';
    if (rotDeg) tf += 'rotate(' + rotDeg.toFixed(2) + 'deg) ';
    tf += 'scale(' + vs.sx.toFixed(4) + ',' + vs.sy.toFixed(4) + ')';
    setRigTf(svg, '.fm-body-wrap', tf);
  }
  function injectSmear(svg, op, dirSign) {
    if (!svg) return;
    var g = svg.querySelector('.fm-smear');
    if (!g) return;
    if (!g.dataset.built) {
      g.innerHTML =
        '<path fill="#F38967" opacity="0.72" d="M-28,142 C18,108 82,94 148,124 C96,152 34,176 -28,142 Z"/>' +
        '<path fill="#D74B26" opacity="0.48" d="M-12,140 C26,118 78,108 124,126 C82,146 34,160 -12,140 Z"/>';
      g.dataset.built = '1';
      g.style.transformOrigin = '128px 140px';
    }
    g.style.opacity = clamp(op, 0, 1).toFixed(3);
    g.style.transform = dirSign < 0 ? 'scaleX(-1)' : 'scaleX(1)';
  }
  function getSafeLandingPoint(rowRect) {
    var minX = rowRect.left + 128;
    var maxX = Math.max(minX, rowRect.right - 208);
    return {
      x: clamp(rowRect.left + rowRect.width * 0.56, minX, maxX),
      y: rowRect.top + 8
    };
  }

  // ---- Technique & Trick Registries ----
  var TECH_ORDER = ['pomodoro', 'ultradian', '52_17'];
  var TECHS = {
    pomodoro: {
      key: 'pomodoro', title: 'Pomodoro', badge: '25m + 5m',
      focusMin: 25, focusTitle: 'Pomodoro Focus',
      breakMin: 5, breakTitle: 'Gentle Break',
      neighbor: 'ultradian'
    },
    ultradian: {
      key: 'ultradian', title: 'Ultradian', badge: '90m + 20m',
      focusMin: 90, focusTitle: 'Ultradian Focus',
      breakMin: 20, breakTitle: 'Rest & Unplug',
      neighbor: '52_17'
    },
    '52_17': {
      key: '52_17', title: '52/17 Rule', badge: '52m + 17m',
      focusMin: 52, focusTitle: 'Deep Sprint',
      breakMin: 17, breakTitle: 'Step Away',
      neighbor: 'ultradian'
    }
  };
  var FRAME_META = {
    T1: { name: 'Porcelain (T1)' },
    T2: { name: 'Brass Groove (T2)' },
    T4: { name: 'Frosted (T4)' },
    T5: { name: 'Ledger Notch (T5)' }
  };

  var TRICK_ORDER = ['M1', 'M2', 'M3', 'M4'];
  var TRICKS = {
    M1: {
      code: 'M1',
      name: 'Tug-of-War Saboteur',
      shortName: 'Tug-of-War',
      quote: '"No, It\'s Mine."',
      cast: 'E12 · E3 · v2_067 · E13 · E74 · E5 · E17',
      psych: 'Tiny playful resistance triggers benign reactance: after chasing a card that smirks, taunts, and digs in twice, winning it on poke 3 feels like claiming a real sprint rather than tapping a dull form.',
      beats: [
        { k: 'Hover', d: '120ms deadpan pause, sage leaves & E12 side-eye peek opposite cursor.' },
        { k: 'Poke 1/3', d: 'Clay nubs yank card ±36px away, flashing E3 smug brow + v2_067 tongue taunt.' },
        { k: 'Poke 2/3', d: 'E13 sweat-drop caught → stubborn E74 arms-crossed tugs 26px the other way!' },
        { k: 'Poke 3/3', d: 'Slips into E5 spiral puddle, snaps E17 starry & locks sprint in UP NEXT.' }
      ],
      whispers: {
        p1: { pomodoro: 'too slow.', ultradian: '90m? bold.', '52_17': 'not yet.' },
        p2: { pomodoro: 'seriously?!', ultradian: 'okay wait—', '52_17': 'my break tho' },
        p3: 'fine, you win.'
      }
    },
    M2: {
      code: 'M2',
      name: 'The Shady Badge Thief',
      shortName: 'Badge Thief',
      quote: '"Nothing To See Here."',
      cast: 'E12 · E13 · v2_019 · E14 · E17',
      psych: 'Loss aversion turns abstract minutes into precious loot. When startled E13 lifts "25m + 5m" behind a neighbor and ducks inside a cardboard box, your brain wants to rescue the block and start it.',
      beats: [
        { k: 'Hover', d: 'E12 tilts the duration 4° crooked; ducks innocent E14 if cursor nears.' },
        { k: 'Poke 1/3', d: 'Startled E13 steals badge ("???") behind neighbor holding your minutes!' },
        { k: 'Poke 2/3', d: 'Hides beneath card in v2_019 Cardboard Box — eyes glancing inside eye-holes!' },
        { k: 'Poke 3/3', d: 'Sheepish E14 → E17 returns minutes with champagne glow & stamps UP NEXT.' }
      ],
      whispers: {
        hoverClose: 'who, me?',
        p1: 'mine now.',
        p2: { pomodoro: 'just a box.', ultradian: 'just a box.', '52_17': 'just a box.' },
        p3: 'okay, go cook.'
      }
    },
    M3: {
      code: 'M3',
      name: 'The Sleepy Paperweight',
      shortName: 'Sleepy Paperweight',
      quote: '"Five More Minutes…"',
      cast: 'E5 · E168 · E28',
      psych: 'Procrastination mirrored gently dissolves guilt. Watching a melted spiral puddle pop its brain out with a bindle before snapping into espresso-jitter buzz turns "ugh, start work" into a laugh.',
      beats: [
        { k: 'Hover', d: 'E5 melted puddle slowly spins spiral eyes behind top rim with champagne z glyphs.' },
        { k: 'Poke 1/3', d: 'Drags warm linen / obsidian blanket flap (z:5) halfway over card face.' },
        { k: 'Poke 2/3', d: 'Pops open E168 skull lid — tiny brain exits with bindle! Nudges card 12px.' },
        { k: 'Poke 3/3', d: 'Blanket flings off, snaps bolt-upright into E28 espresso jitter & locks UP NEXT!' }
      ],
      whispers: {
        p1: { pomodoro: '5 more mins…', ultradian: 'tomorrow?', '52_17': 'so cozy.' },
        p2: 'brain clocked out.',
        p3: "OKAY I'M UP!"
      }
    },
    M4: {
      code: 'M4',
      name: 'The Shy Proximity Peeker',
      shortName: 'Shy Peeker',
      quote: '"Wait… Where\'d He Go?!"',
      cast: 'E172 · E11 · E12 · v2_067 · E14 · E18',
      psych: 'Real cursor proximity creates a calm curiosity gap with zero clutter. Sliding the blushing face deeper behind real scalloped bush foliage rewards patience with emotional warmth before deep work.',
      beats: [
        { k: 'Hover', d: 'E172 Homer-Bush shy hide: move closer & inner face slides behind front leaves!' },
        { k: 'Poke 1/3', d: 'Vanishes behind card, pops out opposite edge (E11) with 1.6° seesaw tilt.' },
        { k: 'Poke 2/3', d: 'Bottom trap-door slit opens, decoy leaf drops, E12 double-take + v2_067 blep!' },
        { k: 'Poke 3/3', d: 'Hops over front rim, delivers golden E18 bow & drops block in UP NEXT.' }
      ],
      whispers: {
        p1: 'missed.',
        p2: 'one more…',
        p3: 'okay, deal.'
      }
    }
  };

  var INITIAL_QUEUE = [
    { kind: 'focus', min: 90, title: 'Partnership Valuation & Balance Sheet Synthesis', isNew: false },
    { kind: 'focus', min: 60, title: 'Quantitative Case Simulation', isNew: false },
    { kind: 'focus', min: 25, title: 'Evening Formula Consolidation', isNew: false }
  ];
  var START_DAY_MINS = 17 * 60 + 5; // 05:05 PM

  // ---- Build Full DOM Markup Inside #mischief-lab ----
  function buildMarkup() {
    var trickBtns = TRICK_ORDER.map(function (code) {
      var t = TRICKS[code];
      return '<button type="button" class="mh-trick-btn' + (code === 'M1' ? ' is-active' : '') +
        '" data-mh-trick="' + code + '"><span class="mh-t-code">' + code + '</span>' + escHtml(t.shortName) + '</button>';
    }).join('');

    var slotsHtml = TECH_ORDER.map(function (key) {
      var t = TECHS[key];
      return '' +
        '<div class="mh-slot" data-tech="' + key + '" id="mh-slot-' + key + '">' +
          '<span class="mh-ghost-outline" aria-hidden="true"></span>' +
          '<button type="button" class="mh-wrap" data-tech="' + key + '" id="mh-btn-' + key + '" aria-label="' + escHtml(t.title + ' ' + t.badge) + '">' +
            '<span class="mh-card-stage">' +
              '<span class="mh-actor mh-actor-behind" aria-hidden="true">' +
                '<span class="mh-fm-slot"></span>' +
              '</span>' +
              '<span class="mh-actor mh-actor-under" aria-hidden="true">' +
                '<span class="mh-fm-slot"></span>' +
                '<span class="mh-stolen-badge is-under">' + escHtml(t.badge) + '</span>' +
              '</span>' +
              '<span class="mh-card">' +
                '<span class="mh-card-content">' +
                  '<span class="mh-dot" aria-hidden="true"></span>' +
                  '<span class="mh-pipe" aria-hidden="true"></span>' +
                  '<span class="mh-title">' + escHtml(t.title) + '</span>' +
                  '<span class="mh-sub" data-mh-sub="' + key + '">' + escHtml(t.badge) + '</span>' +
                '</span>' +
                '<span class="mh-card-clip-shadow" aria-hidden="true"></span>' +
                '<span class="mh-card-glow" aria-hidden="true"></span>' +
                '<span class="mh-trap-slit" aria-hidden="true"></span>' +
                '<span class="mh-ticks" aria-hidden="true"><i></i><i></i><i></i></span>' +
              '</span>' +
              '<span class="mh-clay-nub is-left" aria-hidden="true"></span>' +
              '<span class="mh-clay-nub is-right" aria-hidden="true"></span>' +
              '<svg class="mh-blanket" viewBox="0 0 118 46" aria-hidden="true">' +
                '<path class="b-fill" d="M2,10 C2,4 6,2 14,2 L88,2 C94,2 100,12 108,24 C114,33 116,40 108,43 L14,43 C6,43 2,39 2,32 Z"/>' +
                '<path class="b-fold" d="M84,2 C92,5 99,14 108,26 L92,28 C84,20 79,10 78,2 Z" opacity="0.65"/>' +
                '<path class="b-stitch" fill="none" stroke-width="1.35" stroke-dasharray="3.5 3.5" stroke-linecap="round" d="M12,37 L98,37"/>' +
                '<path class="b-stitch" fill="none" stroke-width="1.1" stroke-dasharray="2.5 3.5" stroke-linecap="round" opacity="0.72" d="M14,9 L76,9"/>' +
              '</svg>' +
              '<span class="mh-zzz" aria-hidden="true"><span class="z1">z</span><span class="z2">z</span></span>' +
              '<svg class="mh-decoy-leaf" viewBox="0 0 24 20" aria-hidden="true">' +
                '<path fill="#9EC36E" d="M2,14 C5,6 13,2 22,4 C20,12 12,17 2,14 Z"/>' +
                '<path fill="none" stroke="#73964A" stroke-width="1.4" stroke-linecap="round" d="M4,13 C10,10 15,7 19,6"/>' +
              '</svg>' +
              '<span class="mh-actor mh-actor-front" aria-hidden="true">' +
                '<span class="mh-fm-slot"></span>' +
              '</span>' +
              '<span class="mh-whisper" aria-hidden="true"></span>' +
            '</span>' +
          '</button>' +
          '<span class="mh-pips" aria-hidden="true">' +
            '<i class="mh-pip-dot"></i><i class="mh-pip-dot"></i><i class="mh-pip-dot"></i>' +
          '</span>' +
        '</div>';
    }).join('');

    var gridTiles = TRICK_ORDER.map(function (code) {
      var t = TRICKS[code];
      return '<button type="button" class="mh-mx-tile' + (code === 'M1' ? ' is-active' : '') + '" data-mh-tile="' + code + '">' +
        '<div class="mh-mx-top"><strong>' + code + '</strong><span class="mh-mx-cast">' + escHtml(t.cast) + '</span></div>' +
        '<span class="mh-mx-name">' + escHtml(t.name) + '</span>' +
        '<small>' + escHtml(t.psych.split('.')[0] + '.') + '</small>' +
        '<span class="mh-mx-quote">' + escHtml(t.quote) + '</span>' +
      '</button>';
    }).join('');

    return '' +
      '<div class="mh-root">' +
        '<div class="mh-sec-head">' +
          '<div>' +
            '<p class="mh-sec-kicker">Interactive Psychology · Pure 2D Mischief Traps</p>' +
            '<h2 class="mh-sec-title">Mischief &amp; Hook Lab &mdash; <em>3-Poke Playful Traps</em></h2>' +
            '<p class="mh-sec-sub">Before a Technique card joins <strong>UP NEXT</strong>, our warm clay companion plays a tiny 3-beat trick. Poke 1 and Poke 2 tease without appending &mdash; <strong>Poke 3</strong> (or 1-click after first catch in <em>Smart Cooldown</em>) genuinely locks the Focus + Break pair into the live queue below.</p>' +
          '</div>' +
          '<div class="mh-sec-badges">' +
            '<span class="tag accent">4 Tricks · M1–M4</span>' +
            '<span class="tag gold">3-Poke Trap</span>' +
            '<span class="tag sage">0.0% Idle CPU</span>' +
          '</div>' +
        '</div>' +

        '<div class="mh-controls" role="region" aria-label="Mischief and Hook Lab controls">' +
          '<div class="mh-ctrl-row">' +
            '<div class="mh-ctrl-group">' +
              '<span class="mh-ctrl-lbl">Trick</span>' +
              '<div class="mh-seg-group" role="tablist" aria-label="Mischief tricks M1 to M4">' + trickBtns + '</div>' +
            '</div>' +
            '<div class="mh-ctrl-group">' +
              '<button type="button" class="pill-btn" id="mh-theme-btn">Day Silk &harr; Nocturne Dark</button>' +
              '<button type="button" class="pill-btn accent" id="mh-step-btn">Step Next Poke (1&rarr;2&rarr;3)</button>' +
              '<button type="button" class="pill-btn" id="mh-reset-btn">Reset Queue</button>' +
              '<button type="button" class="pill-btn" id="mh-demo-btn">Auto-Demo</button>' +
            '</div>' +
          '</div>' +
          '<div class="mh-ctrl-row">' +
            '<div class="mh-ctrl-group">' +
              '<span class="mh-ctrl-lbl">Play Mode</span>' +
              '<div class="mh-seg-group" role="group" aria-label="Play mode">' +
                '<button type="button" class="mh-mode-btn is-active" data-mh-mode="chase">3-Poke Chase</button>' +
                '<button type="button" class="mh-mode-btn" data-mh-mode="cooldown">Smart Cooldown</button>' +
              '</div>' +
              '<span class="mh-ctrl-lbl" style="margin-left:8px;">Card Frame</span>' +
              '<button type="button" class="mh-frame-btn is-active" data-mh-frame="T1">Porcelain (T1)</button>' +
              '<button type="button" class="mh-frame-btn" data-mh-frame="T2">Brass Groove (T2)</button>' +
              '<button type="button" class="mh-frame-btn" data-mh-frame="T4">Frosted (T4)</button>' +
              '<button type="button" class="mh-frame-btn" data-mh-frame="T5">Ledger Notch (T5)</button>' +
            '</div>' +
            '<span class="mh-perf-pill" id="mh-perf-pill"><span class="mh-perf-dot" aria-hidden="true"></span><span id="mh-perf-txt">0 active rAF · Poke 0/3 · Pure 2D Rig</span></span>' +
          '</div>' +
        '</div>' +

        '<p class="mh-mobile-hint">Scroll sideways to pan the full 1:1 desktop Plan window &rarr;</p>' +

        '<div class="mh-window-scroller" id="mh-window-scroller" data-mh-theme="light">' +
          '<div class="mh-app-window" id="mh-app-window" data-mh-theme="light" data-mh-trick="M1" data-mh-frame="T1">' +
            '<span class="m25-filigree tl" aria-hidden="true"></span>' +
            '<span class="m25-filigree tr" aria-hidden="true"></span>' +
            '<span class="m25-filigree bl" aria-hidden="true"></span>' +
            '<span class="m25-filigree br" aria-hidden="true"></span>' +

            '<header class="m25-header">' +
              '<div class="m25-h-left">' +
                '<img class="m25-brand-icon" src="../assets/app_mirror/src_assets/mascot_brand.webp" alt="Flow mascot" width="28" height="28" />' +
                '<span class="m25-wordmark">Flow</span>' +
                '<span class="m25-icon-btn" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/></svg></span>' +
              '</div>' +
              '<div class="m25-portal-tabs" aria-label="App tabs replica">' +
                '<svg class="m25-portal-svg" width="294" height="36" viewBox="0 0 294 36" aria-hidden="true">' +
                  '<path id="mh-tab-bg" d="M 1 28 L 1 9 L 9 1 L 285 1 L 293 9 L 293 28 L 287 34 L 7 34 Z" fill="rgba(237, 231, 220, 0.88)" />' +
                  '<path id="mh-tab-active" d="M 98 34 L 98 1 L 196 1 L 196 34 Z" fill="#FFFDF9" />' +
                  '<path id="mh-tab-stroke" d="M 98 1 L 98 34 L 7 34 L 1 28 L 1 9 L 9 1 L 285 1 L 293 9 L 293 28 L 287 34 L 196 34 L 196 1" fill="none" stroke="#E04F2E" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="miter" />' +
                '</svg>' +
                '<div class="m25-portal-btns" aria-hidden="true">' +
                  '<span class="m25-portal-btn">Focus</span>' +
                  '<span class="m25-portal-btn is-active">Plan</span>' +
                  '<span class="m25-portal-btn">Ledger</span>' +
                '</div>' +
              '</div>' +
              '<div class="m25-h-right">' +
                '<span class="m25-cmd-pill" aria-hidden="true"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><span>Ctrl+K</span></span>' +
                '<span class="m25-icon-btn" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2" fill="currentColor"/><circle cx="15" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/></svg></span>' +
                '<button type="button" class="m25-icon-btn" id="mh-win-theme-btn" aria-label="Toggle Day Silk and Nocturne Dark" title="Toggle Day / Dark">' +
                  '<svg id="mh-theme-svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>' +
                '</button>' +
                '<span class="m25-avatar" aria-label="Default silhouette avatar">' +
                  '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5c.8-4.2 3.8-6.5 7.5-6.5s6.7 2.3 7.5 6.5"/></svg>' +
                  '<span class="m25-avatar-dot" aria-hidden="true"></span>' +
                '</span>' +
                '<span class="m25-win-glyph" aria-hidden="true">&minus;</span>' +
                '<span class="m25-win-glyph" aria-hidden="true">&times;</span>' +
              '</div>' +
            '</header>' +

            '<div class="mh-page">' +
              '<div class="m25-ed-head">' +
                '<div>' +
                  '<h2 class="m25-h1">Architect your <em>day</em><span class="m25-dot">.</span></h2>' +
                  '<p class="m25-sub">Hover any Technique card, then chase &amp; poke it 3 times to genuinely lock its Focus + Break into UP NEXT.</p>' +
                '</div>' +
                '<div class="m25-ed-right">' +
                  '<div class="m25-budget-pill" id="mh-budget-pill">' +
                    '<svg width="14" height="14" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" stroke-width="3.2"/></svg>' +
                    '<span id="mh-budget-txt">03 BLOCKS &middot; 2h 55m &middot; ENDS 08:00 PM</span>' +
                  '</div>' +
                  '<div class="m25-view-pills" aria-hidden="true">' +
                    '<span class="m25-vp-btn is-active"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="4" width="6" height="6" rx="1"/><rect x="3" y="14" width="6" height="6" rx="1"/><path d="M13 6h8M13 10h6M13 16h8M13 20h6"/></svg></span>' +
                    '<span class="m25-vp-btn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-6Z"/><path d="M13 6v12" stroke-dasharray="2 2"/></svg></span>' +
                    '<span class="m25-vp-btn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/></svg></span>' +
                    '<span class="m25-vp-btn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="4" y="4" width="6.5" height="6.5" rx="1.2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2"/></svg></span>' +
                    '<span class="m25-vp-btn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3" y="5" width="18" height="4" rx="1"/><rect x="3" y="11" width="18" height="4" rx="1"/><rect x="3" y="17" width="18" height="3" rx="1"/></svg></span>' +
                  '</div>' +
                '</div>' +
              '</div>' +

              '<div class="m25-glass-panel">' +
                '<div class="m25-composer" aria-hidden="true">' +
                  '<div class="m25-input-wrap">Write sprint objective (Enter to append, or poke a Technique 3x)...</div>' +
                  '<span class="m25-chev-btn"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg></span>' +
                  '<span class="m25-comp-pill">Focus</span>' +
                  '<span class="m25-comp-pill is-dur">15m</span>' +
                  '<span class="m25-comp-pill is-dur is-active">25m</span>' +
                  '<span class="m25-comp-pill is-dur">45m</span>' +
                  '<span class="m25-comp-pill is-dur">60m</span>' +
                  '<span class="m25-comp-pill is-dur">90m</span>' +
                  '<span class="m25-comp-pill">Custom &middot; 35m &#9662;</span>' +
                  '<span class="m25-add-btn">+ Add</span>' +
                '</div>' +

                '<div class="mh-tech-strip" id="mh-tech-strip">' +
                  '<span class="m25-tech-label" id="mh-tech-label">TECHNIQUES</span>' +
                  '<div class="mh-tech-cards" id="mh-tech-cards">' +
                    '<div class="mh-strip-thief-back" id="mh-strip-thief-back" aria-hidden="true">' +
                      '<span class="mh-actor mh-actor-thief" id="mh-thief-actor">' +
                        '<span class="mh-fm-slot" id="mh-thief-svg-slot"></span>' +
                        '<span class="mh-stolen-badge" id="mh-thief-badge">25m + 5m</span>' +
                      '</span>' +
                    '</div>' +
                    slotsHtml +
                    '<div class="mh-strip-fx" id="mh-strip-fx" aria-hidden="true"></div>' +
                  '</div>' +
                  '<span class="m25-strip-spacer"></span>' +
                  '<div class="m25-strip-actions" id="mh-strip-actions" aria-hidden="true">' +
                    '<span class="m25-chaos-btn"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--aw-terra)" stroke-width="2" stroke-linecap="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/></svg><span>Chaos to Plan</span></span>' +
                    '<span class="m25-round-btn"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 14 4 9l5-5"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg></span>' +
                    '<span class="m25-round-btn"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m15 14 5-5-5-5"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/></svg></span>' +
                    '<span class="m25-clear-btn">Clear</span>' +
                  '</div>' +
                '</div>' +

                '<div class="m25-upnext-div"><span class="m25-upnext-lbl" id="mh-upnext-lbl">UP NEXT (3)</span><span class="m25-upnext-rule"></span></div>' +
                '<div class="mh-queue-list" id="mh-queue-list"></div>' +

                '<div class="m25-win-status">' +
                  '<span class="m25-status-chip"><span class="m25-status-dot is-front" id="mh-status-dot"></span><span id="mh-status-lbl">M1 &middot; Tug-of-War Saboteur &middot; 3-Poke Chase</span></span>' +
                  '<span id="mh-frame-lbl">Porcelain (T1) &middot; Pure 2D Rig &middot; 0 live blur</span>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="mh-eli-card" id="mh-eli-card">' +
          '<div>' +
            '<div class="mh-eli-head">' +
              '<span class="tag accent" id="mh-eli-code">M1</span>' +
              '<span class="tag gold" id="mh-eli-quote">&ldquo;No, It&rsquo;s Mine.&rdquo;</span>' +
              '<span class="tag sage" id="mh-eli-mode">3-Poke Chase</span>' +
            '</div>' +
            '<h3 id="mh-eli-title">Tug-of-War Saboteur</h3>' +
            '<p style="font-family:var(--mono);font-size:10.5px;color:var(--faint);" id="mh-eli-cast"></p>' +
          '</div>' +
          '<div>' +
            '<span class="mh-eli-lbl">Why It Pulls You Into Focus</span>' +
            '<p id="mh-eli-psych"></p>' +
          '</div>' +
          '<div>' +
            '<span class="mh-eli-lbl">Live Poke Progression</span>' +
            '<div class="mh-beat-rail" id="mh-beat-rail"></div>' +
          '</div>' +
        '</div>' +

        '<div class="mh-grid-4" id="mh-grid-4">' + gridTiles + '</div>' +
        buildPuppetInspectorMarkup() +
      '</div>';
  }

  function buildPuppetInspectorMarkup() {
    var list = Array.isArray(SVG_API.MISCHIEF_META) ? SVG_API.MISCHIEF_META : [];
    if (!list.length) return '';
    var chips = list.map(function (m, i) {
      return '<button type="button" class="mh-pup-chip' + (i === 0 ? ' is-active' : '') + (m.tier === 'EASTER' ? ' is-easter' : '') +
        '" data-mh-pup="' + escHtml(m.id) + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '">' +
        '<span class="mh-pup-dot" aria-hidden="true"></span>' +
        '<span>' + escHtml(m.id) + '</span>' +
        '<span class="mh-pup-score">' + m.score.toFixed(2) + '</span>' +
      '</button>';
    }).join('');
    return '' +
      '<section class="mh-pup-section" id="mh-pup-section" aria-label="Mischief and Easter-Egg SVG Puppet Inspector">' +
        '<div class="mh-sec-head">' +
          '<div>' +
            '<p class="mh-sec-kicker">Articulated Vector Cast · 9 Mischief &amp; Easter-Egg Twins (20 Total)</p>' +
            '<h2 class="mh-sec-title">Mischief &amp; Easter-Egg <em>SVG Cast</em> &mdash; 9 Rigged Twins</h2>' +
            '<p class="mh-sec-sub">Inspect every hand-crafted twin side-by-side against its real WebP sprite, verify the <strong>Black Silhouette Test</strong>, slide the onion-skin overlap, and tug individual <code>.fm-*</code> layers live (eyes, brows, lids, leaves, spirals, box flaps, bush hide &amp; hinged skull lid) with <strong>0.0% idle CPU</strong>.</p>' +
          '</div>' +
          '<div class="mh-sec-badges">' +
            '<span class="tag accent">9 New Rigs</span>' +
            '<span class="tag gold">0.924 Mean IoU</span>' +
            '<span class="tag sage">Live .fm-* Puppets</span>' +
          '</div>' +
        '</div>' +

        '<div class="mh-pup-chips" role="tablist" aria-label="Select mischief sprite">' + chips + '</div>' +

        '<div class="mh-pup-toolbar">' +
          '<div class="mh-pup-actions">' +
            '<button type="button" class="pill-btn" id="mh-pup-sil-btn" aria-pressed="false">Black Silhouette Test: Off</button>' +
            '<button type="button" class="pill-btn" id="mh-pup-blink-btn">Blink / Squint</button>' +
            '<button type="button" class="pill-btn" id="mh-pup-leaf-btn">Leaf Spring Wag</button>' +
            '<button type="button" class="pill-btn accent" id="mh-pup-prop-btn">Sweat &amp; Gasp</button>' +
            '<button type="button" class="pill-btn" id="mh-pup-reset-btn">Reset Pose</button>' +
          '</div>' +
          '<span class="mh-perf-pill" id="mh-pup-status"><span class="mh-perf-dot" aria-hidden="true"></span><span id="mh-pup-status-txt">Idle · 0 active rAF</span></span>' +
        '</div>' +

        '<div class="mh-pup-grid">' +
          '<article class="mh-pup-card">' +
            '<div class="mh-pup-head"><strong>Real Raster WebP</strong><span id="mh-pup-src-lbl">e13.webp</span></div>' +
            '<div class="mh-pup-stage" id="mh-pup-stage-raster">' +
              '<span class="mh-pup-box"><img id="mh-pup-raster" src="../assets/app_mirror/mascots/e13.webp" alt="E13 real sprite" width="224" height="224" /></span>' +
            '</div>' +
            '<div class="mh-pup-foot"><span>Direct mirror from the desktop app sprite library.</span></div>' +
          '</article>' +

          '<article class="mh-pup-card">' +
            '<div class="mh-pup-head"><strong>Exact Live Articulated SVG</strong><span id="mh-pup-style-lbl">lineless · 256×256</span></div>' +
            '<div class="mh-pup-stage" id="mh-pup-stage-svg">' +
              '<span class="mh-pup-box"><span class="mh-pup-svg-host" id="mh-pup-svg-host"></span></span>' +
            '</div>' +
            '<div class="mh-pup-foot"><span id="mh-pup-rig-lbl">Individual .fm-* groups · explicit transform-origin pivots</span></div>' +
          '</article>' +

          '<article class="mh-pup-card">' +
            '<div class="mh-pup-head"><strong>Onion-Skin Overlap Stage</strong><span>Raster + Live SVG</span></div>' +
            '<div class="mh-pup-stage" id="mh-pup-stage-onion">' +
              '<span class="mh-pup-box">' +
                '<img id="mh-pup-onion-raster" src="../assets/app_mirror/mascots/e13.webp" alt="" width="224" height="224" />' +
                '<span class="mh-pup-onion-host" id="mh-pup-onion-host"></span>' +
              '</span>' +
            '</div>' +
            '<div class="mh-pup-foot">' +
              '<div class="mh-pup-slider-row">' +
                '<span>Raster 0%</span>' +
                '<input type="range" class="mh-pup-slider" id="mh-pup-onion" min="0" max="100" value="50" aria-label="Onion-skin overlap opacity" />' +
                '<span>SVG</span>' +
                '<strong id="mh-pup-onion-val">50%</strong>' +
              '</div>' +
            '</div>' +
          '</article>' +
        '</div>' +

        '<div class="mh-pup-controls">' +
          '<div class="mh-pup-sliders-grid">' +
            '<div class="mh-pup-ctrl-cell">' +
              '<label for="mh-pup-gx"><span>Eye Gaze X</span><strong id="mh-pup-gx-val">0</strong></label>' +
              '<input type="range" class="mh-pup-slider" id="mh-pup-gx" min="-100" max="100" value="0" />' +
            '</div>' +
            '<div class="mh-pup-ctrl-cell">' +
              '<label for="mh-pup-gy"><span>Eye Gaze Y</span><strong id="mh-pup-gy-val">0</strong></label>' +
              '<input type="range" class="mh-pup-slider" id="mh-pup-gy" min="-100" max="100" value="0" />' +
            '</div>' +
            '<div class="mh-pup-ctrl-cell">' +
              '<label for="mh-pup-brow"><span>Eyebrow Tilt</span><strong id="mh-pup-brow-val">0&deg;</strong></label>' +
              '<input type="range" class="mh-pup-slider" id="mh-pup-brow" min="-20" max="20" value="0" />' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="mh-pup-meta-bar">' +
          '<div class="mh-pup-meta-left">' +
            '<span class="tag accent" id="mh-pup-meta-id">E13</span>' +
            '<span class="tag gold" id="mh-pup-meta-tier">S+ · 9.67</span>' +
            '<span class="tag sage" id="mh-pup-meta-style">lineless</span>' +
            '<strong id="mh-pup-meta-name">Playful Betrayal</strong>' +
          '</div>' +
          '<p class="mh-pup-meta-note" id="mh-pup-meta-note"></p>' +
        '</div>' +
      '</section>';
  }

  mount.innerHTML = buildMarkup();

  // ---- State ----
  var curTrick = 'M1';
  var curMode = 'chase'; // 'chase' | 'cooldown'
  var curFrame = 'T1';
  var curTheme = getTheme();
  var hasCaughtOnce = false;
  var activeBeatStep = -1; // -1 idle, 0 hover, 1 p1, 2 p2, 3 p3 locked
  var activeBeatTech = 'pomodoro';
  var pokes = { pomodoro: 0, ultradian: 0, '52_17': 0 };
  var displacements = { pomodoro: 0, ultradian: 0, '52_17': 0 };
  var stolenBadge = null; // null | { from: tech, to: neighbor, badge: '25m + 5m', stage: 1|2 }
  var blanketOn = { pomodoro: false, ultradian: false, '52_17': false };
  var queue = INITIAL_QUEUE.map(function (r) { return Object.assign({}, r); });
  var mhTabActive = mount.classList.contains('is-active');
  var demoRunning = false;

  // ---- DOM Refs ----
  var mhWin = document.getElementById('mh-app-window');
  var mhScroller = document.getElementById('mh-window-scroller');
  var mhStrip = document.getElementById('mh-tech-strip');
  var mhCardsWrap = document.getElementById('mh-tech-cards');
  var mhLabelEl = document.getElementById('mh-tech-label');
  var mhActionsEl = document.getElementById('mh-strip-actions');
  var mhThiefActor = document.getElementById('mh-thief-actor');
  var mhThiefSlot = document.getElementById('mh-thief-svg-slot');
  var mhThiefBadge = document.getElementById('mh-thief-badge');
  var mhQueueEl = document.getElementById('mh-queue-list');
  var mhUpNextLbl = document.getElementById('mh-upnext-lbl');
  var mhBudgetTxt = document.getElementById('mh-budget-txt');
  var mhBudgetPill = document.getElementById('mh-budget-pill');
  var mhPerfPill = document.getElementById('mh-perf-pill');
  var mhPerfTxt = document.getElementById('mh-perf-txt');
  var mhStatusLbl = document.getElementById('mh-status-lbl');
  var mhFrameLbl = document.getElementById('mh-frame-lbl');
  var mhDemoBtn = document.getElementById('mh-demo-btn');

  var cards = {};
  TECH_ORDER.forEach(function (k) {
    var slot = document.getElementById('mh-slot-' + k);
    var btn = document.getElementById('mh-btn-' + k);
    cards[k] = {
      key: k,
      slot: slot,
      btn: btn,
      card: btn.querySelector('.mh-card'),
      sub: btn.querySelector('[data-mh-sub="' + k + '"]'),
      clipShadow: btn.querySelector('.mh-card-clip-shadow'),
      glow: btn.querySelector('.mh-card-glow'),
      slit: btn.querySelector('.mh-trap-slit'),
      actorBehind: btn.querySelector('.mh-actor-behind'),
      behindSlot: btn.querySelector('.mh-actor-behind .mh-fm-slot'),
      actorUnder: btn.querySelector('.mh-actor-under'),
      underSlot: btn.querySelector('.mh-actor-under .mh-fm-slot'),
      underBadge: btn.querySelector('.mh-actor-under .mh-stolen-badge'),
      actorFront: btn.querySelector('.mh-actor-front'),
      frontSlot: btn.querySelector('.mh-actor-front .mh-fm-slot'),
      nubL: btn.querySelector('.mh-clay-nub.is-left'),
      nubR: btn.querySelector('.mh-clay-nub.is-right'),
      blanket: btn.querySelector('.mh-blanket'),
      zzz: btn.querySelector('.mh-zzz'),
      z1: btn.querySelector('.mh-zzz .z1'),
      z2: btn.querySelector('.mh-zzz .z2'),
      decoy: btn.querySelector('.mh-decoy-leaf'),
      whisper: btn.querySelector('.mh-whisper'),
      pips: Array.from(slot.querySelectorAll('.mh-pip-dot')),
      lastSide: 1,
      hovered: false,
      hoverPauseFired: false
    };
  });

  // ---- Singleton document.body Drop Portal (#fe-mischief-portal, z:940) ----
  var portalEl = document.getElementById('fe-mischief-portal');
  var portalActor = null;
  var portalRing = null;
  var portalFx = null;
  function ensurePortal() {
    if (!portalEl) {
      portalEl = document.createElement('div');
      portalEl.id = 'fe-mischief-portal';
      portalEl.setAttribute('aria-hidden', 'true');
      portalEl.innerHTML =
        '<div class="mh-portal-ring"></div>' +
        '<svg class="mh-portal-fx" viewBox="0 0 140 110"></svg>' +
        '<div class="mh-portal-actor"></div>';
      document.body.appendChild(portalEl);
    }
    portalActor = portalEl.querySelector('.mh-portal-actor');
    portalRing = portalEl.querySelector('.mh-portal-ring');
    portalFx = portalEl.querySelector('.mh-portal-fx');
    return portalEl;
  }
  function hidePortal() {
    if (portalEl) {
      portalEl.classList.remove('is-active');
      if (portalActor) { portalActor.innerHTML = ''; portalActor.style.opacity = '0'; }
      if (portalRing) { portalRing.style.opacity = '0'; }
      if (portalFx) { portalFx.innerHTML = ''; }
    }
  }

  // ---- Unified Self-Terminating rAF + Timer Registry (0.0% idle CPU!) ----
  var rafId = null;
  var lastFrameTime = 0;
  var activeTasks = new Set();
  var timers = new Set();
  var cardTasks = { pomodoro: null, ultradian: null, '52_17': null };
  var hoverTasks = { pomodoro: null, ultradian: null, '52_17': null };
  var portalTask = null;

  function trackTimeout(fn, ms) {
    var id = setTimeout(function () {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
    return id;
  }
  function clearTrackedTimeout(id) {
    if (id !== null && id !== undefined) {
      clearTimeout(id);
      timers.delete(id);
    }
  }
  function clearAllTimers() {
    timers.forEach(function (id) { clearTimeout(id); });
    timers.clear();
  }
  function updatePerfPill() {
    var n = rafId !== null ? activeTasks.size : 0;
    var pNum = pokes[activeBeatTech] || 0;
    mhPerfTxt.textContent = n + ' active rAF · Poke ' + pNum + '/3 · Pure 2D Rig';
    mhPerfPill.classList.toggle('is-live', n > 0);
  }
  function scheduleLoop() {
    if (rafId !== null || document.hidden || !mhTabActive || activeTasks.size === 0) {
      updatePerfPill();
      return;
    }
    lastFrameTime = performance.now();
    rafId = requestAnimationFrame(loopTick);
    updatePerfPill();
  }
  function addTask(task) {
    activeTasks.add(task);
    scheduleLoop();
  }
  function removeTask(task) {
    if (!task) return;
    activeTasks.delete(task);
    if (activeTasks.size === 0 && rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    updatePerfPill();
  }
  function stopCardTasks(key) {
    if (cardTasks[key]) { removeTask(cardTasks[key]); cardTasks[key] = null; }
    if (hoverTasks[key]) { removeTask(hoverTasks[key]); hoverTasks[key] = null; }
  }
  function stopAll() {
    demoRunning = false;
    if (mhDemoBtn) { mhDemoBtn.textContent = 'Auto-Demo'; mhDemoBtn.classList.remove('is-active'); }
    clearAllTimers();
    activeTasks.clear();
    cardTasks = { pomodoro: null, ultradian: null, '52_17': null };
    hoverTasks = { pomodoro: null, ultradian: null, '52_17': null };
    portalTask = null;
    pupTask = null;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    hidePortal();
    updatePerfPill();
  }
  function loopTick(now) {
    if (document.hidden || !mhTabActive) {
      stopAll();
      return;
    }
    var dt = clampDt(now - lastFrameTime);
    lastFrameTime = now;
    var done = [];
    activeTasks.forEach(function (t) {
      var alive = t.step(now, dt);
      if (!alive) done.push(t);
    });
    for (var i = 0; i < done.length; i++) {
      activeTasks.delete(done[i]);
      if (done[i] === portalTask) portalTask = null;
      TECH_ORDER.forEach(function (k) {
        if (done[i] === cardTasks[k]) cardTasks[k] = null;
        if (done[i] === hoverTasks[k]) hoverTasks[k] = null;
      });
    }
    if (activeTasks.size > 0) {
      rafId = requestAnimationFrame(loopTick);
    } else {
      rafId = null;
    }
    updatePerfPill();
  }

  // ---- Safe Horizontal Displacement Clamping (Never clips out of strip!) ----
  function computeClampedDx(key, desiredDx) {
    var slotRect = cards[key].slot.getBoundingClientRect();
    var lblRect = mhLabelEl.getBoundingClientRect();
    var actRect = mhActionsEl.getBoundingClientRect();
    var minDx = lblRect.right + 10 - slotRect.left;
    var maxDx = actRect.left - 12 - slotRect.right;
    if (desiredDx < 0) {
      var tryLeft = Math.max(desiredDx, minDx);
      if (Math.abs(tryLeft) < 16 && maxDx >= 22) {
        return Math.min(Math.abs(desiredDx), maxDx); // flip cleanly into open space
      }
      return tryLeft;
    }
    var tryRight = Math.min(desiredDx, maxDx);
    if (Math.abs(tryRight) < 16 && minDx <= -22) {
      return Math.max(-Math.abs(desiredDx), minDx);
    }
    return tryRight;
  }

  // ---- Card Visual Reset & Whisper / Pips Helpers ----
  function setWhisper(key, text, variant) {
    var w = cards[key].whisper;
    if (!text) {
      w.classList.remove('is-shown', 'is-high', 'is-under');
      w.textContent = '';
      return;
    }
    w.textContent = text;
    w.classList.toggle('is-high', variant === 'high');
    w.classList.toggle('is-under', variant === 'under');
    w.classList.add('is-shown');
  }
  function updatePips(key) {
    var c = cards[key];
    var p = pokes[key] || 0;
    c.pips.forEach(function (dot, i) {
      dot.classList.toggle('is-filled', i < p);
    });
    c.slot.classList.toggle('is-cooldown-ready', curMode === 'cooldown' && hasCaughtOnce && p === 0);
  }
  function setCardTransform(key, dx, dy, rotDeg) {
    var c = cards[key];
    displacements[key] = Math.round(dx * 10) / 10;
    c.btn.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,0) rotate(' + (rotDeg || 0).toFixed(2) + 'deg)';
    var showGhost = Math.abs(dx) > 2;
    c.slot.classList.toggle('has-ghost', showGhost);
    c.slot.classList.toggle('is-displaced', showGhost);
  }
  function resetCardVisual(key) {
    var c = cards[key];
    stopCardTasks(key);
    displacements[key] = 0;
    blanketOn[key] = false;
    c.btn.style.transform = 'translate3d(0px,0px,0px) rotate(0deg)';
    c.card.style.transform = '';
    c.clipShadow.style.opacity = '0';
    c.clipShadow.style.transform = '';
    c.glow.style.opacity = '0';
    c.slit.style.opacity = '0';
    c.slit.style.transform = 'scaleX(0)';
    c.sub.textContent = TECHS[key].badge;
    c.sub.classList.remove('is-missing', 'is-recovered');
    c.sub.style.transform = '';
    c.actorBehind.style.opacity = '0';
    c.actorBehind.style.transform = '';
    c.actorBehind.style.left = '';
    c.actorBehind.style.right = '8px';
    c.actorBehind.style.bottom = '6px';
    c.actorUnder.style.opacity = '0';
    c.actorUnder.style.transform = '';
    c.underSlot.style.transform = '';
    c.underSlot.classList.remove('is-prop-lg');
    c.actorFront.style.opacity = '0';
    c.actorFront.style.transform = '';
    c.actorFront.style.right = '8px';
    c.actorFront.style.bottom = '6px';
    c.nubL.style.opacity = '0';
    c.nubL.style.transform = 'scale(0.4)';
    c.nubR.style.opacity = '0';
    c.nubR.style.transform = 'scale(0.4)';
    c.blanket.style.opacity = '0';
    c.blanket.style.transform = '';
    c.zzz.style.opacity = '0';
    c.z1.style.opacity = '0';
    c.z1.style.transform = '';
    c.z2.style.opacity = '0';
    c.z2.style.transform = '';
    c.decoy.style.opacity = '0';
    c.decoy.style.transform = '';
    c.slot.classList.remove('has-ghost', 'is-displaced', 'is-neighbor-cover', 'is-under-peek', 'is-front-vault', 'is-locked-done');
    c.btn.classList.remove('is-hovered');
    setWhisper(key, '');
    updatePips(key);
  }
  function clearThiefGlobal() {
    stolenBadge = null;
    mhThiefActor.style.opacity = '0';
    mhThiefActor.style.transform = 'translate3d(0px,0px,0px)';
    TECH_ORDER.forEach(function (k) {
      cards[k].slot.classList.remove('is-neighbor-cover', 'is-under-peek');
      if (cards[k].sub.classList.contains('is-missing')) {
        cards[k].sub.textContent = TECHS[k].badge;
        cards[k].sub.classList.remove('is-missing');
      }
      cards[k].actorUnder.style.opacity = '0';
    });
  }
  function resetAllVisuals() {
    stopAll();
    clearThiefGlobal();
    TECH_ORDER.forEach(function (k) {
      pokes[k] = 0;
      resetCardVisual(k);
    });
    activeBeatStep = -1;
    updateInsight();
    updatePerfPill();
  }

  // ---- Real Live UP NEXT Queue Rendering ----
  function renderQueue(pulseCount) {
    var cursorMin = START_DAY_MINS;
    var totalMin = 0;
    var html = queue.map(function (item, idx) {
      var start = cursorMin;
      var end = start + item.min;
      cursorMin = end;
      totalMin += item.min;
      var isFresh = pulseCount && idx >= queue.length - pulseCount;
      var cls = 'm25-qrow' + (idx === 0 ? ' is-selected' : '') + (item.kind === 'break' ? ' mh-qrow-break' : '') + (isFresh ? ' mh-qrow-new' : '');
      var badge = item.isNew
        ? '<span class="mh-qrow-badge">' + (item.kind === 'break' ? 'Break' : 'Added') + '</span>'
        : '';
      return '<div class="' + cls + '" data-mh-qidx="' + idx + '">' +
        '<span class="m25-qrow-pulse" aria-hidden="true"></span>' +
        '<span class="m25-q-grip" aria-hidden="true"><svg width="10" height="14" viewBox="0 0 10 14" fill="currentColor"><circle cx="2.5" cy="2.5" r="1.15"/><circle cx="7.5" cy="2.5" r="1.15"/><circle cx="2.5" cy="7" r="1.15"/><circle cx="7.5" cy="7" r="1.15"/><circle cx="2.5" cy="11.5" r="1.15"/><circle cx="7.5" cy="11.5" r="1.15"/></svg></span>' +
        '<span class="m25-q-idx">' + pad2(idx + 1) + '</span>' +
        '<span class="m25-q-dur">' + item.min + 'm</span>' +
        '<span class="m25-q-title">' + escHtml(item.title) + '</span>' +
        badge +
        '<span class="m25-q-time">' + fmtClock(start) + ' &ndash; ' + fmtClock(end) + '</span>' +
        '<span class="m25-q-copy" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></span>' +
        '<span class="m25-q-focus">Focus &rarr;</span>' +
        '<span class="m25-q-del" aria-hidden="true">&times;</span>' +
      '</div>';
    }).join('');
    mhQueueEl.innerHTML = html;
    mhUpNextLbl.textContent = 'UP NEXT (' + queue.length + ')';
    mhBudgetTxt.textContent = pad2(queue.length) + ' BLOCKS \u00b7 ' + fmtTotalDur(totalMin) + ' \u00b7 ENDS ' + fmtClock(cursorMin);

    if (pulseCount) {
      mhBudgetPill.classList.remove('is-pulse');
      void mhBudgetPill.offsetWidth;
      mhBudgetPill.classList.add('is-pulse');
      trackTimeout(function () { mhBudgetPill.classList.remove('is-pulse'); }, 520);
      var rows = mhQueueEl.querySelectorAll('.m25-qrow');
      for (var i = Math.max(0, rows.length - pulseCount); i < rows.length; i++) {
        (function (rowEl, isBrk) {
          var p = rowEl.querySelector('.m25-qrow-pulse');
          if (!p) return;
          var col = isBrk ? (curTheme === 'dark' ? '#57B58A' : '#1F6F50') : (curTheme === 'dark' ? '#F3D68E' : '#C8AD7F');
          p.style.background = 'linear-gradient(90deg, ' + col + ' 0%, transparent 78%)';
          p.style.opacity = '0.28';
          p.style.transition = 'opacity 680ms ease';
          trackTimeout(function () { p.style.opacity = '0'; }, 60);
        })(rows[i], queue[i].kind === 'break');
      }
    }
  }

  function appendTechPair(key) {
    var t = TECHS[key];
    var focusIdx = queue.length;
    queue.push({ kind: 'focus', min: t.focusMin, title: t.focusTitle, isNew: true });
    queue.push({ kind: 'break', min: t.breakMin, title: t.breakTitle, isNew: true });
    renderQueue(2);
    return mhQueueEl.querySelector('[data-mh-qidx="' + focusIdx + '"]');
  }

  // ---- Portal Drop Arc (Poke 3 / Cooldown 1-click -> Newly Appended UP NEXT Row!) ----
  function launchPortalDrop(key, mascotId, instant) {
    var targetRow = appendTechPair(key);
    if (instant || prefersReducedMotion() || !targetRow) {
      hidePortal();
      return;
    }
    if (portalTask) { removeTask(portalTask); portalTask = null; }
    ensurePortal();
    var btnRect = cards[key].btn.getBoundingClientRect();
    var dstRect = targetRow.getBoundingClientRect();
    var p0 = { x: btnRect.right - 36, y: btnRect.top + 4 };
    var p2 = getSafeLandingPoint(dstRect);
    var p1 = { x: (p0.x + p2.x) * 0.5, y: Math.min(p0.y, p2.y) - 46 };

    portalActor.innerHTML = renderMascot(mascotId, curTheme, 'portal_' + curTrick);
    var svg = portalActor.querySelector('svg');
    if (svg) {
      var lo = mascotId === 'E14' ? '142px 63px' : (mascotId === 'E11' ? '106px 63px' : '128px 49px');
      var ll = svg.querySelector('.fm-leaf-l');
      var lr = svg.querySelector('.fm-leaf-r');
      if (ll) ll.style.transformOrigin = lo;
      if (lr) lr.style.transformOrigin = lo;
    }
    portalRing.style.borderColor = curTheme === 'dark' ? '#D6B26E' : '#C8AD7F';
    portalEl.classList.add('is-active');
    portalActor.style.opacity = '1';
    portalRing.style.opacity = '0';

    var start = performance.now();
    var flyDur = 430;
    var postDur = 360;
    var landed = false;

    portalTask = {
      step: function (now) {
        var el = now - start;
        if (el <= flyDur) {
          var t = el / flyDur;
          var pos = quadBezier(p0, p1, p2, easeOutCubic(t));
          var deg = clamp(quadTangentDeg(p0, p1, p2, t) * 0.16, -16, 16);
          var vs = volScale(0.14 * Math.sin(t * Math.PI));
          portalActor.style.transform = 'translate3d(' + (pos.x - 29).toFixed(1) + 'px,' + (pos.y - 42).toFixed(1) + 'px,0) rotate(' + deg.toFixed(1) + 'deg) scale(' + vs.sx.toFixed(4) + ',' + vs.sy.toFixed(4) + ')';
          return true;
        }
        if (!landed) {
          landed = true;
          portalRing.style.opacity = '0.82';
          var cols = curTheme === 'dark' ? ['#F47B58', '#F3D68E', '#9EC36E'] : ['#E04F2E', '#E8C57B', '#9EC36E'];
          portalFx.style.transform = 'translate3d(' + (p2.x - 70).toFixed(1) + 'px,' + (p2.y - 55).toFixed(1) + 'px,0)';
          portalFx.innerHTML =
            '<circle cx="48" cy="40" r="2.6" fill="' + cols[0] + '"/>' +
            '<circle cx="94" cy="36" r="2.4" fill="' + cols[1] + '"/>' +
            '<circle cx="70" cy="24" r="2.2" fill="' + cols[2] + '"/>';
        }
        var post = clamp((el - flyDur) / postDur, 0, 1);
        var sq = -0.15 * (1 - clamp(post / 0.35, 0, 1));
        var vsL = volScale(sq);
        portalActor.style.transform = 'translate3d(' + (p2.x - 29).toFixed(1) + 'px,' + (p2.y - 42).toFixed(1) + 'px,0) scale(' + vsL.sx.toFixed(4) + ',' + vsL.sy.toFixed(4) + ')';
        portalActor.style.opacity = clamp(1 - Math.max(0, post - 0.5) / 0.5, 0, 1).toFixed(2);
        portalRing.style.transform = 'translate3d(' + (p2.x - 22).toFixed(1) + 'px,' + (p2.y - 22).toFixed(1) + 'px,0) scale(' + lerp(0.35, 1.65, easeOutCubic(post)).toFixed(3) + ')';
        portalRing.style.opacity = (0.82 * (1 - post)).toFixed(2);
        portalFx.style.opacity = (1 - post).toFixed(2);
        if (el >= flyDur + postDur) {
          hidePortal();
          return false;
        }
        return true;
      }
    };
    addTask(portalTask);
  }

  // ---- Shared Hover Peek Logic (M1–M4) ----
  function positionBehindSide(c, side) {
    // side: -1 = left edge, +1 = right edge
    if (side < 0) {
      c.actorBehind.style.left = '-10px';
      c.actorBehind.style.right = 'auto';
    } else {
      c.actorBehind.style.left = 'auto';
      c.actorBehind.style.right = '-10px';
    }
    c.actorBehind.style.bottom = '6px';
  }

  function handleHover(key, cursorNormX, instant) {
    var c = cards[key];
    var p = pokes[key] || 0;
    if (p > 0) return; // Don't overwrite active poke pose!
    c.hovered = true;
    c.btn.classList.add('is-hovered');
    activeBeatTech = key;
    if (activeBeatStep < 0) { activeBeatStep = 0; updateInsight(); }

    var norm = clamp(typeof cursorNormX === 'number' ? cursorNormX : 0.3, 0, 1);
    var farSide = norm < 0.5 ? 1 : -1;

    if (curTrick === 'M1') {
      c.lastSide = farSide;
      var runPeek = function () {
        if (!c.hovered || pokes[key] > 0 || curTrick !== 'M1') return;
        positionBehindSide(c, c.lastSide);
        var svg = mountMascot(c.behindSlot, 'E12', curTheme, 'm1_h_' + key);
        applyPupils(svg, 'E12', c.lastSide > 0 ? -12 : 0.5, 0);
        c.actorBehind.style.opacity = '1';
        var tx = c.lastSide > 0 ? 12 : -12;
        if (instant || prefersReducedMotion()) {
          c.actorBehind.style.transform = 'translate3d(' + tx + 'px,-26px,0) rotate(' + (c.lastSide * 7) + 'deg)';
          applyLeafDrag(svg, -6, 8);
          return;
        }
        if (hoverTasks[key]) removeTask(hoverTasks[key]);
        var t0 = performance.now();
        hoverTasks[key] = {
          step: function (now) {
            var k = easeOutCubic(clamp((now - t0) / 240, 0, 1));
            c.actorBehind.style.transform = 'translate3d(' + (tx * k).toFixed(1) + 'px,' + (-26 * k).toFixed(1) + 'px,0) rotate(' + (c.lastSide * 7 * k).toFixed(1) + 'deg)';
            applyLeafDrag(svg, -6 * k, 8 * k);
            return now - t0 < 240;
          }
        };
        addTask(hoverTasks[key]);
      };
      if (instant) {
        c.hoverPauseFired = true;
        runPeek();
      } else if (!c.hoverPauseFired) {
        c.hoverPauseFired = true;
        trackTimeout(runPeek, 120); // 120ms deadpan pause!
      } else {
        runPeek();
      }
      return;
    }

    if (curTrick === 'M2') {
      var rect = c.btn.getBoundingClientRect();
      var cursorDistFromRight = (1 - norm) * rect.width;
      positionBehindSide(c, 1);
      if (cursorDistFromRight < 56) {
        // Caught mid-heist! Duck halfway & flash innocent E14
        var svgInn = mountMascot(c.behindSlot, 'E14', curTheme, 'm2_inn_' + key);
        c.actorBehind.style.opacity = '1';
        c.actorBehind.style.transform = 'translate3d(4px,-16px,0) rotate(6deg)';
        c.sub.style.transform = 'rotate(0deg)';
        applyLeafDrag(svgInn, 4, 9);
        setWhisper(key, TRICKS.M2.whispers.hoverClose, 'high');
      } else {
        var svgH = mountMascot(c.behindSlot, 'E12', curTheme, 'm2_h_' + key);
        applyPupils(svgH, 'E12', -10, 0);
        c.actorBehind.style.opacity = '1';
        c.actorBehind.style.transform = 'translate3d(8px,-27px,0) rotate(5deg)';
        c.sub.style.transform = 'rotate(4deg)';
        setWhisper(key, '');
      }
      return;
    }

    if (curTrick === 'M3') {
      c.actorBehind.style.left = 'auto';
      c.actorBehind.style.right = '22px';
      c.actorBehind.style.bottom = '6px';
      var svgSl = mountMascot(c.behindSlot, 'E5', curTheme, 'm3_h_' + key);
      c.actorBehind.style.opacity = '1';
      c.card.style.transform = 'translateY(1.5px)';
      c.zzz.style.opacity = '1';
      if (instant || prefersReducedMotion()) {
        c.actorBehind.style.transform = 'translate3d(0px,-27px,0) rotate(2deg)';
        c.z1.style.opacity = '0.78';
        c.z2.style.opacity = '0.54';
        return;
      }
      if (hoverTasks[key]) removeTask(hoverTasks[key]);
      var t0s = performance.now();
      var dur = 3200; // Finite 2 gentle spiral spin cycles -> 0% idle CPU!
      hoverTasks[key] = {
        step: function (now) {
          var el = now - t0s;
          var wave = Math.sin((el / 1600) * Math.PI * 2);
          var ang = (el / 1600) * 360;
          c.actorBehind.style.transform = 'translate3d(0px,' + (-27 + wave * 1.4).toFixed(1) + 'px,0) rotate(2deg)';
          setRigTf(svgSl, '.fm-spiral-l', 'rotate(' + ang.toFixed(1) + 'deg)');
          setRigTf(svgSl, '.fm-spiral-r', 'rotate(' + (-ang).toFixed(1) + 'deg)');
          applyLeafDrag(svgSl, -3 + wave * 3, 4 + wave * 2);
          var zt = (el % 1600) / 1600;
          c.z1.style.opacity = Math.sin(zt * Math.PI).toFixed(2);
          c.z1.style.transform = 'translate(' + (zt * 5).toFixed(1) + 'px,' + (-zt * 10).toFixed(1) + 'px)';
          var zt2 = ((el + 520) % 1600) / 1600;
          c.z2.style.opacity = (Math.sin(zt2 * Math.PI) * 0.85).toFixed(2);
          c.z2.style.transform = 'translate(' + (zt2 * 7).toFixed(1) + 'px,' + (-zt2 * 14).toFixed(1) + 'px)';
          if (el >= dur) {
            c.z1.style.opacity = '0.68';
            c.z2.style.opacity = '0.45';
            return false;
          }
          return true;
        }
      };
      addTask(hoverTasks[key]);
      return;
    }

    if (curTrick === 'M4') {
      var side = norm < 0.5 ? 1 : -1;
      var actorX = side > 0 ? 1.0 : 0.0;
      var dist = Math.abs(norm - actorX); // 0 = right on top of him, 1 = far edge
      var peekFactor = clamp((dist - 0.14) / 0.62, 0.05, 1);
      var runShy = function () {
        if (!c.hovered || pokes[key] > 0 || curTrick !== 'M4') return;
        positionBehindSide(c, side);
        var svgSh = mountMascot(c.behindSlot, 'E172', curTheme, 'm4_h_' + key);
        c.actorBehind.style.opacity = '1';
        var tx = side * (8 + peekFactor * 6);
        var ty = -lerp(22, 30, peekFactor);
        c.actorBehind.style.transform = 'translate3d(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px,0)';
        // Inner blushing terracotta face literally slides deeper behind .fm-bush-front foliage!
        var hideDrop = lerp(22, 0, peekFactor);
        setRigTf(svgSh, '.fm-body', 'translateY(' + hideDrop.toFixed(1) + 'px)');
        setRigTf(svgSh, '.fm-pupil-l', 'translate(' + (side > 0 ? -3.0 : 3.0) + 'px, 0px)');
        setRigTf(svgSh, '.fm-pupil-r', 'translate(' + (side > 0 ? -3.0 : 3.0) + 'px, 0px)');
      };
      if (instant) {
        c.hoverPauseFired = true;
        runShy();
      } else if (!c.hoverPauseFired) {
        c.hoverPauseFired = true;
        trackTimeout(runShy, 160); // 160ms luxury stillness!
      } else {
        runShy();
      }
    }
  }

  function handleHoverLeave(key) {
    var c = cards[key];
    c.hovered = false;
    c.hoverPauseFired = false;
    c.btn.classList.remove('is-hovered');
    if (pokes[key] > 0) return;
    if (hoverTasks[key]) { removeTask(hoverTasks[key]); hoverTasks[key] = null; }
    c.actorBehind.style.opacity = '0';
    c.actorBehind.style.transform = 'translate3d(0px,0px,0px)';
    c.card.style.transform = '';
    c.sub.style.transform = '';
    c.zzz.style.opacity = '0';
    setWhisper(key, '');
  }

  // ---- Shared Poke 3 Victory Commit (Smart Cooldown or Final Poke) ----
  function finishCooldownInstant(key, instant) {
    var c = cards[key];
    stopCardTasks(key);
    pokes[key] = 0;
    activeBeatTech = key;
    activeBeatStep = 3;
    updatePips(key);
    updateInsight();
    c.slot.classList.add('is-locked-done', 'is-front-vault');
    var svg = mountMascot(c.frontSlot, 'E17', curTheme, 'cd_' + key);
    c.actorFront.style.opacity = '1';
    c.actorFront.style.transform = 'translate3d(0px,-32px,0)';
    c.clipShadow.style.opacity = '0.24';
    c.glow.style.opacity = '0.9';
    setWhisper(key, 'locked in!', 'high');
    launchPortalDrop(key, 'E17', instant);
    if (!instant) {
      trackTimeout(function () {
        if (pokes[key] === 0) resetCardVisual(key);
      }, 950);
    }
  }

  // ---- TRICK M1: TUG-OF-WAR SABOTEUR ----
  function playM1Poke(key, step, cursorNormX, instant) {
    var c = cards[key];
    stopCardTasks(key);
    var tMeta = TRICKS.M1;
    var norm = typeof cursorNormX === 'number' ? cursorNormX : 0.3;
    var awayDir = norm < 0.5 ? 1 : -1;

    if (step === 1) {
      var dx1 = computeClampedDx(key, awayDir * 36);
      var gripSide = dx1 >= 0 ? 'r' : 'l';
      positionBehindSide(c, dx1 >= 0 ? 1 : -1);
      var svg1 = mountMascot(c.behindSlot, 'E3', curTheme, 'm1_p1_' + key);
      c.actorBehind.style.opacity = '1';
      c.nubL.style.opacity = gripSide === 'l' ? '1' : '0';
      c.nubR.style.opacity = gripSide === 'r' ? '1' : '0';
      c.nubL.style.transform = 'scale(1)';
      c.nubR.style.transform = 'scale(1)';
      setWhisper(key, tMeta.whispers.p1[key], 'high');

      if (instant || prefersReducedMotion()) {
        setCardTransform(key, dx1, 0, dx1 >= 0 ? 1.2 : -1.2);
        c.actorBehind.style.transform = 'translate3d(' + (dx1 >= 0 ? 16 : -16) + 'px,-29px,0) rotate(' + (dx1 >= 0 ? 10 : -10) + 'deg)';
        applyBodyVol(svg1, -0.12, dx1 >= 0 ? 6 : -6);
        applyLeafDrag(svg1, -12, 6);
        return;
      }

      var s1 = performance.now();
      var total1 = 560;
      var taunted = false;
      cardTasks[key] = {
        step: function (now) {
          var el = now - s1;
          if (el < 70) {
            var a = el / 70;
            applyBodyVol(svg1, -0.12 * a, -awayDir * 12 * a);
            c.actorBehind.style.transform = 'translate3d(' + (awayDir * 8).toFixed(1) + 'px,-26px,0)';
            setCardTransform(key, -awayDir * 4 * a, 0, -awayDir * 0.8 * a);
            return true;
          }
          if (el < 250) {
            var k = easeOutCubic((el - 70) / 180);
            setCardTransform(key, lerp(-awayDir * 4, dx1, k), 0, (dx1 >= 0 ? 1.2 : -1.2) * k);
            c.actorBehind.style.transform = 'translate3d(' + (dx1 >= 0 ? 16 : -16) + 'px,-29px,0) rotate(' + (dx1 >= 0 ? 10 : -10) * k + 'deg)';
            applyBodyVol(svg1, -0.12, (dx1 >= 0 ? 6 : -6) * k);
            applyLeafDrag(svg1, -14 * k, 7 * k);
            return true;
          }
          if (!taunted && el >= 310) {
            taunted = true;
            svg1 = mountMascot(c.behindSlot, 'v2_067', curTheme, 'm1_p1t_' + key);
            setRigTf(svg1, '.fm-tongue', 'rotate(14deg)');
            setRigTf(svg1, '.fm-hand-taunt', 'rotate(-10deg)');
          }
          var st = clamp((el - 310) / 250, 0, 1);
          setCardTransform(key, dx1, 0, dx1 >= 0 ? 1.2 : -1.2);
          if (taunted) {
            setRigTf(svg1, '.fm-tongue', 'rotate(' + (Math.sin(st * Math.PI * 3) * 16).toFixed(1) + 'deg)');
            setRigTf(svg1, '.fm-hand-taunt', 'rotate(' + (Math.sin(st * Math.PI * 4) * 12).toFixed(1) + 'deg)');
          }
          applyLeafDrag(svg1, lerp(-14, -7, st), lerp(7, 4, st));
          return el < total1;
        }
      };
      addTask(cardTasks[key]);
      return;
    }

    if (step === 2) {
      var prevDx = displacements[key] || 36;
      var oppSign = prevDx >= 0 ? -1 : 1;
      var dx2 = computeClampedDx(key, oppSign * 26);
      positionBehindSide(c, dx2 >= 0 ? 1 : -1);
      var svg2 = mountMascot(c.behindSlot, 'E13', curTheme, 'm1_p2_' + key);
      c.actorBehind.style.opacity = '1';
      c.nubL.style.opacity = dx2 < 0 ? '1' : '0';
      c.nubR.style.opacity = dx2 >= 0 ? '1' : '0';
      setWhisper(key, tMeta.whispers.p2[key], 'high');

      if (instant || prefersReducedMotion()) {
        svg2 = mountMascot(c.behindSlot, 'E74', curTheme, 'm1_p2h_' + key);
        setCardTransform(key, dx2, 0, dx2 >= 0 ? 1.4 : -1.4);
        c.actorBehind.style.transform = 'translate3d(' + (dx2 >= 0 ? 14 : -14) + 'px,-31px,0) rotate(' + (dx2 >= 0 ? 9 : -9) + 'deg)';
        applyBodyVol(svg2, -0.06, dx2 >= 0 ? 6 : -6);
        applyLeafDrag(svg2, -10, 6);
        return;
      }

      var s2 = performance.now();
      var total2 = 580;
      var dugIn = false;
      cardTasks[key] = {
        step: function (now) {
          var el = now - s2;
          if (el < 120) {
            var p = el / 120;
            injectSmear(svg2, p > 0.25 && p < 0.85 ? 0.92 : 0, oppSign);
            setCardTransform(key, lerp(prevDx, dx2, easeOutCubic(p)), 0, lerp(0, oppSign * 1.4, p));
            c.actorBehind.style.transform = 'translate3d(' + (dx2 >= 0 ? 14 : -14) + 'px,-31px,0) rotate(' + (dx2 >= 0 ? 9 : -9) * p + 'deg)';
            return true;
          }
          injectSmear(svg2, 0, oppSign);
          if (el < 320) {
            var tr = Math.sin((el - 120) * 0.19) * 2.1;
            setCardTransform(key, dx2 + tr, 0, oppSign * 1.4);
            applyBodyVol(svg2, -0.15, (dx2 >= 0 ? 8 : -8) + tr * 1.2);
            setRigTf(svg2, '.fm-sweat', 'translateY(' + (((el - 120) / 200) * 8).toFixed(1) + 'px)');
            applyLeafDrag(svg2, -16 + tr * 3, 9 - tr * 2);
            return true;
          }
          if (!dugIn) {
            dugIn = true;
            svg2 = mountMascot(c.behindSlot, 'E74', curTheme, 'm1_p2h_' + key);
          }
          setCardTransform(key, dx2, 0, oppSign * 1.4);
          applyLeafDrag(svg2, -10, 6);
          return el < total2;
        }
      };
      addTask(cardTasks[key]);
      return;
    }

    // Poke 3: Slip -> brief E5 spinning spiral puddle -> E17 starry & real queue append!
    c.nubL.style.opacity = '0';
    c.nubR.style.opacity = '0';
    c.actorBehind.style.opacity = '0';
    c.slot.classList.add('is-front-vault', 'is-locked-done');
    var svgF = mountMascot(c.frontSlot, 'E17', curTheme, 'm1_p3_' + key);
    c.actorFront.style.opacity = '1';
    c.glow.style.opacity = '0.85';
    setWhisper(key, tMeta.whispers.p3, 'high');

    if (instant || prefersReducedMotion()) {
      setCardTransform(key, 0, 0, 0);
      c.actorFront.style.transform = 'translate3d(0px,-32px,0)';
      c.clipShadow.style.opacity = '0.26';
      applyBodyVol(svgF, 0, 0);
      applyLeafDrag(svgF, -5, 6);
      launchPortalDrop(key, 'E17', true);
      return;
    }

    var startDx = displacements[key] || -26;
    var s3 = performance.now();
    var swapped = false;
    var svgMelt = mountMascot(c.frontSlot, 'E5', curTheme, 'm1_p3m_' + key);
    cardTasks[key] = {
      step: function (now) {
        var el = now - s3;
        if (el < 280) {
          var q = el / 280;
          var cdx = q < 0.45
            ? lerp(startDx, -6, easeOutCubic(q / 0.45))
            : (q < 0.78 ? lerp(-6, 2, (q - 0.45) / 0.33) : lerp(2, 0, (q - 0.78) / 0.22));
          setCardTransform(key, cdx, 0, 0);
        } else {
          setCardTransform(key, 0, 0, 0);
        }
        if (el < 260) {
          var u = el / 260;
          var vy = lerp(-40, -68, Math.sin(u * Math.PI)) * (1 - u * 0.4) - 24 * u;
          c.actorFront.style.transform = 'translate3d(' + lerp(-22, 0, u).toFixed(1) + 'px,' + vy.toFixed(1) + 'px,0) rotate(' + lerp(-12, 0, u).toFixed(1) + 'deg)';
          setRigTf(svgMelt, '.fm-spiral-l', 'rotate(' + (u * 360).toFixed(1) + 'deg)');
          setRigTf(svgMelt, '.fm-spiral-r', 'rotate(' + (-u * 360).toFixed(1) + 'deg)');
          c.clipShadow.style.opacity = (0.14 * u).toFixed(2);
          return true;
        }
        if (el < 440) {
          // 180ms comedic E5 spiral puddle melt hit-stop!
          var m = (el - 260) / 180;
          c.actorFront.style.transform = 'translate3d(0px,-22px,0)';
          setRigTf(svgMelt, '.fm-spiral-l', 'rotate(' + (360 + m * 320).toFixed(1) + 'deg)');
          setRigTf(svgMelt, '.fm-spiral-r', 'rotate(' + (-360 - m * 320).toFixed(1) + 'deg)');
          c.clipShadow.style.opacity = '0.32';
          c.clipShadow.style.transform = 'scaleX(1.25)';
          return true;
        }
        if (!swapped) {
          swapped = true;
          svgF = mountMascot(c.frontSlot, 'E17', curTheme, 'm1_p3_' + key);
          launchPortalDrop(key, 'E17', false);
        }
        var post = clamp((el - 440) / 340, 0, 1);
        c.actorFront.style.transform = 'translate3d(0px,-32px,0)';
        applyBodyVol(svgF, lerp(-0.14, 0, easeOutBack(post, 1.3)), 0);
        applyLeafDrag(svgF, -10 * (1 - post) + Math.sin(post * Math.PI) * 6, 8 * (1 - post));
        c.clipShadow.style.opacity = '0.24';
        c.clipShadow.style.transform = 'scaleX(1)';
        if (el >= 1220) {
          pokes[key] = 0;
          resetCardVisual(key);
          return false;
        }
        return true;
      }
    };
    addTask(cardTasks[key]);
  }

  // ---- TRICK M2: THE SHADY BADGE THIEF ----
  function playM2Poke(key, step, instant) {
    var c = cards[key];
    var tMeta = TRICKS.M2;
    var tech = TECHS[key];
    stopCardTasks(key);

    if (step === 1) {
      var neighborKey = tech.neighbor;
      var nSlot = cards[neighborKey].slot;
      var cardsRect = mhCardsWrap.getBoundingClientRect();
      var srcRect = c.slot.getBoundingClientRect();
      var dstRect = nSlot.getBoundingClientRect();
      // Compute coordinates inside .mh-strip-thief-back (left: -40px, top: -92px)
      var startX = srcRect.right - cardsRect.left + 40 - 44;
      var endX = dstRect.left - cardsRect.left + dstRect.width * 0.56 + 40 - 28;
      var yRest = 92 - 28; // sits cleanly behind neighbor top rim!

      c.actorBehind.style.opacity = '0';
      c.sub.textContent = '???';
      c.sub.classList.add('is-missing');
      c.sub.style.transform = '';
      c.slot.classList.remove('is-under-peek');
      nSlot.classList.add('is-neighbor-cover');
      stolenBadge = { from: key, to: neighborKey, badge: tech.badge, stage: 1 };

      var svgT = mountMascot(mhThiefSlot, 'E13', curTheme, 'm2_thief_' + key);
      mhThiefBadge.textContent = tech.badge;
      mhThiefBadge.style.opacity = '1';
      mhThiefActor.style.opacity = '1';
      setWhisper(key, tMeta.whispers.p1, 'high');

      if (instant || prefersReducedMotion()) {
        mhThiefActor.style.transform = 'translate3d(' + endX.toFixed(1) + 'px,' + yRest.toFixed(1) + 'px,0)';
        applyBodyVol(svgT, 0, 5);
        return;
      }

      var s1 = performance.now();
      cardTasks[key] = {
        step: function (now) {
          var el = now - s1;
          if (el < 120) {
            var a = el / 120;
            mhThiefActor.style.transform = 'translate3d(' + startX.toFixed(1) + 'px,' + (yRest - 10 * a).toFixed(1) + 'px,0)';
            applyBodyVol(svgT, 0.20 * a, 0); // startled vertical stretch!
            return true;
          }
          if (el < 320) {
            var p = easeOutCubic((el - 120) / 200);
            var x = lerp(startX, endX, p);
            var hop = Math.sin(p * Math.PI) * 16;
            mhThiefActor.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + (yRest - hop).toFixed(1) + 'px,0)';
            injectSmear(svgT, p > 0.15 && p < 0.72 ? 0.94 : 0, endX >= startX ? 1 : -1);
            applyBodyVol(svgT, 0.08 * Math.sin(p * Math.PI), 0);
            return true;
          }
          injectSmear(svgT, 0, 1);
          mhThiefActor.style.transform = 'translate3d(' + endX.toFixed(1) + 'px,' + yRest.toFixed(1) + 'px,0)';
          applyBodyVol(svgT, 0, 5);
          applyLeafDrag(svgT, -6, 9);
          return el < 460;
        }
      };
      addTask(cardTasks[key]);
      return;
    }

    if (step === 2) {
      // Hides right-side-up underneath clicked card inside v2_019 Stealth Cardboard Box!
      mhThiefActor.style.opacity = '0';
      TECH_ORDER.forEach(function (k) { cards[k].slot.classList.remove('is-neighbor-cover'); });
      c.slot.classList.add('is-under-peek');
      c.sub.textContent = '???';
      c.sub.classList.add('is-missing');
      c.underSlot.classList.add('is-prop-lg');
      c.underSlot.style.transform = '';
      var svgU = mountMascot(c.underSlot, 'v2_019', curTheme, 'm2_under_' + key);
      c.underBadge.textContent = tech.badge;
      c.underBadge.style.opacity = '1';
      c.actorUnder.style.opacity = '1';
      stolenBadge = { from: key, to: key, badge: tech.badge, stage: 2 };
      setWhisper(key, tMeta.whispers.p2[key], 'high');

      if (instant || prefersReducedMotion()) {
        c.actorUnder.style.transform = 'translate3d(-3px,20px,0)';
        setRigTf(svgU, '.fm-pupil-l', 'translate(-3px, 0px)');
        setRigTf(svgU, '.fm-pupil-r', 'translate(-3px, 0px)');
        setRigTf(svgU, '.fm-box-flap-l', 'rotate(-10deg)');
        return;
      }

      var s2 = performance.now();
      cardTasks[key] = {
        step: function (now) {
          var el = now - s2;
          var p = easeOutBack(clamp(el / 320, 0, 1), 1.25);
          c.actorUnder.style.transform = 'translate3d(-3px,' + (20 * p).toFixed(1) + 'px,0)';
          var glance = Math.sin(el * 0.011) * 3.5;
          setRigTf(svgU, '.fm-pupil-l', 'translate(' + glance.toFixed(1) + 'px, 0px)');
          setRigTf(svgU, '.fm-pupil-r', 'translate(' + glance.toFixed(1) + 'px, 0px)');
          var flap = Math.sin(el * 0.018) * 11;
          setRigTf(svgU, '.fm-box-flap-l', 'rotate(' + (-flap).toFixed(1) + 'deg)');
          setRigTf(svgU, '.fm-box-flap-r', 'rotate(' + (flap * 0.8).toFixed(1) + 'deg)');
          return el < 680;
        }
      };
      addTask(cardTasks[key]);
      return;
    }

    // Poke 3: Busted! Returns duration with champagne rim glow, E14->E17 grin & drops sprint!
    mhThiefActor.style.opacity = '0';
    c.actorUnder.style.opacity = '0';
    c.slot.classList.remove('is-under-peek', 'is-neighbor-cover');
    c.slot.classList.add('is-front-vault', 'is-locked-done');
    stolenBadge = null;
    c.sub.textContent = tech.badge;
    c.sub.classList.remove('is-missing');
    c.sub.classList.add('is-recovered');
    c.glow.style.opacity = '0.95';
    var svgF = mountMascot(c.frontSlot, 'E17', curTheme, 'm2_p3_' + key);
    c.actorFront.style.opacity = '1';
    c.clipShadow.style.opacity = '0.24';
    setWhisper(key, tMeta.whispers.p3, 'high');

    if (instant || prefersReducedMotion()) {
      c.actorFront.style.transform = 'translate3d(0px,-32px,0)';
      launchPortalDrop(key, 'E17', true);
      return;
    }
    var s3 = performance.now();
    var svgSheep = mountMascot(c.frontSlot, 'E14', curTheme, 'm2_p3s_' + key);
    var swapped = false;
    launchPortalDrop(key, 'E17', false);
    cardTasks[key] = {
      step: function (now) {
        var el = now - s3;
        if (el < 240) {
          var p = easeOutBack(el / 240, 1.3);
          c.actorFront.style.transform = 'translate3d(0px,' + (-32 * p).toFixed(1) + 'px,0)';
          applyBodyVol(svgSheep, -0.08 * (1 - p), 4 * (1 - p));
          return true;
        }
        if (!swapped) {
          swapped = true;
          svgF = mountMascot(c.frontSlot, 'E17', curTheme, 'm2_p3_' + key);
        }
        c.actorFront.style.transform = 'translate3d(0px,-32px,0)';
        applyLeafDrag(svgF, -4, 6);
        if (el >= 1150) {
          pokes[key] = 0;
          resetCardVisual(key);
          return false;
        }
        return true;
      }
    };
    addTask(cardTasks[key]);
  }

  // ---- TRICK M3: THE SLEEPY PAPERWEIGHT ----
  function playM3Poke(key, step, cursorNormX, instant) {
    var c = cards[key];
    var tMeta = TRICKS.M3;
    stopCardTasks(key);
    c.card.style.transform = '';

    if (step === 1) {
      // Blanket pulls halfway OVER card face (z:5 > card face z:3)
      blanketOn[key] = true;
      c.actorBehind.style.left = 'auto';
      c.actorBehind.style.right = '22px';
      c.actorBehind.style.bottom = '6px';
      var svg1 = mountMascot(c.behindSlot, 'E15', curTheme, 'm3_p1_' + key);
      c.actorBehind.style.opacity = '1';
      c.zzz.style.opacity = '1';
      c.z1.style.opacity = '0.8';
      c.z2.style.opacity = '0.5';
      c.blanket.style.opacity = '1';
      setWhisper(key, tMeta.whispers.p1[key], 'high');

      if (instant || prefersReducedMotion()) {
        c.actorBehind.style.transform = 'translate3d(-16px,-25px,0) rotate(-6deg)';
        applyBodyVol(svg1, -0.18, -5);
        applyLeafDrag(svg1, -13, -7);
        c.blanket.style.transform = 'translate3d(0px,0px,0) scaleX(1)';
        return;
      }
      var s1 = performance.now();
      cardTasks[key] = {
        step: function (now) {
          var el = now - s1;
          var p = easeOutCubic(clamp(el / 320, 0, 1));
          c.actorBehind.style.transform = 'translate3d(' + (-16 * p).toFixed(1) + 'px,-25px,0) rotate(' + (-6 * p).toFixed(1) + 'deg)';
          applyBodyVol(svg1, -0.18 * p, -5 * p);
          c.blanket.style.transform = 'translate3d(' + (-18 * (1 - p)).toFixed(1) + 'px,0px,0) scaleX(' + lerp(0.18, 1, p).toFixed(3) + ')';
          if (el >= 110) {
            var lp = easeOutCubic(clamp((el - 110) / 220, 0, 1));
            applyLeafDrag(svg1, -13 * lp, -7 * lp);
          }
          return el < 360;
        }
      };
      addTask(cardTasks[key]);
      return;
    }

    if (step === 2) {
      // Pops open E168 Brain Packing Bindle Exit above blanket + nudges card 12px away!
      blanketOn[key] = true;
      var norm = typeof cursorNormX === 'number' ? cursorNormX : 0.3;
      var nudge = computeClampedDx(key, (norm < 0.5 ? 1 : -1) * 12);
      c.actorBehind.style.left = 'auto';
      c.actorBehind.style.right = '22px';
      var svg2 = mountMascot(c.behindSlot, 'E168', curTheme, 'm3_p2_' + key);
      c.actorBehind.style.opacity = '1';
      c.blanket.style.opacity = '1';
      c.blanket.style.transform = 'translate3d(0px,0px,0) scaleX(0.92)';
      c.zzz.style.opacity = '0.28';
      setWhisper(key, tMeta.whispers.p2, 'high');

      if (instant || prefersReducedMotion()) {
        setCardTransform(key, nudge, 0, nudge >= 0 ? 0.6 : -0.6);
        c.actorBehind.style.transform = 'translate3d(-8px,-31px,0)';
        setRigTf(svg2, '.fm-lid-top', 'rotate(-20deg)');
        setRigTf(svg2, '.fm-brain-buddy', 'translate(6px,-8px)');
        return;
      }
      var s2 = performance.now();
      cardTasks[key] = {
        step: function (now) {
          var el = now - s2;
          var p = easeOutCubic(clamp(el / 360, 0, 1));
          setCardTransform(key, nudge * p, 0, (nudge >= 0 ? 0.6 : -0.6) * p);
          c.actorBehind.style.transform = 'translate3d(' + lerp(-16, -8, p).toFixed(1) + 'px,' + lerp(-25, -31, p).toFixed(1) + 'px,0)';
          setRigTf(svg2, '.fm-lid-top', 'rotate(' + (-22 * easeOutBack(p, 1.3)).toFixed(1) + 'deg)');
          setRigTf(svg2, '.fm-brain-buddy', 'translate(' + (8 * p).toFixed(1) + 'px,' + (-10 * p).toFixed(1) + 'px)');
          return el < 480;
        }
      };
      addTask(cardTasks[key]);
      return;
    }

    // Poke 3: Blanket flings off -> snaps bolt-upright into E28 Vibrating Espresso Jitter!
    blanketOn[key] = false;
    c.zzz.style.opacity = '0';
    c.actorBehind.style.opacity = '0';
    c.slot.classList.add('is-front-vault', 'is-locked-done');
    setCardTransform(key, 0, 0, 0);
    c.glow.style.opacity = '0.9';
    setWhisper(key, tMeta.whispers.p3, 'high');

    if (instant || prefersReducedMotion()) {
      c.blanket.style.opacity = '0';
      var svgFin = mountMascot(c.frontSlot, 'E28', curTheme, 'm3_p3_' + key);
      c.actorFront.style.opacity = '1';
      c.actorFront.style.transform = 'translate3d(0px,-33px,0)';
      c.clipShadow.style.opacity = '0.26';
      applyLeafDrag(svgFin, -6, 9);
      launchPortalDrop(key, 'E28', true);
      return;
    }

    var svgSnap = mountMascot(c.frontSlot, 'E28', curTheme, 'm3_p3_' + key);
    c.actorFront.style.opacity = '1';
    c.clipShadow.style.opacity = '0.24';
    var s3 = performance.now();
    var dropped = false;
    cardTasks[key] = {
      step: function (now) {
        var el = now - s3;
        if (el < 300) {
          var bt = el / 300;
          c.blanket.style.transform = 'translate3d(' + (-52 * bt).toFixed(1) + 'px,' + (-36 * Math.sin(bt * Math.PI * 0.85)).toFixed(1) + 'px,0) rotate(' + (-28 * bt).toFixed(1) + 'deg)';
          c.blanket.style.opacity = (1 - bt).toFixed(2);
        } else {
          c.blanket.style.opacity = '0';
        }
        if (el < 190) {
          var p = easeOutCubic(el / 190);
          c.actorFront.style.transform = 'translate3d(0px,' + lerp(-12, -38, p).toFixed(1) + 'px,0)';
          applyBodyVol(svgSnap, 0.25 * (1 - p * 0.35), 0);
          return true;
        }
        if (!dropped) {
          dropped = true;
          launchPortalDrop(key, 'E28', false);
        }
        var post = clamp((el - 190) / 380, 0, 1);
        var jx = post < 1 ? Math.sin(el * 0.24) * 2.2 * (1 - post) : 0;
        var jy = post < 1 ? Math.cos(el * 0.31) * 1.4 * (1 - post) : 0;
        c.actorFront.style.transform = 'translate3d(' + jx.toFixed(1) + 'px,' + (-33 + jy).toFixed(1) + 'px,0)';
        applyBodyVol(svgSnap, lerp(-0.08, 0, easeOutCubic(post)), 0);
        setRigTf(svgSnap, '.fm-steam', 'translateY(' + (-4 * post).toFixed(1) + 'px)');
        if (el >= 1150) {
          pokes[key] = 0;
          resetCardVisual(key);
          return false;
        }
        return true;
      }
    };
    addTask(cardTasks[key]);
  }

  // ---- TRICK M4: THE SHY PROXIMITY PEEKER & TRAP-DOOR SWITCHEROO ----
  function playM4Poke(key, step, instant) {
    var c = cards[key];
    var tMeta = TRICKS.M4;
    stopCardTasks(key);

    if (step === 1) {
      // Opposite-side silent switcheroo + 1.6deg 2D seesaw tilt
      var nextSide = -c.lastSide;
      c.lastSide = nextSide;
      setWhisper(key, tMeta.whispers.p1, 'high');
      var placeOpposite = function () {
        positionBehindSide(c, nextSide);
        var svg1 = mountMascot(c.behindSlot, 'E11', curTheme, 'm4_p1_' + key);
        applyPupils(svg1, 'E11', nextSide > 0 ? -2.4 : 2.4, 0);
        c.actorBehind.style.opacity = '1';
        c.actorBehind.style.transform = 'translate3d(' + (nextSide * 13) + 'px,-26px,0) rotate(' + (nextSide * 6) + 'deg)';
        c.card.style.transform = 'translateY(1px) rotate(' + (nextSide * 1.6) + 'deg)';
        applyLeafDrag(svg1, -6, 7);
      };
      if (instant || prefersReducedMotion()) {
        placeOpposite();
        return;
      }
      c.actorBehind.style.opacity = '0';
      c.card.style.transform = 'translateY(2px)';
      trackTimeout(placeOpposite, 90);
      return;
    }

    if (step === 2) {
      // Bottom trap-door slit + peeks straight up + drops tiny decoy sage leaf + E12 double-take!
      c.card.style.transform = '';
      c.actorBehind.style.left = 'auto';
      c.actorBehind.style.right = '22px';
      c.actorBehind.style.bottom = '6px';
      c.slit.style.opacity = '1';
      c.slit.style.transform = 'scaleX(1)';
      c.decoy.style.opacity = '1';
      var svg2 = mountMascot(c.behindSlot, 'E12', curTheme, 'm4_p2_' + key);
      c.actorBehind.style.opacity = '1';
      setWhisper(key, tMeta.whispers.p2, 'high');

      if (instant || prefersReducedMotion()) {
        c.actorBehind.style.transform = 'translate3d(0px,-30px,0)';
        c.decoy.style.transform = 'translate3d(10px,10px,0) rotate(24deg)';
        applyPupils(svg2, 'E12', -14, 0);
        return;
      }
      var s2 = performance.now();
      var blepped = false;
      cardTasks[key] = {
        step: function (now) {
          var el = now - s2;
          var p = easeOutCubic(clamp(el / 220, 0, 1));
          c.actorBehind.style.transform = 'translate3d(0px,' + (-30 * p).toFixed(1) + 'px,0)';
          c.decoy.style.transform = 'translate3d(' + (10 * p).toFixed(1) + 'px,' + (10 * easeInCubic(p)).toFixed(1) + 'px,0) rotate(' + (24 * p).toFixed(1) + 'deg)';
          if (el < 330) {
            var gaze = el < 160 ? -15 : (el < 240 ? 1.0 : -14);
            applyPupils(svg2, 'E12', gaze, 0);
          } else if (!blepped) {
            blepped = true;
            svg2 = mountMascot(c.behindSlot, 'v2_067', curTheme, 'm4_p2b_' + key);
          } else {
            var b = clamp((el - 330) / 190, 0, 1);
            setRigTf(svg2, '.fm-tongue', 'rotate(' + (Math.sin(b * Math.PI * 2) * 16).toFixed(1) + 'deg)');
            setRigTf(svg2, '.fm-hand-taunt', 'rotate(' + (Math.sin(b * Math.PI * 3) * 10).toFixed(1) + 'deg)');
          }
          return el < 540;
        }
      };
      addTask(cardTasks[key]);
      return;
    }

    // Poke 3: Earned Trust Bow (E14 -> E18 with champagne-gold tear!) & Focus Lock!
    c.slit.style.opacity = '0';
    c.slit.style.transform = 'scaleX(0)';
    c.decoy.style.opacity = '0';
    c.actorBehind.style.opacity = '0';
    c.card.style.transform = '';
    c.slot.classList.add('is-front-vault', 'is-locked-done');
    c.glow.style.opacity = '0.9';
    setWhisper(key, tMeta.whispers.p3, 'high');

    if (instant || prefersReducedMotion()) {
      var svgB = mountMascot(c.frontSlot, 'E18', curTheme, 'm4_p3_' + key);
      c.actorFront.style.opacity = '1';
      c.actorFront.style.transform = 'translate3d(0px,-32px,0)';
      c.clipShadow.style.opacity = '0.26';
      applyLeafDrag(svgB, -4, 6);
      launchPortalDrop(key, 'E18', true);
      return;
    }

    var svgBow = mountMascot(c.frontSlot, 'E14', curTheme, 'm4_p3b_' + key);
    c.actorFront.style.opacity = '1';
    c.clipShadow.style.opacity = '0.22';
    var s3 = performance.now();
    var swapped = false;
    cardTasks[key] = {
      step: function (now) {
        var el = now - s3;
        if (el < 260) {
          var p = easeOutCubic(el / 260);
          c.actorFront.style.transform = 'translate3d(0px,' + lerp(-48, -32, p).toFixed(1) + 'px,0)';
          applyBodyVol(svgBow, -0.06 * Math.sin(p * Math.PI), 6 * Math.sin(p * Math.PI));
          return true;
        }
        if (!swapped) {
          swapped = true;
          svgBow = mountMascot(c.frontSlot, 'E18', curTheme, 'm4_p3_' + key);
          launchPortalDrop(key, 'E18', false);
        }
        var post = clamp((el - 260) / 300, 0, 1);
        c.actorFront.style.transform = 'translate3d(0px,-32px,0)';
        applyBodyVol(svgBow, -0.03 * Math.sin(post * Math.PI), 3 * Math.sin(post * Math.PI));
        if (el >= 1150) {
          pokes[key] = 0;
          resetCardVisual(key);
          return false;
        }
        return true;
      }
    };
    addTask(cardTasks[key]);
  }

  // ---- Central Poke State Machine ----
  function triggerPoke(key, opts) {
    if (!TECHS[key]) return;
    var o = opts || {};
    var instant = !!o.instantSettle;
    var cursorNormX = typeof o.cursorNormX === 'number' ? o.cursorNormX : 0.25;

    // Smart Cooldown: after first catch, instant 1-click commit + wink!
    if (curMode === 'cooldown' && hasCaughtOnce) {
      finishCooldownInstant(key, instant);
      return;
    }

    // M2 Badge Thief: clicking the neighbor card where the thief is hiding catches him too!
    if (curTrick === 'M2' && stolenBadge && stolenBadge.stage === 1 && stolenBadge.to === key && pokes[stolenBadge.from] === 1) {
      key = stolenBadge.from;
    }

    activeBeatTech = key;
    var nextStep = Math.min(3, (pokes[key] || 0) + 1);
    pokes[key] = nextStep;
    activeBeatStep = nextStep;
    updatePips(key);
    updateInsight();

    // Clear competing neighbor thief state if user starts poking a different card
    if (curTrick === 'M2' && stolenBadge && stolenBadge.from !== key) {
      clearThiefGlobal();
    }

    if (nextStep === 3) {
      hasCaughtOnce = true;
    }

    if (curTrick === 'M1') playM1Poke(key, nextStep, cursorNormX, instant);
    else if (curTrick === 'M2') playM2Poke(key, nextStep, instant);
    else if (curTrick === 'M3') playM3Poke(key, nextStep, cursorNormX, instant);
    else if (curTrick === 'M4') playM4Poke(key, nextStep, instant);

    if (instant && nextStep === 3) {
      // Keep the victory pose visible for screenshots while resetting internal poke count cleanly?
      // Report 3 briefly if instantSettle so QA sees beat 3 completed; resetAll clears to 0.
      updatePerfPill();
    } else {
      updatePerfPill();
    }
  }

  // ---- UI Sync ----
  function updateInsight() {
    var t = TRICKS[curTrick];
    document.getElementById('mh-eli-code').textContent = t.code;
    document.getElementById('mh-eli-quote').textContent = t.quote;
    document.getElementById('mh-eli-mode').textContent = curMode === 'cooldown'
      ? (hasCaughtOnce ? 'Smart Cooldown · Armed!' : 'Smart Cooldown · First Catch')
      : '3-Poke Chase';
    document.getElementById('mh-eli-title').textContent = t.name;
    document.getElementById('mh-eli-cast').textContent = 'Cast: ' + t.cast + ' · Frame: ' + FRAME_META[curFrame].name;
    document.getElementById('mh-eli-psych').textContent = t.psych;
    mhStatusLbl.textContent = t.code + ' \u00b7 ' + t.name + ' \u00b7 ' + (curMode === 'cooldown' ? 'Smart Cooldown' : '3-Poke Chase');
    mhFrameLbl.textContent = FRAME_META[curFrame].name + ' \u00b7 Pure 2D Rig \u00b7 0 live blur';

    document.getElementById('mh-beat-rail').innerHTML = t.beats.map(function (b, i) {
      var cls = 'mh-beat-step' + (i === activeBeatStep ? ' is-active' : (i < activeBeatStep ? ' is-done' : ''));
      return '<div class="' + cls + '"><strong>' + escHtml(b.k) + '</strong><span>' + escHtml(b.d) + '</span></div>';
    }).join('');
  }

  function setTrick(code) {
    if (!TRICKS[code]) return;
    curTrick = code;
    mhWin.setAttribute('data-mh-trick', code);
    mount.querySelectorAll('button[data-mh-trick]').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.mhTrick === code);
    });
    mount.querySelectorAll('[data-mh-tile]').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.mhTile === code);
    });
    resetAllVisuals();
  }

  function setMode(m) {
    curMode = m === 'cooldown' ? 'cooldown' : 'chase';
    mount.querySelectorAll('[data-mh-mode]').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.mhMode === curMode);
    });
    TECH_ORDER.forEach(updatePips);
    updateInsight();
  }

  function setFrame(f) {
    if (!FRAME_META[f]) return;
    curFrame = f;
    mhWin.setAttribute('data-mh-frame', f);
    mount.querySelectorAll('button[data-mh-frame]').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.mhFrame === f);
    });
    updateInsight();
  }

  function applyThemeLocal(t) {
    curTheme = t === 'dark' ? 'dark' : 'light';
    var dark = curTheme === 'dark';
    mhWin.setAttribute('data-mh-theme', curTheme);
    mhScroller.setAttribute('data-mh-theme', curTheme);
    var bg = document.getElementById('mh-tab-bg');
    var act = document.getElementById('mh-tab-active');
    var st = document.getElementById('mh-tab-stroke');
    var icon = document.getElementById('mh-theme-svg');
    if (bg) bg.setAttribute('fill', dark ? 'rgba(22, 19, 16, 0.90)' : 'rgba(237, 231, 220, 0.88)');
    if (act) act.setAttribute('fill', dark ? '#1E1A16' : '#FFFDF9');
    if (st) st.setAttribute('stroke', dark ? '#EC633E' : '#E04F2E');
    if (icon) {
      icon.innerHTML = dark
        ? '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
        : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>';
    }
    svgCache = {};
    // Refresh visible actors on theme switch cleanly
    if (stolenBadge && stolenBadge.stage === 1) {
      mountMascot(mhThiefSlot, 'E12', curTheme, 'm2_thief_ref');
    }
    TECH_ORDER.forEach(function (k) {
      if (cards[k].actorBehind.style.opacity === '1') {
        var bSvg = cards[k].behindSlot.querySelector('svg');
        if (bSvg) {
          var cls = bSvg.getAttribute('class') || '';
          var m = cls.match(/fm-id-([a-z0-9_]+)/i);
          if (m) mountMascot(cards[k].behindSlot, m[1], curTheme, 're_' + k);
        }
      }
      if (cards[k].actorFront.style.opacity === '1') {
        var fSvg = cards[k].frontSlot.querySelector('svg');
        if (fSvg) {
          var cf = fSvg.getAttribute('class') || '';
          var mf = cf.match(/fm-id-([a-z0-9_]+)/i);
          if (mf) mountMascot(cards[k].frontSlot, mf[1], curTheme, 'ref_' + k);
        }
      }
      if (cards[k].actorUnder.style.opacity === '1') {
        mountMascot(cards[k].underSlot, 'v2_019', curTheme, 'reu_' + k);
      }
    });
  }

  function resetQueueAndState() {
    hasCaughtOnce = false;
    queue = INITIAL_QUEUE.map(function (r) { return Object.assign({}, r); });
    renderQueue(0);
    resetAllVisuals();
  }

  function runAutoDemo() {
    if (demoRunning) {
      stopAll();
      return;
    }
    resetAllVisuals();
    demoRunning = true;
    mhDemoBtn.textContent = 'Stop Demo';
    mhDemoBtn.classList.add('is-active');
    handleHover('pomodoro', 0.25, false);
    trackTimeout(function () { if (demoRunning) triggerPoke('pomodoro', { cursorNormX: 0.25 }); }, 850);
    trackTimeout(function () { if (demoRunning) triggerPoke('pomodoro', { cursorNormX: 0.72 }); }, 1900);
    trackTimeout(function () { if (demoRunning) triggerPoke('pomodoro', { cursorNormX: 0.35 }); }, 2950);
    trackTimeout(function () {
      if (demoRunning) {
        demoRunning = false;
        mhDemoBtn.textContent = 'Auto-Demo';
        mhDemoBtn.classList.remove('is-active');
      }
    }, 4150);
  }

  // ---- Wire Card Pointer Events ----
  TECH_ORDER.forEach(function (key) {
    var btn = cards[key].btn;
    btn.addEventListener('pointerenter', function (e) {
      var r = btn.getBoundingClientRect();
      var nx = r.width > 0 ? (e.clientX - r.left) / r.width : 0.25;
      handleHover(key, nx, false);
    });
    btn.addEventListener('pointermove', function (e) {
      var r = btn.getBoundingClientRect();
      var nx = r.width > 0 ? (e.clientX - r.left) / r.width : 0.25;
      if (curTrick === 'M1' && pokes[key] === 0) {
        var nextSide = nx < 0.5 ? 1 : -1;
        if (nextSide !== cards[key].lastSide) {
          cards[key].lastSide = nextSide;
          handleHover(key, nx, true);
        }
      } else if ((curTrick === 'M2' || curTrick === 'M4') && pokes[key] === 0) {
        handleHover(key, nx, true);
      }
    });
    btn.addEventListener('pointerleave', function () {
      handleHoverLeave(key);
    });
    btn.addEventListener('click', function (e) {
      var r = btn.getBoundingClientRect();
      var nx = r.width > 0 ? (e.clientX - r.left) / r.width : 0.25;
      if (demoRunning) stopAll();
      triggerPoke(key, { cursorNormX: nx });
    });
  });

  // ---- Wire Controls & Lifecycle ----
  mount.querySelectorAll('button[data-mh-trick]').forEach(function (b) {
    b.addEventListener('click', function () { setTrick(b.dataset.mhTrick); });
  });
  mount.querySelectorAll('[data-mh-tile]').forEach(function (b) {
    b.addEventListener('click', function () {
      setTrick(b.dataset.mhTile);
      mhScroller.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
    });
  });
  mount.querySelectorAll('[data-mh-mode]').forEach(function (b) {
    b.addEventListener('click', function () { setMode(b.dataset.mhMode); });
  });
  mount.querySelectorAll('button[data-mh-frame]').forEach(function (b) {
    b.addEventListener('click', function () { setFrame(b.dataset.mhFrame); });
  });
  document.getElementById('mh-theme-btn').addEventListener('click', function () {
    if (window.FlowHub && typeof window.FlowHub.applyTheme === 'function') {
      window.FlowHub.applyTheme(curTheme === 'dark' ? 'light' : 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', curTheme === 'dark' ? 'light' : 'dark');
    }
  });
  document.getElementById('mh-win-theme-btn').addEventListener('click', function () {
    if (window.FlowHub && typeof window.FlowHub.applyTheme === 'function') {
      window.FlowHub.applyTheme(curTheme === 'dark' ? 'light' : 'dark');
    }
  });
  document.getElementById('mh-step-btn').addEventListener('click', function () {
    if (demoRunning) stopAll();
    if (pokes.pomodoro >= 3) resetAllVisuals();
    triggerPoke('pomodoro', { cursorNormX: pokes.pomodoro === 0 ? 0.25 : 0.72 });
  });
  document.getElementById('mh-reset-btn').addEventListener('click', resetQueueAndState);
  mhDemoBtn.addEventListener('click', runAutoDemo);

  // =====================================================================
  // PART 2 — INTERACTIVE 9-SPRITE MISCHIEF & EASTER-EGG PUPPET INSPECTOR
  // =====================================================================
  var pupList = Array.isArray(SVG_API.MISCHIEF_META) ? SVG_API.MISCHIEF_META : [];
  var pupId = pupList.length ? pupList[0].id : 'E13';
  var pupSil = false;
  var pupOnion = 50;
  var pupGazeX = 0;
  var pupGazeY = 0;
  var pupBrow = 0;
  var pupPropOn = false;
  var pupTask = null;

  var pupRaster = document.getElementById('mh-pup-raster');
  var pupOnionRaster = document.getElementById('mh-pup-onion-raster');
  var pupSvgHost = document.getElementById('mh-pup-svg-host');
  var pupOnionHost = document.getElementById('mh-pup-onion-host');
  var pupStageSvg = document.getElementById('mh-pup-stage-svg');
  var pupStageOnion = document.getElementById('mh-pup-stage-onion');
  var pupSilBtn = document.getElementById('mh-pup-sil-btn');
  var pupPropBtn = document.getElementById('mh-pup-prop-btn');
  var pupStatus = document.getElementById('mh-pup-status');
  var pupStatusTxt = document.getElementById('mh-pup-status-txt');
  var pupOnionSlider = document.getElementById('mh-pup-onion');
  var pupOnionVal = document.getElementById('mh-pup-onion-val');
  var pupGxSlider = document.getElementById('mh-pup-gx');
  var pupGxVal = document.getElementById('mh-pup-gx-val');
  var pupGySlider = document.getElementById('mh-pup-gy');
  var pupGyVal = document.getElementById('mh-pup-gy-val');
  var pupBrowSlider = document.getElementById('mh-pup-brow');
  var pupBrowVal = document.getElementById('mh-pup-brow-val');

  function findPupMeta(id) {
    for (var i = 0; i < pupList.length; i++) {
      if (pupList[i].id.toLowerCase() === String(id || '').toLowerCase()) return pupList[i];
    }
    return pupList[0] || null;
  }
  function setPupStatus(txt, live) {
    if (pupStatusTxt) pupStatusTxt.textContent = txt;
    if (pupStatus) pupStatus.classList.toggle('is-live', !!live);
  }
  function getPupSvgs() {
    var arr = [];
    var s1 = pupSvgHost && pupSvgHost.querySelector('svg');
    var s2 = pupOnionHost && pupOnionHost.querySelector('svg');
    if (s1) arr.push(s1);
    if (s2) arr.push(s2);
    return arr;
  }
  function applyPupPose() {
    var gx = pupGazeX / 100;
    var gy = pupGazeY / 100;
    var svgs = getPupSvgs();
    svgs.forEach(function (sv) {
      if (pupId === 'E5') {
        setRigTf(sv, '.fm-spiral-l', 'rotate(' + (pupGazeX * 1.4).toFixed(1) + 'deg)');
        setRigTf(sv, '.fm-spiral-r', 'rotate(' + (-pupGazeX * 1.4).toFixed(1) + 'deg)');
      } else if (pupId === 'E172') {
        setRigTf(sv, '.fm-pupil-l', 'translate(' + (gx * 5.0).toFixed(2) + 'px,' + (gy * 4.5).toFixed(2) + 'px)');
        setRigTf(sv, '.fm-pupil-r', 'translate(' + (gx * 5.0).toFixed(2) + 'px,' + (gy * 4.5).toFixed(2) + 'px)');
        if (!pupPropOn) setRigTf(sv, '.fm-body', 'translate(' + (gx * 5.0).toFixed(1) + 'px,' + (gy * 4.0).toFixed(1) + 'px)');
      } else if (pupId === 'E13') {
        setRigTf(sv, '.fm-pupil-l', 'translate(' + (gx * 10.5).toFixed(2) + 'px,' + (gy * 9.5).toFixed(2) + 'px)');
        setRigTf(sv, '.fm-pupil-r', 'translate(' + (gx * 10.5).toFixed(2) + 'px,' + (gy * 9.5).toFixed(2) + 'px)');
      } else if (pupId === 'E28' || pupId === 'E168') {
        setRigTf(sv, '.fm-pupil-l', 'translate(' + (gx * 5.5).toFixed(2) + 'px,' + (gy * 5.0).toFixed(2) + 'px)');
        setRigTf(sv, '.fm-pupil-r', 'translate(' + (gx * 5.5).toFixed(2) + 'px,' + (gy * 5.0).toFixed(2) + 'px)');
      } else {
        setRigTf(sv, '.fm-pupil-l', 'translate(' + (gx * 6.0).toFixed(2) + 'px,' + (gy * 4.5).toFixed(2) + 'px)');
        setRigTf(sv, '.fm-pupil-r', 'translate(' + (gx * 6.0).toFixed(2) + 'px,' + (gy * 4.5).toFixed(2) + 'px)');
      }
      setRigTf(sv, '.fm-brow-l', 'rotate(' + pupBrow.toFixed(1) + 'deg)');
      setRigTf(sv, '.fm-brow-r', 'rotate(' + (-pupBrow).toFixed(1) + 'deg)');
      // Contextual static prop hold
      if (pupPropOn) {
        if (pupId === 'E13') {
          setRigTf(sv, '.fm-sweat', 'translateY(14px) scale(1.12)');
          setRigTf(sv, '.fm-mouth', 'scaleY(1.22)');
        } else if (pupId === 'E3') {
          setRigTf(sv, '.fm-eye-l', 'scaleY(0.55)');
          setRigTf(sv, '.fm-eye-r', 'scaleY(0.68)');
          setRigTf(sv, '.fm-brow-r', 'translateY(-6px) rotate(' + (-pupBrow - 10).toFixed(1) + 'deg)');
          setRigTf(sv, '.fm-mouth', 'translateY(-2px) rotate(-6deg)');
        } else if (pupId === 'E74') {
          setRigTf(sv, '.fm-arm-l', 'translateY(-5px) rotate(-6deg)');
          setRigTf(sv, '.fm-arm-r', 'translateY(-4px) rotate(5deg)');
        } else if (pupId === 'E5') {
          setRigTf(sv, '.fm-spiral-l', 'rotate(240deg)');
          setRigTf(sv, '.fm-spiral-r', 'rotate(-240deg)');
          setRigTf(sv, '.fm-tongue', 'rotate(18deg)');
        } else if (pupId === 'E28') {
          setRigTf(sv, '.fm-prop-cup', 'translateY(-6px) rotate(-5deg)');
          setRigTf(sv, '.fm-steam', 'translateY(-8px)');
        } else if (pupId === 'v2_019') {
          setRigTf(sv, '.fm-box-flap-l', 'rotate(-22deg)');
          setRigTf(sv, '.fm-box-flap-r', 'rotate(18deg)');
          setRigTf(sv, '.fm-box-flap-front', 'translateY(-4px) scaleY(0.86)');
        } else if (pupId === 'E172') {
          setRigTf(sv, '.fm-body', 'translateY(34px)');
          setRigTf(sv, '.fm-loose-leaves', 'translateY(-3px) rotate(2deg)');
        } else if (pupId === 'v2_067') {
          setRigTf(sv, '.fm-tongue', 'rotate(22deg)');
          setRigTf(sv, '.fm-hand-taunt', 'rotate(-16deg)');
          setRigTf(sv, '.fm-arm-l', 'rotate(14deg)');
        } else if (pupId === 'E168') {
          setRigTf(sv, '.fm-lid-top', 'rotate(-24deg)');
          setRigTf(sv, '.fm-brain-buddy', 'translate(14px,-18px) rotate(-6deg)');
          setRigTf(sv, '.fm-spiral-trail', 'translateY(-6px) scaleY(1.18)');
        }
      } else {
        setRigTf(sv, '.fm-sweat', '');
        setRigTf(sv, '.fm-mouth', '');
        setRigTf(sv, '.fm-eye-l', '');
        setRigTf(sv, '.fm-eye-r', '');
        setRigTf(sv, '.fm-arm-l', '');
        setRigTf(sv, '.fm-arm-r', '');
        setRigTf(sv, '.fm-tongue', '');
        setRigTf(sv, '.fm-prop-cup', '');
        setRigTf(sv, '.fm-steam', '');
        setRigTf(sv, '.fm-box-flap-l', '');
        setRigTf(sv, '.fm-box-flap-r', '');
        setRigTf(sv, '.fm-box-flap-front', '');
        setRigTf(sv, '.fm-loose-leaves', '');
        setRigTf(sv, '.fm-hand-taunt', '');
        setRigTf(sv, '.fm-lid-top', '');
        setRigTf(sv, '.fm-brain-buddy', '');
        setRigTf(sv, '.fm-spiral-trail', '');
        if (pupId !== 'E172') setRigTf(sv, '.fm-body', '');
      }
    });
  }
  function renderPuppetSvg() {
    var m = findPupMeta(pupId);
    if (!m || !pupSvgHost) return;
    uidSeq += 1;
    pupSvgHost.innerHTML = SVG_API.render(m.id, { theme: curTheme, silhouette: pupSil, uid: 'pi' + uidSeq });
    uidSeq += 1;
    pupOnionHost.innerHTML = SVG_API.render(m.id, { theme: curTheme, silhouette: pupSil, uid: 'po' + uidSeq });
    pupOnionHost.style.opacity = (pupOnion / 100).toFixed(2);
    pupStageSvg.classList.toggle('is-silhouette', pupSil);
    pupStageOnion.classList.toggle('is-silhouette', pupSil);
    applyPupPose();
  }
  function selectPuppet(id) {
    if (pupTask) { removeTask(pupTask); pupTask = null; }
    var m = findPupMeta(id);
    if (!m) return;
    pupId = m.id;
    pupPropOn = false;
    pupRaster.src = m.src;
    pupRaster.alt = m.name + ' real WebP sprite';
    pupOnionRaster.src = m.src;
    document.getElementById('mh-pup-src-lbl').textContent = m.src.split('/').pop();
    document.getElementById('mh-pup-style-lbl').textContent = (pupSil ? 'silhouette · ' : '') + m.style + ' · 256×256';
    document.getElementById('mh-pup-meta-id').textContent = m.id;
    document.getElementById('mh-pup-meta-tier').textContent = m.tier + ' · ' + m.score.toFixed(2);
    document.getElementById('mh-pup-meta-style').textContent = m.style;
    document.getElementById('mh-pup-meta-name').textContent = m.name;
    document.getElementById('mh-pup-meta-note').textContent = m.note;
    if (pupPropBtn) {
      pupPropBtn.textContent = m.propLabel || 'Prop Action';
      pupPropBtn.classList.remove('is-active');
    }
    mount.querySelectorAll('[data-mh-pup]').forEach(function (b) {
      var on = b.dataset.mhPup === m.id;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    renderPuppetSvg();
    setPupStatus('Idle · 0 active rAF', false);
  }
  function runPuppetBlink() {
    if (pupTask) { removeTask(pupTask); pupTask = null; }
    var svgs = getPupSvgs();
    if (!svgs.length || prefersReducedMotion()) return;
    var t0 = performance.now();
    setPupStatus('Blink / Squint (240ms)', true);
    pupTask = {
      step: function (now) {
        var p = clamp((now - t0) / 240, 0, 1);
        var sy = lerp(1, 0.14, Math.sin(p * Math.PI));
        svgs.forEach(function (sv) {
          setRigTf(sv, '.fm-eye-l', 'scaleY(' + sy.toFixed(3) + ')');
          setRigTf(sv, '.fm-eye-r', 'scaleY(' + sy.toFixed(3) + ')');
        });
        if (p >= 1) {
          applyPupPose();
          pupTask = null;
          setPupStatus('Idle · 0 active rAF', false);
          return false;
        }
        return true;
      }
    };
    addTask(pupTask);
  }
  function runPuppetLeafWag() {
    if (pupTask) { removeTask(pupTask); pupTask = null; }
    var svgs = getPupSvgs();
    if (!svgs.length || prefersReducedMotion()) return;
    var t0 = performance.now();
    setPupStatus('Leaf Spring (+75ms / +105ms)', true);
    pupTask = {
      step: function (now) {
        var el = now - t0;
        var lDeg = el >= 75 && el < 555 ? Math.sin(((el - 75) / 480) * Math.PI * 2.4) * (1 - (el - 75) / 480) * 16 : 0;
        var rDeg = el >= 105 && el < 585 ? Math.sin(((el - 105) / 480) * Math.PI * 2.1) * (1 - (el - 105) / 480) * 11 : 0;
        svgs.forEach(function (sv) { applyLeafDrag(sv, lDeg, rDeg); });
        if (el >= 600) {
          svgs.forEach(function (sv) { applyLeafDrag(sv, 0, 0); });
          pupTask = null;
          setPupStatus('Idle · 0 active rAF', false);
          return false;
        }
        return true;
      }
    };
    addTask(pupTask);
  }
  function triggerPuppetProp(forceState) {
    if (pupTask) { removeTask(pupTask); pupTask = null; }
    pupPropOn = typeof forceState === 'boolean' ? forceState : !pupPropOn;
    if (pupPropBtn) pupPropBtn.classList.toggle('is-active', pupPropOn);
    applyPupPose();
    var m = findPupMeta(pupId);
    setPupStatus((m ? m.propLabel : 'Prop') + (pupPropOn ? ': Active' : ': Rest') + ' · 0 active rAF', pupPropOn);
    // Finite flourish for E5 spiral & E28 jitter when turned on
    if (pupPropOn && !prefersReducedMotion() && (pupId === 'E5' || pupId === 'E28')) {
      var svgs = getPupSvgs();
      var t0 = performance.now();
      setPupStatus(pupId === 'E5' ? 'Spinning Spirals (650ms)' : 'Espresso Jitter (480ms)', true);
      var dur = pupId === 'E5' ? 650 : 480;
      pupTask = {
        step: function (now) {
          var el = now - t0;
          var p = clamp(el / dur, 0, 1);
          svgs.forEach(function (sv) {
            if (pupId === 'E5') {
              setRigTf(sv, '.fm-spiral-l', 'rotate(' + (p * 360).toFixed(1) + 'deg)');
              setRigTf(sv, '.fm-spiral-r', 'rotate(' + (-p * 360).toFixed(1) + 'deg)');
            } else {
              var j = Math.sin(el * 0.25) * 3.0 * (1 - p);
              setRigTf(sv, '.fm-body-wrap', 'translateX(' + j.toFixed(1) + 'px)');
              setRigTf(sv, '.fm-jitter-lines', 'translateX(' + (-j * 1.3).toFixed(1) + 'px)');
            }
          });
          if (p >= 1) {
            svgs.forEach(function (sv) {
              setRigTf(sv, '.fm-body-wrap', '');
              setRigTf(sv, '.fm-jitter-lines', '');
            });
            applyPupPose();
            pupTask = null;
            setPupStatus((m ? m.propLabel : 'Prop') + ': Active · 0 active rAF', true);
            return false;
          }
          return true;
        }
      };
      addTask(pupTask);
    }
  }
  function resetPuppetPose() {
    if (pupTask) { removeTask(pupTask); pupTask = null; }
    pupGazeX = 0; pupGazeY = 0; pupBrow = 0; pupPropOn = false;
    if (pupGxSlider) { pupGxSlider.value = '0'; pupGxVal.textContent = '0'; }
    if (pupGySlider) { pupGySlider.value = '0'; pupGyVal.textContent = '0'; }
    if (pupBrowSlider) { pupBrowSlider.value = '0'; pupBrowVal.textContent = '0\u00b0'; }
    if (pupPropBtn) pupPropBtn.classList.remove('is-active');
    applyPupPose();
    setPupStatus('Pose reset · 0 active rAF', false);
  }

  if (pupList.length) {
    mount.querySelectorAll('[data-mh-pup]').forEach(function (b) {
      b.addEventListener('click', function () { selectPuppet(b.dataset.mhPup); });
    });
    pupSilBtn.addEventListener('click', function () {
      pupSil = !pupSil;
      pupSilBtn.classList.toggle('is-active', pupSil);
      pupSilBtn.setAttribute('aria-pressed', pupSil ? 'true' : 'false');
      pupSilBtn.textContent = 'Black Silhouette Test: ' + (pupSil ? 'On' : 'Off');
      var m = findPupMeta(pupId);
      document.getElementById('mh-pup-style-lbl').textContent = (pupSil ? 'silhouette · ' : '') + m.style + ' · 256×256';
      renderPuppetSvg();
    });
    document.getElementById('mh-pup-blink-btn').addEventListener('click', runPuppetBlink);
    document.getElementById('mh-pup-leaf-btn').addEventListener('click', runPuppetLeafWag);
    pupPropBtn.addEventListener('click', function () { triggerPuppetProp(); });
    document.getElementById('mh-pup-reset-btn').addEventListener('click', resetPuppetPose);
    pupOnionSlider.addEventListener('input', function () {
      pupOnion = clamp(Number(pupOnionSlider.value), 0, 100);
      pupOnionVal.textContent = pupOnion + '%';
      pupOnionHost.style.opacity = (pupOnion / 100).toFixed(2);
    });
    pupGxSlider.addEventListener('input', function () {
      pupGazeX = clamp(Number(pupGxSlider.value), -100, 100);
      pupGxVal.textContent = String(pupGazeX);
      applyPupPose();
    });
    pupGySlider.addEventListener('input', function () {
      pupGazeY = clamp(Number(pupGySlider.value), -100, 100);
      pupGyVal.textContent = String(pupGazeY);
      applyPupPose();
    });
    pupBrowSlider.addEventListener('input', function () {
      pupBrow = clamp(Number(pupBrowSlider.value), -20, 20);
      pupBrowVal.textContent = pupBrow + '\u00b0';
      applyPupPose();
    });
    selectPuppet(pupId);
  }

  new MutationObserver(function () {
    var t = getTheme();
    if (t !== curTheme) {
      applyThemeLocal(t);
      if (pupList.length) renderPuppetSvg();
    }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  document.addEventListener('hub:tab-change', function (e) {
    mhTabActive = !!(e.detail && e.detail.tab === 'mischief-lab');
    if (!mhTabActive) stopAll();
  });
  document.addEventListener('hub:lock', stopAll);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stopAll();
  });
  window.addEventListener('pagehide', stopAll);

  // ---- Initial Render ----
  renderQueue(0);
  applyThemeLocal(curTheme);
  updateInsight();
  updatePerfPill();

  // ---- Non-Invasive CDP QA Hook ----
  window.__mhLab = {
    setTrick: function (code) { setTrick(code); },
    setMode: function (m) { setMode(m); },
    setFrame: function (f) { setFrame(f); },
    setTheme: function (t) {
      if (window.FlowHub && typeof window.FlowHub.applyTheme === 'function') window.FlowHub.applyTheme(t);
      else applyThemeLocal(t);
    },
    hoverCard: function (tech, cursorNormX) {
      if (!TECHS[tech]) return;
      handleHover(tech, typeof cursorNormX === 'number' ? cursorNormX : 0.25, true);
    },
    triggerPoke: function (tech, opts) { triggerPoke(tech || 'pomodoro', opts); },
    resetAll: function () { resetQueueAndState(); },
    setPuppet: function (id) { selectPuppet(id); },
    setPuppetControls: function (opts) {
      var o = opts || {};
      if (typeof o.silhouette === 'boolean' && o.silhouette !== pupSil) {
        pupSil = o.silhouette;
        pupSilBtn.classList.toggle('is-active', pupSil);
        pupSilBtn.setAttribute('aria-pressed', pupSil ? 'true' : 'false');
        pupSilBtn.textContent = 'Black Silhouette Test: ' + (pupSil ? 'On' : 'Off');
        renderPuppetSvg();
      }
      if (typeof o.onion === 'number') {
        pupOnion = clamp(o.onion, 0, 100);
        pupOnionSlider.value = String(pupOnion);
        pupOnionVal.textContent = pupOnion + '%';
        pupOnionHost.style.opacity = (pupOnion / 100).toFixed(2);
      }
      if (typeof o.gazeX === 'number') {
        pupGazeX = clamp(o.gazeX, -100, 100);
        pupGxSlider.value = String(pupGazeX);
        pupGxVal.textContent = String(pupGazeX);
      }
      if (typeof o.gazeY === 'number') {
        pupGazeY = clamp(o.gazeY, -100, 100);
        pupGySlider.value = String(pupGazeY);
        pupGyVal.textContent = String(pupGazeY);
      }
      if (typeof o.brow === 'number') {
        pupBrow = clamp(o.brow, -20, 20);
        pupBrowSlider.value = String(pupBrow);
        pupBrowVal.textContent = pupBrow + '\u00b0';
      }
      if (typeof o.propTrigger === 'boolean') {
        pupPropOn = o.propTrigger;
        if (pupPropBtn) pupPropBtn.classList.toggle('is-active', pupPropOn);
      }
      applyPupPose();
    },
    getPuppetState: function () {
      return {
        id: pupId,
        gazeX: pupGazeX,
        gazeY: pupGazeY,
        brow: pupBrow,
        propActive: pupPropOn,
        silhouette: pupSil,
        onion: pupOnion
      };
    },
    getState: function () {
      return {
        trick: curTrick,
        mode: curMode,
        frame: curFrame,
        theme: curTheme,
        queueCount: queue.length,
        pokes: { pomodoro: pokes.pomodoro, ultradian: pokes.ultradian, '52_17': pokes['52_17'] },
        displacements: { pomodoro: displacements.pomodoro, ultradian: displacements.ultradian, '52_17': displacements['52_17'] },
        stolenBadge: stolenBadge ? Object.assign({}, stolenBadge) : null,
        blanketOn: { pomodoro: blanketOn.pomodoro, ultradian: blanketOn.ultradian, '52_17': blanketOn['52_17'] },
        hasCaughtOnce: hasCaughtOnce
      };
    },
    activeRafs: function () { return rafId !== null ? activeTasks.size : 0; }
  };
})();
