/*!
 * hub04_2d_mastery.js
 * Hub 04 — 2D Animation Atelier (#two-d-atelier)
 * Section A: Exact SVG Mascot Replica Proof (Top-10 Interactive Inspector + Onion-Skin)
 * Section B: Exact 1:1 Live-App Plan Window with 8 Pure-2D Styles (CL1-MX2)
 * Zero live blur · Zero hue rotate · Zero drop shadow · Tilt 0deg · 0.0% idle CPU.
 */
(function () {
  'use strict';

  var mount = document.getElementById('two-d-atelier');
  if (!mount) return;
  var SVG_API = window.FlowMascotSVG;
  if (!SVG_API || !Array.isArray(SVG_API.TOP10_META)) {
    mount.innerHTML = '<div class="card card-body"><p>FlowMascotSVG library unavailable.</p></div>';
    return;
  }

  // ---- Utilities & Strict Volume-Conserving Math (sx * sy === 1.0000) ----
  var NS = 'http://www.w3.org/2000/svg';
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
    return { sx: 1 / sy, sy: sy }; // exact sx * sy === 1
  }
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
  function easeInCubic(t) { return t * t * t; }
  function easeInOutSine(t) { return 0.5 - 0.5 * Math.cos(Math.PI * t); }
  function easeBackIn(t) {
    var c1 = 1.70158;
    var c3 = c1 + 1;
    return c3 * t * t * t - c1 * t * t;
  }
  function easeOutBack(t, ov) {
    var c1 = typeof ov === 'number' ? ov : 1.15;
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
  function stepSpring(st, target, dt, omega, zeta) {
    var f = -omega * omega * (st.x - target) - 2 * zeta * omega * st.v;
    st.v += f * dt;
    st.x += st.v * dt;
    return Math.abs(st.x - target) < 0.02 && Math.abs(st.v) < 0.05;
  }
  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function getRasterSrc(meta) {
    if (meta.id === 'canonical') return '../assets/app_mirror/src_assets/mascot_brand.webp';
    return meta.src;
  }
  function findMeta(id) {
    var arr = SVG_API.TOP10_META;
    for (var i = 0; i < arr.length; i++) {
      if (arr[i].id.toLowerCase() === String(id).toLowerCase()) return arr[i];
    }
    return arr[0];
  }
  function getSafeLandingPoint(rowRect) {
    var minX = rowRect.left + 128;
    var maxX = Math.max(minX, rowRect.right - 208);
    return {
      x: clamp(rowRect.left + rowRect.width * 0.56, minX, maxX),
      y: rowRect.top + 8
    };
  }

  // Memoized SVG markup cache keyed by id|theme|slotKey (zero DOM churn mid-beat!)
  var svgCache = {};
  function getCachedSvg(id, theme, slotKey) {
    var key = id + '|' + theme + '|' + (slotKey || 'base');
    if (svgCache[key]) return svgCache[key];
    uidSeq += 1;
    var markup = SVG_API.render(id, { theme: theme, uid: 'td' + uidSeq });
    svgCache[key] = markup;
    return markup;
  }
  function setRigElTransform(rootEl, sel, tf) {
    if (!rootEl) return;
    var el = rootEl.querySelector(sel);
    if (el) el.style.transform = tf;
  }
  function setRigOpacity(rootEl, sel, op) {
    if (!rootEl) return;
    var el = rootEl.querySelector(sel);
    if (el) el.style.opacity = String(op);
  }

  // Safe pupil/eye helpers respecting FlowMascotSVG source gotchas!
  function applyPupilShift(svgRoot, id, dx, dy) {
    if (!svgRoot) return;
    if (id === 'E12') {
      // E12 flat upper lid stroke sits inside .fm-pupil-*, so shift inner <g> only!
      var cx = clamp(dx, -8, 1.5);
      setRigElTransform(svgRoot, '.fm-pupil-l > g', 'translate(' + cx.toFixed(2) + 'px, 0px)');
      setRigElTransform(svgRoot, '.fm-pupil-r > g', 'translate(' + cx.toFixed(2) + 'px, 0px)');
      return;
    }
    var limX = id === 'E11' ? 2.6 : 2.2;
    var limY = id === 'E11' ? 2.2 : 1.8;
    var px = clamp(dx, -limX, limX);
    var py = clamp(dy, -limY, limY);
    setRigElTransform(svgRoot, '.fm-pupil-l', 'translate(' + px.toFixed(2) + 'px, ' + py.toFixed(2) + 'px)');
    setRigElTransform(svgRoot, '.fm-pupil-r', 'translate(' + px.toFixed(2) + 'px, ' + py.toFixed(2) + 'px)');
  }
  function applyBlink(svgRoot, amount) {
    // amount: 0 = open, 1 = fully closed arc squash
    if (!svgRoot) return;
    var sy = lerp(1, 0.14, clamp(amount, 0, 1));
    setRigElTransform(svgRoot, '.fm-eye-l', 'scaleY(' + sy.toFixed(3) + ')');
    setRigElTransform(svgRoot, '.fm-eye-r', 'scaleY(' + sy.toFixed(3) + ')');
    setRigElTransform(svgRoot, '.fm-pupil-l', 'scaleY(' + sy.toFixed(3) + ')');
    setRigElTransform(svgRoot, '.fm-pupil-r', 'scaleY(' + sy.toFixed(3) + ')');
  }
  function applyLeafDrag(svgRoot, degL, degR, skewL) {
    if (!svgRoot) return;
    var sk = typeof skewL === 'number' ? ' skewX(' + skewL.toFixed(2) + 'deg)' : '';
    setRigElTransform(svgRoot, '.fm-leaf-l', 'rotate(' + degL.toFixed(2) + 'deg)' + sk);
    setRigElTransform(svgRoot, '.fm-leaf-r', 'rotate(' + degR.toFixed(2) + 'deg)');
  }
  function injectSmear(svgRoot, op, rotDeg) {
    if (!svgRoot) return;
    var g = svgRoot.querySelector('.fm-smear');
    if (!g) return;
    if (!g.dataset.built) {
      g.innerHTML =
        '<path fill="#F38967" opacity="0.72" d="M-24,142 C18,108 78,94 142,122 C92,148 34,174 -24,142 Z"/>' +
        '<path fill="#D74B26" opacity="0.46" d="M-10,140 C26,118 76,108 122,126 C80,144 34,160 -10,140 Z"/>';
      g.dataset.built = '1';
      g.style.transformOrigin = '128px 140px';
    }
    g.style.opacity = op.toFixed(3);
    g.style.transform = 'rotate(' + (rotDeg || 0).toFixed(1) + 'deg)';
  }
  function resetRigInline(svgRoot) {
    if (!svgRoot) return;
    var els = svgRoot.querySelectorAll('.fm-body-wrap,.fm-leaf-l,.fm-leaf-r,.fm-eye-l,.fm-eye-r,.fm-pupil-l,.fm-pupil-r,.fm-pupil-l > g,.fm-pupil-r > g,.fm-cheeks,.fm-dew,.fm-prop,.fm-scarf-tail,.fm-smear,.fm-steam path');
    for (var i = 0; i < els.length; i++) {
      els[i].style.transform = '';
      els[i].style.opacity = '';
    }
    var sm = svgRoot.querySelector('.fm-smear');
    if (sm) sm.style.opacity = '0';
  }

  // ---- Style Metadata Registry (All 8 Styles CL1-MX2) ----
  var STYLE_ORDER = ['CL1', 'CL2', 'MN1', 'MN2', 'CR1', 'CR2', 'MX1', 'MX2'];
  var GROUPS = [
    { key: 'Classy', sub: 'Gallery Restraint', ids: ['CL1', 'CL2'] },
    { key: 'Minimalist', sub: 'Dieter Rams Clarity', ids: ['MN1', 'MN2'] },
    { key: 'Creative', sub: 'Alan Becker Clay', ids: ['CR1', 'CR2'] },
    { key: 'Maximalist', sub: 'Warm Studio Cinema', ids: ['MX1', 'MX2'] }
  ];
  var FRAME_META = {
    T1: { name: 'Porcelain (T1)', subs: { pomodoro: '25 / 5', ultradian: '90 / 20', '52_17': '52 / 17' } },
    T2: { name: 'Brass Groove (T2)', subs: { pomodoro: '25·05', ultradian: '90·20', '52_17': '52·17' } },
    T4: { name: 'Frosted (T4)', subs: { pomodoro: '25m', ultradian: '90m', '52_17': '52m' } },
    T5: { name: 'Ledger Notch (T5)', subs: { pomodoro: '25/5', ultradian: '90/20', '52_17': '52/17' } }
  };
  var TECHS = [
    { key: 'pomodoro', title: 'Pomodoro', dur: { pomodoro: 460 }, tag: 'Pomodoro' },
    { key: 'ultradian', title: 'Ultradian', dur: {}, tag: 'Ultradian' },
    { key: '52_17', title: '52/17 Rule', dur: {}, tag: '52/17' }
  ];

  var STYLES = {
    CL1: {
      code: 'CL1', group: 'Classy', name: 'Silk Breath & Golden Dewdrop',
      cast: 'E16 · E14',
      eli: 'Calm gallery breathing with a winking golden dewdrop that bows warmly hello.',
      badge: 'Slow In/Out · Dewdrop Drag',
      spotlight: 'Slow In & Slow Out · Secondary Action · Asymmetric Leaf Drag',
      durs: { pomodoro: 460, '52_17': 640, ultradian: 980 },
      slots: { pomodoro: ['E16', 'E14'], '52_17': ['E16', 'E14'], ultradian: ['E16', 'E14'] },
      stories: {
        pomodoro: 'Bright 460ms sip of air: E16 glances left, blinks gently into E14 as the dewdrop glints.',
        ultradian: 'Meditative 980ms breath: lush cosine inhale, unhurried E14 bow, serene leaf echo.',
        '52_17': 'Poised 640ms sigh: warm cheek swell, asymmetric +75ms/+105ms leaf lag, zero bounce.'
      },
      xray: [
        { t: 0.00, label: 'Anticipation (Eye lead 0ms, -3% dip)' },
        { t: 0.26, label: 'Slow Out (Sine breath swell, sx·sy = 1)' },
        { t: 0.50, label: 'Secondary Action (Curved blink -> E14)' },
        { t: 0.72, label: 'Leaf Drag (+75ms L / +105ms R, no twin)' },
        { t: 0.88, label: 'Dewdrop Follow-Through (+130ms settle)' }
      ]
    },
    CL2: {
      code: 'CL2', group: 'Classy', name: 'Editorial Seal & Calligraphic Sprout',
      cast: 'Canon · E18',
      eli: 'Presses softly like a luxury wax seal as a hairline gold laurel ink arc blooms.',
      badge: 'Solid Pose · 60ms Hit-Stop',
      spotlight: 'Solid Poses · Anticipation · 60ms Crisp Hit-Stop',
      durs: { pomodoro: 440, '52_17': 640, ultradian: 960 },
      slots: { pomodoro: ['canonical', 'E18'], '52_17': ['canonical', 'E18'], ultradian: ['canonical', 'E18'] },
      stories: {
        pomodoro: 'Crisp 440ms signet tap (50ms hit-stop): canonical drop stamps into proud E18 gold crest.',
        ultradian: 'Weighty 960ms archival press (80ms hit-stop): unhurried gold arc draws over the crown.',
        '52_17': 'Refined 640ms wax seal (60ms hit-stop): +1px card dip, left laurel leads right by +35ms.'
      },
      xray: [
        { t: 0.00, label: 'Anticipation (Lift wind-up, -2 deg)' },
        { t: 0.42, label: 'Pose-to-Pose (canonical -> E18 seal)' },
        { t: 0.52, label: 'Hit-Stop (60ms press hold + 1px dip)' },
        { t: 0.68, label: 'Overlapping Action (L laurel -> R +35ms)' },
        { t: 0.84, label: 'Leaf Drag (+75ms / +105ms, gold dew)' }
      ]
    },
    MN1: {
      code: 'MN1', group: 'Minimalist', name: 'One-Glance Ear-Perk',
      cast: 'Pip · E11/E16/E14',
      eli: 'Quiet tiny sprout dot wakes up and peeks straight at you — zero clutter.',
      badge: 'Staging · Eye-Lead Peek',
      spotlight: 'Staging · Eye-Lead Anticipation · Iconic Appeal',
      durs: { pomodoro: 360, '52_17': 540, ultradian: 820 },
      slots: { pomodoro: ['E16'], '52_17': ['E11'], ultradian: ['E14'] },
      stories: {
        pomodoro: 'Crisp 360ms alert: tiny seed pip dips 15%, blooms into E16 bright morning eye-lock.',
        ultradian: 'Calm 820ms peek: quiet pip unhurries into serene E14 greeting with zero noise.',
        '52_17': 'Playful 540ms tilt: pip pops into curious E11 leaning forward toward your cursor.'
      },
      xray: [
        { t: 0.00, label: 'Staging (1 calm pip -> 1 clear focus)' },
        { t: 0.19, label: 'Anticipation (15% dip, a = -0.10)' },
        { t: 0.42, label: 'Eye-Lead (Pupils lock first, 0ms)' },
        { t: 0.65, label: 'Leaf Follow-Through (+75ms L / +105ms R)' },
        { t: 0.88, label: 'Appeal (Exact mochi W/H = 1.159)' }
      ]
    },
    MN2: {
      code: 'MN2', group: 'Minimalist', name: 'Pure Silhouette Line-of-Action',
      cast: 'E11 · E14 · E15',
      eli: 'Celebrates crisp hand-drawn lean curves and a grounded shadow with pure restraint.',
      badge: 'Line of Action · Zero Twin',
      spotlight: 'Line of Action · Zero Twinning · Contact Shadow Physics',
      durs: { pomodoro: 420, '52_17': 600, ultradian: 900 },
      slots: { pomodoro: ['E11'], '52_17': ['E15'], ultradian: ['E14'] },
      stories: {
        pomodoro: 'Snappy 420ms E11 counter-glance & bold -8.5 deg C-curve lean with drifting shadow.',
        ultradian: 'Serene 900ms E14 rightward +6.5 deg bow easing into an asymmetric calm hold.',
        '52_17': 'Buoyant 600ms E15 vertical pear stretch (+9%) and relaxed yawn-curve settle.'
      },
      xray: [
        { t: 0.00, label: 'Anticipation (Eye dart 0ms, counter-lean)' },
        { t: 0.24, label: 'Arcs (Curved spine pivot + blink)' },
        { t: 0.56, label: 'Solid Pose (Bold C-curve LOA, zero twin)' },
        { t: 0.76, label: 'Leaf Drag (+75ms -10 deg / +105ms -5.5 deg)' },
        { t: 0.90, label: 'Contact Shadow (Altitude shear + fade)' }
      ]
    },
    CR1: {
      code: 'CR1', group: 'Creative', name: 'Elastic Smear-Zip & Emotion Flipbook',
      cast: 'E11 · E16 · E17/E12',
      eli: 'Zips in with a 2-frame cartoon smear and flips through playful Top-10 faces!',
      badge: '2D Smear · sx·sy = 1',
      spotlight: '2D Smear · Squash & Stretch (sx·sy=1) · Pose-to-Pose Timing',
      durs: { pomodoro: 420, '52_17': 620, ultradian: 940 },
      slots: { pomodoro: ['E11', 'E16', 'E17'], '52_17': ['E11', 'E12', 'E16'], ultradian: ['E11', 'E15', 'E14'] },
      stories: {
        pomodoro: '420ms Alan Becker zip: -18% coil -> 26ms smear -> 55ms hit -> E16 -> E17 starry pop!',
        ultradian: '940ms gentle flipbook: E11 curious -> E15 tall yawn stretch -> E14 warm closed-eye rest.',
        '52_17': '620ms cheeky beat: smear-zip into E12 side-eye slide -> bright E16 laugh & bounce.'
      },
      xray: [
        { t: 0.00, label: 'Anticipation (-18% deep coil crouch)' },
        { t: 0.34, label: '2D Smear (2-frame peak arc streak!)' },
        { t: 0.49, label: 'Squash & Hit-Stop (a=-0.16, 55ms hold)' },
        { t: 0.65, label: 'Emotion Swap (E11 -> E16 -> E17 / E12)' },
        { t: 0.84, label: 'Leaf Drag (+75ms / +105ms, zeta=0.56)' }
      ]
    },
    CR2: {
      code: 'CR2', group: 'Creative', name: 'Living Margin-Buddy & Prop Swap',
      cast: 'v2_089 · E19 · v2_095',
      eli: 'Each technique summons its own cozy buddy: pencil scratch, fluttering scarf, or tea steam.',
      badge: 'Straight-Ahead Springs',
      spotlight: 'Straight-Ahead Springs · Secondary Props · Storytelling',
      durs: { pomodoro: 480, '52_17': 660, ultradian: 980 },
      slots: { pomodoro: ['v2_089'], '52_17': ['E19'], ultradian: ['v2_095'] },
      stories: {
        pomodoro: 'Inked v2_089 glasses buddy crouches over its notebook for 2 brisk yellow-pencil scribbles.',
        ultradian: 'Inked v2_095 hugs an amber teacup while 3 phase-offset steam curls drift calmly upward.',
        '52_17': 'Lineless E19 comeback hero hops into a breeze as its butter-gold scarf tail springs!'
      },
      xrayByTech: {
        pomodoro: [
          { t: 0.00, label: 'Appeal (Inked v2_089 study glasses)' },
          { t: 0.22, label: 'Anticipation (-8% crouch over book)' },
          { t: 0.45, label: 'Secondary Action (Pencil scratch arc)' },
          { t: 0.78, label: 'Leaf Drag (+75ms / +105ms cocoa sprout)' }
        ],
        '52_17': [
          { t: 0.00, label: 'Staging (Lineless E19 comeback hero)' },
          { t: 0.20, label: 'Anticipation (-12% wind-up hop)' },
          { t: 0.48, label: 'Straight-Ahead Spring (Scarf zeta=0.42)' },
          { t: 0.80, label: 'Self-Terminating rAF (0.0% idle CPU)' }
        ],
        ultradian: [
          { t: 0.00, label: 'Timing (Lush 980ms tea-bliss sway)' },
          { t: 0.30, label: 'Straight-Ahead (3-phase steam curls)' },
          { t: 0.65, label: 'Slow In/Out (Gentle cradle settle)' },
          { t: 0.88, label: 'Warm Palette (#FBE8D0 amber mug)' }
        ]
      }
    },
    MX1: {
      code: 'MX1', group: 'Maximalist', name: 'Festival Cascade & Golden Laurel Finale',
      cast: 'E16 · E17 · E18',
      eli: 'Deep crouch into a high starry hop with blooming laurels and warm champagne confetti!',
      badge: 'Exaggeration · 70ms Hit',
      spotlight: 'Exaggeration · Parabolic Arcs · 70ms Hit-Stop · Confetti',
      durs: { pomodoro: 520, '52_17': 680, ultradian: 980 },
      slots: { pomodoro: ['E16', 'E17', 'E18'], '52_17': ['E16', 'E17', 'E18'], ultradian: ['E16', 'E17', 'E18'] },
      stories: {
        pomodoro: '520ms brisk launch (+24% stretch, 10 ribbons): E17 starry apex -> E18 laurel triumph!',
        ultradian: '980ms ceremonial hop (80ms hit-stop, 12 golden ribbons): serene victory settle.',
        '52_17': '680ms joyful cascade (70ms hit-stop, 12 warm ribbons): lively zeta=0.45 clay bounce!'
      },
      xray: [
        { t: 0.00, label: 'Anticipation (Deep -18% crouch, blink)' },
        { t: 0.34, label: 'Exaggeration (+24% stretch + 2D smear)' },
        { t: 0.50, label: 'Arcs & Secondary (E17 stars + confetti)' },
        { t: 0.64, label: 'Hit-Stop (70ms E18 laurel triumph!)' },
        { t: 0.88, label: 'Follow-Through (zeta=0.45 + ribbon drag)' }
      ]
    },
    MX2: {
      code: 'MX2', group: 'Maximalist', name: 'Living 2D Storybook Vignette',
      cast: 'E16 · E19 · v2_095',
      eli: 'Turns the card top edge into a tiny paper diorama of sunbeams, breeze, or tea lantern light.',
      badge: '3-Plane Staging · Drift',
      spotlight: 'Multi-Layer 2D Staging · Straight-Ahead Drift · Appeal',
      durs: { pomodoro: 540, '52_17': 700, ultradian: 1020 },
      slots: { pomodoro: ['E16'], '52_17': ['E19'], ultradian: ['v2_095'] },
      stories: {
        pomodoro: 'Sunlit studio window lifts behind E16 with 2 warm shafts and 3 drifting sage leaves.',
        ultradian: 'Amber lantern dusk sways like a pendulum behind v2_095 with rising steam & 2 gold motes.',
        '52_17': 'Layered ochre meadow hills frame E19 as scarf + 4 autumn petals drift right-to-left.'
      },
      xray: [
        { t: 0.00, label: 'Staging (3-plane 2D storybook depth)' },
        { t: 0.24, label: 'Anticipation (Curtain lift + dip)' },
        { t: 0.48, label: 'Straight-Ahead (Leaves / petals / steam)' },
        { t: 0.72, label: 'Overlapping Action (Lantern / scarf lag)' },
        { t: 0.90, label: '0.0% Idle CPU (Finite cycle, rAF stops)' }
      ]
    }
  };

  var CONFETTI_COLORS = ['#E04F2E', '#E8C57B', '#F38967', '#9EC36E', '#FFF0CE'];
  var DARK_CONFETTI_COLORS = ['#F47B58', '#F3D68E', '#F5A482', '#9EC36E', '#FFF0CE'];

  // ---- Build Initial DOM Markup Inside #two-d-atelier ----
  function getTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function buildMarkup() {
    var chipsHtml = SVG_API.TOP10_META.map(function (m, i) {
      var label = m.id === 'canonical' ? 'Canonical' : m.id;
      return '<button type="button" class="td-chip' + (i === 0 ? ' is-active' : '') + (m.style === 'inked' ? ' is-inked' : '') +
        '" data-td-insp="' + escHtml(m.id) + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '">' +
        '<span class="td-chip-dot" aria-hidden="true"></span>' +
        '<span>' + escHtml(label) + '</span>' +
        '<span class="td-chip-score">' + m.score.toFixed(2).replace(/\.00$/, '.0') + '</span>' +
        '</button>';
    }).join('');

    var styleButtonsHtml = GROUPS.map(function (g) {
      var btns = g.ids.map(function (id) {
        return '<button type="button" class="td-style-btn' + (id === 'CL1' ? ' is-active' : '') +
          '" data-td-style-btn="' + id + '">' + id + '</button>';
      }).join('');
      return '<span class="td-spec-group"><span class="td-spec-lbl">' + g.key + '</span>' + btns + '</span>';
    }).join('');

    var gridHtml = GROUPS.map(function (g) {
      var tiles = g.ids.map(function (id) {
        var s = STYLES[id];
        return '<button type="button" class="td-mx-tile' + (id === 'CL1' ? ' is-active' : '') + '" data-td-tile="' + id + '">' +
          '<div class="td-mx-top"><strong>' + id + '</strong><span class="td-mx-cast">' + escHtml(s.cast) + '</span></div>' +
          '<span class="td-mx-name">' + escHtml(s.name) + '</span>' +
          '<small>' + escHtml(s.eli) + '</small>' +
          '<span class="td-mx-badge">' + escHtml(s.badge) + '</span>' +
          '</button>';
      }).join('');
      return '<div class="td-group-col"><div class="td-group-head"><strong>' + g.key + '</strong><span>' + g.sub + '</span></div>' + tiles + '</div>';
    }).join('');

    return '' +
      '<div class="td-root">' +
        // ---- SECTION A HEADER ----
        '<div class="td-sec-head">' +
          '<div>' +
            '<p class="td-sec-kicker">Section A · Exact Vector Twin Verification</p>' +
            '<h2 class="td-sec-title">Exact SVG Mascot <em>Replica Proof</em></h2>' +
            '<p class="td-sec-sub">Compare the <strong>real raster WebP sprites</strong> against live vector rigs from <code>window.FlowMascotSVG</code>. Slide the onion-skin overlay from 0% to 100%, run the Disney <strong>Black Silhouette Test</strong>, and fire a finite Alan Becker anticipation &rarr; blink &rarr; asymmetric leaf follow-through loop.</p>' +
          '</div>' +
          '<div class="td-sec-badges">' +
            '<span class="tag accent">11 Rigs</span>' +
            '<span class="tag gold">0.96+ Kinship</span>' +
            '<span class="tag sage">Lineless + Inked</span>' +
          '</div>' +
        '</div>' +

        // ---- SECTION A INSPECTOR ----
        '<div class="td-inspector-shell">' +
          '<div class="td-chip-rail" role="tablist" aria-label="Select mascot sprite to inspect">' + chipsHtml + '</div>' +
          '<div class="td-insp-toolbar">' +
            '<div class="td-insp-actions">' +
              '<button type="button" class="td-toggle-btn" id="td-sil-btn" aria-pressed="false">Black Silhouette Test: Off</button>' +
              '<button type="button" class="td-toggle-btn is-accent" id="td-leaf-btn">Test Leaf &amp; Blink</button>' +
            '</div>' +
            '<span class="td-beat-pill" id="td-insp-beat"><span class="td-beat-dot"></span><span id="td-insp-beat-txt">Idle · 0 active rAF</span></span>' +
          '</div>' +

          '<div class="td-proof-grid">' +
            '<article class="td-proof-card">' +
              '<div class="td-proof-head"><strong>Real Raster WebP</strong><span id="td-raster-path">mascot_brand.webp</span></div>' +
              '<div class="td-proof-stage" id="td-stage-raster">' +
                '<span class="td-stage-box"><img class="td-raster-img" id="td-insp-raster" src="../assets/app_mirror/src_assets/mascot_brand.webp" alt="Canonical raster sprite" width="224" height="224" /></span>' +
              '</div>' +
              '<div class="td-proof-foot"><span>Direct mirror from the live desktop app sprite sheet.</span></div>' +
            '</article>' +

            '<article class="td-proof-card">' +
              '<div class="td-proof-head"><strong>Exact Live SVG Replica</strong><span id="td-svg-style-lbl">lineless · 256×256</span></div>' +
              '<div class="td-proof-stage" id="td-stage-svg">' +
                '<span class="td-stage-box"><span class="td-svg-host" id="td-insp-svg-host"></span></span>' +
              '</div>' +
              '<div class="td-proof-foot"><span id="td-insp-rig-info">23 .fm-* rig groups · strict sx·sy = 1.0000</span></div>' +
            '</article>' +

            '<article class="td-proof-card">' +
              '<div class="td-proof-head"><strong>Onion-Skin Overlap Stage</strong><span>Raster + Live SVG</span></div>' +
              '<div class="td-proof-stage" id="td-stage-onion">' +
                '<span class="td-stage-box">' +
                  '<img class="td-raster-img" id="td-onion-raster" src="../assets/app_mirror/src_assets/mascot_brand.webp" alt="" width="224" height="224" />' +
                  '<span class="td-onion-svg" id="td-onion-svg-host"></span>' +
                '</span>' +
              '</div>' +
              '<div class="td-proof-foot">' +
                '<div class="td-slider-row">' +
                  '<span>Raster 0%</span>' +
                  '<input type="range" class="td-slider" id="td-onion-slider" min="0" max="100" value="50" aria-label="Onion-skin SVG overlap opacity" />' +
                  '<span>SVG</span>' +
                  '<strong id="td-onion-val">50%</strong>' +
                '</div>' +
              '</div>' +
            '</article>' +
          '</div>' +

          '<div class="td-meta-bar">' +
            '<div class="td-meta-left">' +
              '<span class="tag accent" id="td-meta-id">canonical</span>' +
              '<span class="tag gold" id="td-meta-tier">CANON · 10.0</span>' +
              '<span class="tag sage" id="td-meta-style">lineless</span>' +
              '<strong id="td-meta-name">Canonical Seed Drop</strong>' +
            '</div>' +
            '<p class="td-meta-note" id="td-meta-note"></p>' +
          '</div>' +
        '</div>' +

        // ---- SECTION B HEADER ----
        '<div class="td-sec-head">' +
          '<div>' +
            '<p class="td-sec-kicker">Section B · Disney 12 Principles × Pure 2D Rig</p>' +
            '<h2 class="td-sec-title">1:1 Live-App <em>Plan Window</em> &mdash; 8 Pure-2D Styles</h2>' +
            '<p class="td-sec-sub">Zero forced 3D card tilt (<code>0&deg;</code> locked). Every style expresses character through volume-conserving squash &amp; stretch (<code>sx&middot;sy = 1</code>), anticipation wind-ups, curved arcs, asymmetric leaf drag (<code>+75ms / +105ms</code>), and distinct per-technique timing (<strong>Pomodoro</strong> brisk, <strong>52/17</strong> buoyant, <strong>Ultradian</strong> lush).</p>' +
          '</div>' +
          '<div class="td-sec-badges">' +
            '<span class="tag accent">8 Styles · CL1–MX2</span>' +
            '<span class="tag gold">0&deg; Tilt Lock</span>' +
            '<span class="tag sage">0.0% Idle CPU</span>' +
          '</div>' +
        '</div>' +

        // ---- SECTION B LAB ----
        '<div class="td-lab-wrap">' +
          '<div class="td-controls" role="region" aria-label="2D Animation Atelier controls">' +
            '<div class="td-ctrl-row">' +
              '<div class="td-ctrl-group" role="tablist" aria-label="Aesthetic styles CL1 through MX2">' + styleButtonsHtml + '</div>' +
              '<div class="td-ctrl-group">' +
                '<button type="button" class="pill-btn" id="td-theme-btn">Day Silk &harr; Nocturne Dark</button>' +
                '<button type="button" class="pill-btn" id="td-hover-btn">Play Hover Demo</button>' +
                '<button type="button" class="pill-btn accent" id="td-drop-btn">Click Drop &rarr; Up Next</button>' +
                '<button type="button" class="pill-btn td-xray-btn" id="td-xray-btn" aria-pressed="false">12-Principles X-Ray: Off</button>' +
                '<button type="button" class="pill-btn" id="td-tour-btn">Auto-Tour (All 8)</button>' +
              '</div>' +
            '</div>' +
            '<div class="td-ctrl-row">' +
              '<div class="td-ctrl-group" role="group" aria-label="Card frame mix-and-match">' +
                '<span class="td-ctrl-lbl">Card Frame</span>' +
                '<button type="button" class="td-frame-btn is-active" data-td-frame-btn="T1">Porcelain (T1)</button>' +
                '<button type="button" class="td-frame-btn" data-td-frame-btn="T2">Brass Groove (T2)</button>' +
                '<button type="button" class="td-frame-btn" data-td-frame-btn="T4">Frosted (T4)</button>' +
                '<button type="button" class="td-frame-btn" data-td-frame-btn="T5">Ledger Notch (T5)</button>' +
              '</div>' +
              '<span class="td-perf-pill" id="td-perf-pill">0 active rAF · Pure 2D Rig · 0 live blur</span>' +
            '</div>' +
          '</div>' +

          '<p class="td-mobile-hint">Scroll sideways to pan the full 1:1 desktop Plan window &rarr;</p>' +

          '<div class="td-window-scroller" id="td-window-scroller" data-td-theme="light">' +
            '<div class="td-app-window" id="td-app-window" data-td-theme="light" data-td-style="CL1" data-td-frame="T1" data-td-xray="off">' +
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
                    '<path id="td-tab-bg" d="M 1 28 L 1 9 L 9 1 L 285 1 L 293 9 L 293 28 L 287 34 L 7 34 Z" fill="rgba(237, 231, 220, 0.88)" />' +
                    '<path id="td-tab-active" d="M 98 34 L 98 1 L 196 1 L 196 34 Z" fill="#FFFDF9" />' +
                    '<path id="td-tab-stroke" d="M 98 1 L 98 34 L 7 34 L 1 28 L 1 9 L 9 1 L 285 1 L 293 9 L 293 28 L 287 34 L 196 34 L 196 1" fill="none" stroke="#E04F2E" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="miter" />' +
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
                  '<button type="button" class="m25-icon-btn" id="td-win-theme-btn" aria-label="Toggle Day Silk and Nocturne Dark" title="Toggle Day / Dark">' +
                    '<svg id="td-theme-svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>' +
                  '</button>' +
                  '<span class="m25-avatar" aria-label="Default silhouette avatar">' +
                    '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5c.8-4.2 3.8-6.5 7.5-6.5s6.7 2.3 7.5 6.5"/></svg>' +
                    '<span class="m25-avatar-dot" aria-hidden="true"></span>' +
                  '</span>' +
                  '<span class="m25-win-glyph" aria-hidden="true">&minus;</span>' +
                  '<span class="m25-win-glyph" aria-hidden="true">&times;</span>' +
                '</div>' +
              '</header>' +

              '<div class="td-page">' +
                '<div class="m25-ed-head">' +
                  '<div>' +
                    '<h2 class="m25-h1">Architect your <em>day</em><span class="m25-dot">.</span></h2>' +
                    '<p class="m25-sub">Hover any Technique card to watch its pure-2D story, or click to send the mascot into UP NEXT #1.</p>' +
                  '</div>' +
                  '<div class="m25-ed-right">' +
                    '<div class="m25-budget-pill" id="td-budget-pill">' +
                      '<svg width="14" height="14" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" stroke-width="3.2"/></svg>' +
                      '<span>03 BLOCKS &middot; 2h 55m &middot; ENDS 08:00 PM</span>' +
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
                    '<div class="m25-input-wrap">Write sprint objective (Enter to append, or click a Technique)...</div>' +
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

                  '<div class="td-tech-strip">' +
                    '<span class="m25-tech-label">TECHNIQUES</span>' +
                    '<div class="td-tech-cards" id="td-tech-cards"></div>' +
                    '<span class="m25-strip-spacer"></span>' +
                    '<div class="m25-strip-actions" aria-hidden="true">' +
                      '<span class="m25-chaos-btn"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--aw-terra)" stroke-width="2" stroke-linecap="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/></svg><span>Chaos to Plan</span></span>' +
                      '<span class="m25-round-btn"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 14 4 9l5-5"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg></span>' +
                      '<span class="m25-round-btn"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m15 14 5-5-5-5"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/></svg></span>' +
                      '<span class="m25-clear-btn">Clear</span>' +
                    '</div>' +
                  '</div>' +

                  '<div class="m25-upnext-div"><span class="m25-upnext-lbl">UP NEXT (3)</span><span class="m25-upnext-rule"></span></div>' +

                  '<div class="m25-queue">' +
                    '<div class="m25-qrow is-selected" id="td-qrow-0">' +
                      '<span class="m25-qrow-pulse" id="td-qrow-pulse" aria-hidden="true"></span>' +
                      '<span class="m25-q-grip" aria-hidden="true"><svg width="10" height="14" viewBox="0 0 10 14" fill="currentColor"><circle cx="2.5" cy="2.5" r="1.15"/><circle cx="7.5" cy="2.5" r="1.15"/><circle cx="2.5" cy="7" r="1.15"/><circle cx="7.5" cy="7" r="1.15"/><circle cx="2.5" cy="11.5" r="1.15"/><circle cx="7.5" cy="11.5" r="1.15"/></svg></span>' +
                      '<span class="m25-q-idx">01</span>' +
                      '<span class="m25-q-dur">90m</span>' +
                      '<span class="m25-q-title">Partnership Valuation &amp; Balance Sheet Synthesis</span>' +
                      '<span class="m25-q-time">05:05 PM &ndash; 06:35 PM</span>' +
                      '<span class="m25-q-copy" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></span>' +
                      '<span class="m25-q-focus">Focus &rarr;</span>' +
                      '<span class="m25-q-del" aria-hidden="true">&times;</span>' +
                    '</div>' +
                    '<div class="m25-qrow">' +
                      '<span class="m25-q-grip" aria-hidden="true"><svg width="10" height="14" viewBox="0 0 10 14" fill="currentColor"><circle cx="2.5" cy="2.5" r="1.15"/><circle cx="7.5" cy="2.5" r="1.15"/><circle cx="2.5" cy="7" r="1.15"/><circle cx="7.5" cy="7" r="1.15"/><circle cx="2.5" cy="11.5" r="1.15"/><circle cx="7.5" cy="11.5" r="1.15"/></svg></span>' +
                      '<span class="m25-q-idx">02</span>' +
                      '<span class="m25-q-dur">60m</span>' +
                      '<span class="m25-q-title">Quantitative Case Simulation</span>' +
                      '<span class="m25-q-time">06:35 PM &ndash; 07:35 PM</span>' +
                      '<span class="m25-q-copy" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></span>' +
                      '<span class="m25-q-focus">Focus &rarr;</span>' +
                      '<span class="m25-q-del" aria-hidden="true">&times;</span>' +
                    '</div>' +
                    '<div class="m25-qrow">' +
                      '<span class="m25-q-grip" aria-hidden="true"><svg width="10" height="14" viewBox="0 0 10 14" fill="currentColor"><circle cx="2.5" cy="2.5" r="1.15"/><circle cx="7.5" cy="2.5" r="1.15"/><circle cx="2.5" cy="7" r="1.15"/><circle cx="7.5" cy="7" r="1.15"/><circle cx="2.5" cy="11.5" r="1.15"/><circle cx="7.5" cy="11.5" r="1.15"/></svg></span>' +
                      '<span class="m25-q-idx">03</span>' +
                      '<span class="m25-q-dur">25m</span>' +
                      '<span class="m25-q-title">Evening Formula Consolidation</span>' +
                      '<span class="m25-q-time">07:35 PM &ndash; 08:00 PM</span>' +
                      '<span class="m25-q-copy" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></span>' +
                      '<span class="m25-q-focus">Focus &rarr;</span>' +
                      '<span class="m25-q-del" aria-hidden="true">&times;</span>' +
                    '</div>' +
                  '</div>' +

                  '<div class="m25-win-status">' +
                    '<span class="m25-status-chip"><span class="m25-status-dot" id="td-z-dot"></span><span id="td-z-label">CL1 &middot; Silk Breath &amp; Golden Dewdrop &middot; Pure 2D (0&deg; tilt)</span></span>' +
                    '<span id="td-frame-label">Porcelain (T1) &middot; Pure 2D Rig &middot; 0 live blur</span>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<div class="td-eli-card" id="td-eli-card">' +
            '<div>' +
              '<div class="td-eli-head">' +
                '<span class="tag accent" id="td-eli-badge">CL1</span>' +
                '<span class="tag gold" id="td-eli-group">Classy</span>' +
                '<span class="tag sage" id="td-eli-frame">Porcelain (T1)</span>' +
              '</div>' +
              '<h3 id="td-eli-title">Silk Breath &amp; Golden Dewdrop</h3>' +
              '<p id="td-eli-summary"></p>' +
            '</div>' +
            '<div>' +
              '<span class="td-eli-lbl">Principles Spotlight</span>' +
              '<p id="td-eli-spot"></p>' +
              '<span class="td-eli-lbl" style="margin-top:10px;">Active Mascot Cast</span>' +
              '<p id="td-eli-cast" style="font-family:var(--mono);font-size:11px;"></p>' +
            '</div>' +
            '<div>' +
              '<span class="td-eli-lbl">Per-Technique Story &amp; Timing</span>' +
              '<div class="td-story-list" id="td-story-list"></div>' +
            '</div>' +
          '</div>' +

          '<div class="td-grid-groups" id="td-grid-groups">' + gridHtml + '</div>' +
        '</div>' +
      '</div>';
  }

  mount.innerHTML = buildMarkup();

  // ---- Shared References & State ----
  var curInspId = 'canonical';
  var curSilhouette = false;
  var curOnion = 50;
  var curStyle = 'CL1';
  var curFrame = 'T1';
  var curTheme = getTheme();
  var xrayOn = false;
  var tourRunning = false;
  var tourTimer = null;
  var tourIdx = 0;
  var tdTabActive = mount.classList.contains('is-active');

  var inspRaster = document.getElementById('td-insp-raster');
  var onionRaster = document.getElementById('td-onion-raster');
  var inspSvgHost = document.getElementById('td-insp-svg-host');
  var onionSvgHost = document.getElementById('td-onion-svg-host');
  var onionSlider = document.getElementById('td-onion-slider');
  var onionVal = document.getElementById('td-onion-val');
  var silBtn = document.getElementById('td-sil-btn');
  var leafBtn = document.getElementById('td-leaf-btn');
  var inspBeatPill = document.getElementById('td-insp-beat');
  var inspBeatTxt = document.getElementById('td-insp-beat-txt');
  var stageSvg = document.getElementById('td-stage-svg');
  var stageOnion = document.getElementById('td-stage-onion');

  var tdWin = document.getElementById('td-app-window');
  var tdScroller = document.getElementById('td-window-scroller');
  var tdCardsEl = document.getElementById('td-tech-cards');
  var tdPerfPill = document.getElementById('td-perf-pill');
  var tdStatusLbl = document.getElementById('td-z-label');
  var tdStatusDot = document.getElementById('td-z-dot');
  var tdFrameLbl = document.getElementById('td-frame-label');
  var qrow0 = document.getElementById('td-qrow-0');
  var qrowPulse = document.getElementById('td-qrow-pulse');

  // ---- Unified Self-Terminating rAF Scheduler (0.0% idle CPU!) ----
  var rafId = null;
  var lastFrameTime = 0;
  var activeTasks = new Set();

  function updatePerfPill() {
    var count = rafId !== null ? activeTasks.size : 0;
    if (tdPerfPill) {
      tdPerfPill.textContent = count + ' active rAF · Pure 2D Rig · 0 live blur';
    }
  }
  function scheduleLoop() {
    if (rafId !== null || document.hidden || !tdTabActive || activeTasks.size === 0) {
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
    activeTasks.delete(task);
    if (activeTasks.size === 0 && rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    updatePerfPill();
  }
  function stopAllTasks(cancelOnly) {
    activeTasks.forEach(function (t) {
      if (t && typeof t.stop === 'function') t.stop(!!cancelOnly);
    });
    activeTasks.clear();
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    updatePerfPill();
  }
  function loopTick(now) {
    if (document.hidden || !tdTabActive) {
      stopAllTasks(true);
      return;
    }
    var dt = clampDt(now - lastFrameTime);
    lastFrameTime = now;
    var toRemove = [];
    activeTasks.forEach(function (task) {
      var alive = task.step(now, dt);
      if (!alive) toRemove.push(task);
    });
    for (var i = 0; i < toRemove.length; i++) activeTasks.delete(toRemove[i]);
    if (activeTasks.size > 0) {
      rafId = requestAnimationFrame(loopTick);
    } else {
      rafId = null;
    }
    updatePerfPill();
  }

  // =====================================================================
  // SECTION A — INSPECTOR LOGIC (11 Rigs, Onion-Skin, Silhouette, Leaf/Blink)
  // =====================================================================
  var inspTask = null;

  function renderInspectorSvg() {
    uidSeq += 1;
    var svgMarkup = SVG_API.render(curInspId, { theme: curTheme, silhouette: curSilhouette, uid: 'tdi' + uidSeq });
    inspSvgHost.innerHTML = svgMarkup;
    uidSeq += 1;
    onionSvgHost.innerHTML = SVG_API.render(curInspId, { theme: curTheme, silhouette: curSilhouette, uid: 'tdo' + uidSeq });
    onionSvgHost.style.opacity = (curOnion / 100).toFixed(2);
    stageSvg.classList.toggle('is-silhouette', curSilhouette);
    stageOnion.classList.toggle('is-silhouette', curSilhouette);
  }
  function selectInspector(id) {
    if (inspTask) { removeTask(inspTask); inspTask = null; }
    var meta = findMeta(id);
    curInspId = meta.id;
    var src = getRasterSrc(meta);
    inspRaster.src = src;
    inspRaster.alt = meta.name + ' real raster WebP';
    onionRaster.src = src;
    renderInspectorSvg();

    document.getElementById('td-raster-path').textContent = src.split('/').pop();
    document.getElementById('td-svg-style-lbl').textContent = (curSilhouette ? 'silhouette · ' : '') + meta.style + ' · 256x256';
    document.getElementById('td-insp-rig-info').textContent =
      (meta.style === 'inked' ? 'Hand-inked cocoa contour' : 'Lineless flat-cel clay') +
      ' · leaf pivot ' + (meta.id === 'E14' ? '142,63' : (meta.id === 'E11' ? '106,63' : '128,49'));
    document.getElementById('td-meta-id').textContent = meta.id;
    document.getElementById('td-meta-tier').textContent = meta.tier + ' · ' + meta.score.toFixed(2).replace(/\.00$/, '.0');
    document.getElementById('td-meta-style').textContent = meta.style;
    document.getElementById('td-meta-name').textContent = meta.name;
    document.getElementById('td-meta-note').textContent = meta.note;

    mount.querySelectorAll('[data-td-insp]').forEach(function (b) {
      var on = b.dataset.tdInsp === meta.id;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    setInspBeat('Idle · 0 active rAF', false);
  }
  function setInspBeat(txt, live) {
    inspBeatTxt.textContent = txt;
    inspBeatPill.classList.toggle('is-live', !!live);
  }

  function playInspectorLeafBlink() {
    if (inspTask) { removeTask(inspTask); inspTask = null; }
    var svgA = inspSvgHost.querySelector('svg');
    var svgB = onionSvgHost.querySelector('svg');
    if (!svgA) return;
    if (prefersReducedMotion()) {
      setInspBeat('Reduced motion: quiet settle', false);
      return;
    }
    var start = performance.now();
    var total = 680;
    inspTask = {
      step: function (now) {
        var el = now - start;
        var t = clamp(el / total, 0, 1);
        var a = 0, ty = 0, rot = 0, blink = 0, leafL = 0, leafR = 0, dewTy = 0;

        if (el < 120) {
          var p = easeBackIn(el / 120);
          a = -0.10 * p;
          ty = 6 * p;
          rot = -2.5 * p;
          applyPupilShift(svgA, curInspId, -2.0 * p, 0.8 * p);
          applyPupilShift(svgB, curInspId, -2.0 * p, 0.8 * p);
          setInspBeat('Anticipation (-10% crouch, eye lead 0ms)', true);
        } else if (el < 280) {
          var p2 = easeOutCubic((el - 120) / 160);
          a = lerp(-0.10, 0.08, p2);
          ty = lerp(6, -12, p2);
          rot = lerp(-2.5, 2.2, p2);
          blink = Math.sin(clamp((el - 135) / 120, 0, 1) * Math.PI);
          applyPupilShift(svgA, curInspId, lerp(-2.0, 1.4, p2), lerp(0.8, -0.6, p2));
          applyPupilShift(svgB, curInspId, lerp(-2.0, 1.4, p2), lerp(0.8, -0.6, p2));
          setInspBeat('Curved Blink (120ms arc) + Stretch', true);
        } else if (el < 520) {
          var p3 = easeOutBack((el - 280) / 240, 1.35);
          a = lerp(0.08, 0, p3);
          ty = lerp(-12, 0, p3);
          rot = lerp(2.2, 0.4, p3);
          applyPupilShift(svgA, curInspId, lerp(1.4, 0, p3), lerp(-0.6, 0, p3));
          applyPupilShift(svgB, curInspId, lerp(1.4, 0, p3), lerp(-0.6, 0, p3));
          setInspBeat('Leaf Follow-Through (+75ms L / +105ms R)', true);
        } else {
          var p4 = easeInOutSine((el - 520) / 160);
          rot = lerp(0.4, 0, p4);
          setInspBeat('Settling -> 0.0% Idle CPU', true);
        }

        // Delayed asymmetric leaf drag chain (+75ms left, +105ms right — zero twinning!)
        if (el >= 75) {
          var lt = (el - 75) / 480;
          leafL = lt < 1 ? Math.sin(lt * Math.PI * 2.2) * (1 - lt) * 14.5 : 0;
        }
        if (el >= 105) {
          var rt = (el - 105) / 480;
          leafR = rt < 1 ? Math.sin(rt * Math.PI * 2.0) * (1 - rt) * 9.5 : 0;
        }
        if (el >= 130) {
          var dtNorm = (el - 130) / 460;
          dewTy = dtNorm < 1 ? Math.sin(dtNorm * Math.PI * 2) * (1 - dtNorm) * 4.0 : 0;
        }

        var vs = volScale(a);
        [svgA, svgB].forEach(function (sv) {
          if (!sv) return;
          setRigElTransform(sv, '.fm-body-wrap', 'translateY(' + ty.toFixed(2) + 'px) rotate(' + rot.toFixed(2) + 'deg) scale(' + vs.sx.toFixed(4) + ',' + vs.sy.toFixed(4) + ')');
          applyLeafDrag(sv, leafL, -leafR, leafL * 0.25);
          if (blink > 0.01) applyBlink(sv, blink);
          else {
            setRigElTransform(sv, '.fm-eye-l', '');
            setRigElTransform(sv, '.fm-eye-r', '');
            setRigElTransform(sv, '.fm-pupil-l', '');
            setRigElTransform(sv, '.fm-pupil-r', '');
          }
          setRigElTransform(sv, '.fm-dew', 'translateY(' + dewTy.toFixed(2) + 'px)');
          if (curInspId === 'E19') {
            setRigElTransform(sv, '.fm-scarf-tail', 'rotate(' + (dewTy * 2.6).toFixed(2) + 'deg)');
          }
        });

        if (t >= 1) {
          resetRigInline(svgA);
          resetRigInline(svgB);
          inspTask = null;
          setInspBeat('Settled · 0 active rAF', false);
          return false;
        }
        return true;
      },
      stop: function () {
        resetRigInline(svgA);
        resetRigInline(svgB);
        inspTask = null;
        setInspBeat('Idle · 0 active rAF', false);
      }
    };
    addTask(inspTask);
  }

  mount.querySelectorAll('[data-td-insp]').forEach(function (b) {
    b.addEventListener('click', function () { selectInspector(b.dataset.tdInsp); });
  });
  silBtn.addEventListener('click', function () {
    curSilhouette = !curSilhouette;
    silBtn.classList.toggle('is-active', curSilhouette);
    silBtn.setAttribute('aria-pressed', curSilhouette ? 'true' : 'false');
    silBtn.textContent = 'Black Silhouette Test: ' + (curSilhouette ? 'On' : 'Off');
    renderInspectorSvg();
    var meta = findMeta(curInspId);
    document.getElementById('td-svg-style-lbl').textContent = (curSilhouette ? 'silhouette · ' : '') + meta.style + ' · 256x256';
  });
  leafBtn.addEventListener('click', playInspectorLeafBlink);
  onionSlider.addEventListener('input', function () {
    curOnion = Number(onionSlider.value);
    onionVal.textContent = curOnion + '%';
    onionSvgHost.style.opacity = (curOnion / 100).toFixed(2);
  });

  // =====================================================================
  // SECTION B — 8 PURE-2D STYLES (CL1-MX2) + SHARED CLICK-DROP PORTAL
  // =====================================================================
  var controllers = [];
  var activeDropTask = null;

  function buildVignetteSvg(techKey, theme) {
    var dark = theme === 'dark';
    if (techKey === 'pomodoro') {
      var winBg = dark ? '#2A221A' : '#FFF6E2';
      var frame = dark ? '#6B5233' : '#DFCAA5';
      var beam = dark ? '#D6B26E' : '#F6DFAA';
      return '<svg class="td-mx2-vig" viewBox="0 0 212 52" aria-hidden="true">' +
        '<path d="M8,52 L8,18 C8,8 16,4 28,4 L184,4 C196,4 204,8 204,18 L204,52 Z" fill="' + winBg + '" stroke="' + frame + '" stroke-width="1.2"/>' +
        '<polygon points="36,4 68,4 114,52 72,52" fill="' + beam + '" opacity="' + (dark ? '0.16' : '0.32') + '"/>' +
        '<polygon points="88,4 106,4 148,52 126,52" fill="' + beam + '" opacity="' + (dark ? '0.12' : '0.24') + '"/>' +
        '<path class="mx2-p" d="M0,0 C3,-4 8,-4 10,0 C8,4 3,4 0,0 Z" fill="#9EC36E" opacity="0"/>' +
        '<path class="mx2-p" d="M0,0 C3,-3 7,-3 9,0 C7,3 3,3 0,0 Z" fill="#E8C57B" opacity="0"/>' +
        '<path class="mx2-p" d="M0,0 C2,-3 6,-3 8,0 C6,3 2,3 0,0 Z" fill="#F38967" opacity="0"/>' +
      '</svg>';
    }
    if (techKey === '52_17') {
      var sky = dark ? '#1E1813' : '#F9EFD9';
      var hill1 = dark ? '#2E251B' : '#EADBC2';
      var hill2 = dark ? '#3B2E20' : '#E0C9A4';
      var sun = dark ? '#F3D68E' : '#F4DCA0';
      return '<svg class="td-mx2-vig" viewBox="0 0 212 52" aria-hidden="true">' +
        '<rect x="6" y="6" width="200" height="46" rx="10" fill="' + sky + '"/>' +
        '<circle cx="52" cy="24" r="9" fill="' + sun + '" opacity="' + (dark ? '0.65' : '0.92') + '"/>' +
        '<path class="mx2-h1" d="M6,52 L6,34 Q60,18 118,32 T206,28 L206,52 Z" fill="' + hill1 + '"/>' +
        '<path class="mx2-h2" d="M6,52 L6,40 Q82,26 154,39 T206,36 L206,52 Z" fill="' + hill2 + '"/>' +
        '<ellipse class="mx2-p" rx="3.4" ry="1.8" fill="#E04F2E" opacity="0"/>' +
        '<ellipse class="mx2-p" rx="2.8" ry="1.6" fill="#F38967" opacity="0"/>' +
        '<ellipse class="mx2-p" rx="3.0" ry="1.5" fill="#E8C57B" opacity="0"/>' +
        '<ellipse class="mx2-p" rx="2.4" ry="1.4" fill="#F5D694" opacity="0"/>' +
      '</svg>';
    }
    var dusk = dark ? '#1E1712' : '#F2E2C4';
    var lCore = dark ? '#EC633E' : '#F3C26E';
    var lRim = dark ? '#F3D68E' : '#D9793E';
    return '<svg class="td-mx2-vig" viewBox="0 0 218 52" aria-hidden="true">' +
      '<rect x="6" y="6" width="206" height="46" rx="10" fill="' + dusk + '"/>' +
      '<g class="mx2-lantern" style="transform-origin:46px 6px">' +
        '<line x1="46" y1="6" x2="46" y2="16" stroke="' + lRim + '" stroke-width="1.2"/>' +
        '<ellipse cx="46" cy="26" rx="8.5" ry="10" fill="' + lCore + '" opacity="' + (dark ? '0.92' : '0.88') + '"/>' +
        '<ellipse cx="46" cy="26" rx="4.5" ry="7" fill="#FFFAE0" opacity="' + (dark ? '0.52' : '0.42') + '"/>' +
        '<rect x="41" y="15" width="10" height="2.4" rx="1" fill="' + lRim + '"/>' +
        '<rect x="41" y="35" width="10" height="2.4" rx="1" fill="' + lRim + '"/>' +
      '</g>' +
      '<circle class="mx2-p" r="2.2" fill="#F7E29C" opacity="0"/>' +
      '<circle class="mx2-p" r="1.7" fill="#FFFAE0" opacity="0"/>' +
    '</svg>';
  }

  function buildConfettiSvg(theme) {
    var cols = theme === 'dark' ? DARK_CONFETTI_COLORS : CONFETTI_COLORS;
    var parts = '';
    for (var i = 0; i < 12; i++) {
      var col = cols[i % cols.length];
      parts += '<rect class="td-cf" x="-3" y="-1.5" width="6" height="3" rx="1.2" fill="' + col + '" opacity="0"/>';
    }
    return '<svg class="td-mx1-fx" viewBox="0 0 220 120" aria-hidden="true">' + parts + '</svg>';
  }

  function getXrayList(styleId, techKey) {
    var st = STYLES[styleId];
    if (st.xrayByTech && st.xrayByTech[techKey]) return st.xrayByTech[techKey];
    return st.xray;
  }

  function renderCards() {
    stopAllTasks(true);
    controllers = [];
    var st = STYLES[curStyle];
    var fMeta = FRAME_META[curFrame] || FRAME_META.T1;
    var html = TECHS.map(function (tk) {
      var slotIds = st.slots[tk.key] || ['E16'];
      var isInked = slotIds.indexOf('v2_089') !== -1 || slotIds.indexOf('v2_095') !== -1;
      var slotsHtml = slotIds.map(function (id, idx) {
        return '<span class="td-fm-slot" data-slot-id="' + id + '" style="opacity:' + (idx === 0 ? '1' : '0') + '">' +
          getCachedSvg(id, curTheme, 'card_' + tk.key + '_' + idx) +
          '</span>';
      }).join('');
      var pipHtml = curStyle === 'MN1'
        ? '<svg class="td-mn1-pip" viewBox="0 0 20 20" aria-hidden="true">' +
            '<path d="M9.6,8.2 C7.2,6.2 4.6,5.8 3.6,7.0 C4.5,8.8 6.8,9.8 9.2,9.2 Z" fill="#9EC36E"/>' +
            '<path d="M10.4,8.2 C12.8,6.2 15.4,5.8 16.4,7.0 C15.5,8.8 13.2,9.8 10.8,9.2 Z" fill="#9EC36E"/>' +
            '<circle cx="10" cy="12.5" r="5" fill="#D74B26"/>' +
          '</svg>'
        : '';
      var arcCol = curTheme === 'dark' ? '#D6B26E' : '#C8AD7F';
      var cl2Arc = '<svg class="td-cl2-arc" viewBox="0 0 68 62" aria-hidden="true">' +
        '<path class="td-cl2-path" pathLength="1" d="M8,46 C8,14 60,14 60,46" fill="none" stroke="' + arcCol + '" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="1" stroke-dashoffset="1" opacity="0"/>' +
        '</svg>';
      var mn2Loa = '<svg class="td-mn2-loa" viewBox="0 0 64 64" aria-hidden="true">' +
        '<path d="M36,56 C24,42 20,24 30,10" fill="none" stroke="' + arcCol + '" stroke-width="1.5" stroke-dasharray="3 3" stroke-linecap="round"/>' +
        '<circle cx="30" cy="10" r="2.2" fill="' + arcCol + '"/>' +
        '</svg>';
      return '' +
        '<button type="button" class="td-wrap' + (isInked ? ' is-inked-actor' : '') + '" data-tech="' + tk.key + '" aria-label="' + tk.title + ' — hover to animate, click to drop into UP NEXT #1">' +
          '<span class="td-card-stage">' +
            '<span class="td-xray-pill"><i></i><span class="td-xray-txt">' + escHtml(getXrayList(curStyle, tk.key)[0].label) + '</span></span>' +
            '<span class="td-mx2-vig-wrap">' + buildVignetteSvg(tk.key, curTheme) + '</span>' +
            buildConfettiSvg(curTheme) +
            cl2Arc +
            mn2Loa +
            '<span class="td-contact-shadow" aria-hidden="true"></span>' +
            pipHtml +
            '<span class="td-actor" aria-hidden="true"><span class="td-actor-halo"></span>' + slotsHtml + '</span>' +
            '<span class="td-card">' +
              '<span class="td-rim-accent" aria-hidden="true"></span>' +
              '<span class="td-ticks" aria-hidden="true"><i></i><i></i><i></i></span>' +
              '<span class="td-card-content">' +
                '<span class="td-pip" aria-hidden="true"></span>' +
                '<span class="td-pipe" aria-hidden="true"></span>' +
                '<span class="td-title">' + tk.title + '</span>' +
                '<span class="td-sub">' + fMeta.subs[tk.key] + '</span>' +
              '</span>' +
            '</span>' +
          '</span>' +
        '</button>';
    }).join('');
    tdCardsEl.innerHTML = html;

    tdCardsEl.querySelectorAll('.td-wrap').forEach(function (btn, idx) {
      var ctrl = createCardController(btn, btn.dataset.tech);
      controllers.push(ctrl);
      ctrl.setRest();
      if (xrayOn && idx === 0) btn.classList.add('is-xray-active');
    });
  }

  function createCardController(btn, techKey) {
    var actor = btn.querySelector('.td-actor');
    var card = btn.querySelector('.td-card');
    var shadow = btn.querySelector('.td-contact-shadow');
    var rim = btn.querySelector('.td-rim-accent');
    var mn1Pip = btn.querySelector('.td-mn1-pip');
    var cl2Path = btn.querySelector('.td-cl2-path');
    var vigSvg = btn.querySelector('.td-mx2-vig');
    var xrayTxt = btn.querySelector('.td-xray-txt');
    var slotEls = Array.prototype.slice.call(btn.querySelectorAll('.td-fm-slot'));
    var confettiEls = Array.prototype.slice.call(btn.querySelectorAll('.td-cf'));
    var task = null;

    function showSlot(idx) {
      slotEls.forEach(function (el, i) {
        el.style.opacity = i === idx ? '1' : '0';
      });
    }
    function setXrayAt(t) {
      var list = getXrayList(curStyle, techKey);
      var chosen = list[0].label;
      for (var i = 0; i < list.length; i++) {
        if (t >= list[i].t) chosen = list[i].label;
      }
      if (xrayTxt) xrayTxt.textContent = chosen;
    }
    function setShadow(tx, sx, op) {
      if (!shadow) return;
      shadow.style.transform = 'translate3d(' + tx.toFixed(1) + 'px, 0, 0) scaleX(' + sx.toFixed(3) + ')';
      shadow.style.opacity = op.toFixed(3);
    }
    function setRest() {
      btn.classList.remove('is-hovered');
      card.style.transform = '';
      if (rim) rim.style.opacity = '0';
      if (cl2Path) { cl2Path.style.strokeDashoffset = '1'; cl2Path.style.opacity = '0'; }
      if (vigSvg) { vigSvg.style.opacity = '0'; vigSvg.style.transform = 'translateY(14px)'; }
      confettiEls.forEach(function (c) { c.style.opacity = '0'; });
      slotEls.forEach(function (s, i) {
        s.style.opacity = i === 0 ? '1' : '0';
        var sv = s.querySelector('svg');
        if (sv) resetRigInline(sv);
      });
      actor.classList.remove('is-behind');
      if (curStyle === 'MN1' && mn1Pip) {
        mn1Pip.style.opacity = '1';
        mn1Pip.style.transform = 'translateY(0px) scale(1,1)';
        actor.style.opacity = '0';
        actor.style.transform = 'translate3d(0px, 12px, 0px) scale(0.24, 0.24)';
        setShadow(0, 0.55, 0.14);
      } else {
        actor.style.opacity = '1';
        actor.style.transform = 'translate3d(0px, 2px, 0px) scale(1, 1)';
        setShadow(0, 1.0, 0.22);
      }
      setXrayAt(0);
    }

    function markXrayOwner() {
      tdCardsEl.querySelectorAll('.td-wrap').forEach(function (el) { el.classList.remove('is-xray-active'); });
      btn.classList.add('is-xray-active');
    }

    function runBeat(freezeNorm) {
      if (task) { removeTask(task); task = null; }
      markXrayOwner();
      btn.classList.add('is-hovered');
      var st = STYLES[curStyle];
      var dur = st.durs[techKey] || 480;
      var style = curStyle;

      if (prefersReducedMotion() && typeof freezeNorm !== 'number') {
        showSlot(slotEls.length > 1 ? slotEls.length - 1 : 0);
        if (mn1Pip) mn1Pip.style.opacity = '0';
        actor.style.opacity = '1';
        actor.style.transform = 'translate3d(0px, -6px, 0px) scale(1,1)';
        if (vigSvg) { vigSvg.style.opacity = '1'; vigSvg.style.transform = 'translateY(0px)'; }
        setXrayAt(0.75);
        return;
      }

      var start = performance.now();
      var scarfSpring = { x: 0, v: 0 };
      var lanternSpring = { x: 0, v: 26 };
      var cfState = confettiEls.map(function (_, i) {
        var ang = (-Math.PI * 0.85) + (i / Math.max(1, confettiEls.length - 1)) * (Math.PI * 0.72);
        var spd = 76 + (i % 4) * 28;
        return { x: 175, y: 78, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 36, rot: i * 32, vr: (i % 2 === 0 ? 1 : -1) * (160 + (i % 3) * 70), life: 0 };
      });
      var cfFired = false;
      var cfStart = 0;

      function renderFrame(el, dt) {
        var t = clamp(el / dur, 0, 1);
        setXrayAt(t);
        var sv0 = slotEls[0] ? slotEls[0].querySelector('svg') : null;
        var sv1 = slotEls[1] ? slotEls[1].querySelector('svg') : null;
        var sv2 = slotEls[2] ? slotEls[2].querySelector('svg') : null;

        if (style === 'CL1') {
          var a = 0, ty = 2, rot = 0, bl = 0;
          if (t < 0.20) {
            var p = easeInOutSine(t / 0.20);
            a = -0.03 * p; ty = lerp(2, 3, p); rot = -1.5 * p;
            applyPupilShift(sv0, 'E16', -1.5 * p, -0.5 * p);
          } else if (t < 0.50) {
            var p2 = easeInOutSine((t - 0.20) / 0.30);
            a = lerp(-0.03, 0.04, p2); ty = lerp(3, -4, p2); rot = lerp(-1.5, -2.5, p2);
            bl = t > 0.38 ? Math.sin(clamp((t - 0.38) / 0.14, 0, 1) * Math.PI) : 0;
            applyPupilShift(sv0, 'E16', lerp(-1.5, 1.2, p2), -0.6);
          } else if (t < 0.70) {
            var p3 = easeInOutSine((t - 0.50) / 0.20);
            a = lerp(0.04, -0.02, p3); ty = lerp(-4, -1, p3); rot = lerp(-2.5, 3.5, p3);
            showSlot(1);
          } else {
            var p4 = easeInOutSine((t - 0.70) / 0.30);
            a = lerp(-0.02, 0, p4); ty = lerp(-1, -1.5, p4); rot = lerp(3.5, 0.8, p4);
            showSlot(1);
          }
          var vs = volScale(a);
          actor.style.transform = 'translate3d(0px, ' + ty.toFixed(2) + 'px, 0px) rotate(' + rot.toFixed(2) + 'deg) scale(' + vs.sx.toFixed(4) + ',' + vs.sy.toFixed(4) + ')';
          if (bl > 0.01) applyBlink(sv0, bl);
          var ldL = el >= 75 ? Math.sin(clamp((el - 75) / dur, 0, 1) * Math.PI) * 5.2 : 0;
          var ldR = el >= 105 ? Math.sin(clamp((el - 105) / dur, 0, 1) * Math.PI) * 2.9 : 0;
          applyLeafDrag(t < 0.50 ? sv0 : sv1, ldL, -ldR);
          setRigElTransform(sv0, '.fm-dew', 'translateY(' + (t * 2.8).toFixed(2) + 'px)');
          if (rim) rim.style.opacity = (t < 0.7 ? t * 0.9 : lerp(0.65, 0.35, (t - 0.7) / 0.3)).toFixed(2);
          setShadow(rot * 0.4, 1 - Math.abs(ty) * 0.02, lerp(0.22, 0.16, t));
          return t < 1;
        }

        if (style === 'CL2') {
          var a2 = 0, ty2 = 2, rot2 = 0, dip = 0;
          if (t < 0.22) {
            var q1 = easeOutCubic(t / 0.22);
            a2 = 0.04 * q1; ty2 = lerp(2, -12, q1); rot2 = -2 * q1;
            showSlot(0);
          } else if (t < 0.42) {
            var q2 = easeInCubic((t - 0.22) / 0.20);
            a2 = lerp(0.04, 0.025, q2); ty2 = lerp(-12, -4, q2); rot2 = lerp(-2, 0, q2);
            showSlot(0);
          } else if (t < 0.66) {
            // HIT-STOP stamp hold
            a2 = -0.05; ty2 = 1; rot2 = 0; dip = 1.0;
            showSlot(1);
          } else {
            var q3 = easeOutCubic((t - 0.66) / 0.34);
            a2 = lerp(-0.05, 0, q3); ty2 = lerp(1, -1, q3); rot2 = lerp(2.2, 0.8, q3);
            showSlot(1);
          }
          var vs2 = volScale(a2);
          actor.style.transform = 'translate3d(0px, ' + ty2.toFixed(2) + 'px, 0px) rotate(' + rot2.toFixed(2) + 'deg) scale(' + vs2.sx.toFixed(4) + ',' + vs2.sy.toFixed(4) + ')';
          card.style.transform = dip > 0 ? 'translateY(' + dip + 'px)' : '';
          if (cl2Path) {
            var ap = clamp((t - 0.50) / 0.40, 0, 1);
            cl2Path.style.opacity = ap > 0 ? (t > 0.88 ? lerp(0.82, 0.42, (t - 0.88) / 0.12) : 0.82).toFixed(2) : '0';
            cl2Path.style.strokeDashoffset = (1 - easeOutCubic(ap)).toFixed(3);
          }
          var lL = el >= 75 && t > 0.5 ? Math.sin(clamp((t - 0.5) / 0.5, 0, 1) * Math.PI) * 5.0 : 0;
          var lR = el >= 105 && t > 0.5 ? Math.sin(clamp((t - 0.54) / 0.46, 0, 1) * Math.PI) * 3.1 : 0;
          applyLeafDrag(sv1, lL, -lR);
          if (rim) rim.style.opacity = t > 0.5 ? '0.58' : '0';
          setShadow(0, lerp(1.0, 1.08, dip), lerp(0.14, 0.24, dip));
          return t < 1;
        }

        if (style === 'MN1') {
          var a3 = 0, ty3 = 12, sc3 = 0.24;
          if (t < 0.19) {
            var m1 = easeBackIn(t / 0.19);
            a3 = -0.10 * m1;
            if (mn1Pip) { mn1Pip.style.opacity = '1'; mn1Pip.style.transform = 'translateY(' + (2.5 * m1).toFixed(1) + 'px) scale(' + (1 / (1 + a3)).toFixed(3) + ',' + (1 + a3).toFixed(3) + ')'; }
            actor.style.opacity = '0';
          } else {
            var m2 = easeOutCubic((t - 0.19) / 0.46);
            if (mn1Pip) mn1Pip.style.opacity = (1 - clamp((t - 0.19) / 0.18, 0, 1)).toFixed(2);
            sc3 = lerp(0.24, 1.0, m2);
            ty3 = lerp(8, -12, m2);
            a3 = t < 0.62 ? lerp(0.08, 0.02, m2) : lerp(-0.015, 0, (t - 0.62) / 0.38);
            actor.style.opacity = '1';
            var id3 = slotEls[0].dataset.slotId;
            applyPupilShift(sv0, id3, -1.6, -0.6);
            applyLeafDrag(sv0, el >= 75 ? Math.sin(clamp((t - 0.25) / 0.7, 0, 1) * Math.PI) * 7.0 : 0, el >= 105 ? -Math.sin(clamp((t - 0.3) / 0.65, 0, 1) * Math.PI) * 4.0 : 0);
          }
          var vs3 = volScale(a3);
          actor.style.transform = 'translate3d(0px, ' + ty3.toFixed(2) + 'px, 0px) scale(' + (sc3 * vs3.sx).toFixed(4) + ',' + (sc3 * vs3.sy).toFixed(4) + ')';
          setShadow(0, lerp(0.55, 0.95, sc3), lerp(0.14, 0.20, sc3));
          return t < 1;
        }

        if (style === 'MN2') {
          var peakRot = techKey === 'pomodoro' ? -8.5 : (techKey === 'ultradian' ? 6.5 : 3.0);
          var endRot = techKey === 'pomodoro' ? -2.5 : (techKey === 'ultradian' ? 2.5 : 1.2);
          var a4 = 0, rot4 = 0, bl4 = 0;
          if (t < 0.20) {
            var n1 = easeBackIn(t / 0.20);
            rot4 = (techKey === 'pomodoro' ? 2.5 : -1.8) * n1;
            a4 = -0.04 * n1;
            applyPupilShift(sv0, slotEls[0].dataset.slotId, -2.2 * n1, 0);
          } else if (t < 0.60) {
            var n2 = easeOutCubic((t - 0.20) / 0.40);
            rot4 = lerp(techKey === 'pomodoro' ? 2.5 : -1.8, peakRot, n2);
            a4 = techKey === '52_17' ? lerp(0, 0.09, n2) : lerp(-0.04, -0.02, n2);
            bl4 = t > 0.34 && t < 0.50 ? Math.sin(((t - 0.34) / 0.16) * Math.PI) : 0;
          } else {
            var n3 = easeOutCubic((t - 0.60) / 0.40);
            rot4 = lerp(peakRot, endRot, n3);
            a4 = lerp(techKey === '52_17' ? 0.09 : -0.02, 0, n3);
          }
          var vs4 = volScale(a4);
          actor.style.transform = 'translate3d(0px, 0px, 0px) rotate(' + rot4.toFixed(2) + 'deg) scale(' + vs4.sx.toFixed(4) + ',' + vs4.sy.toFixed(4) + ')';
          if (bl4 > 0.01) applyBlink(sv0, bl4);
          applyLeafDrag(sv0, el >= 75 ? -10 * Math.sin(clamp(t, 0, 1) * Math.PI) : 0, el >= 105 ? -5.5 * Math.sin(clamp(t - 0.08, 0, 1) * Math.PI) : 0);
          setShadow(-rot4 * 0.7, 1 - Math.abs(rot4) * 0.02, lerp(0.22, 0.14, Math.abs(rot4) / 8.5));
          return t < 1;
        }

        if (style === 'CR1') {
          var a5 = 0, tx5 = 0, ty5 = 2, smOp = 0, dip5 = 0;
          if (t < 0.21) {
            var c1 = easeBackIn(t / 0.21);
            a5 = -0.18 * c1; ty5 = lerp(2, 11, c1); tx5 = 2 * c1;
            showSlot(0);
          } else if (t < 0.48) {
            var c2 = easeOutCubic((t - 0.21) / 0.27);
            a5 = lerp(-0.18, 0.20, Math.sin(c2 * Math.PI));
            tx5 = lerp(2, -22, c2);
            ty5 = lerp(11, -24, Math.sin(c2 * Math.PI));
            smOp = (t >= 0.31 && t <= 0.43) ? 0.92 : 0;
            showSlot(0);
          } else if (t < 0.64) {
            // HIT-STOP squash
            a5 = -0.16; tx5 = -22; ty5 = 2; dip5 = 1.2;
            showSlot(1);
            if (techKey === '52_17' && sv1) {
              var slideP = clamp((t - 0.48) / 0.16, 0, 1);
              applyPupilShift(sv1, 'E12', lerp(-6, 0, slideP), 0);
            }
          } else if (t < 0.80) {
            var c3 = easeOutBack((t - 0.64) / 0.16, 1.45);
            a5 = lerp(-0.16, 0.10, c3); tx5 = -22; ty5 = lerp(2, -8, Math.sin(clamp((t - 0.64) / 0.16, 0, 1) * Math.PI));
            showSlot(2);
          } else {
            var c4 = easeOutCubic((t - 0.80) / 0.20);
            a5 = lerp(0.10, 0, c4); tx5 = -22; ty5 = lerp(-4, -1, c4);
            showSlot(2);
          }
          var vs5 = volScale(a5);
          actor.style.transform = 'translate3d(' + tx5.toFixed(1) + 'px,' + ty5.toFixed(1) + 'px,0px) scale(' + vs5.sx.toFixed(4) + ',' + vs5.sy.toFixed(4) + ')';
          card.style.transform = dip5 > 0 ? 'translateY(' + dip5 + 'px)' : '';
          injectSmear(sv0, smOp, -18);
          var activeSv = t < 0.48 ? sv0 : (t < 0.64 ? sv1 : sv2);
          applyLeafDrag(activeSv, el >= 75 ? Math.sin(clamp(t * 2, 0, 1) * Math.PI) * 14 : 0, el >= 105 ? -Math.sin(clamp((t - 0.06) * 2, 0, 1) * Math.PI) * 9 : 0);
          setShadow(tx5, 1 + a5 * 0.8, ty5 < -4 ? 0.11 : 0.24);
          return t < 1;
        }

        if (style === 'CR2') {
          var a6 = 0, ty6 = 2, rot6 = 0;
          if (techKey === 'pomodoro') {
            a6 = t < 0.24 ? -0.08 * easeOutCubic(t / 0.24) : (t < 0.56 ? lerp(-0.08, 0.06, (t - 0.24) / 0.32) : lerp(0.06, 0, (t - 0.56) / 0.44));
            var scrib = t > 0.30 && t < 0.88 ? Math.sin((t - 0.30) * Math.PI * 6) * 5.0 : 0;
            var pen = sv0 ? sv0.querySelector('.fm-prop g[transform^="rotate(-34"]') : null;
            if (pen) pen.style.transform = 'rotate(' + (-34 + scrib).toFixed(1) + 'deg)';
            rot6 = t > 0.24 ? 3.2 * Math.sin(t * Math.PI) : 0;
          } else if (techKey === '52_17') {
            a6 = t < 0.22 ? -0.12 * easeOutCubic(t / 0.22) : (t < 0.52 ? lerp(-0.12, 0.10, (t - 0.22) / 0.30) : lerp(0.10, 0, (t - 0.52) / 0.48));
            ty6 = t > 0.22 && t < 0.72 ? -14 * Math.sin(((t - 0.22) / 0.50) * Math.PI) : 0;
            var wind = t < 0.58 ? 16 : 0;
            stepSpring(scarfSpring, wind, dt, 16, 0.42);
            setRigElTransform(sv0, '.fm-scarf-tail', 'rotate(' + (-scarfSpring.x).toFixed(2) + 'deg)');
            rot6 = -3.0 * Math.sin(t * Math.PI);
          } else {
            a6 = -0.04 * Math.sin(t * Math.PI);
            rot6 = 1.8 * Math.sin(t * Math.PI * 2);
            if (sv0) {
              var wisps = sv0.querySelectorAll('.fm-steam path');
              for (var w = 0; w < wisps.length; w++) {
                var wt = clamp((t - w * 0.12) / 0.76, 0, 1);
                var wop = Math.sin(wt * Math.PI) * 0.78;
                wisps[w].style.transform = 'translate(' + (Math.sin(wt * Math.PI * 2 + w) * 3.0).toFixed(1) + 'px,' + (-16 * wt).toFixed(1) + 'px)';
                wisps[w].style.opacity = wop.toFixed(2);
              }
            }
          }
          var vs6 = volScale(a6);
          actor.style.transform = 'translate3d(0px,' + ty6.toFixed(1) + 'px,0px) rotate(' + rot6.toFixed(2) + 'deg) scale(' + vs6.sx.toFixed(4) + ',' + vs6.sy.toFixed(4) + ')';
          applyLeafDrag(sv0, Math.sin(t * Math.PI * 2) * 5.5, -Math.sin(clamp(t - 0.08, 0, 1) * Math.PI * 2) * 3.8);
          setShadow(0, ty6 < -3 ? 0.72 : 1.0, ty6 < -3 ? 0.12 : 0.22);
          return t < 1 || (techKey === '52_17' && el < dur + 260);
        }

        if (style === 'MX1') {
          var a7 = 0, ty7 = 2, sm7 = 0, dip7 = 0;
          if (t < 0.22) {
            var x1 = easeBackIn(t / 0.22);
            a7 = -0.18 * x1; ty7 = lerp(2, 10, x1);
            showSlot(0);
          } else if (t < 0.42) {
            var x2 = easeOutCubic((t - 0.22) / 0.20);
            a7 = lerp(-0.18, 0.24, x2); ty7 = lerp(10, -28, x2);
            sm7 = (t > 0.28 && t < 0.39) ? 0.92 : 0;
            showSlot(0);
          } else if (t < 0.54) {
            var x3 = (t - 0.42) / 0.12;
            a7 = lerp(0.24, 0.08, x3); ty7 = lerp(-28, -38, Math.sin(x3 * Math.PI * 0.5));
            showSlot(1);
            if (!cfFired) { cfFired = true; cfStart = el; }
          } else if (t < 0.78) {
            var x4 = clamp((t - 0.54) / 0.10, 0, 1);
            a7 = t < 0.64 ? lerp(0.08, -0.18, easeInCubic(x4)) : -0.18;
            ty7 = t < 0.64 ? lerp(-38, 2, easeInCubic(x4)) : 2;
            dip7 = t >= 0.64 ? 1.5 : 0;
            showSlot(2);
          } else {
            var x5 = (t - 0.78) / 0.22;
            a7 = Math.sin(x5 * Math.PI) * 0.12;
            ty7 = lerp(2, -9 * Math.sin(x5 * Math.PI) - 1, x5);
            showSlot(2);
          }
          var vs7 = volScale(a7);
          actor.style.transform = 'translate3d(0px,' + ty7.toFixed(1) + 'px,0px) scale(' + vs7.sx.toFixed(4) + ',' + vs7.sy.toFixed(4) + ')';
          card.style.transform = dip7 > 0 ? 'translateY(' + dip7 + 'px)' : '';
          injectSmear(sv0, sm7, -86);
          applyLeafDrag(t < 0.42 ? sv0 : (t < 0.54 ? sv1 : sv2), Math.sin(t * Math.PI * 2) * 15, -Math.sin(clamp(t - 0.08, 0, 1) * Math.PI * 2) * 10);
          setShadow(0, clamp(1 + ty7 * 0.012, 0.48, 1.15), ty7 < -10 ? 0.08 : 0.24);

          var cfAlive = false;
          if (cfFired) {
            var cAge = (el - cfStart) / 1000;
            cfAlive = cAge < 0.72;
            for (var ci = 0; ci < cfState.length; ci++) {
              var p = cfState[ci];
              if (typeof freezeNorm === 'number') {
                var fx = p.x + p.vx * 0.24;
                var fy = p.y + p.vy * 0.24 + 0.5 * 360 * 0.24 * 0.24;
                confettiEls[ci].style.transform = 'translate3d(' + fx.toFixed(1) + 'px,' + fy.toFixed(1) + 'px,0) rotate(' + (p.rot + p.vr * 0.24).toFixed(1) + 'deg)';
                confettiEls[ci].style.opacity = '0.95';
              } else {
                p.vy += 420 * dt;
                p.x += p.vx * dt;
                p.y += p.vy * dt;
                p.rot += p.vr * dt;
                var cop = clamp(1 - cAge / 0.72, 0, 1);
                confettiEls[ci].style.transform = 'translate3d(' + p.x.toFixed(1) + 'px,' + p.y.toFixed(1) + 'px,0) rotate(' + p.rot.toFixed(1) + 'deg)';
                confettiEls[ci].style.opacity = cop.toFixed(2);
              }
            }
          }
          return t < 1 || cfAlive;
        }

        // MX2 — Living 2D Storybook Vignette
        var vReveal = easeOutCubic(clamp(t / 0.26, 0, 1));
        if (vigSvg) {
          vigSvg.style.opacity = vReveal.toFixed(2);
          vigSvg.style.transform = 'translateY(' + lerp(16, 0, vReveal).toFixed(1) + 'px)';
          var ps = vigSvg.querySelectorAll('.mx2-p');
          for (var pi = 0; pi < ps.length; pi++) {
            var pt = clamp((t - pi * 0.14) / 0.86, 0, 1);
            var px = techKey === '52_17' ? lerp(196, 18, pt) : (techKey === 'pomodoro' ? lerp(42 + pi * 34, 152 + pi * 20, pt) : (52 + pi * 68 + Math.sin(pt * Math.PI * 2) * 8));
            var py = techKey === 'ultradian' ? lerp(44, 10, pt) : (10 + pi * 10 + Math.sin(pt * Math.PI * 2 + pi) * 5);
            ps[pi].style.transform = 'translate3d(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px,0)';
            ps[pi].style.opacity = (Math.sin(pt * Math.PI) * 0.86).toFixed(2);
          }
          var lantern = vigSvg.querySelector('.mx2-lantern');
          if (lantern) {
            stepSpring(lanternSpring, 0, dt, 8, 0.72);
            lantern.style.transform = 'rotate(' + lanternSpring.x.toFixed(2) + 'deg)';
          }
        }
        var a8 = techKey === 'ultradian' ? -0.04 * Math.sin(t * Math.PI) : (t < 0.24 ? -0.10 * easeOutCubic(t / 0.24) : lerp(0.08, 0, (t - 0.24) / 0.76));
        var ty8 = techKey === 'ultradian' ? -4 * vReveal : lerp(2, -10, vReveal);
        var rot8 = techKey === '52_17' ? -5.0 * vReveal : (techKey === 'ultradian' ? 1.8 * Math.sin(t * Math.PI * 2) : 0);
        var vs8 = volScale(a8);
        actor.style.transform = 'translate3d(0px,' + ty8.toFixed(1) + 'px,0px) rotate(' + rot8.toFixed(2) + 'deg) scale(' + vs8.sx.toFixed(4) + ',' + vs8.sy.toFixed(4) + ')';
        if (techKey === '52_17') {
          stepSpring(scarfSpring, t < 0.7 ? 15 : 0, dt, 15, 0.44);
          setRigElTransform(sv0, '.fm-scarf-tail', 'rotate(' + (-scarfSpring.x).toFixed(2) + 'deg)');
        }
        if (techKey === 'ultradian' && sv0) {
          var stPaths = sv0.querySelectorAll('.fm-steam path');
          for (var sp = 0; sp < stPaths.length; sp++) {
            var stT = clamp((t - sp * 0.1) / 0.8, 0, 1);
            stPaths[sp].style.transform = 'translate(' + (Math.sin(stT * Math.PI * 2) * 2.5).toFixed(1) + 'px,' + (-14 * stT).toFixed(1) + 'px)';
            stPaths[sp].style.opacity = (Math.sin(stT * Math.PI) * 0.72).toFixed(2);
          }
        }
        applyLeafDrag(sv0, Math.sin(t * Math.PI * 2) * 5.0, -Math.sin(clamp(t - 0.08, 0, 1) * Math.PI * 2) * 3.4);
        setShadow(0, 0.90, 0.16);
        return t < 1;
      }

      if (typeof freezeNorm === 'number') {
        renderFrame(freezeNorm * dur, 0.016);
        return;
      }

      task = {
        step: function (now, dt) {
          var el = now - start;
          var keep = renderFrame(el, dt);
          if (!keep) {
            card.style.transform = '';
            confettiEls.forEach(function (c) { c.style.opacity = '0'; });
            task = null;
            return false;
          }
          return true;
        },
        stop: function (hard) {
          card.style.transform = '';
          if (hard) setRest();
          task = null;
        }
      };
      addTask(task);
    }

    btn.addEventListener('mouseenter', function () { runBeat(); });
    btn.addEventListener('mouseleave', function () {
      if (task) { removeTask(task); task = null; }
      setRest();
    });
    btn.addEventListener('focus', function () { markXrayOwner(); });
    btn.addEventListener('click', function () { triggerDrop(techKey, btn); });

    return {
      techKey: techKey,
      setRest: setRest,
      demoHover: function () { runBeat(); },
      freezeAt: function (norm) { runBeat(norm); }
    };
  }

  // ---- Singleton document.body Click-Drop Portal (z:940, display:none when idle!) ----
  function ensurePortal() {
    var root = document.getElementById('fe-2d-drop-portal');
    if (!root) {
      root = document.createElement('div');
      root.id = 'fe-2d-drop-portal';
      root.setAttribute('aria-hidden', 'true');
      root.innerHTML =
        '<span class="fe-drop-smear"></span>' +
        '<svg class="fe-drop-fx" viewBox="0 0 160 120"></svg>' +
        '<span class="fe-drop-actor"></span>';
      document.body.appendChild(root);
    }
    var ring = document.getElementById('fe-2d-drop-ring');
    if (!ring) {
      ring = document.createElement('span');
      ring.id = 'fe-2d-drop-ring';
      ring.className = 'fe-drop-ring';
      ring.setAttribute('aria-hidden', 'true');
      document.body.appendChild(ring);
    }
    return { root: root, ring: ring };
  }
  function hidePortal() {
    var root = document.getElementById('fe-2d-drop-portal');
    var ring = document.getElementById('fe-2d-drop-ring');
    if (root) {
      root.style.display = 'none';
      root.style.opacity = '0';
      var sm = root.querySelector('.fe-drop-smear');
      if (sm) sm.style.opacity = '0';
      var fx = root.querySelector('.fe-drop-fx');
      if (fx) fx.innerHTML = '';
    }
    if (ring) ring.style.display = 'none';
  }
  function pulseRow0(col) {
    if (!qrowPulse) return;
    qrowPulse.style.background = 'linear-gradient(90deg, ' + col + ' 0%, transparent 72%)';
    qrowPulse.style.opacity = '0.24';
    qrowPulse.style.transition = 'opacity 420ms ease';
    setTimeout(function () { if (qrowPulse) qrowPulse.style.opacity = '0'; }, 40);
  }

  function triggerDrop(techKey, sourceBtn) {
    if (activeDropTask) { removeTask(activeDropTask); activeDropTask = null; }
    var btn = sourceBtn || tdCardsEl.querySelector('[data-tech="' + techKey + '"]');
    if (!btn || !qrow0) return;
    var p = ensurePortal();
    var srcRect = btn.getBoundingClientRect();
    var dstRect = qrow0.getBoundingClientRect();
    var p0 = { x: srcRect.right - 64, y: srcRect.top - 10 };
    var p2 = getSafeLandingPoint(dstRect);
    var arcLift = { CL1: 24, CL2: 18, MN1: 28, MN2: 34, CR1: 52, CR2: 38, MX1: 56, MX2: 42 }[curStyle] || 32;
    var p1 = { x: (p0.x + p2.x) * 0.5, y: Math.min(p0.y, p2.y) - arcLift };
    var dur = { CL1: 440, CL2: 380, MN1: 330, MN2: 360, CR1: 440, CR2: 440, MX1: 520, MX2: 460 }[curStyle] || 420;
    var st = STYLES[curStyle];
    var cast = st.slots[techKey] || ['E16'];
    var flyId = cast[cast.length - 1];
    if (curStyle === 'MX1') flyId = 'E17';

    var actorHost = p.root.querySelector('.fe-drop-actor');
    var smearHost = p.root.querySelector('.fe-drop-smear');
    var fxSvg = p.root.querySelector('.fe-drop-fx');
    actorHost.innerHTML = getCachedSvg(flyId, curTheme, 'portal_' + curStyle);
    smearHost.innerHTML = (curStyle === 'CR1' || curStyle === 'MX1')
      ? '<svg viewBox="0 0 94 82" width="94" height="82"><path fill="#F38967" opacity="0.68" d="M6,56 C24,26 52,18 82,28 C62,48 34,68 6,56 Z"/><path fill="#E8C57B" opacity="0.48" d="M18,52 C34,34 56,28 74,34 C58,48 38,60 18,52 Z"/></svg>'
      : '';

    var col = techKey === 'pomodoro' ? '#E04F2E' : (techKey === 'ultradian' ? '#C8AD7F' : '#B68A57');
    p.ring.style.borderColor = col;

    if (prefersReducedMotion()) {
      pulseRow0(col);
      return;
    }

    p.root.style.display = 'block';
    p.root.style.opacity = '1';
    var start = performance.now();
    var swappedLand = false;
    var fxTokens = [];

    activeDropTask = {
      step: function (now, dt) {
        var el = now - start;
        var total = dur + 440;
        if (el <= dur) {
          var t = el / dur;
          var pos = quadBezier(p0, p1, p2, easeOutCubic(t));
          var deg = clamp(quadTangentDeg(p0, p1, p2, t) * 0.16, -16, 16);
          p.root.style.transform = 'translate3d(' + (pos.x - 29).toFixed(1) + 'px,' + (pos.y - 42).toFixed(1) + 'px,0) rotate(' + deg.toFixed(1) + 'deg)';
          var airA = (curStyle === 'CR1' || curStyle === 'MX1') ? Math.sin(t * Math.PI) * 0.18 : 0.04 * Math.sin(t * Math.PI);
          var vs = volScale(airA);
          actorHost.style.transform = 'scale(' + vs.sx.toFixed(4) + ',' + vs.sy.toFixed(4) + ')';
          smearHost.style.opacity = ((curStyle === 'CR1' || curStyle === 'MX1') && t > 0.34 && t < 0.58) ? '0.88' : '0';
          return true;
        }
        if (!swappedLand) {
          swappedLand = true;
          smearHost.style.opacity = '0';
          pulseRow0(col);
          if (curStyle === 'MX1') actorHost.innerHTML = getCachedSvg('E18', curTheme, 'portal_land');
          p.ring.style.display = 'block';
          p.ring.style.transform = 'translate3d(' + (p2.x - 22).toFixed(1) + 'px,' + (p2.y - 22).toFixed(1) + 'px,0) scale(0.35)';
          p.ring.style.opacity = '0.78';
          if (curStyle === 'MX1' || curStyle === 'MX2') {
            var count = curStyle === 'MX1' ? 8 : 2;
            var cols = curTheme === 'dark' ? DARK_CONFETTI_COLORS : CONFETTI_COLORS;
            var fHtml = '';
            fxTokens = [];
            for (var i = 0; i < count; i++) {
              var ang = -Math.PI * 0.8 + (i / Math.max(1, count - 1)) * Math.PI * 0.6;
              fxTokens.push({ x: 80, y: 60, vx: Math.cos(ang) * (54 + i * 7), vy: Math.sin(ang) * 72 - 20, rot: i * 35 });
              fHtml += '<rect class="dp-f" x="-3" y="-1.5" width="6" height="3" rx="1" fill="' + cols[i % cols.length] + '"/>';
            }
            fxSvg.innerHTML = fHtml;
          }
          var dip = (curStyle === 'CR1' || curStyle === 'MX1') ? 2 : (curStyle === 'CL2' ? 1.2 : 0.8);
          qrow0.style.transform = 'translateY(' + dip + 'px)';
          setTimeout(function () { if (qrow0) qrow0.style.transform = ''; }, 90);
        }

        var post = (el - dur) / 440;
        var sq = (curStyle === 'CR1' || curStyle === 'MX1') ? -0.18 * (1 - clamp(post / 0.25, 0, 1)) : -0.05 * (1 - clamp(post / 0.3, 0, 1));
        var vsL = volScale(sq);
        p.root.style.transform = 'translate3d(' + (p2.x - 29).toFixed(1) + 'px,' + (p2.y - 42).toFixed(1) + 'px,0) rotate(0deg)';
        actorHost.style.transform = 'scale(' + vsL.sx.toFixed(4) + ',' + vsL.sy.toFixed(4) + ')';
        p.root.style.opacity = clamp(1 - Math.max(0, post - 0.55) / 0.45, 0, 1).toFixed(2);
        p.ring.style.transform = 'translate3d(' + (p2.x - 22).toFixed(1) + 'px,' + (p2.y - 22).toFixed(1) + 'px,0) scale(' + lerp(0.35, 1.55, easeOutCubic(post)).toFixed(3) + ')';
        p.ring.style.opacity = (0.78 * (1 - post)).toFixed(2);

        if (fxTokens.length) {
          var fEls = fxSvg.querySelectorAll('.dp-f');
          for (var j = 0; j < fxTokens.length; j++) {
            var tk = fxTokens[j];
            tk.vy += 320 * dt;
            tk.x += tk.vx * dt;
            tk.y += tk.vy * dt;
            tk.rot += 220 * dt;
            if (fEls[j]) {
              fEls[j].style.transform = 'translate3d(' + tk.x.toFixed(1) + 'px,' + tk.y.toFixed(1) + 'px,0) rotate(' + tk.rot.toFixed(1) + 'deg)';
              fEls[j].style.opacity = clamp(1 - post, 0, 1).toFixed(2);
            }
          }
        }

        if (el >= total) {
          hidePortal();
          activeDropTask = null;
          return false;
        }
        return true;
      },
      stop: function () {
        if (qrow0) qrow0.style.transform = '';
        hidePortal();
        activeDropTask = null;
      }
    };
    addTask(activeDropTask);
  }

  // ---- UI Sync Functions ----
  function updateInsight() {
    var st = STYLES[curStyle];
    document.getElementById('td-eli-badge').textContent = st.code;
    document.getElementById('td-eli-group').textContent = st.group;
    document.getElementById('td-eli-frame').textContent = FRAME_META[curFrame].name;
    document.getElementById('td-eli-title').textContent = st.name;
    document.getElementById('td-eli-summary').textContent = st.eli;
    document.getElementById('td-eli-spot').textContent = st.spotlight;
    document.getElementById('td-eli-cast').textContent = st.cast;
    document.getElementById('td-story-list').innerHTML =
      '<div class="td-story-row"><span class="td-story-tag is-pomo">Pomodoro</span><span>' + escHtml(st.stories.pomodoro) + '</span></div>' +
      '<div class="td-story-row"><span class="td-story-tag is-5217">52/17</span><span>' + escHtml(st.stories['52_17']) + '</span></div>' +
      '<div class="td-story-row"><span class="td-story-tag is-ultra">Ultradian</span><span>' + escHtml(st.stories.ultradian) + '</span></div>';
    tdStatusLbl.textContent = st.code + ' \u00b7 ' + st.name + ' \u00b7 Pure 2D (0\u00b0 tilt)';
    tdFrameLbl.textContent = FRAME_META[curFrame].name + ' \u00b7 Pure 2D Rig \u00b7 0 live blur';
    tdStatusDot.classList.toggle('is-front', st.group === 'Creative' || st.group === 'Maximalist');
    tdStatusDot.classList.toggle('is-behind', st.group === 'Classy' || st.group === 'Minimalist');
  }

  function applyThemeLocal(t) {
    curTheme = t === 'dark' ? 'dark' : 'light';
    var dark = curTheme === 'dark';
    tdWin.setAttribute('data-td-theme', curTheme);
    tdScroller.setAttribute('data-td-theme', curTheme);
    var bg = document.getElementById('td-tab-bg');
    var act = document.getElementById('td-tab-active');
    var st = document.getElementById('td-tab-stroke');
    var icon = document.getElementById('td-theme-svg');
    if (bg) bg.setAttribute('fill', dark ? 'rgba(22, 19, 16, 0.90)' : 'rgba(237, 231, 220, 0.88)');
    if (act) act.setAttribute('fill', dark ? '#1E1A16' : '#FFFDF9');
    if (st) st.setAttribute('stroke', dark ? '#EC633E' : '#E04F2E');
    if (icon) {
      icon.innerHTML = dark
        ? '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
        : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>';
    }
    renderInspectorSvg();
    renderCards();
  }

  function setStyle(code, autoDemo) {
    if (!STYLES[code]) return;
    curStyle = code;
    tdWin.setAttribute('data-td-style', code);
    mount.querySelectorAll('[data-td-style-btn]').forEach(function (b) { b.classList.toggle('is-active', b.dataset.tdStyleBtn === code); });
    mount.querySelectorAll('[data-td-tile]').forEach(function (b) { b.classList.toggle('is-active', b.dataset.tdTile === code); });
    renderCards();
    updateInsight();
    if (autoDemo && controllers[0]) controllers[0].demoHover();
  }

  function setFrame(frame) {
    if (!FRAME_META[frame]) return;
    curFrame = frame;
    tdWin.setAttribute('data-td-frame', frame);
    mount.querySelectorAll('[data-td-frame-btn]').forEach(function (b) { b.classList.toggle('is-active', b.dataset.tdFrameBtn === frame); });
    var subs = FRAME_META[frame].subs;
    tdCardsEl.querySelectorAll('.td-wrap').forEach(function (btn) {
      var sub = btn.querySelector('.td-sub');
      if (sub) sub.textContent = subs[btn.dataset.tech];
    });
    updateInsight();
  }

  function setXray(on) {
    xrayOn = !!on;
    tdWin.setAttribute('data-td-xray', xrayOn ? 'on' : 'off');
    var xb = document.getElementById('td-xray-btn');
    if (xb) {
      xb.classList.toggle('is-active', xrayOn);
      xb.setAttribute('aria-pressed', xrayOn ? 'true' : 'false');
      xb.textContent = '12-Principles X-Ray: ' + (xrayOn ? 'On' : 'Off');
    }
    if (xrayOn) {
      var first = tdCardsEl.querySelector('.td-wrap');
      if (first) first.classList.add('is-xray-active');
    }
  }

  function stopTour() {
    tourRunning = false;
    if (tourTimer) { clearInterval(tourTimer); tourTimer = null; }
    var tb = document.getElementById('td-tour-btn');
    if (tb) { tb.textContent = 'Auto-Tour (All 8)'; tb.classList.remove('is-active'); }
  }
  function toggleTour() {
    if (tourRunning) { stopTour(); return; }
    if (prefersReducedMotion()) {
      tourIdx = (STYLE_ORDER.indexOf(curStyle) + 1) % STYLE_ORDER.length;
      setStyle(STYLE_ORDER[tourIdx], false);
      return;
    }
    tourRunning = true;
    var tb = document.getElementById('td-tour-btn');
    if (tb) { tb.textContent = 'Stop Tour'; tb.classList.add('is-active'); }
    tourIdx = Math.max(0, STYLE_ORDER.indexOf(curStyle));
    setStyle(STYLE_ORDER[tourIdx], true);
    tourTimer = setInterval(function () {
      if (!tourRunning || !tdTabActive || document.hidden || document.documentElement.getAttribute('data-studio-state') !== 'unlocked') {
        stopTour();
        return;
      }
      tourIdx = (tourIdx + 1) % STYLE_ORDER.length;
      setStyle(STYLE_ORDER[tourIdx], true);
    }, 2400);
  }

  // ---- Wire Controls & Lifecycle ----
  mount.querySelectorAll('[data-td-style-btn]').forEach(function (b) {
    b.addEventListener('click', function () { stopTour(); setStyle(b.dataset.tdStyleBtn, true); });
  });
  mount.querySelectorAll('[data-td-tile]').forEach(function (b) {
    b.addEventListener('click', function () {
      stopTour();
      setStyle(b.dataset.tdTile, true);
      tdScroller.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
    });
  });
  mount.querySelectorAll('[data-td-frame-btn]').forEach(function (b) {
    b.addEventListener('click', function () { setFrame(b.dataset.tdFrameBtn); });
  });
  document.getElementById('td-theme-btn').addEventListener('click', function () {
    if (window.FlowHub && typeof window.FlowHub.applyTheme === 'function') {
      window.FlowHub.applyTheme(curTheme === 'dark' ? 'light' : 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', curTheme === 'dark' ? 'light' : 'dark');
    }
  });
  document.getElementById('td-win-theme-btn').addEventListener('click', function () {
    if (window.FlowHub && typeof window.FlowHub.applyTheme === 'function') {
      window.FlowHub.applyTheme(curTheme === 'dark' ? 'light' : 'dark');
    }
  });
  document.getElementById('td-hover-btn').addEventListener('click', function () {
    stopTour();
    controllers.forEach(function (c) { c.demoHover(); });
  });
  document.getElementById('td-drop-btn').addEventListener('click', function () {
    stopTour();
    triggerDrop('pomodoro');
  });
  document.getElementById('td-xray-btn').addEventListener('click', function () {
    setXray(!xrayOn);
  });
  document.getElementById('td-tour-btn').addEventListener('click', toggleTour);

  new MutationObserver(function () {
    var t = getTheme();
    if (t !== curTheme) applyThemeLocal(t);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  document.addEventListener('hub:tab-change', function (e) {
    tdTabActive = !!(e.detail && e.detail.tab === '2d-atelier');
    if (!tdTabActive) { stopTour(); stopAllTasks(true); }
  });
  document.addEventListener('hub:lock', function () { stopTour(); stopAllTasks(true); });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { stopTour(); stopAllTasks(true); }
  });
  window.addEventListener('pagehide', function () { stopTour(); stopAllTasks(true); });

  // ---- Initial Render ----
  selectInspector('canonical');
  applyThemeLocal(curTheme);
  updateInsight();

  // ---- Non-invasive verification hook for headless screenshots ----
  window.__tdLab = {
    setInspector: function (id) { selectInspector(id); },
    setSilhouette: function (on) {
      curSilhouette = !!on;
      silBtn.classList.toggle('is-active', curSilhouette);
      silBtn.setAttribute('aria-pressed', curSilhouette ? 'true' : 'false');
      silBtn.textContent = 'Black Silhouette Test: ' + (curSilhouette ? 'On' : 'Off');
      renderInspectorSvg();
      var meta = findMeta(curInspId);
      document.getElementById('td-svg-style-lbl').textContent = (curSilhouette ? 'silhouette · ' : '') + meta.style + ' · 256x256';
    },
    setOnion: function (pct) {
      curOnion = clamp(Number(pct), 0, 100);
      onionSlider.value = String(curOnion);
      onionVal.textContent = curOnion + '%';
      onionSvgHost.style.opacity = (curOnion / 100).toFixed(2);
    },
    setStyle: function (code, demo) { stopTour(); setStyle(code, !!demo); },
    setFrame: function (f) { setFrame(f); },
    setXray: function (on) { setXray(on); },
    setTheme: function (t) {
      if (window.FlowHub && typeof window.FlowHub.applyTheme === 'function') window.FlowHub.applyTheme(t);
      else applyThemeLocal(t);
    },
    freezeBeat: function (norm) {
      stopTour();
      stopAllTasks(true);
      controllers.forEach(function (c) { c.freezeAt(typeof norm === 'number' ? norm : 0.52); });
    },
    triggerDrop: function (k) { triggerDrop(k || 'pomodoro'); },
    activeRafs: function () { return rafId !== null ? activeTasks.size : 0; }
  };
})();
