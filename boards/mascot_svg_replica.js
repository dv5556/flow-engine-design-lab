/*!
 * mascot_svg_replica.js
 * Exact vector twins of The Flow Engine canonical mascot + Top-10 S+ sprites.
 * Lineless flat-cel matte clay by default for canonical & E11–E19;
 * soft cocoa (#5B2B1B / #662D1A) hand-inked contours for v2_089 & v2_095.
 * Exposes window.FlowMascotSVG = { TOP10_META, getBodyPath, getPartsMarkup, render }.
 */
(function (root) {
  'use strict';

  var NS_COUNTER = 0;

  var TOP10_META = [
    {
      id: 'canonical',
      name: 'Canonical Seed Drop',
      score: 10.0,
      tier: 'CANON',
      deg: 'canonical',
      style: 'lineless',
      src: '../assets/app_mirror/mascot_exact_replica.svg',
      note: 'Master terracotta clay drop anchor from assets/mascot.png: single shoulder pill, dot eyes, twin sage leaves.'
    },
    {
      id: 'E14',
      name: 'Warm Forgiveness',
      score: 9.98,
      tier: 'S+',
      deg: 'leak_lv5',
      style: 'lineless',
      src: '../assets/app_mirror/mascots/e14.webp',
      note: 'Gentle rightward tilt, closed happy arc eyes, raised soft brows, warm forgiving smile.'
    },
    {
      id: 'E11',
      name: 'Curious Tilt',
      score: 9.9,
      tier: 'S+',
      deg: 'leak_lv1',
      style: 'lineless',
      src: '../assets/app_mirror/mascots/e11.webp',
      note: 'Deep leftward lean, wide curious sclera eyes looking up-right, asymmetric inquisitive brows.'
    },
    {
      id: 'E18',
      name: 'Proud Glow',
      score: 9.87,
      tier: 'S+',
      deg: 'streak_lv4',
      style: 'lineless',
      src: '../assets/app_mirror/mascots/e18.webp',
      note: 'Closed proud smile flanked by golden laurel sprigs and a single pale blue joy tear.'
    },
    {
      id: 'E17',
      name: 'Starry Record',
      score: 9.85,
      tier: 'S+',
      deg: 'streak_lv3',
      style: 'lineless',
      src: '../assets/app_mirror/mascots/e17.webp',
      note: 'Wide gleaming eyes with twin golden 4-point star irises, open grin, three floating sparkles.'
    },
    {
      id: 'v2_089',
      name: 'Glasses Notebook Co-Work',
      score: 9.83,
      tier: 'S+',
      deg: 'focus_daily',
      style: 'inked',
      src: '../assets/app_mirror/mascots/v2_089.webp',
      note: 'Hand-inked cocoa 3/4 view with round wire glasses, cute tongue blep, yellow pencil, open notebook.'
    },
    {
      id: 'E15',
      name: 'Big Stretch Yawn',
      score: 9.82,
      tier: 'S+',
      deg: 'break',
      style: 'lineless',
      src: '../assets/app_mirror/mascots/e15.webp',
      note: 'Slightly taller pear-stretch body, pinched sleepy brows, squeezed closed eyes, tall yawn.'
    },
    {
      id: 'E19',
      name: 'Comeback Hero',
      score: 9.82,
      tier: 'S+',
      deg: 'comeback',
      style: 'lineless',
      src: '../assets/app_mirror/mascots/e19.webp',
      note: 'Plump high-crown body, glossy dot eyes, warm butter-gold knotted scarf with draping tail.'
    },
    {
      id: 'E12',
      name: 'Side-Eye',
      score: 9.79,
      tier: 'S+',
      deg: 'leak_lv2',
      style: 'lineless',
      src: '../assets/app_mirror/mascots/e12.webp',
      note: 'Wide mochi body, heavy flat upper eyelids, pupils tucked hard right, arched brow, cheeky smirk.'
    },
    {
      id: 'v2_095',
      name: 'Eyes-Closed Tea Bliss',
      score: 9.78,
      tier: 'S+',
      deg: 'leak_lv5',
      style: 'inked',
      src: '../assets/app_mirror/mascots/v2_095.webp',
      note: 'Hand-inked cocoa upright egg drop with tucked feet, hugging steaming amber ceramic teacup.'
    },
    {
      id: 'E16',
      name: 'Early Bird',
      score: 9.74,
      tier: 'S+',
      deg: 'break',
      style: 'lineless',
      src: '../assets/app_mirror/mascots/e16.webp',
      note: 'Signature upright mochi-drop, wide bright morning eyes, open grin, golden dewdrop on right leaf.'
    }
  ];

  // Exact base upright mochi-drop sampled from e16.webp / e17.webp (20 cubic segments, W/H = 1.158)
  // [anchorX, anchorY] paired via Catmull-Rom in getBodyPath(squash, tilt)
  var BASE_ANCHORS = [
    [127.4, 57.6], [157.0, 61.5], [184.9, 73.5], [208.4, 93.9], [225.3, 120.9],
    [233.3, 152.7], [231.2, 186.5], [213.7, 215.4], [185.4, 232.6], [155.6, 239.4],
    [127.4, 241.4], [99.2, 239.4], [69.5, 232.4], [41.1, 215.4], [23.5, 186.5],
    [21.7, 152.7], [29.5, 120.9], [46.6, 94.0], [69.8, 73.5], [97.7, 61.5]
  ];

  // Exact cubic-Bezier body contours fitted directly to real alpha masks
  var BODY_PATHS = {
    canonical: 'M127.5,53.7 C137.3,53.7 147.4,55.0 156.9,57.6 C166.4,60.3 176.1,64.2 184.6,69.5 C193.2,74.9 201.5,81.7 208.1,89.6 C214.8,97.4 220.6,106.8 224.7,116.6 C228.7,126.3 231.5,137.3 232.4,148.1 C233.3,159.0 233.4,171.1 230.1,181.5 C226.9,191.9 220.7,202.8 213.2,210.4 C205.7,218.1 194.7,223.4 185.1,227.4 C175.4,231.4 165.1,232.9 155.5,234.4 C145.9,235.8 136.8,236.3 127.5,236.3 C118.2,236.3 109.1,235.8 99.5,234.4 C89.9,232.9 79.6,231.4 70.0,227.4 C60.3,223.4 49.3,218.1 41.8,210.4 C34.3,202.8 28.1,191.9 24.9,181.5 C21.7,171.1 21.7,159.0 22.6,148.1 C23.5,137.3 26.3,126.3 30.3,116.6 C34.4,106.8 40.2,97.4 46.9,89.6 C53.5,81.7 61.9,74.9 70.4,69.5 C78.9,64.2 88.6,60.3 98.1,57.6 C107.6,55.0 117.7,53.7 127.5,53.7 Z',
    upright: 'M127.4,57.6 C137.3,57.6 147.4,58.9 157.0,61.5 C166.6,64.2 176.4,68.1 184.9,73.5 C193.5,78.9 201.7,86.0 208.4,93.9 C215.1,101.8 221.1,111.1 225.3,120.9 C229.4,130.8 232.3,141.8 233.3,152.7 C234.3,163.7 234.5,176.0 231.2,186.5 C228.0,196.9 221.3,207.8 213.7,215.4 C206.0,223.1 195.1,228.6 185.4,232.6 C175.7,236.6 165.2,238.0 155.6,239.4 C145.9,240.9 136.8,241.4 127.4,241.4 C118.0,241.4 108.9,240.9 99.2,239.4 C89.6,237.9 79.2,236.4 69.5,232.4 C59.8,228.4 48.7,223.1 41.1,215.4 C33.4,207.8 26.8,196.9 23.5,186.5 C20.3,176.0 20.7,163.7 21.7,152.7 C22.7,141.8 25.4,130.7 29.5,120.9 C33.6,111.2 39.8,101.9 46.6,94.0 C53.3,86.1 61.3,78.9 69.8,73.5 C78.4,68.1 88.2,64.2 97.7,61.5 C107.3,58.9 117.5,57.6 127.4,57.6 Z',
    E14: 'M128.5,66.7 C137.9,66.7 147.7,68.0 156.8,70.6 C165.8,73.3 174.9,77.4 183.0,82.6 C191.1,87.8 199.1,94.2 205.5,101.6 C211.9,109.1 217.3,118.1 221.4,127.4 C225.6,136.7 229.1,147.1 230.4,157.6 C231.8,168.0 232.1,180.0 229.3,190.3 C226.4,200.6 220.7,211.6 213.4,219.2 C206.1,226.8 195.1,232.3 185.5,236.0 C175.9,239.7 165.3,240.5 155.8,241.4 C146.3,242.3 137.4,242.0 128.5,241.5 C119.6,240.9 111.2,240.0 102.3,238.3 C93.4,236.6 84.2,234.9 74.9,231.3 C65.7,227.8 54.6,223.8 46.7,217.0 C38.7,210.2 31.0,200.4 27.3,190.4 C23.6,180.5 23.6,168.2 24.6,157.6 C25.6,146.9 29.2,136.1 33.5,126.7 C37.8,117.2 43.9,108.4 50.5,100.9 C57.2,93.4 65.0,86.6 73.3,81.6 C81.6,76.5 91.1,73.1 100.3,70.6 C109.5,68.1 119.1,66.7 128.5,66.7 Z',
    E11: 'M124.7,67.7 C134.0,67.4 143.8,67.4 152.9,69.7 C162.0,71.9 171.2,76.2 179.4,81.2 C187.7,86.3 195.8,92.7 202.5,100.1 C209.1,107.5 215.1,116.4 219.4,125.8 C223.8,135.2 227.8,146.2 228.3,156.6 C228.9,167.1 227.3,179.2 222.8,188.5 C218.3,197.8 209.4,206.1 201.4,212.4 C193.5,218.7 183.9,222.6 175.3,226.3 C166.7,230.0 158.4,232.3 150.0,234.5 C141.5,236.7 133.5,238.3 124.7,239.5 C115.9,240.6 106.8,241.9 97.1,241.4 C87.4,240.9 76.1,240.4 66.7,236.4 C57.2,232.5 47.1,225.7 40.6,217.7 C34.1,209.6 30.0,198.3 27.7,188.1 C25.4,177.9 25.6,166.7 26.7,156.6 C27.9,146.5 30.7,136.4 34.6,127.4 C38.6,118.4 44.1,109.9 50.3,102.6 C56.5,95.3 63.9,88.8 71.7,83.7 C79.5,78.5 88.2,74.2 97.0,71.6 C105.9,68.9 115.3,68.0 124.7,67.7 Z',
    E15: 'M127.8,56.7 C137.9,56.7 148.6,57.6 158.1,60.7 C167.6,63.9 176.8,69.6 184.7,75.7 C192.6,81.8 199.9,89.4 205.6,97.6 C211.2,105.7 214.9,115.1 218.7,124.5 C222.5,134.0 226.6,143.7 228.4,154.1 C230.2,164.5 231.8,176.6 229.5,187.1 C227.1,197.6 221.7,209.2 214.5,217.1 C207.2,225.0 195.8,230.5 186.0,234.3 C176.3,238.2 165.5,239.1 155.8,240.3 C146.1,241.5 137.1,241.5 127.8,241.5 C118.4,241.5 109.5,241.5 99.7,240.3 C90.0,239.1 79.2,238.3 69.5,234.3 C59.8,230.4 49.0,224.5 41.7,216.7 C34.3,208.8 28.1,197.7 25.6,187.3 C23.1,176.9 24.8,164.6 26.6,154.1 C28.4,143.6 32.6,133.9 36.5,124.5 C40.4,115.0 44.3,105.7 50.0,97.6 C55.6,89.4 62.7,81.6 70.6,75.5 C78.6,69.3 87.9,63.9 97.4,60.7 C106.9,57.6 117.6,56.7 127.8,56.7 Z',
    E19: 'M127.5,53.7 C148.0,53.7 169.5,59.5 187.0,71.0 C206.0,83.5 221.5,103.0 230.0,125.0 C236.5,142.0 238.0,162.5 234.5,180.5 C230.5,200.5 218.0,217.5 200.0,227.5 C180.5,238.2 155.0,241.5 127.5,241.5 C100.0,241.5 74.5,238.2 55.0,227.5 C37.0,217.5 24.5,200.5 20.5,180.5 C17.0,162.5 18.5,142.0 25.0,125.0 C33.5,103.0 49.0,83.5 68.0,71.0 C85.5,59.5 107.0,53.7 127.5,53.7 Z',
    E12: 'M127.6,63.7 C137.2,63.7 147.1,64.9 156.4,67.5 C165.7,70.2 175.0,74.3 183.4,79.6 C191.7,84.9 199.7,91.5 206.4,99.1 C213.0,106.7 219.0,115.7 223.3,125.3 C227.6,134.8 231.1,145.6 232.3,156.4 C233.4,167.1 233.7,179.5 230.5,189.8 C227.3,200.2 220.8,211.1 213.1,218.5 C205.4,225.9 193.9,230.7 184.2,234.4 C174.6,238.0 164.3,239.3 154.9,240.4 C145.5,241.6 136.7,241.3 127.6,241.3 C118.5,241.3 109.6,241.8 100.3,240.4 C90.9,239.1 81.3,237.0 71.6,233.4 C62.0,229.7 49.9,225.7 42.1,218.5 C34.3,211.2 27.9,200.2 24.7,189.8 C21.5,179.5 21.3,167.1 22.7,156.4 C24.0,145.7 28.2,135.1 32.6,125.5 C36.9,115.9 42.1,106.7 48.6,99.0 C55.1,91.3 63.3,84.6 71.6,79.4 C80.0,74.2 89.4,70.2 98.7,67.5 C108.0,64.9 118.0,63.7 127.6,63.7 Z',
    v2_089: 'M116.0,50.5 C139.0,50.5 160.0,60.0 173.5,77.5 C184.5,92.0 189.0,109.5 190.5,130.5 C192.0,152.0 188.5,173.0 174.0,189.5 C157.0,205.5 120.0,213.0 86.0,209.5 C55.0,206.5 33.5,192.0 24.5,172.0 C16.5,152.5 18.5,127.5 27.5,105.0 C36.0,83.5 54.0,65.5 77.5,56.5 C90.5,51.5 103.0,50.5 116.0,50.5 Z',
    v2_095: 'M127.5,52.0 C150.0,52.0 171.0,61.0 186.5,76.0 C202.0,91.0 212.5,112.0 217.5,136.0 C222.5,160.0 223.5,186.0 213.5,207.5 C202.0,231.0 169.5,239.0 127.5,239.0 C85.5,239.0 53.0,231.0 41.5,207.5 C31.5,186.0 32.5,160.0 37.5,136.0 C42.5,112.0 53.0,91.0 68.5,76.0 C84.0,61.0 105.0,52.0 127.5,52.0 Z'
  };

  /**
   * Parametric pure-2D cubic-Bezier mochi-drop path.
   * Volume-conserving: sx * sy === 1 exactly (pivot grounded at bottom center 127.5, 241.4).
   * @param {number} [squash=0] Positive squashes wider/shorter; negative stretches taller/narrower.
   * @param {number} [tilt=0] Lean angle in degrees (positive leans crown right).
   */
  function getBodyPath(squash, tilt) {
    var sq = typeof squash === 'number' && isFinite(squash) ? squash : 0;
    var tl = typeof tilt === 'number' && isFinite(tilt) ? tilt : 0;
    var sy = Math.max(0.65, Math.min(1.45, 1 - sq));
    var sx = 1 / sy; // strict sx * sy === 1 volume conservation
    var lean = Math.tan(tl * Math.PI / 180);
    var cx = 127.5;
    var by = 241.4;
    var n = BASE_ANCHORS.length;
    var pts = [];
    for (var i = 0; i < n; i++) {
      var ax = BASE_ANCHORS[i][0];
      var ay = BASE_ANCHORS[i][1];
      var dy = (ay - by) * sy;
      var x = cx + (ax - cx) * sx - dy * lean * 0.55;
      var y = by + dy;
      pts.push([x, y]);
    }
    function p(idx) {
      return pts[(idx + n) % n];
    }
    var d = 'M' + pts[0][0].toFixed(1) + ',' + pts[0][1].toFixed(1);
    for (var j = 0; j < n; j++) {
      var p0 = p(j - 1), p1 = p(j), p2 = p(j + 1), p3 = p(j + 2);
      var c1x = p1[0] + (p2[0] - p0[0]) / 6;
      var c1y = p1[1] + (p2[1] - p0[1]) / 6;
      var c2x = p2[0] - (p3[0] - p1[0]) / 6;
      var c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ' C' + c1x.toFixed(1) + ',' + c1y.toFixed(1) + ' ' + c2x.toFixed(1) + ',' + c2y.toFixed(1) + ' ' + p2[0].toFixed(1) + ',' + p2[1].toFixed(1);
    }
    return d + ' Z';
  }

  function findMeta(id) {
    var key = id || 'E16';
    for (var i = 0; i < TOP10_META.length; i++) {
      if (TOP10_META[i].id.toLowerCase() === String(key).toLowerCase()) {
        return TOP10_META[i];
      }
    }
    return TOP10_META[TOP10_META.length - 1];
  }

  function safeUid(uid) {
    if (uid && String(uid).length) {
      return String(uid).replace(/[^a-zA-Z0-9_-]/g, '');
    }
    NS_COUNTER += 1;
    return 'fm' + NS_COUNTER;
  }

  function star4(cx, cy, rOut, rIn, fill) {
    var p = [
      cx, cy - rOut,
      cx + rIn, cy - rIn,
      cx + rOut, cy,
      cx + rIn, cy + rIn,
      cx, cy + rOut,
      cx - rIn, cy + rIn,
      cx - rOut, cy,
      cx - rIn, cy - rIn
    ];
    return '<path fill="' + fill + '" d="M' + p[0] + ',' + p[1] +
      ' Q' + (cx + rIn * 0.4) + ',' + (cy - rIn * 0.4) + ' ' + p[4] + ',' + p[5] +
      ' Q' + (cx + rIn * 0.4) + ',' + (cy + rIn * 0.4) + ' ' + p[8] + ',' + p[9] +
      ' Q' + (cx - rIn * 0.4) + ',' + (cy + rIn * 0.4) + ' ' + p[12] + ',' + p[13] +
      ' Q' + (cx - rIn * 0.4) + ',' + (cy - rIn * 0.4) + ' ' + p[0] + ',' + p[1] + ' Z"/>';
  }

  // Exact lineless flat-cel shadow crescent (right & bottom rim, clipped inside body)
  // Overshoots right/bottom outside clip so the outer curve matches body contour razor-sharply.
  function celCrescentPath(shiftX, shiftY, innerPull) {
    var sx = shiftX || 0;
    var sy = shiftY || 0;
    var ip = innerPull || 0;
    return 'M' + (166 + sx) + ',' + (52 + sy) +
      ' C' + (206 + sx - ip) + ',' + (78 + sy) + ' ' + (222 + sx - ip) + ',' + (116 + sy) + ' ' + (220 + sx - ip) + ',' + (154 + sy) +
      ' C' + (218 + sx - ip) + ',' + (188 + sy) + ' ' + (198 + sx - ip) + ',' + (214 + sy) + ' ' + (160 + sx) + ',' + (222 + sy) +
      ' C' + (122 + sx) + ',' + (229 + sy) + ' ' + (76 + sx) + ',' + (225 + sy) + ' ' + (46 + sx) + ',' + (209 + sy) +
      ' C' + (34 + sx) + ',' + (202 + sy) + ' ' + (24 + sx) + ',' + (191 + sy) + ' ' + (14 + sx) + ',' + (178 + sy) +
      ' L10,256 L256,256 L256,48 Z';
  }

  // Exact twin sage leaves matching e16/e17/e18 (stem joins at 128,49; each leaf pivots independently)
  function uprightLeaves(colors, strokeAttr, transformAttr, opt) {
    var o = opt || {};
    var tf = transformAttr ? ' transform="' + transformAttr + '"' : '';
    var veinCol = colors.vein;
    var leafFill = colors.leaf;
    var stemFill = colors.vein;
    var rightGlints = o.dewGlints
      ? '<ellipse cx="145" cy="24" rx="4.2" ry="2.2" transform="rotate(-24 145 24)" fill="#CFE2A4" opacity="0.85"/>' +
        '<circle cx="155" cy="20" r="1.8" fill="#CFE2A4" opacity="0.8"/>'
      : '';
    var stem = '<path fill="' + stemFill + '"' + strokeAttr +
      ' d="M124.2,59.5 C124.2,52.0 123.5,45.5 117.5,39.5 L121.0,36.5 C125.0,40.5 127.0,43.0 127.5,46.0 C128.0,43.0 130.0,40.5 134.0,36.5 L137.5,39.5 C131.5,45.5 130.8,52.0 130.8,59.5 Z"/>';
    var leafL = '<path fill="' + leafFill + '"' + strokeAttr +
      ' d="M127.0,42.0 C124.0,30.0 113.5,18.0 99.0,14.5 C91.0,12.6 83.5,13.5 80.5,15.5 C80.5,24.5 85.0,36.5 96.0,44.5 C105.0,51.0 118.0,50.5 127.0,42.0 Z"/>' +
      '<path fill="none" stroke="' + veinCol + '" stroke-width="2.4" stroke-linecap="round"' +
      ' d="M124.8,43.5 C115.5,34.5 106.0,27.0 95.5,21.5"/>';
    var leafR = '<path fill="' + leafFill + '"' + strokeAttr +
      ' d="M128.0,42.0 C131.0,30.0 141.5,18.0 156.0,14.5 C164.0,12.6 171.5,13.5 174.5,15.5 C174.5,24.5 170.0,36.5 159.0,44.5 C150.0,51.0 137.0,50.5 128.0,42.0 Z"/>' +
      '<path fill="none" stroke="' + veinCol + '" stroke-width="2.4" stroke-linecap="round"' +
      ' d="M130.2,43.5 C139.5,34.5 149.0,27.0 159.5,21.5"/>' +
      rightGlints;
    return {
      stem: '<g class="fm-stem"' + tf + '>' + stem + '</g>',
      leafL: '<g class="fm-leaf-l" style="transform-origin:128px 49px"' + (tf ? '' : '') + '>' + (tf ? '<g' + tf + '>' + leafL + '</g>' : leafL) + '</g>',
      leafR: '<g class="fm-leaf-r" style="transform-origin:128px 49px">' + (tf ? '<g' + tf + '>' + leafR + '</g>' : leafR) + '</g>'
    };
  }

  // Exact golden olive laurel sprigs flanking E18
  function laurelSprig(side, fill) {
    // left sprig built natively, right mirrors around x=127.5
    var t = side === 'r' ? ' transform="translate(255 0) scale(-1 1)"' : '';
    return '<g' + t + ' fill="' + fill + '">' +
      '<path fill="none" stroke="' + fill + '" stroke-width="2.6" stroke-linecap="round" d="M35.5,93.0 C34.5,73.0 43.0,53.0 64.0,41.0"/>' +
      // Outer leaf pairs along stem bottom-to-top
      '<path d="M35.0,83.5 C27.5,79.5 23.8,72.5 25.0,67.5 C31.0,68.5 36.2,74.5 36.5,82.5 Z"/>' +
      '<path d="M36.5,82.0 C42.5,79.0 48.0,78.5 50.5,81.5 C46.8,85.0 41.2,86.0 36.5,83.5 Z"/>' +
      '<path d="M39.0,67.5 C33.0,61.5 31.8,54.0 34.5,49.5 C39.8,52.0 43.0,59.0 41.2,67.0 Z"/>' +
      '<path d="M40.5,67.0 C47.5,64.8 54.0,66.2 56.5,69.5 C51.5,72.5 45.2,72.0 40.5,68.2 Z"/>' +
      '<path d="M47.8,53.8 C44.5,46.0 46.0,39.0 49.8,36.2 C53.8,40.0 54.2,47.5 50.2,54.0 Z"/>' +
      '<path d="M49.8,54.5 C57.0,53.0 63.0,55.2 65.0,59.0 C59.8,61.5 53.5,60.0 49.5,55.8 Z"/>' +
      '<path d="M60.5,43.2 C61.2,37.0 65.5,33.5 70.5,34.5 C69.2,40.0 65.8,43.8 60.5,44.2 Z"/>' +
      '<path d="M58.8,44.2 C57.8,38.0 54.0,34.5 50.0,34.2 C51.0,39.5 54.2,43.5 58.8,44.2 Z"/>' +
      '</g>';
  }

  function renderUprightEyes(kind, ink) {
    if (kind === 'dot_canonical') {
      return {
        eyeL: '<circle cx="86.0" cy="135.4" r="9.6" fill="' + ink + '"/>',
        eyeR: '<circle cx="169.1" cy="135.3" r="9.6" fill="' + ink + '"/>',
        pupilL: '',
        pupilR: ''
      };
    }
    if (kind === 'dot_glint') {
      // E19 solid dark eyes with crisp white catchlights
      return {
        eyeL: '<circle cx="85.1" cy="138.0" r="9.6" fill="' + ink + '"/>',
        eyeR: '<circle cx="170.5" cy="138.0" r="9.6" fill="' + ink + '"/>',
        pupilL: '<circle cx="81.6" cy="134.2" r="2.7" fill="#FFFDF8"/>',
        pupilR: '<circle cx="167.0" cy="134.2" r="2.7" fill="#FFFDF8"/>'
      };
    }
    if (kind === 'happy_arc') {
      return {
        eyeL: '<path fill="none" stroke="' + ink + '" stroke-width="5.2" stroke-linecap="round" d="M74.5,146.5 C78.5,137.0 95.5,137.0 99.5,146.5"/>',
        eyeR: '<path fill="none" stroke="' + ink + '" stroke-width="5.2" stroke-linecap="round" d="M155.5,146.5 C159.5,137.0 176.5,137.0 180.5,146.5"/>',
        pupilL: '',
        pupilR: ''
      };
    }
    if (kind === 'early_bird') {
      // E16 bright morning sclera eyes with tight hugging cocoa ring & seamless upper lid cap
      return {
        eyeL: '<ellipse cx="86.5" cy="145.5" rx="16.4" ry="17.1" fill="#FFF9F1" stroke="' + ink + '" stroke-width="2.2"/>' +
          '<path fill="none" stroke="' + ink + '" stroke-width="3.6" stroke-linecap="round" d="M70.5,140.5 C72.5,129.0 90.0,124.8 100.2,134.8"/>',
        eyeR: '<ellipse cx="168.5" cy="145.5" rx="16.4" ry="17.1" fill="#FFF9F1" stroke="' + ink + '" stroke-width="2.2"/>' +
          '<path fill="none" stroke="' + ink + '" stroke-width="3.6" stroke-linecap="round" d="M184.5,140.5 C182.5,129.0 165.0,124.8 154.8,134.8"/>',
        pupilL: '<circle cx="89.4" cy="146.2" r="13.2" fill="' + ink + '"/><circle cx="84.2" cy="139.8" r="3.5" fill="#FFFBF5"/>',
        pupilR: '<circle cx="165.8" cy="146.2" r="13.2" fill="' + ink + '"/><circle cx="161.0" cy="139.8" r="3.5" fill="#FFFBF5"/>'
      };
    }
    if (kind === 'starry') {
      // E17 wide starry eyes with tight hugging cocoa ring & golden 4-point star irises
      return {
        eyeL: '<ellipse cx="86.5" cy="144.8" rx="16.7" ry="17.4" fill="#FFF9F4" stroke="' + ink + '" stroke-width="2.2"/>' +
          '<path fill="none" stroke="' + ink + '" stroke-width="3.6" stroke-linecap="round" d="M70.2,139.8 C72.2,128.0 90.0,123.8 100.6,134.0"/>',
        eyeR: '<ellipse cx="168.5" cy="144.8" rx="16.7" ry="17.4" fill="#FFF9F4" stroke="' + ink + '" stroke-width="2.2"/>' +
          '<path fill="none" stroke="' + ink + '" stroke-width="3.6" stroke-linecap="round" d="M184.8,139.8 C182.8,128.0 165.0,123.8 154.4,134.0"/>',
        pupilL: '<circle cx="88.8" cy="145.4" r="13.7" fill="' + ink + '"/>' +
          star4(87.8, 144.1, 9.3, 2.8, '#F3C972') +
          star4(95.6, 151.0, 3.4, 1.0, '#F6DA92'),
        pupilR: '<circle cx="166.2" cy="145.4" r="13.7" fill="' + ink + '"/>' +
          star4(165.4, 144.1, 9.3, 2.8, '#F3C972') +
          star4(173.2, 151.0, 3.4, 1.0, '#F6DA92')
      };
    }
    return { eyeL: '', eyeR: '', pupilL: '', pupilR: '' };
  }

  function openHappyMouth(cx, topY, w, h, ink, tongueCol) {
    var hw = w / 2;
    return '<path fill="' + ink + '" d="M' + (cx - hw) + ',' + (topY + 1.0) +
      ' Q' + cx + ',' + (topY + 4.2) + ' ' + (cx + hw) + ',' + (topY + 1.0) +
      ' C' + (cx + hw * 1.05) + ',' + (topY + h * 0.90) + ' ' + (cx + hw * 0.45) + ',' + (topY + h) + ' ' + cx + ',' + (topY + h) +
      ' C' + (cx - hw * 0.45) + ',' + (topY + h) + ' ' + (cx - hw * 1.05) + ',' + (topY + h * 0.90) + ' ' + (cx - hw) + ',' + (topY + 1.0) + ' Z"/>' +
      '<ellipse cx="' + cx + '" cy="' + (topY + h - 4.0) + '" rx="' + (hw * 0.56) + '" ry="' + (h * 0.28) + '" fill="' + tongueCol + '"/>';
  }

  function buildScene(id, uid, opts) {
    var meta = findMeta(id);
    var o = opts || {};
    var theme = o.theme === 'dark' ? 'dark' : 'light';
    var silhouette = !!o.silhouette;
    var styleMode = o.style || meta.style || 'lineless';
    var inked = styleMode === 'inked';
    var noLeaves = !!o.noLeaves;

    // Palette tuned directly to pixel medians from each real reference
    var isCanon = meta.id === 'canonical';
    var isV2 = meta.id === 'v2_089' || meta.id === 'v2_095';
    var C = {
      terra: isCanon ? '#D8542D' : (isV2 ? '#E16C3E' : '#D74B26'),
      cel: isCanon ? '#C44727' : (isV2 ? '#CA5432' : '#BC3D1F'),
      hi: isCanon ? '#EA7C55' : (isV2 ? '#F3A574' : '#F38967'),
      cheek: isCanon ? '#EA7C55' : (isV2 ? '#EE8B6A' : '#F28765'),
      ink: isCanon ? '#40241A' : (isV2 ? '#662D1A' : '#4A2115'),
      leaf: isCanon ? '#9EC16D' : (isV2 ? '#A8BF6E' : '#9EC36E'),
      vein: isCanon ? '#73974A' : (isV2 ? '#6B7A43' : '#73964A'),
      tongue: '#F17F5E',
      gold: '#EEC97B',
      outline: inked ? (isV2 ? '#662D1A' : '#5B2B1B') : 'none',
      outlineW: inked ? 3.5 : 0
    };
    var bodyStroke = inked
      ? ' stroke="' + C.outline + '" stroke-width="' + C.outlineW + '" stroke-linejoin="round" stroke-linecap="round"'
      : '';
    var leafStroke = inked
      ? ' stroke="' + (isV2 ? '#5D6639' : '#4E5B30') + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"'
      : '';

    var clipId = uid + '-clip';
    var bodyPath = BODY_PATHS.upright;
    var celMarkup = '';
    var hiMarkup = '';
    var leavesObj = { stem: '', leafL: '', leafR: '' };
    var eyeL = '', eyeR = '', pupilL = '', pupilR = '';
    var browL = '', browR = '', mouth = '', cheeks = '';
    var prop = '', scarfTail = '', dew = '', steam = '', smear = '';
    var groundShadow = '';

    // ---------- PER-ID EXACT RECONSTRUCTION ----------
    if (meta.id === 'canonical') {
      bodyPath = BODY_PATHS.canonical;
      celMarkup = '<path fill="' + C.cel + '" d="' + celCrescentPath(-2, -5, 1) + '"/>';
      // Canonical assets/mascot.png has ONE upper-left pill highlight (no lower droplet)
      hiMarkup = '<ellipse cx="75.2" cy="84.9" rx="22.2" ry="10.0" transform="rotate(-32.2 75.2 84.9)" fill="' + C.hi + '"/>';
      leavesObj = {
        stem: '<g class="fm-stem"><path fill="' + C.vein + '"' + leafStroke +
          ' d="M124.5,55.5 L124.5,43.0 C123.5,39.0 120.5,36.0 116.5,33.5 L119.5,30.5 C123.5,33.0 126.2,36.2 127.5,39.5 C128.8,36.2 131.5,33.0 135.5,30.5 L138.5,33.5 C134.5,36.0 131.5,39.0 130.5,43.0 L130.5,55.5 Z"/></g>',
        leafL: '<g class="fm-leaf-l" style="transform-origin:128px 49px"><path fill="' + C.leaf + '"' + leafStroke +
          ' d="M126.5,39.0 C123.5,28.5 114.5,21.0 101.0,19.5 C96.5,19.0 95.0,19.8 95.2,21.8 C96.2,30.5 101.5,39.0 111.5,41.8 C117.5,43.4 123.0,42.2 126.5,39.0 Z"/>' +
          '<path fill="none" stroke="' + C.vein + '" stroke-width="2.0" stroke-linecap="round" d="M125.0,39.8 C117.5,33.2 110.0,27.8 103.5,24.5"/></g>',
        leafR: '<g class="fm-leaf-r" style="transform-origin:128px 49px"><path fill="' + C.leaf + '"' + leafStroke +
          ' d="M128.5,39.0 C131.5,28.5 140.5,21.0 154.0,19.5 C158.5,19.0 160.0,19.8 159.8,21.8 C158.8,30.5 153.5,39.0 143.5,41.8 C137.5,43.4 132.0,42.2 128.5,39.0 Z"/>' +
          '<path fill="none" stroke="' + C.vein + '" stroke-width="2.0" stroke-linecap="round" d="M130.0,39.8 C137.5,33.2 145.0,27.8 151.5,24.5"/></g>'
      };
      var ce = renderUprightEyes('dot_canonical', C.ink);
      eyeL = ce.eyeL; eyeR = ce.eyeR;
      mouth = '<path fill="none" stroke="' + C.ink + '" stroke-width="4.4" stroke-linecap="round" d="M115.2,145.0 C120.5,152.5 134.5,152.5 139.8,145.0"/>';
      cheeks = '<ellipse cx="73.1" cy="153.5" rx="10.2" ry="5.5" fill="' + C.cheek + '"/>' +
        '<ellipse cx="181.9" cy="153.5" rx="10.2" ry="5.5" fill="' + C.cheek + '"/>';
    } else if (meta.id === 'E16') {
      bodyPath = BODY_PATHS.upright;
      celMarkup = '<path fill="' + C.cel + '" d="' + celCrescentPath(0, 0, 0) + '"/>';
      hiMarkup = '<ellipse cx="75.5" cy="88.8" rx="17.2" ry="8.1" transform="rotate(-35 75.5 88.8)" fill="' + C.hi + '"/>' +
        '<ellipse cx="54.0" cy="109.0" rx="5.9" ry="4.0" transform="rotate(-53 54.0 109.0)" fill="' + C.hi + '"/>';
      leavesObj = uprightLeaves(C, leafStroke, '', { dewGlints: true });
      var e16 = renderUprightEyes('early_bird', C.ink);
      eyeL = e16.eyeL; eyeR = e16.eyeR; pupilL = e16.pupilL; pupilR = e16.pupilR;
      browL = '<path fill="none" stroke="' + C.ink + '" stroke-width="3.6" stroke-linecap="round" d="M76.5,112.0 C80.5,107.8 86.2,107.2 89.8,109.8"/>';
      browR = '<path fill="none" stroke="' + C.ink + '" stroke-width="3.6" stroke-linecap="round" d="M165.2,109.8 C168.8,107.2 174.5,107.8 178.5,112.0"/>';
      mouth = openHappyMouth(127.5, 160.2, 35.0, 18.8, C.ink, C.tongue);
      cheeks = '<ellipse cx="68.1" cy="169.2" rx="11.6" ry="6.5" fill="' + C.cheek + '"/>' +
        '<ellipse cx="186.6" cy="169.2" rx="11.6" ry="6.5" fill="' + C.cheek + '"/>';
      dew = '<path fill="#F3D68E" d="M167.2,26.5 C164.0,33.0 159.5,38.0 160.2,43.2 C160.8,47.5 164.0,49.8 167.5,49.5 C171.2,49.2 173.8,46.0 173.6,41.8 C173.4,37.0 169.5,32.2 167.2,26.5 Z"/>' +
        '<path fill="#E5BE75" opacity="0.65" d="M170.5,34.5 C172.0,39.5 171.8,45.0 168.0,47.5 C166.5,48.5 164.2,48.6 162.8,47.8 C165.2,49.6 170.2,49.8 172.6,46.5 C174.2,43.8 173.5,38.8 170.5,34.5 Z"/>' +
        '<ellipse cx="164.2" cy="40.5" rx="2.1" ry="4.4" transform="rotate(14 164.2 40.5)" fill="#FFFAE0" opacity="0.92"/>' +
        '<circle cx="165.2" cy="34.2" r="1.2" fill="#FFFDF2"/>';
    } else if (meta.id === 'E17') {
      bodyPath = BODY_PATHS.upright;
      celMarkup = '<path fill="' + C.cel + '" d="' + celCrescentPath(0, 0, 0) + '"/>';
      hiMarkup = '<ellipse cx="75.5" cy="88.8" rx="17.2" ry="8.1" transform="rotate(-35 75.5 88.8)" fill="' + C.hi + '"/>' +
        '<ellipse cx="54.0" cy="109.0" rx="5.9" ry="4.0" transform="rotate(-53 54.0 109.0)" fill="' + C.hi + '"/>';
      leavesObj = uprightLeaves(C, leafStroke, '');
      var e17 = renderUprightEyes('starry', C.ink);
      eyeL = e17.eyeL; eyeR = e17.eyeR; pupilL = e17.pupilL; pupilR = e17.pupilR;
      browL = '<path fill="none" stroke="' + C.ink + '" stroke-width="3.6" stroke-linecap="round" d="M76.0,111.0 C80.5,106.2 86.8,105.5 91.0,108.5"/>';
      browR = '<path fill="none" stroke="' + C.ink + '" stroke-width="3.6" stroke-linecap="round" d="M164.0,108.5 C168.2,105.5 174.5,106.2 179.0,111.0"/>';
      mouth = openHappyMouth(127.5, 161.2, 39.2, 24.0, C.ink, C.tongue);
      cheeks = '<ellipse cx="68.1" cy="169.1" rx="11.6" ry="6.5" fill="' + C.cheek + '"/>' +
        '<ellipse cx="186.7" cy="169.0" rx="11.6" ry="6.5" fill="' + C.cheek + '"/>';
      prop = star4(52.9, 59.4, 11.2, 3.0, '#EFC983') +
        star4(194.5, 29.0, 9.0, 2.5, '#EFC983') +
        star4(212.6, 71.5, 6.2, 1.8, '#EFC983');
    } else if (meta.id === 'E18') {
      bodyPath = BODY_PATHS.upright;
      celMarkup = '<path fill="' + C.cel + '" d="' + celCrescentPath(0, 0, 0) + '"/>';
      hiMarkup = '<ellipse cx="75.5" cy="88.8" rx="17.2" ry="8.1" transform="rotate(-35 75.5 88.8)" fill="' + C.hi + '"/>' +
        '<ellipse cx="54.0" cy="109.0" rx="5.9" ry="4.0" transform="rotate(-53 54.0 109.0)" fill="' + C.hi + '"/>';
      leavesObj = uprightLeaves(C, leafStroke, '');
      var e18 = renderUprightEyes('happy_arc', C.ink);
      eyeL = e18.eyeL; eyeR = e18.eyeR;
      browL = '<path fill="none" stroke="' + C.ink + '" stroke-width="3.6" stroke-linecap="round" d="M76.5,119.5 C80.5,115.2 86.2,114.6 90.8,117.2"/>';
      browR = '<path fill="none" stroke="' + C.ink + '" stroke-width="3.6" stroke-linecap="round" d="M164.2,117.2 C168.8,114.6 174.5,115.2 178.5,119.5"/>';
      mouth = '<path fill="none" stroke="' + C.ink + '" stroke-width="4.4" stroke-linecap="round" d="M112.5,159.8 C119.0,169.5 136.0,169.5 142.5,159.8"/>';
      // E18 famously has left rosy cheek + right pale blue joy tear
      cheeks = '<ellipse cx="69.1" cy="161.7" rx="11.5" ry="6.2" fill="' + C.cheek + '"/>';
      dew = '<path fill="#B2CEE5" d="M181.2,152.5 C180.8,159.0 180.0,165.0 182.2,169.5 C184.0,173.2 188.5,173.5 190.2,169.5 C192.0,165.0 187.2,159.0 181.2,152.5 Z"/>' +
        '<path fill="#DCF0F9" opacity="0.9" d="M182.8,160.2 C182.2,163.5 182.6,166.8 184.0,168.2 C184.6,166.2 184.6,163.0 183.8,160.2 Z"/>';
      prop = laurelSprig('l', '#E8C57B') + laurelSprig('r', '#E8C57B');
    } else if (meta.id === 'E14') {
      bodyPath = BODY_PATHS.E14;
      celMarkup = '<g transform="rotate(10.5 128 158)"><path fill="' + C.cel + '" d="' + celCrescentPath(2, 4, 0) + '"/></g>';
      hiMarkup = '<ellipse cx="87.3" cy="90.9" rx="17.0" ry="8.5" transform="rotate(-25.7 87.3 90.9)" fill="' + C.hi + '"/>' +
        '<ellipse cx="64.5" cy="107.5" rx="5.7" ry="4.0" transform="rotate(-45 64.5 107.5)" fill="' + C.hi + '"/>';
      leavesObj = uprightLeaves(C, leafStroke, 'translate(14 14) rotate(12 128 49)');
      eyeL = '<g transform="rotate(11 85 142)"><path fill="none" stroke="' + C.ink + '" stroke-width="5.6" stroke-linecap="round" d="M70.5,147.0 C75.5,135.8 94.5,135.8 99.5,147.0"/></g>';
      eyeR = '<g transform="rotate(11 161 153)"><path fill="none" stroke="' + C.ink + '" stroke-width="5.6" stroke-linecap="round" d="M146.5,158.0 C151.5,146.8 170.5,146.8 175.5,158.0"/></g>';
      browL = '<path fill="none" stroke="' + C.ink + '" stroke-width="3.6" stroke-linecap="round" d="M76.5,116.5 C81.5,112.0 88.5,112.0 94.0,115.2"/>';
      browR = '<path fill="none" stroke="' + C.ink + '" stroke-width="3.6" stroke-linecap="round" d="M162.0,123.5 C167.8,123.0 174.5,126.2 178.0,131.0"/>';
      mouth = '<g transform="rotate(11 121 168)"><path fill="none" stroke="' + C.ink + '" stroke-width="4.6" stroke-linecap="round" d="M108.5,163.5 C115.0,174.2 127.0,174.2 133.5,163.5"/></g>';
      cheeks = '<ellipse cx="62.7" cy="160.2" rx="11.6" ry="6.5" transform="rotate(10 62.7 160.2)" fill="' + C.cheek + '"/>' +
        '<ellipse cx="177.9" cy="176.7" rx="11.6" ry="6.5" transform="rotate(10 177.9 176.7)" fill="' + C.cheek + '"/>';
    } else if (meta.id === 'E11') {
      bodyPath = BODY_PATHS.E11;
      celMarkup = '<g transform="rotate(-17 126 156)"><path fill="' + C.cel + '" d="' + celCrescentPath(-2, 4, 0) + '"/></g>';
      hiMarkup = '<ellipse cx="63.8" cy="108.9" rx="16.7" ry="8.3" transform="rotate(-47.1 63.8 108.9)" fill="' + C.hi + '"/>' +
        '<ellipse cx="48.0" cy="131.9" rx="5.7" ry="3.9" transform="rotate(-58 48.0 131.9)" fill="' + C.hi + '"/>';
      leavesObj = uprightLeaves(C, leafStroke, 'translate(-22 14) rotate(-17 128 49)');
      eyeL = '<g transform="rotate(-17 88 154)">' +
        '<ellipse cx="88.0" cy="154.0" rx="16.8" ry="17.8" fill="#FFFDFB" stroke="' + C.ink + '" stroke-width="2.1"/>' +
        '<path fill="none" stroke="' + C.ink + '" stroke-width="3.8" stroke-linecap="round" d="M72.0,148.0 C75.8,137.0 93.2,134.0 102.2,143.0"/>' +
        '</g>';
      eyeR = '<g transform="rotate(-17 164 136)">' +
        '<ellipse cx="164.0" cy="136.0" rx="17.0" ry="18.0" fill="#FFFDFB" stroke="' + C.ink + '" stroke-width="2.1"/>' +
        '<path fill="none" stroke="' + C.ink + '" stroke-width="3.8" stroke-linecap="round" d="M180.0,130.0 C176.2,119.0 158.8,116.0 149.8,125.0"/>' +
        '</g>';
      pupilL = '<circle cx="94.6" cy="154.7" r="13.0" fill="' + C.ink + '"/><circle cx="88.8" cy="149.2" r="3.5" fill="#FFFDFB"/>';
      pupilR = '<circle cx="159.1" cy="139.0" r="13.0" fill="' + C.ink + '"/><circle cx="152.8" cy="133.5" r="3.5" fill="#FFFDFB"/>';
      browL = '<path fill="none" stroke="' + C.ink + '" stroke-width="4.0" stroke-linecap="round" d="M68.0,126.0 C74.0,124.2 80.5,121.0 84.5,115.2"/>';
      browR = '<path fill="none" stroke="' + C.ink + '" stroke-width="4.0" stroke-linecap="round" d="M146.5,99.0 C152.0,94.0 160.5,94.8 166.5,99.2"/>';
      mouth = '<g transform="rotate(-16 131.5 166)">' + openHappyMouth(131.5, 156.5, 31.0, 20.0, C.ink, C.tongue) + '</g>';
      cheeks = '<ellipse cx="75.8" cy="183.4" rx="11.6" ry="6.5" transform="rotate(-17 75.8 183.4)" fill="' + C.cheek + '"/>' +
        '<ellipse cx="187.8" cy="156.2" rx="11.6" ry="6.5" transform="rotate(-17 187.8 156.2)" fill="' + C.cheek + '"/>';
    } else if (meta.id === 'E15') {
      bodyPath = BODY_PATHS.E15;
      celMarkup = '<path fill="' + C.cel + '" d="' + celCrescentPath(-4, 1, 2) + '"/>';
      hiMarkup = '<ellipse cx="80.9" cy="86.6" rx="16.6" ry="8.4" transform="rotate(-34.4 80.9 86.6)" fill="' + C.hi + '"/>' +
        '<ellipse cx="60.8" cy="106.6" rx="5.7" ry="3.7" transform="rotate(-52.5 60.8 106.6)" fill="' + C.hi + '"/>';
      leavesObj = uprightLeaves(C, leafStroke, 'translate(0 0) scale(0.95 1)');
      eyeL = '<path fill="none" stroke="' + C.ink + '" stroke-width="5.5" stroke-linecap="round" d="M77.0,143.5 C82.0,133.2 97.5,133.2 102.5,143.5"/>';
      eyeR = '<path fill="none" stroke="' + C.ink + '" stroke-width="5.5" stroke-linecap="round" d="M153.0,143.5 C158.0,133.2 173.5,133.2 178.5,143.5"/>';
      browL = '<path fill="none" stroke="' + C.ink + '" stroke-width="3.8" stroke-linecap="round" d="M81.2,115.2 C86.5,115.5 92.2,113.0 95.0,109.2"/>';
      browR = '<path fill="none" stroke="' + C.ink + '" stroke-width="3.8" stroke-linecap="round" d="M161.0,109.2 C163.8,113.0 169.5,115.5 174.8,115.2"/>';
      // Tall oval yawn mouth with small coral tongue
      mouth = '<ellipse cx="127.7" cy="160.8" rx="11.0" ry="13.2" fill="' + C.ink + '"/>' +
        '<ellipse cx="127.9" cy="167.2" rx="7.0" ry="5.0" fill="' + C.tongue + '"/>';
      cheeks = '<ellipse cx="71.7" cy="156.3" rx="10.8" ry="5.9" fill="' + C.cheek + '"/>' +
        '<ellipse cx="183.7" cy="156.2" rx="10.8" ry="5.9" fill="' + C.cheek + '"/>';
    } else if (meta.id === 'E19') {
      bodyPath = BODY_PATHS.E19;
      celMarkup = '<path fill="' + C.cel + '" d="' + celCrescentPath(1, -2, -2) + '"/>';
      hiMarkup = '<ellipse cx="74.9" cy="85.8" rx="18.0" ry="8.5" transform="rotate(-34 74.9 85.8)" fill="' + C.hi + '"/>' +
        '<ellipse cx="53.8" cy="105.6" rx="5.6" ry="4.2" transform="rotate(-46.5 53.8 105.6)" fill="' + C.hi + '"/>';
      leavesObj = uprightLeaves(C, leafStroke, 'translate(8 2) scale(0.93 0.96)');
      var e19 = renderUprightEyes('dot_glint', C.ink);
      eyeL = e19.eyeL; eyeR = e19.eyeR; pupilL = e19.pupilL; pupilR = e19.pupilR;
      browL = '<path fill="none" stroke="' + C.ink + '" stroke-width="3.6" stroke-linecap="round" d="M75.8,113.5 C79.5,109.5 84.5,109.0 88.2,111.5"/>';
      browR = '<path fill="none" stroke="' + C.ink + '" stroke-width="3.6" stroke-linecap="round" d="M167.2,111.5 C171.0,109.0 176.0,109.5 179.8,113.5"/>';
      mouth = '<path fill="none" stroke="' + C.ink + '" stroke-width="4.4" stroke-linecap="round" d="M116.5,147.8 C122.0,156.2 134.0,156.2 139.5,147.8"/>';
      cheeks = '<ellipse cx="71.7" cy="156.6" rx="10.0" ry="5.4" fill="' + C.cheek + '"/>' +
        '<ellipse cx="183.4" cy="156.6" rx="10.0" ry="5.4" fill="' + C.cheek + '"/>';
      // Warm butter-gold cozy wrapped scarf (band + soft knot + flared draped tail)
      prop = '<path fill="#F3D18B" d="M20.0,152.5 C14.5,158.0 14.5,175.0 19.5,183.5 C57.0,206.0 128.0,213.5 196.0,200.5 C215.0,196.8 228.5,191.2 236.0,183.5 C240.0,174.5 239.0,157.5 233.0,150.5 C220.5,162.5 197.0,173.5 168.0,178.5 C128.0,184.8 66.0,182.5 20.0,152.5 Z"/>' +
        '<path fill="none" stroke="#E0B66B" stroke-width="2.2" stroke-linecap="round" d="M22.5,173.5 C68.0,198.0 135.0,202.5 196.0,190.0 C212.0,186.5 225.0,181.0 234.0,173.5"/>' +
        '<path fill="#DFB66C" opacity="0.58" d="M161.0,178.0 C175.0,173.5 186.0,170.5 192.0,173.5 C195.5,180.0 193.0,196.0 183.0,201.5 C173.0,203.0 163.0,203.0 156.0,203.5 Z"/>' +
        '<path fill="#F6D898" stroke="#E1B86E" stroke-width="1.5" stroke-linejoin="round" d="M160.5,178.0 C162.5,169.0 174.5,168.5 185.0,174.5 C189.5,181.0 188.0,193.5 182.0,201.5 C173.0,204.0 162.5,203.0 157.5,196.0 C157.0,189.0 158.5,183.0 160.5,178.0 Z"/>';
      scarfTail = '<path fill="#F5D694" d="M174.5,175.0 C182.0,170.8 192.5,171.8 198.8,182.5 C206.8,196.0 216.2,209.2 225.5,218.5 C227.0,220.5 225.8,223.2 223.0,225.2 C216.0,230.0 207.0,234.2 199.0,235.8 C192.0,236.2 187.5,230.5 181.8,217.5 C175.5,203.5 171.0,189.5 167.5,179.5 Z"/>' +
        '<path fill="#E1B76B" opacity="0.42" d="M173.5,181.0 C178.5,193.5 184.5,213.0 193.5,231.0 C190.0,230.5 186.5,227.0 181.8,217.5 C175.5,203.5 171.0,189.5 167.5,179.5 Z"/>' +
        '<path fill="none" stroke="#E0B66B" stroke-width="1.8" stroke-linecap="round" d="M180.5,177.0 C187.0,191.0 194.0,207.0 202.5,221.0"/>';
    } else if (meta.id === 'E12') {
      bodyPath = BODY_PATHS.E12;
      celMarkup = '<path fill="' + C.cel + '" d="' + celCrescentPath(0, 1, 1) + '"/>';
      hiMarkup = '<ellipse cx="77.1" cy="93.8" rx="17.3" ry="8.4" transform="rotate(-34 77.1 93.8)" fill="' + C.hi + '"/>' +
        '<ellipse cx="55.8" cy="113.4" rx="5.8" ry="4.1" transform="rotate(-50.6 55.8 113.4)" fill="' + C.hi + '"/>';
      leavesObj = uprightLeaves(C, leafStroke, 'translate(2 4)');
      // Side-eye: crisp flat-topped sclera half-ovals, espresso pupils pushed hard RIGHT
      var lidClipL = uid + '-eyel';
      var lidClipR = uid + '-eyer';
      eyeL = '<clipPath id="' + lidClipL + '"><path d="M68.0,138.0 L108.5,138.0 C107.2,153.2 98.5,161.6 87.2,161.6 C75.2,161.6 69.0,153.2 68.0,138.0 Z"/></clipPath>' +
        '<path fill="#FFFEFD" stroke="' + C.ink + '" stroke-width="2.0" stroke-linejoin="round" d="M68.0,138.0 L108.5,138.0 C107.2,153.2 98.5,161.6 87.2,161.6 C75.2,161.6 69.0,153.2 68.0,138.0 Z"/>';
      pupilL = '<g clip-path="url(#' + lidClipL + ')"><circle cx="99.0" cy="144.2" r="11.2" fill="' + C.ink + '"/></g>' +
        '<path fill="none" stroke="' + C.ink + '" stroke-width="4.9" stroke-linecap="round" d="M65.8,138.0 L110.8,138.0"/>';
      eyeR = '<clipPath id="' + lidClipR + '"><path d="M146.5,138.0 L187.5,138.0 C186.2,153.2 178.0,161.6 166.5,161.6 C154.5,161.6 147.8,153.2 146.5,138.0 Z"/></clipPath>' +
        '<path fill="#FFFEFD" stroke="' + C.ink + '" stroke-width="2.0" stroke-linejoin="round" d="M146.5,138.0 L187.5,138.0 C186.2,153.2 178.0,161.6 166.5,161.6 C154.5,161.6 147.8,153.2 146.5,138.0 Z"/>';
      pupilR = '<g clip-path="url(#' + lidClipR + ')"><circle cx="178.2" cy="144.2" r="11.2" fill="' + C.ink + '"/></g>' +
        '<path fill="none" stroke="' + C.ink + '" stroke-width="4.9" stroke-linecap="round" d="M145.0,138.0 L189.5,138.0"/>';
      browL = '<path fill="none" stroke="' + C.ink + '" stroke-width="5.6" stroke-linecap="round" d="M74.5,127.0 C86.0,127.8 97.5,129.8 108.5,125.8"/>';
      browR = '<path fill="none" stroke="' + C.ink + '" stroke-width="5.4" stroke-linecap="round" d="M148.0,117.5 C158.0,109.5 170.0,108.5 182.0,116.5"/>' +
        '<path fill="none" stroke="' + C.ink + '" stroke-width="2.4" stroke-linecap="round" opacity="0.7" d="M142.8,113.5 C141.2,116.8 141.8,120.2 143.6,122.5"/>';
      mouth = '<path fill="none" stroke="' + C.ink + '" stroke-width="4.5" stroke-linecap="round" d="M119.5,172.0 C128.0,173.4 138.5,172.2 144.5,168.0"/>' +
        '<path fill="none" stroke="' + C.ink + '" stroke-width="3.2" stroke-linecap="round" d="M142.5,165.5 C144.5,167.2 145.8,169.2 145.5,171.5"/>';
      cheeks = '<ellipse cx="67.4" cy="169.6" rx="11.6" ry="6.5" fill="' + C.cheek + '"/>' +
        '<ellipse cx="187.5" cy="169.7" rx="11.6" ry="6.5" fill="' + C.cheek + '"/>';
    } else if (meta.id === 'v2_089') {
      // Hand-inked cocoa 3/4 study co-worker: exact contour match (glasses, blep tongue, yellow pencil, open notebook)
      bodyPath = BODY_PATHS.v2_089;
      groundShadow = '<ellipse cx="73" cy="211" rx="54" ry="10.5" fill="#E4D3C2" opacity="0.78"/>' +
        '<path fill="#DFCFC0" opacity="0.62" d="M84,222 L131,250 L238,221 L188,200 Z"/>';
      celMarkup = '<path fill="#CC5734" opacity="0.72" d="M140,56 C172,72 186,104 186,144 C186,174 172,196 138,207 L200,214 L200,50 Z"/>';
      hiMarkup = '<ellipse cx="80" cy="74" rx="18.0" ry="7.4" transform="rotate(-24 80 74)" fill="#F7B388"/>' +
        '<ellipse cx="56" cy="90" rx="5.2" ry="3.5" transform="rotate(-38 56 90)" fill="#F7B388"/>';
      // Exact taller left leaf (106..132, y=5..50) + lower fuller sweeping right leaf (132..188, y=22..52)
      var sSt = inked ? ' stroke="#5A6336" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"' : '';
      leavesObj = {
        stem: '<g class="fm-stem"><path fill="none" stroke="' + C.ink + '" stroke-width="2.2" stroke-linecap="round" d="M113,60 C120,63.5 129,63.5 135,59.5"/>' +
          '<path fill="#869D50"' + sSt + ' d="M122.0,61.0 C123.0,47.0 126.0,39.0 130.5,31.5 L138.0,34.0 C133.5,42.0 130.5,50.0 130.0,61.0 Z"/></g>',
        leafL: '<g class="fm-leaf-l" style="transform-origin:128px 49px"><path fill="#A8BF6E"' + sSt +
          ' d="M130.5,35.5 C129.0,19.0 121.0,7.0 109.5,5.0 C104.5,14.5 107.0,31.0 118.5,39.5 C123.5,42.8 128.0,41.0 130.5,35.5 Z"/>' +
          '<path fill="none" stroke="#647143" stroke-width="2.1" stroke-linecap="round" d="M128.5,34.5 C123.5,24.5 117.5,16.0 112.5,9.5"/></g>',
        leafR: '<g class="fm-leaf-r" style="transform-origin:128px 49px"><path fill="#A8BF6E"' + sSt +
          ' d="M133.0,36.0 C145.5,25.5 164.0,22.0 186.5,27.0 C183.0,40.0 172.0,49.0 155.0,50.0 C144.5,50.5 136.5,45.0 133.0,36.0 Z"/>' +
          '<path fill="none" stroke="#647143" stroke-width="2.1" stroke-linecap="round" d="M136.0,37.0 C150.0,32.5 164.5,31.0 179.5,31.0"/></g>'
      };
      // Bold espresso eyes behind softly tinted wireframe lenses
      eyeL = '<circle cx="122.0" cy="140.0" r="11.2" fill="' + C.ink + '"/>';
      eyeR = '<circle cx="171.5" cy="134.0" r="10.4" fill="' + C.ink + '"/>';
      pupilL = '<circle cx="119.0" cy="136.2" r="3.1" fill="#FFFDF8"/>';
      pupilR = '<circle cx="168.8" cy="130.6" r="2.8" fill="#FFFDF8"/>';
      // Happy smirk + cute pink blep tongue on left corner
      mouth = '<path fill="#E57971" stroke="' + C.ink + '" stroke-width="2.4" stroke-linejoin="round" d="M133.5,160.5 C127.0,157.0 125.0,150.5 130.2,148.8 C134.5,147.8 138.8,153.5 137.5,159.5 Z"/>' +
        '<path fill="none" stroke="' + C.ink + '" stroke-width="2.8" stroke-linecap="round" d="M130.5,157.5 C135.0,165.5 147.5,166.5 155.5,159.5"/>';
      cheeks = '<ellipse cx="95.0" cy="151.0" rx="11.0" ry="6.2" transform="rotate(-12 95 151)" fill="#EE8B6A" opacity="0.84"/>' +
        '<ellipse cx="184.5" cy="144.0" rx="7.6" ry="5.0" transform="rotate(-10 184.5 144)" fill="#EE8B6A" opacity="0.80"/>';
      // Open notebook extended lower-right (84,218 -> 132,249 -> 186,238 -> 238,220 -> 188,195) + pencil + arms
      var bkSt = inked ? ' stroke="' + C.ink + '" stroke-width="2.9" stroke-linejoin="round" stroke-linecap="round"' : '';
      prop =
        '<g class="fm-glasses">' +
        '<path fill="none" stroke="' + C.ink + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M92.0,126.5 L59.0,111.5 C53.5,109.2 49.5,112.0 48.5,116.5"/>' +
        '<ellipse cx="119.5" cy="135.5" rx="27.5" ry="26.8" fill="#FFFDF4" fill-opacity="0.09" stroke="' + C.ink + '" stroke-width="3.4"/>' +
        '<ellipse cx="176.5" cy="131.5" rx="23.5" ry="25.5" fill="#FFFDF4" fill-opacity="0.09" stroke="' + C.ink + '" stroke-width="3.4"/>' +
        '<path fill="none" stroke="' + C.ink + '" stroke-width="3.4" stroke-linecap="round" d="M146.8,130.0 C149.2,126.0 152.0,126.0 154.0,129.5"/>' +
        '<path fill="none" stroke="#FFFDF5" stroke-width="2.8" stroke-linecap="round" opacity="0.46" d="M102.5,125.0 L116.5,114.8"/>' +
        '<path fill="none" stroke="#FFFDF5" stroke-width="2.4" stroke-linecap="round" opacity="0.42" d="M163.5,121.5 L175.0,112.2"/>' +
        '</g>' +
        '<path fill="#9B6740"' + bkSt + ' d="M84.0,219.0 L132.0,249.5 L186.0,238.5 L238.5,221.0 L187.0,196.5 Z"/>' +
        '<path fill="#EEDCB9"' + bkSt + ' d="M89.0,215.5 L132.0,243.0 L180.0,229.0 L143.0,198.0 Z"/>' +
        '<path fill="#EEDCB9"' + bkSt + ' d="M180.0,229.0 L235.0,214.5 L193.0,192.5 L143.0,198.0 Z"/>' +
        '<path fill="#FFF8E5"' + bkSt + ' d="M91.5,211.0 C110.0,202.0 132.0,195.5 144.0,196.5 L180.0,223.5 C161.0,225.5 142.0,232.0 132.0,238.5 Z"/>' +
        '<path fill="#FFF8E5"' + bkSt + ' d="M180.0,223.5 L232.0,209.5 C216.0,200.5 201.0,191.5 184.0,188.5 C169.5,187.0 155.5,191.0 144.0,196.5 Z"/>' +
        '<path fill="none" stroke="#8C7B65" stroke-width="1.8" stroke-linecap="round" d="M126.0,217.0 Q139.0,212.0 151.0,213.5 M131.0,225.0 Q146.0,220.0 158.0,221.5 M184.0,205.0 Q196.0,201.0 207.0,202.5 M189.0,212.5 Q202.0,209.0 216.0,209.0"/>' +
        '<g transform="rotate(-34 116 193)">' +
        '<rect x="109.5" y="160.0" width="12.5" height="9.0" rx="3.0" fill="#E68373"' + bkSt.replace('2.9', '2.3') + '/>' +
        '<rect x="109.5" y="167.5" width="12.5" height="6.0" fill="#D8D2C8"' + bkSt.replace('2.9', '2.3') + '/>' +
        '<rect x="109.5" y="173.0" width="12.5" height="29.0" fill="#EAB247"' + bkSt.replace('2.9', '2.3') + '/>' +
        '<polygon points="109.5,202.0 122.0,202.0 115.7,216.5" fill="#F2D1A0"' + bkSt.replace('2.9', '2.3') + '/>' +
        '<polygon points="113.6,211.4 117.8,211.4 115.7,216.5" fill="#4B2B1E"/>' +
        '</g>' +
        '<path fill="' + C.terra + '"' + bodyStroke + ' d="M81.0,164.0 C85.0,183.0 96.5,196.0 113.5,196.0 C121.5,196.0 125.0,190.5 122.0,184.5 C118.5,179.0 108.5,180.5 103.0,176.5"/>' +
        '<path fill="' + C.terra + '"' + bodyStroke + ' d="M185.0,166.0 C200.5,175.0 205.0,189.5 198.0,199.0 C191.5,205.5 179.0,202.5 175.5,195.0 C173.5,190.5 177.5,184.5 183.5,185.0"/>' +
        '<path fill="none" stroke="' + C.ink + '" stroke-width="2.0" stroke-linecap="round" d="M183.5,194.0 L181.5,199.5 M190.0,195.5 L188.5,201.0"/>';
    } else if (meta.id === 'v2_095') {
      // Hand-inked cocoa upright egg drop with tucked feet, closed eyes, steaming ceramic teacup
      bodyPath = BODY_PATHS.v2_095;
      groundShadow = '<ellipse cx="127.5" cy="236.5" rx="90" ry="13.5" fill="#E3D3C4" opacity="0.82"/>';
      celMarkup = '<path fill="' + C.cel + '" opacity="0.65" d="M168,66 C204,90 218,132 216,174 C213,209 194,230 156,238 L228,244 L228,50 Z"/>';
      hiMarkup = '<ellipse cx="83.0" cy="80.5" rx="16.5" ry="7.4" transform="rotate(-34 83.0 80.5)" fill="#F7B388"/>' +
        '<ellipse cx="64.0" cy="99.0" rx="5.0" ry="3.5" transform="rotate(-48 64.0 99.0)" fill="#F7B388"/>';
      var sSt95 = inked ? ' stroke="#5A6336" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"' : '';
      leavesObj = {
        stem: '<g class="fm-stem"><path fill="none" stroke="' + C.ink + '" stroke-width="2.2" stroke-linecap="round" d="M117,57 C122,60 133,60 138,57"/>' +
          '<path fill="#869D50"' + sSt95 + ' d="M123.5,58.0 C123.5,47.0 124.5,38.0 122.0,32.0 L130.5,32.0 C130.5,38.0 130.5,47.0 130.5,58.0 Z"/></g>',
        leafL: '<g class="fm-leaf-l" style="transform-origin:128px 49px"><path fill="#A6BE6D"' + sSt95 +
          ' d="M124.5,34.5 C115.0,22.5 98.0,14.0 81.5,14.5 C83.5,27.0 92.5,37.0 107.0,39.5 C115.0,40.8 121.0,39.0 124.5,34.5 Z"/>' +
          '<path fill="none" stroke="#647143" stroke-width="2.0" stroke-linecap="round" d="M122.0,34.2 C110.5,27.5 99.0,22.0 89.5,19.2"/></g>',
        leafR: '<g class="fm-leaf-r" style="transform-origin:128px 49px"><path fill="#A6BE6D"' + sSt95 +
          ' d="M128.5,34.0 C136.0,20.0 148.0,8.5 164.0,7.0 C166.0,18.0 160.5,31.0 147.5,37.0 C139.5,40.8 132.5,39.5 128.5,34.0 Z"/>' +
          '<path fill="none" stroke="#647143" stroke-width="2.0" stroke-linecap="round" d="M131.0,33.5 C140.5,25.5 150.0,18.0 158.0,13.0"/></g>'
      };
      // Peaceful downward curved closed eyes (∪ ∪)
      eyeL = '<path fill="none" stroke="' + C.ink + '" stroke-width="4.6" stroke-linecap="round" d="M77.5,123.5 C83.5,130.5 95.5,130.5 101.5,123.5"/>';
      eyeR = '<path fill="none" stroke="' + C.ink + '" stroke-width="4.6" stroke-linecap="round" d="M153.5,123.5 C159.5,130.5 171.5,130.5 177.5,123.5"/>';
      mouth = '<path fill="none" stroke="' + C.ink + '" stroke-width="4.2" stroke-linecap="round" d="M115.5,135.5 C121.5,142.8 133.5,142.8 139.5,135.5"/>';
      cheeks = '<ellipse cx="76.2" cy="136.7" rx="11.0" ry="6.2" fill="#EE8B6A" opacity="0.88"/>' +
        '<ellipse cx="179.0" cy="136.4" rx="11.0" ry="6.2" fill="#EE8B6A" opacity="0.88"/>';
      // Tucked feet + cozy ceramic teacup + hugging arms (open seamless shoulder join!)
      var cupSt = inked ? ' stroke="' + C.ink + '" stroke-width="3.0" stroke-linejoin="round" stroke-linecap="round"' : '';
      prop =
        '<ellipse cx="83.0" cy="227.0" rx="18.0" ry="15.0" transform="rotate(-18 83 227)" fill="' + C.terra + '"' + bodyStroke + '/>' +
        '<ellipse cx="172.0" cy="227.0" rx="18.0" ry="15.0" transform="rotate(18 172 227)" fill="' + C.terra + '"' + bodyStroke + '/>' +
        '<path fill="none" stroke="' + C.ink + '" stroke-width="6.6" stroke-linecap="round" d="M114.5,175.0 C96.5,173.5 96.5,196.5 117.0,196.0"/>' +
        '<path fill="none" stroke="#F8E2C6" stroke-width="2.6" stroke-linecap="round" d="M114.5,175.0 C96.5,173.5 96.5,196.5 117.0,196.0"/>' +
        '<path fill="#F8E2C6"' + cupSt + ' d="M121.0,199.5 C124.0,206.5 148.0,206.5 151.0,199.5 Z"/>' +
        '<path fill="#FBE8D0"' + cupSt + ' d="M111.5,168.0 C112.0,192.0 120.0,203.0 136.0,203.0 C152.0,203.0 160.0,192.0 160.5,168.0 Z"/>' +
        '<path fill="#F0C79C" opacity="0.55" d="M144.0,171.0 C145.0,189.0 140.5,199.5 133.0,202.0 C148.0,203.0 158.0,192.0 159.0,169.5 Z"/>' +
        '<ellipse cx="136.0" cy="168.0" rx="24.5" ry="7.4" fill="#FFF3E0"' + cupSt + '/>' +
        '<ellipse cx="136.0" cy="169.0" rx="19.5" ry="4.8" fill="#A95826"/>' +
        '<path fill="none" stroke="#D88E56" stroke-width="1.6" stroke-linecap="round" d="M124.5,168.5 C129.0,166.5 141.0,166.2 146.5,168.2"/>' +
        // Hugging arms (seamless fill + cocoa outer crease only!)
        '<path fill="' + C.terra + '" d="M62.5,160.0 C66.0,184.0 86.0,193.5 107.0,190.5 C114.0,189.5 117.0,183.5 113.0,177.8 C108.0,173.2 92.5,174.5 82.0,164.5 Z"/>' +
        '<path fill="none"' + bodyStroke + ' d="M62.5,162.0 C67.0,184.0 86.5,193.5 107.0,190.5 C114.0,189.5 117.0,183.5 113.0,177.8 C108.0,173.2 92.5,174.5 82.0,164.5"/>' +
        '<path fill="' + C.terra + '" d="M192.5,160.0 C189.0,184.0 169.0,193.5 157.0,190.5 C150.0,189.5 147.0,183.5 152.0,177.8 C157.0,173.2 166.5,174.0 175.0,164.5 Z"/>' +
        '<path fill="none"' + bodyStroke + ' d="M192.5,162.0 C188.0,184.0 169.0,193.5 157.0,190.5 C150.0,189.5 147.0,183.5 152.0,177.8 C157.0,173.2 166.5,174.0 175.0,164.5"/>';
      steam = '<path fill="none" stroke="#FFF6E8" stroke-width="2.9" stroke-linecap="round" opacity="0.72" d="M128.5,159.5 C124.5,152.5 132.5,147.0 128.0,140.5"/>' +
        '<path fill="none" stroke="#FFF6E8" stroke-width="3.1" stroke-linecap="round" opacity="0.78" d="M137.0,158.5 C133.5,150.0 142.5,144.5 136.5,135.5"/>' +
        '<path fill="none" stroke="#FFF6E8" stroke-width="2.5" stroke-linecap="round" opacity="0.64" d="M145.0,160.5 C142.5,154.5 148.5,150.0 144.5,144.0"/>';
    }

    // Optional dark-mode subtle inner rim glint (NEVER thick dark borders on lineless E*)
    var darkRim = theme === 'dark'
      ? '<path fill="none" stroke="#F5A482" stroke-width="3.2" opacity="0.18" d="' + bodyPath + '"/>'
      : '';

    var bodyFill = silhouette ? '#1F1B1A' : C.terra;
    var silLeafFill = '#1F1B1A';

    var bodyGroup =
      '<g class="fm-body-wrap">' +
      groundShadow +
      (silhouette
        ? '<path class="fm-body" fill="' + bodyFill + '" d="' + bodyPath + '"/>' +
          '<g class="fm-cel"></g><g class="fm-hi"></g>'
        : '<g class="fm-body">' +
            '<path fill="' + bodyFill + '" d="' + bodyPath + '"/>' +
          '</g>' +
          '<g class="fm-cel" clip-path="url(#' + clipId + ')">' + celMarkup + darkRim + '</g>' +
          '<g class="fm-hi" clip-path="url(#' + clipId + ')">' + hiMarkup + '</g>' +
          (inked ? '<path fill="none" stroke="' + C.outline + '" stroke-width="' + C.outlineW + '" stroke-linejoin="round" stroke-linecap="round" d="' + bodyPath + '"/>' : '')
      ) +
      '</g>';

    var leavesGroup = noLeaves
      ? '<g class="fm-leaves"><g class="fm-stem"></g><g class="fm-leaf-l" style="transform-origin:128px 49px"></g><g class="fm-leaf-r" style="transform-origin:128px 49px"></g></g>'
      : (silhouette
          ? '<g class="fm-leaves" style="fill:' + silLeafFill + '">' +
              (leavesObj.stem + leavesObj.leafL + leavesObj.leafR)
                .replace(/fill="(?!none)[^"]+"/g, 'fill="' + silLeafFill + '"')
                .replace(/stroke="[^"]+"/g, 'stroke="' + silLeafFill + '"') +
            '</g>'
          : '<g class="fm-leaves">' + leavesObj.stem + leavesObj.leafL + leavesObj.leafR + '</g>');

    var faceGroup = silhouette
      ? '<g class="fm-face"><g class="fm-cheeks"></g><g class="fm-eye-l"></g><g class="fm-eye-r"></g><g class="fm-pupil-l"></g><g class="fm-pupil-r"></g><g class="fm-brow-l"></g><g class="fm-brow-r"></g><g class="fm-mouth"></g></g>'
      : '<g class="fm-face">' +
          '<g class="fm-cheeks">' + cheeks + '</g>' +
          '<g class="fm-eye-l">' + eyeL + '</g>' +
          '<g class="fm-eye-r">' + eyeR + '</g>' +
          '<g class="fm-pupil-l">' + pupilL + '</g>' +
          '<g class="fm-pupil-r">' + pupilR + '</g>' +
          '<g class="fm-brow-l">' + browL + '</g>' +
          '<g class="fm-brow-r">' + browR + '</g>' +
          '<g class="fm-mouth">' + mouth + '</g>' +
        '</g>';

    var propGroup = silhouette
      ? '<g class="fm-prop"></g><g class="fm-scarf-tail"></g><g class="fm-dew"></g><g class="fm-steam"></g><g class="fm-smear"></g>'
      : '<g class="fm-prop">' + prop + '</g>' +
        '<g class="fm-scarf-tail">' + scarfTail + '</g>' +
        '<g class="fm-dew">' + dew + '</g>' +
        '<g class="fm-steam">' + steam + '</g>' +
        '<g class="fm-smear">' + smear + '</g>';

    // For silhouette mode, also preserve prop silhouette contours on E18/E19/E16/v2_089/v2_095 if needed
    if (silhouette && (meta.id === 'E19' || meta.id === 'v2_089' || meta.id === 'v2_095')) {
      propGroup = '<g class="fm-prop">' + prop.replace(/fill="(?!none)[^"]+"/g, 'fill="' + silLeafFill + '"').replace(/stroke="[^"]+"/g, 'stroke="' + silLeafFill + '"') + '</g>' +
        '<g class="fm-scarf-tail">' + scarfTail.replace(/fill="(?!none)[^"]+"/g, 'fill="' + silLeafFill + '"') + '</g>' +
        '<g class="fm-dew"></g><g class="fm-steam"></g><g class="fm-smear"></g>';
    }

    var defs = '<defs><clipPath id="' + clipId + '"><path d="' + bodyPath + '"/></clipPath></defs>';
    // Layer order: body behind leaves/face/props; for v2_089 & v2_095 keep leaves above body, props over lower body
    return defs + '<g class="fm-root">' + leavesGroup + bodyGroup + faceGroup + propGroup + '</g>';
  }

  function getPartsMarkup(id, uid, opts) {
    return buildScene(id, safeUid(uid), opts);
  }

  function render(id, opts) {
    var o = opts || {};
    var meta = findMeta(id);
    var uid = safeUid(o.uid);
    var sizeAttr = '';
    if (o.size) {
      sizeAttr = ' width="' + o.size + '" height="' + o.size + '"';
    } else {
      if (o.width) sizeAttr += ' width="' + o.width + '"';
      if (o.height) sizeAttr += ' height="' + o.height + '"';
    }
    var cls = 'fm-svg fm-id-' + meta.id.toLowerCase() + (o.className ? ' ' + o.className : '');
    var label = o.ariaLabel || meta.name;
    var titleEl = o.title ? '<title>' + String(o.title).replace(/</g, '&lt;') + '</title>' : '';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" class="' + cls + '"' +
      sizeAttr + ' role="img" aria-label="' + String(label).replace(/"/g, '&quot;') + '">' +
      titleEl + getPartsMarkup(meta.id, uid, o) + '</svg>';
  }

  var api = {
    TOP10_META: TOP10_META,
    getBodyPath: getBodyPath,
    getPartsMarkup: getPartsMarkup,
    render: render
  };

  if (root) {
    root.FlowMascotSVG = api;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
