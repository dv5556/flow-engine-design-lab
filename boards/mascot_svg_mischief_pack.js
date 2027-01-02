/*!
 * mascot_svg_mischief_pack.js
 * 9 Precision-Articulated Mischief & Easter-Egg SVG Twins (extends FlowMascotSVG -> 20 total!).
 * Does NOT modify mascot_svg_replica.js — wraps getPartsMarkup & render cleanly.
 * Every eye, lid, sclera, pupil, brow, mouth, tongue, cheek, sweat, leaf, arm,
 * box flap, torn eye-hole, bush layer, spiral, skull hinge lid & bindle brain
 * lives in its own .fm-* <g> layer with explicit transform-origin pivots.
 */
(function (root) {
  'use strict';

  var BASE = root && root.FlowMascotSVG;
  if (!BASE || !Array.isArray(BASE.TOP10_META)) return;

  var origGetParts = BASE.getPartsMarkup;
  var origRender = BASE.render;
  var NS_SEQ = 0;

  var MISCHIEF_META = [
    {
      id: 'E13',
      name: 'Playful Betrayal',
      score: 9.67,
      tier: 'S+',
      deg: 'leak_lv2',
      style: 'lineless',
      src: '../assets/app_mirror/mascots/e13.webp',
      propLabel: 'Sweat & Gasp',
      note: 'Lineless wide-eyed panic with under-eye bags, dismayed mouth, coral tongue & sweat drop.'
    },
    {
      id: 'E3',
      name: 'Smug Victory',
      score: 9.29,
      tier: 'S+',
      deg: 'streak_lv2',
      style: 'inked',
      src: '../assets/app_mirror/mascots/e3.webp',
      propLabel: 'Smug Lid Blink',
      note: 'Inked cocoa contour with furrowed left brow, cocked right arch, half-lidded smirk & dimple.'
    },
    {
      id: 'E74',
      name: 'Arms-Crossed Zen',
      score: 9.33,
      tier: 'S+',
      deg: 'streak_lv3',
      style: 'inked',
      src: '../assets/app_mirror/mascots/e74.webp',
      propLabel: 'Crossed Arms Hug',
      note: 'Left-leaning crown sprout, serene closed eyes, tiny nose & independent crossed forearms.'
    },
    {
      id: 'E5',
      name: 'Melted 90m',
      score: 9.29,
      tier: 'S+',
      deg: 'break',
      style: 'inked',
      src: '../assets/app_mirror/mascots/e5.webp',
      propLabel: 'Spin Spirals',
      note: 'Rippled flat terracotta puddle, drooping veined leaves, spinning spiral eyes & wavy blep.'
    },
    {
      id: 'E28',
      name: 'Espresso Jitter',
      score: 9.05,
      tier: 'S+',
      deg: 'focus_start',
      style: 'inked',
      src: '../assets/app_mirror/mascots/e28.webp',
      propLabel: 'Jitter & Steam',
      note: 'Vibrating espresso buzz arcs, clenched toothy grin, cradling a steaming coffee mug.'
    },
    {
      id: 'v2_019',
      name: 'Soggy Cardboard Box',
      score: 9.07,
      tier: 'EASTER',
      deg: 'leak_lv3',
      style: 'inked',
      src: '../assets/app_mirror/mascots/v2_019.webp',
      propLabel: 'Flap Cardboard Box',
      note: 'Stealth corrugated kraft box with hinged flaps, torn eye-holes & shifty peeking eyes.'
    },
    {
      id: 'E172',
      name: 'Bush Shy Hide',
      score: 9.05,
      tier: 'S+',
      deg: 'leak_lv1',
      style: 'inked',
      src: '../assets/app_mirror/mascots/e172.webp',
      propLabel: 'Recede In Bush',
      note: 'Two-plane scalloped hedge: blushing terracotta face & paws slide behind front leaves!'
    },
    {
      id: 'v2_067',
      name: 'Wink Tongue Taunt',
      score: 7.41,
      tier: 'A',
      deg: 'leak_lv2',
      style: 'inked',
      src: '../assets/app_mirror/mascots/v2_067.webp',
      propLabel: 'Wag Tongue & Hand',
      note: 'Cheeky nose-thumb taunt with winking right squint, wagging tongue & splayed waving hand.'
    },
    {
      id: 'E168',
      name: 'Brain Bindle Exit',
      score: 8.67,
      tier: 'EASTER',
      deg: 'break',
      style: 'inked',
      src: '../assets/app_mirror/mascots/e168.webp',
      propLabel: 'Open Skull Lid',
      note: 'Hollow terracotta bowl on a brass hinge lid while the tiny brain packs a polka-dot bindle!'
    }
  ];

  var MISCHIEF_MAP = {};
  for (var i = 0; i < MISCHIEF_META.length; i++) {
    MISCHIEF_MAP[MISCHIEF_META[i].id.toLowerCase()] = MISCHIEF_META[i];
  }

  var E172_BUSH_OUTER = 'M154.0,25.0 C155.6,24.4 159.2,24.8 160.0,25.0 C160.8,25.2 161.8,25.8 162.0,27.0 C162.2,28.2 161.4,36.1 162.0,37.0 C162.6,37.9 167.1,35.6 168.0,36.0 C168.9,36.4 170.2,40.5 171.0,41.0 C171.8,41.5 175.3,40.6 176.0,41.0 C176.7,41.4 177.2,44.7 178.0,45.0 C178.8,45.3 183.2,43.9 184.0,44.0 C184.8,44.1 185.9,45.0 186.0,46.0 C186.1,47.0 184.6,53.2 185.0,54.0 C185.4,54.8 189.3,53.8 190.0,54.0 C190.7,54.2 191.8,55.4 192.0,56.0 C192.2,56.6 191.5,59.7 192.0,60.0 C192.5,60.3 196.3,59.0 197.0,59.0 C197.7,59.0 198.8,59.6 199.0,60.0 C199.2,60.4 197.8,62.8 199.0,63.0 C200.2,63.2 209.3,61.7 211.0,62.0 C212.7,62.3 216.4,65.2 217.0,66.0 C217.6,66.8 217.5,68.9 217.0,70.0 C216.5,71.1 212.2,76.1 212.0,77.0 C211.8,77.9 214.8,78.4 215.0,79.0 C215.2,79.6 213.7,82.5 214.0,83.0 C214.3,83.5 217.4,83.6 218.0,84.0 C218.6,84.4 219.8,86.4 220.0,87.0 C220.2,87.6 220.3,89.3 220.0,90.0 C219.7,90.7 216.9,93.2 217.0,94.0 C217.1,94.8 220.7,97.1 221.0,98.0 C221.3,98.9 219.9,102.4 220.0,103.0 C220.1,103.6 221.8,103.3 222.0,104.0 C222.2,104.7 221.4,109.4 222.0,110.0 C222.6,110.6 227.2,109.7 228.0,110.0 C228.8,110.3 230.0,112.2 230.0,113.0 C230.0,113.8 227.5,117.1 228.0,118.0 C228.5,118.9 234.3,121.3 235.0,122.0 C235.7,122.7 235.4,124.2 235.0,125.0 C234.6,125.8 231.0,129.2 231.0,130.0 C231.0,130.8 234.3,132.1 235.0,133.0 C235.7,133.9 237.7,138.0 238.0,139.0 C238.3,140.0 238.6,142.3 238.0,143.0 C237.4,143.7 232.5,145.2 232.0,146.0 C231.5,146.8 233.3,150.2 233.0,151.0 C232.7,151.8 229.4,153.3 229.0,154.0 C228.6,154.7 228.8,157.6 229.0,158.0 C229.2,158.4 230.5,157.6 231.0,158.0 C231.5,158.4 233.9,161.0 234.0,162.0 C234.1,163.0 231.8,167.4 232.0,168.0 C232.2,168.6 235.4,167.8 236.0,168.0 C236.6,168.2 237.8,169.2 238.0,170.0 C238.2,170.8 238.5,174.8 238.0,176.0 C237.5,177.2 233.8,181.3 233.0,182.0 C232.2,182.7 230.2,182.3 230.0,183.0 C229.8,183.7 231.4,188.2 231.0,189.0 C230.6,189.8 226.4,190.4 226.0,191.0 C225.6,191.6 225.9,194.6 227.0,195.0 C228.1,195.4 236.2,194.3 237.0,195.0 C237.8,195.7 235.6,200.9 235.0,202.0 C234.4,203.1 230.7,205.2 231.0,206.0 C231.3,206.8 237.3,209.2 238.0,210.0 C238.7,210.8 238.5,213.3 238.0,214.0 C237.5,214.7 234.7,216.7 233.0,217.0 C231.3,217.3 221.4,216.6 220.0,217.0 C218.6,217.4 220.4,220.7 219.0,221.0 C217.6,221.3 207.4,219.8 206.0,220.0 C204.6,220.2 205.2,222.8 204.0,223.0 C202.8,223.2 195.4,221.8 194.0,222.0 C192.6,222.2 191.1,224.9 190.0,225.0 C188.9,225.1 184.3,223.0 183.0,223.0 C181.7,223.0 177.8,224.9 177.0,225.0 C176.2,225.1 175.5,223.7 175.0,224.0 C174.5,224.3 172.8,227.6 172.0,228.0 C171.2,228.4 168.1,228.3 167.0,228.0 C165.9,227.7 161.9,225.0 161.0,225.0 C160.1,225.0 159.1,227.6 158.0,228.0 C156.9,228.4 152.3,229.3 150.0,229.0 C147.7,228.7 136.1,225.0 134.0,225.0 C131.9,225.0 129.8,228.6 128.0,229.0 C126.2,229.4 116.7,229.3 115.0,229.0 C113.3,228.7 111.5,226.0 110.0,226.0 C108.5,226.0 101.3,228.9 100.0,229.0 C98.7,229.1 97.3,227.4 97.0,227.0 C96.7,226.6 97.2,225.2 97.0,225.0 C96.8,224.8 95.3,224.8 95.0,225.0 C94.7,225.2 94.8,226.5 94.0,227.0 C93.2,227.5 88.5,229.7 87.0,230.0 C85.5,230.3 79.1,230.2 78.0,230.0 C76.9,229.8 76.1,228.7 76.0,228.0 C75.9,227.3 77.4,223.5 77.0,223.0 C76.6,222.5 72.7,223.2 72.0,223.0 C71.3,222.8 70.5,221.2 70.0,221.0 C69.5,220.8 67.9,220.6 67.0,221.0 C66.1,221.4 62.1,224.6 61.0,225.0 C59.9,225.4 56.7,225.3 56.0,225.0 C55.3,224.7 55.4,222.3 54.0,222.0 C52.6,221.7 43.3,222.5 42.0,222.0 C40.7,221.5 42.1,217.4 41.0,217.0 C39.9,216.6 32.6,218.1 31.0,218.0 C29.4,217.9 24.9,216.4 24.0,216.0 C23.1,215.6 22.1,214.7 22.0,214.0 C21.9,213.3 22.0,209.9 23.0,209.0 C24.0,208.1 31.6,206.0 32.0,205.0 C32.4,204.0 27.5,200.2 27.0,199.0 C26.5,197.8 26.3,193.6 27.0,193.0 C27.7,192.4 33.0,192.8 34.0,193.0 C35.0,193.2 36.7,195.2 37.0,195.0 C37.3,194.8 37.3,191.4 37.0,191.0 C36.7,190.6 34.7,191.3 34.0,191.0 C33.3,190.7 30.4,188.6 30.0,188.0 C29.6,187.4 29.7,185.6 30.0,185.0 C30.3,184.4 33.2,182.7 33.0,182.0 C32.8,181.3 28.7,179.1 28.0,178.0 C27.3,176.9 26.0,172.0 26.0,171.0 C26.0,170.0 27.4,168.4 28.0,168.0 C28.6,167.6 31.7,167.6 32.0,167.0 C32.3,166.4 30.8,162.9 31.0,162.0 C31.2,161.1 33.3,158.4 34.0,158.0 C34.7,157.6 37.6,158.5 38.0,158.0 C38.4,157.5 38.3,153.5 38.0,153.0 C37.7,152.5 35.9,153.4 35.0,153.0 C34.1,152.6 29.7,150.2 29.0,149.0 C28.3,147.8 27.8,142.2 28.0,141.0 C28.2,139.8 31.4,137.8 31.0,137.0 C30.6,136.2 24.8,134.0 24.0,133.0 C23.2,132.0 22.1,128.6 23.0,127.0 C23.9,125.4 32.3,117.4 33.0,116.0 C33.7,114.6 30.3,113.8 30.0,113.0 C29.7,112.2 29.7,108.9 30.0,108.0 C30.3,107.1 33.1,104.7 33.0,104.0 C32.9,103.3 29.4,101.8 29.0,101.0 C28.6,100.2 28.4,97.1 29.0,96.0 C29.6,94.9 33.5,90.7 35.0,90.0 C36.5,89.3 43.1,89.6 44.0,89.0 C44.9,88.4 43.6,84.7 44.0,84.0 C44.4,83.3 47.8,82.8 48.0,82.0 C48.2,81.2 46.0,76.9 46.0,76.0 C46.0,75.1 47.4,73.4 48.0,73.0 C48.6,72.6 51.8,72.5 52.0,72.0 C52.2,71.5 50.2,69.1 50.0,68.0 C49.8,66.9 49.3,62.1 50.0,61.0 C50.7,59.9 55.6,57.4 57.0,57.0 C58.4,56.6 62.9,56.8 64.0,57.0 C65.1,57.2 67.4,59.3 68.0,59.0 C68.6,58.7 69.2,54.4 70.0,54.0 C70.8,53.6 75.5,55.5 76.0,55.0 C76.5,54.5 74.9,49.8 75.0,49.0 C75.1,48.2 76.3,47.1 77.0,47.0 C77.7,46.9 81.5,48.3 82.0,48.0 C82.5,47.7 81.6,45.3 82.0,44.0 C82.4,42.7 85.1,36.3 86.0,35.0 C86.9,33.7 89.9,31.4 91.0,31.0 C92.1,30.6 96.0,30.3 97.0,31.0 C98.0,31.7 99.9,37.6 101.0,38.0 C102.1,38.4 106.9,35.0 108.0,35.0 C109.1,35.0 111.6,37.5 112.0,38.0 C112.4,38.5 111.2,39.8 112.0,40.0 C112.8,40.2 119.2,40.4 120.0,40.0 C120.8,39.6 119.7,36.8 120.0,36.0 C120.3,35.2 122.2,32.4 123.0,32.0 C123.8,31.6 127.1,31.6 128.0,32.0 C128.9,32.4 131.2,36.0 132.0,36.0 C132.8,36.0 135.2,32.3 136.0,32.0 C136.8,31.7 139.5,32.7 140.0,33.0 C140.5,33.3 140.7,35.2 141.0,35.0 C141.3,34.8 141.7,32.0 143.0,31.0 C144.3,30.0 152.4,25.6 154.0,25.0 Z';
  var E5_PUDDLE_BODY = 'M144.0,92.0 C145.5,91.9 149.8,90.7 152.0,93.0 C154.2,95.3 157.9,106.4 160.0,109.0 C162.1,111.6 165.2,111.6 167.0,112.0 C168.8,112.4 171.1,110.1 173.0,112.0 C174.9,113.9 179.1,124.0 181.0,126.0 C182.9,128.1 185.9,127.1 187.0,127.0 C188.1,126.9 188.7,126.4 189.0,125.0 C189.3,123.6 188.3,116.5 189.0,117.0 C189.7,117.5 192.8,125.0 194.0,129.0 C195.2,133.0 196.8,143.3 198.0,146.0 C199.2,148.7 202.9,149.7 203.0,149.0 C203.1,148.3 197.8,141.8 199.0,141.0 C200.2,140.2 209.4,142.3 212.0,143.0 C214.6,143.7 217.3,144.8 218.0,146.0 C218.7,147.2 216.9,150.9 217.0,152.0 C217.1,153.1 216.7,153.2 219.0,154.0 C221.3,154.8 231.3,156.9 234.0,158.0 C236.7,159.1 238.3,160.6 239.0,162.0 C239.7,163.4 239.5,166.8 239.0,168.0 C238.5,169.2 237.3,170.2 235.0,171.0 C232.7,171.8 226.8,173.6 222.0,174.0 C217.2,174.4 203.6,173.7 200.0,174.0 C196.4,174.3 197.1,175.7 196.0,176.0 C194.9,176.3 192.3,176.3 192.0,176.0 C191.7,175.7 193.9,174.5 194.0,174.0 C194.1,173.5 193.5,171.9 193.0,172.0 C192.5,172.1 190.1,173.4 190.0,175.0 C189.9,176.6 193.1,182.2 192.0,184.0 C190.9,185.8 186.4,187.5 182.0,188.0 C177.6,188.5 165.1,188.5 160.0,188.0 C154.9,187.5 150.2,184.5 145.0,184.0 C139.8,183.5 125.6,183.7 122.0,184.0 C118.4,184.3 121.9,185.3 119.0,186.0 C116.1,186.7 106.2,188.6 101.0,189.0 C95.8,189.4 85.5,189.7 81.0,189.0 C76.5,188.3 69.8,185.9 68.0,184.0 C66.2,182.1 68.4,176.6 68.0,175.0 C67.6,173.4 65.7,172.3 65.0,172.0 C64.3,171.7 62.9,172.5 63.0,173.0 C63.1,173.5 66.1,175.6 66.0,176.0 C65.9,176.4 63.4,176.3 62.0,176.0 C60.6,175.7 60.4,174.3 56.0,174.0 C51.6,173.7 35.3,174.7 30.0,174.0 C24.7,173.3 18.9,170.4 17.0,169.0 C15.1,167.6 15.9,165.1 16.0,164.0 C16.1,162.9 16.6,162.0 18.0,161.0 C19.4,160.0 23.1,158.0 26.0,157.0 C28.9,156.0 37.1,155.0 39.0,154.0 C40.9,153.0 40.1,151.0 40.0,150.0 C39.9,149.0 38.0,147.3 38.0,147.0 C38.0,146.7 39.9,148.1 40.0,148.0 C40.1,147.9 38.9,146.5 39.0,146.0 C39.1,145.5 40.5,144.3 41.0,144.0 C41.5,143.7 42.7,143.7 43.0,144.0 C43.3,144.3 42.7,145.9 43.0,146.0 C43.3,146.1 44.9,145.4 45.0,145.0 C45.1,144.6 42.8,143.3 44.0,143.0 C45.2,142.7 52.8,143.3 54.0,143.0 C55.2,142.7 52.6,141.1 53.0,141.0 C53.4,140.9 56.6,141.3 57.0,142.0 C57.4,142.7 56.7,144.9 56.0,146.0 C55.3,147.1 51.6,150.0 52.0,150.0 C52.4,150.0 58.2,146.8 59.0,146.0 C59.8,145.2 57.9,144.5 58.0,144.0 C58.1,143.5 59.7,142.8 60.0,142.0 C60.3,141.2 59.6,138.8 60.0,138.0 C60.4,137.2 62.9,136.3 63.0,136.0 C63.1,135.7 61.1,137.0 61.0,136.0 C60.9,135.0 61.7,130.4 62.0,129.0 C62.3,127.6 62.6,126.3 63.0,126.0 C63.4,125.7 64.9,127.4 65.0,127.0 C65.1,126.6 63.0,125.3 64.0,123.0 C65.0,120.7 69.8,111.9 72.0,110.0 C74.2,108.1 77.8,109.8 80.0,109.0 C82.2,108.2 85.4,104.7 88.0,104.0 C90.6,103.3 96.3,105.5 99.0,104.0 C101.7,102.5 105.8,94.5 108.0,93.0 C110.2,91.5 114.9,92.2 115.0,93.0 C115.1,93.8 108.2,98.9 109.0,99.0 C109.8,99.1 117.4,94.7 121.0,94.0 C124.6,93.3 131.4,93.2 135.0,94.0 C138.6,94.8 145.4,99.5 147.0,100.0 C148.6,100.5 147.8,98.8 147.0,98.0 C146.2,97.2 141.4,94.8 141.0,94.0 C140.6,93.2 142.5,92.1 144.0,92.0 Z';

  function safeUid(uid) {
    if (uid && String(uid).length) return String(uid).replace(/[^a-zA-Z0-9_-]/g, '');
    NS_SEQ += 1;
    return 'fmm' + NS_SEQ;
  }

  function spiralPath(cx, cy, maxR, turns) {
    var pts = [];
    var steps = 54;
    for (var s = 0; s <= steps; s++) {
      var t = s / steps;
      var ang = t * turns * Math.PI * 2;
      var rad = maxR * t;
      pts.push((cx + Math.cos(ang) * rad).toFixed(1) + ',' + (cy + Math.sin(ang) * rad).toFixed(1));
    }
    return 'M' + pts.join(' L');
  }

  function silReplace(markup, silCol) {
    return markup
      .replace(/fill="(?!none)[^"]+"/g, 'fill="' + silCol + '"')
      .replace(/stroke="(?!none)[^"]+"/g, 'stroke="' + silCol + '"');
  }

  function buildMischiefParts(meta, uid, opts) {
    var o = opts || {};
    var theme = o.theme === 'dark' ? 'dark' : 'light';
    var silhouette = !!o.silhouette;
    var silCol = '#1F1B1A';
    var clipId = uid + '-clip';
    var id = meta.id;

    // ---------- 1. E13 — Playful Betrayal (LINELESS!) ----------
    if (id === 'E13') {
      var b13 = 'M127.5,70.0 C166.0,70.0 198.0,88.0 215.5,118.0 C227.5,140.0 231.0,168.0 227.0,192.0 C221.0,222.0 189.0,241.0 127.5,241.0 C66.0,241.0 34.0,222.0 28.0,192.0 C24.0,168.0 27.5,140.0 39.5,118.0 C57.0,88.0 89.0,70.0 127.5,70.0 Z';
      var ink13 = '#4A1B10';
      var body13 = '<g class="fm-body-wrap" style="transform-origin:127.5px 241px">' +
        '<path class="fm-body" fill="#D84D27" d="' + b13 + '"/>' +
        '<g class="fm-cel" clip-path="url(#' + clipId + ')">' +
          '<path fill="#BF3D1E" d="M180,72 C214,96 225,134 221,176 C216,214 185,232 128,236 C78,239 46,228 28,210 L20,250 L240,250 L240,68 Z"/>' +
          (theme === 'dark' ? '<path fill="none" stroke="#F5A482" stroke-width="3" opacity="0.18" d="' + b13 + '"/>' : '') +
        '</g>' +
        '<g class="fm-hi" clip-path="url(#' + clipId + ')">' +
          '<ellipse cx="75.0" cy="99.5" rx="18.0" ry="7.8" transform="rotate(-34 75 99.5)" fill="#F38D69"/>' +
          '<ellipse cx="53.0" cy="119.5" rx="5.5" ry="3.8" transform="rotate(-48 53 119.5)" fill="#F38D69"/>' +
        '</g></g>';
      var leaves13 = '<g class="fm-leaves">' +
        '<g class="fm-stem" style="transform-origin:127px 70px"><path fill="#769A4B" d="M123.5,72.0 C123.0,63.0 121.0,55.0 116.5,47.5 L122.0,45.0 C126.5,52.0 129.0,61.0 130.5,72.0 Z"/></g>' +
        '<g class="fm-leaf-l" style="transform-origin:118px 54px"><path fill="#9EC36E" d="M116.0,53.0 C105.0,36.0 87.0,26.0 64.5,27.5 C62.5,38.0 68.5,53.0 84.0,60.5 C96.5,66.5 109.5,63.0 116.0,53.0 Z"/><path fill="none" stroke="#769A4B" stroke-width="2.2" stroke-linecap="round" d="M113.0,53.0 C98.5,45.0 84.5,39.0 72.5,35.5"/></g>' +
        '<g class="fm-leaf-r" style="transform-origin:129px 53px"><path fill="#A5C57D" d="M132.0,51.0 C136.5,30.5 151.5,15.5 174.5,12.5 C181.5,21.5 180.0,39.5 166.5,52.0 C154.5,62.0 140.5,60.0 132.0,51.0 Z"/><path fill="none" stroke="#769A4B" stroke-width="2.2" stroke-linecap="round" d="M135.5,50.0 C147.5,39.0 159.5,28.5 169.5,21.5"/></g>' +
      '</g>';
      var face13 = '<g class="fm-face">' +
        '<g class="fm-cheeks"><ellipse cx="69.5" cy="182.0" rx="12.5" ry="6.6" fill="#F08665"/><ellipse cx="185.5" cy="182.0" rx="12.5" ry="6.6" fill="#F08665"/></g>' +
        '<g class="fm-eye-bags">' +
          '<path fill="none" stroke="#9B2E17" stroke-width="2.2" stroke-linecap="round" d="M68.5,163.5 C67.0,169.5 69.0,174.5 72.5,177.0"/>' +
          '<path fill="none" stroke="#9B2E17" stroke-width="1.8" stroke-linecap="round" d="M63.5,166.0 C62.5,171.5 64.5,176.5 68.0,179.5"/>' +
          '<path fill="none" stroke="#9B2E17" stroke-width="2.2" stroke-linecap="round" d="M186.5,163.5 C188.0,169.5 186.0,174.5 182.5,177.0"/>' +
          '<path fill="none" stroke="#9B2E17" stroke-width="1.8" stroke-linecap="round" d="M191.5,166.0 C192.5,171.5 190.5,176.5 187.0,179.5"/>' +
        '</g>' +
        '<g class="fm-eye-l" style="transform-origin:91px 147px">' +
          '<ellipse class="fm-sclera-l" cx="91.0" cy="147.0" rx="20.5" ry="20.8" fill="#FFFDF8" stroke="' + ink13 + '" stroke-width="3.6"/>' +
          '<g class="fm-pupil-l"><circle cx="91.0" cy="147.0" r="6.0" fill="' + ink13 + '"/><circle cx="89.0" cy="144.8" r="1.8" fill="#FFFDF8"/></g>' +
        '</g>' +
        '<g class="fm-eye-r" style="transform-origin:163.5px 147px">' +
          '<ellipse class="fm-sclera-r" cx="163.5" cy="147.0" rx="20.5" ry="20.8" fill="#FFFDF8" stroke="' + ink13 + '" stroke-width="3.6"/>' +
          '<g class="fm-pupil-r"><circle cx="163.5" cy="147.0" r="6.0" fill="' + ink13 + '"/><circle cx="161.5" cy="144.8" r="1.8" fill="#FFFDF8"/></g>' +
        '</g>' +
        '<g class="fm-brow-l" style="transform-origin:88px 116px"><path fill="none" stroke="' + ink13 + '" stroke-width="4.4" stroke-linecap="round" d="M77.5,118.5 C83.5,111.0 91.5,110.5 96.5,115.5"/></g>' +
        '<g class="fm-brow-r" style="transform-origin:165px 116px"><path fill="none" stroke="' + ink13 + '" stroke-width="4.4" stroke-linecap="round" d="M158.0,115.5 C163.0,110.5 171.0,111.0 177.5,118.5"/></g>' +
        '<g class="fm-mouth" style="transform-origin:127.5px 180px">' +
          '<path class="fm-mouth-bg" fill="' + ink13 + '" d="M114.0,187.5 C114.0,174.5 121.0,169.0 127.5,169.0 C134.0,169.0 141.0,174.5 141.0,187.5 C141.0,192.0 136.5,193.0 133.5,191.0 C130.0,189.0 125.0,189.0 121.5,191.0 C118.5,193.0 114.0,192.0 114.0,187.5 Z"/>' +
          '<g class="fm-tongue" style="transform-origin:127.5px 185px"><ellipse cx="127.5" cy="185.0" rx="9.0" ry="5.0" fill="#F18264"/></g>' +
        '</g>' +
      '</g>';
      // Authentic sky-blue sweat drop in Inspector; CSS overrides to #F3D68E/#FFF8DF inside Plan window!
      var sweat13 = '<g class="fm-sweat" style="transform-origin:49px 146px">' +
        '<path fill="#9AD0EA" stroke="#6FA5C4" stroke-width="1.3" d="M49.5,127.0 C44.5,137.0 41.0,144.5 41.8,151.0 C42.6,156.5 46.2,159.5 50.2,159.0 C54.5,158.5 57.5,154.5 57.0,149.0 C56.4,142.0 52.5,134.5 49.5,127.0 Z"/>' +
        '<path fill="#DCF2FC" d="M46.5,140.5 C44.8,144.5 44.5,148.5 45.8,151.5 C46.8,151.0 47.0,146.5 47.5,142.5 Z"/>' +
      '</g>';
      var inner13 = leaves13 + body13 + face13 + sweat13 + '<g class="fm-smear"></g>';
      return '<defs><clipPath id="' + clipId + '"><path d="' + b13 + '"/></clipPath></defs><g class="fm-root">' +
        (silhouette ? silReplace(inner13, silCol) : inner13) + '</g>';
    }

    // ---------- 2. E3 — Smug Victory (INKED) ----------
    if (id === 'E3') {
      var b3 = 'M127.5,68.0 C176.0,68.0 212.0,88.0 227.5,122.0 C235.5,142.0 236.0,168.0 228.0,192.0 C215.0,226.0 179.0,241.0 127.5,241.0 C76.0,241.0 40.0,226.0 27.0,192.0 C19.0,168.0 19.5,142.0 27.5,122.0 C43.0,88.0 79.0,68.0 127.5,68.0 Z';
      var ink3 = '#431F0F';
      var e3ClipL = uid + '-e3l', e3ClipR = uid + '-e3r';
      var body3 = '<g class="fm-body-wrap" style="transform-origin:127.5px 241px">' +
        '<path class="fm-body" fill="#DB4C29" stroke="' + ink3 + '" stroke-width="5.2" stroke-linejoin="round" d="' + b3 + '"/>' +
        '<g class="fm-cel" clip-path="url(#' + clipId + ')">' +
          '<path fill="#C33E20" d="M188,68 C218,92 228,130 224,172 C219,212 186,232 128,236 C82,238 48,228 24,210 L18,252 L246,252 L246,60 Z"/>' +
          (theme === 'dark' ? '<path fill="none" stroke="#F5A482" stroke-width="3" opacity="0.20" d="' + b3 + '"/>' : '') +
        '</g>' +
        '<g class="fm-hi" clip-path="url(#' + clipId + ')">' +
          '<path fill="none" stroke="#F6A27C" stroke-width="11" stroke-linecap="round" d="M51,116 C56,96 71,84 89,80"/>' +
          '<circle cx="46" cy="131" r="4.5" fill="#F6A27C"/>' +
        '</g>' +
        '<path fill="none" stroke="' + ink3 + '" stroke-width="2.8" stroke-linecap="round" d="M98,81 C106,75 117,71 127.5,71 C138,71 149,75 157,81"/>' +
      '</g>';
      var leaves3 = '<g class="fm-leaves">' +
        '<g class="fm-stem" style="transform-origin:127.5px 69px"><path fill="#729B41" stroke="' + ink3 + '" stroke-width="3.2" d="M123.5,69.5 L125.0,55.0 L130.0,55.0 L131.5,69.5 Z"/></g>' +
        '<g class="fm-leaf-l" style="transform-origin:124px 66px">' +
          '<path fill="#86B64E" stroke="' + ink3 + '" stroke-width="4.2" stroke-linejoin="round" d="M124.5,67.5 C103.5,68.5 76.5,56.5 66.5,21.5 C93.5,23.5 115.5,37.5 124.5,67.5 Z"/>' +
          '<path fill="none" stroke="' + ink3 + '" stroke-width="2.6" stroke-linecap="round" d="M121.0,64.0 C105.0,49.5 91.5,38.0 79.5,30.5 M106.0,51.0 L106.5,38.5 M102.0,47.5 L90.0,49.5 M94.0,41.0 L94.0,30.0"/>' +
        '</g>' +
        '<g class="fm-leaf-r" style="transform-origin:130px 66px">' +
          '<path fill="#86B64E" stroke="' + ink3 + '" stroke-width="4.2" stroke-linejoin="round" d="M129.5,67.5 C135.5,38.5 158.0,18.0 197.5,14.5 C192.5,54.5 167.0,70.5 129.5,67.5 Z"/>' +
          '<path fill="none" stroke="' + ink3 + '" stroke-width="2.6" stroke-linecap="round" d="M133.5,64.0 C151.5,46.0 169.5,33.5 186.0,24.5 M152.0,46.5 L151.0,31.5 M157.5,43.5 L172.0,44.5 M167.0,34.5 L166.0,22.0"/>' +
        '</g>' +
      '</g>';
      var face3 = '<g class="fm-face">' +
        '<g class="fm-cheeks"><ellipse cx="70.0" cy="171.0" rx="16.5" ry="9.0" fill="#F08665" opacity="0.88"/><ellipse cx="185.0" cy="171.0" rx="16.5" ry="9.0" fill="#F08665" opacity="0.88"/></g>' +
        '<g class="fm-eye-l" style="transform-origin:86.5px 141px">' +
          '<clipPath id="' + e3ClipL + '"><path d="M62.5,130.0 L111.5,130.0 C110.5,147.0 100.5,154.5 87.5,154.5 C73.0,154.5 64.0,146.5 62.5,130.0 Z"/></clipPath>' +
          '<path class="fm-sclera-l" fill="#FFFDF8" stroke="' + ink3 + '" stroke-width="3.4" d="M62.5,130.0 L111.5,130.0 C110.5,147.0 100.5,154.5 87.5,154.5 C73.0,154.5 64.0,146.5 62.5,130.0 Z"/>' +
          '<g class="fm-pupil-l" clip-path="url(#' + e3ClipL + ')"><circle cx="94.5" cy="136.5" r="11.8" fill="' + ink3 + '"/><circle cx="88.8" cy="132.8" r="3.2" fill="#FFFDF8"/></g>' +
          '<g class="fm-lid-l"><path fill="none" stroke="' + ink3 + '" stroke-width="4.4" stroke-linecap="round" d="M60.5,130.0 L112.5,130.0"/><path fill="none" stroke="' + ink3 + '" stroke-width="3.4" stroke-linecap="round" d="M62.5,153.5 C75.5,158.0 96.0,156.8 109.0,150.5"/></g>' +
        '</g>' +
        '<g class="fm-eye-r" style="transform-origin:168.5px 141px">' +
          '<clipPath id="' + e3ClipR + '"><path d="M143.5,130.0 L192.5,130.0 C191.0,146.5 182.0,154.5 167.5,154.5 C154.5,154.5 144.5,147.0 143.5,130.0 Z"/></clipPath>' +
          '<path class="fm-sclera-r" fill="#FFFDF8" stroke="' + ink3 + '" stroke-width="3.4" d="M143.5,130.0 L192.5,130.0 C191.0,146.5 182.0,154.5 167.5,154.5 C154.5,154.5 144.5,147.0 143.5,130.0 Z"/>' +
          '<g class="fm-pupil-r" clip-path="url(#' + e3ClipR + ')"><circle cx="163.5" cy="136.5" r="11.8" fill="' + ink3 + '"/><circle cx="157.8" cy="132.8" r="3.2" fill="#FFFDF8"/></g>' +
          '<g class="fm-lid-r"><path fill="none" stroke="' + ink3 + '" stroke-width="4.4" stroke-linecap="round" d="M142.5,130.0 L194.5,130.0"/><path fill="none" stroke="' + ink3 + '" stroke-width="3.4" stroke-linecap="round" d="M146.0,150.5 C159.0,156.8 179.5,158.0 192.5,153.5"/></g>' +
        '</g>' +
        '<g class="fm-brow-l" style="transform-origin:90px 117px"><path fill="none" stroke="' + ink3 + '" stroke-width="5.6" stroke-linecap="round" d="M62.5,114.5 C78.5,109.0 95.0,119.5 110.5,121.5"/><path fill="none" stroke="' + ink3 + '" stroke-width="2.6" stroke-linecap="round" d="M114.0,114.0 L118.0,121.5"/></g>' +
        '<g class="fm-brow-r" style="transform-origin:163px 104px"><path fill="none" stroke="' + ink3 + '" stroke-width="5.6" stroke-linecap="round" d="M142.0,112.5 C154.5,94.0 174.5,95.5 186.5,104.5"/><path fill="none" stroke="' + ink3 + '" stroke-width="2.6" stroke-linecap="round" d="M137.0,103.5 L140.5,110.5"/></g>' +
        '<g class="fm-mouth" style="transform-origin:132px 176px">' +
          '<path fill="none" stroke="' + ink3 + '" stroke-width="4.4" stroke-linecap="round" d="M108.5,179.5 C124.5,184.5 144.5,180.5 159.0,168.5"/>' +
          '<path fill="none" stroke="' + ink3 + '" stroke-width="3.4" stroke-linecap="round" d="M155.5,165.0 C159.0,166.5 161.5,169.5 161.0,173.0"/>' +
          '<path fill="none" stroke="#B6371A" stroke-width="2.4" stroke-linecap="round" d="M122.0,192.0 C126.5,193.5 131.5,193.5 135.5,192.0"/>' +
        '</g>' +
      '</g>';
      var inner3 = body3 + leaves3 + face3 + '<g class="fm-smear"></g>';
      return '<defs><clipPath id="' + clipId + '"><path d="' + b3 + '"/></clipPath></defs><g class="fm-root">' +
        (silhouette ? silReplace(inner3, silCol) : inner3) + '</g>';
    }

    // ---------- 3. E74 — Arms-Crossed Zen (INKED) ----------
    if (id === 'E74') {
      var b74 = 'M122.0,63.5 C166.5,63.5 199.0,85.0 211.0,122.0 C219.0,148.0 217.5,182.0 202.0,206.0 C186.0,229.0 156.0,240.0 122.0,240.0 C84.0,240.0 54.0,226.0 41.5,196.0 C31.0,170.0 33.0,132.0 46.5,105.0 C61.5,77.0 89.5,63.5 122.0,63.5 Z';
      var ink74 = '#4D1508';
      var body74 = '<g class="fm-body-wrap" style="transform-origin:122px 240px">' +
        '<path class="fm-body" fill="#E86438" stroke="' + ink74 + '" stroke-width="4.6" stroke-linejoin="round" d="' + b74 + '"/>' +
        '<g class="fm-cel" clip-path="url(#' + clipId + ')">' +
          '<path fill="#CE4B24" d="M180,68 C206,96 213,134 206,178 C198,214 166,232 118,236 C78,238 50,228 36,214 L26,250 L236,250 L236,56 Z"/>' +
          (theme === 'dark' ? '<path fill="none" stroke="#F5A482" stroke-width="3" opacity="0.20" d="' + b74 + '"/>' : '') +
        '</g>' +
        '<g class="fm-hi" clip-path="url(#' + clipId + ')">' +
          '<ellipse cx="64.0" cy="107.0" rx="16.5" ry="7.2" transform="rotate(-48 64 107)" fill="#F9B48B"/>' +
          '<circle cx="49.5" cy="132.0" r="3.8" fill="#F9B48B"/>' +
        '</g>' +
        '<path fill="none" stroke="' + ink74 + '" stroke-width="3.2" stroke-linecap="round" d="M84.0,78.5 C94.0,72.5 103.5,72.5 109.0,75.0"/>' +
      '</g>';
      var leaves74 = '<g class="fm-leaves">' +
        '<g class="fm-stem" style="transform-origin:99px 75px"><path fill="#7FA14A" stroke="' + ink74 + '" stroke-width="3.5" stroke-linejoin="round" d="M96.0,77.5 L83.5,51.0 L92.5,48.5 L103.5,75.5 Z"/></g>' +
        '<g class="fm-leaf-l" style="transform-origin:88px 50px"><path fill="#95B85B" stroke="' + ink74 + '" stroke-width="3.8" stroke-linejoin="round" d="M87.5,51.5 C69.0,39.0 47.0,41.0 34.5,49.5 C46.0,67.5 72.5,69.5 87.5,51.5 Z"/><path fill="none" stroke="#4D662A" stroke-width="2.2" stroke-linecap="round" d="M84.0,51.5 C68.0,50.5 55.0,50.5 44.5,51.0"/></g>' +
        '<g class="fm-leaf-r" style="transform-origin:91px 49px"><path fill="#9FC265" stroke="' + ink74 + '" stroke-width="3.8" stroke-linejoin="round" d="M88.5,49.0 C89.0,28.5 104.0,17.5 121.0,17.5 C124.5,38.0 112.5,55.5 88.5,49.0 Z"/><path fill="none" stroke="#4D662A" stroke-width="2.2" stroke-linecap="round" d="M92.0,46.0 C101.0,36.5 109.5,28.0 116.5,23.5"/></g>' +
      '</g>';
      var face74 = '<g class="fm-face">' +
        '<g class="fm-cheeks"><ellipse cx="94.0" cy="134.0" rx="12.5" ry="6.2" transform="rotate(-12 94 134)" fill="#F39372"/><ellipse cx="188.0" cy="112.0" rx="11.0" ry="5.6" transform="rotate(-12 188 112)" fill="#F39372"/></g>' +
        '<g class="fm-eye-l" style="transform-origin:115px 117px"><path fill="none" stroke="' + ink74 + '" stroke-width="4.4" stroke-linecap="round" d="M102.0,119.5 C109.5,127.0 123.5,122.5 128.0,110.5"/></g>' +
        '<g class="fm-eye-r" style="transform-origin:161px 105px"><path fill="none" stroke="' + ink74 + '" stroke-width="4.4" stroke-linecap="round" d="M148.5,103.5 C156.5,112.5 170.0,108.5 174.0,96.5"/></g>' +
        '<g class="fm-brow-l" style="transform-origin:106px 96px"><path fill="none" stroke="' + ink74 + '" stroke-width="4.6" stroke-linecap="round" d="M94.5,101.5 C95.5,91.0 105.0,87.0 114.5,91.0"/></g>' +
        '<g class="fm-brow-r" style="transform-origin:152px 84px"><path fill="none" stroke="' + ink74 + '" stroke-width="4.6" stroke-linecap="round" d="M141.5,87.5 C144.0,79.0 153.0,76.5 161.5,82.0"/></g>' +
        '<path fill="none" stroke="#C54723" stroke-width="2.8" stroke-linecap="round" d="M142.0,122.5 C147.0,120.5 151.0,123.5 148.0,127.5"/>' +
        '<g class="fm-mouth" style="transform-origin:144px 136px"><path fill="none" stroke="' + ink74 + '" stroke-width="4.0" stroke-linecap="round" d="M115.5,137.0 C131.5,147.0 153.5,140.0 166.0,125.0"/><path fill="none" stroke="' + ink74 + '" stroke-width="2.5" stroke-linecap="round" d="M113.0,134.5 L117.0,139.5"/><path fill="none" stroke="' + ink74 + '" stroke-width="2.2" stroke-linecap="round" d="M145.5,145.5 L154.5,142.0"/></g>' +
      '</g>';
      var arms74 =
        '<g class="fm-arm-l" style="transform-origin:112px 176px">' +
          '<path fill="#E86438" stroke="' + ink74 + '" stroke-width="4.0" stroke-linejoin="round" stroke-linecap="round" d="M108.0,174.0 C121.0,162.0 144.0,159.0 164.0,168.0 C177.0,174.0 185.0,181.0 184.0,191.0 C162.0,198.0 132.0,198.0 107.0,189.0 C103.0,184.0 103.0,178.0 108.0,174.0 Z"/>' +
          '<path fill="none" stroke="' + ink74 + '" stroke-width="2.6" stroke-linecap="round" d="M111.0,177.5 L122.0,171.5 M114.5,183.0 L125.5,177.0 M119.5,187.0 L129.0,182.0"/>' +
        '</g>' +
        '<g class="fm-arm-r" style="transform-origin:198px 170px">' +
          '<path fill="#E86438" stroke="' + ink74 + '" stroke-width="4.0" stroke-linejoin="round" stroke-linecap="round" d="M198.0,148.0 C214.0,158.0 220.0,178.0 209.0,194.0 C196.0,210.0 156.0,215.0 120.0,206.0 C104.0,202.0 93.0,194.0 87.0,184.0 L98.0,176.0 C112.0,190.0 138.0,195.0 164.0,185.0 C180.0,179.0 192.0,170.0 198.0,162.0"/>' +
          '<path fill="none" stroke="' + ink74 + '" stroke-width="3.0" stroke-linecap="round" d="M128.0,198.0 C154.0,186.0 180.0,176.0 199.0,166.0"/>' +
        '</g>';
      var inner74 = body74 + leaves74 + face74 + arms74 + '<g class="fm-smear"></g>';
      return '<defs><clipPath id="' + clipId + '"><path d="' + b74 + '"/></clipPath></defs><g class="fm-root">' +
        (silhouette ? silReplace(inner74, silCol) : inner74) + '</g>';
    }

    // ---------- 4. E5 — Melted 90m Puddle (INKED) ----------
    if (id === 'E5') {
      var ink5 = '#471E0B';
      var puddle5 = E5_PUDDLE_BODY;
      var body5 = '<g class="fm-body-wrap" style="transform-origin:128px 186px">' +
        '<path class="fm-body" fill="#DC4E29" stroke="' + ink5 + '" stroke-width="4.4" stroke-linejoin="round" d="' + puddle5 + '"/>' +
        '<g class="fm-cel" clip-path="url(#' + clipId + ')">' +
          '<path fill="#C43D1E" d="M192,102 C202,132 212,152 246,160 L246,196 L12,196 L12,172 C52,184 96,184 146,180 C180,176 202,162 192,102 Z"/>' +
          (theme === 'dark' ? '<path fill="none" stroke="#F5A482" stroke-width="2.6" opacity="0.22" d="' + puddle5 + '"/>' : '') +
        '</g>' +
        '<g class="fm-hi" clip-path="url(#' + clipId + ')">' +
          '<ellipse cx="75.0" cy="122.0" rx="8.0" ry="3.8" transform="rotate(-48 75 122)" fill="#F59B75"/>' +
          '<ellipse cx="32.0" cy="161.0" rx="10.0" ry="3.2" transform="rotate(-12 32 161)" fill="#F59B75"/>' +
          '<ellipse cx="86.0" cy="176.0" rx="8.5" ry="2.8" fill="#F59B75"/>' +
        '</g>' +
      '</g>';
      var leaves5 = '<g class="fm-leaves">' +
        '<g class="fm-stem" style="transform-origin:128px 89px"><path fill="#7FA447" stroke="' + ink5 + '" stroke-width="3.2" stroke-linejoin="round" d="M126.0,91.0 C127.0,78.0 131.5,69.5 137.0,64.5 L143.0,68.5 C137.5,73.5 133.5,80.5 132.5,91.0 Z"/></g>' +
        '<g class="fm-leaf-l" style="transform-origin:127px 86px"><path fill="#8AB456" stroke="' + ink5 + '" stroke-width="3.6" stroke-linejoin="round" d="M128.0,85.0 C112.0,71.0 95.5,77.0 87.5,87.5 C79.5,97.5 68.5,101.0 64.5,104.5 C77.0,108.5 96.5,105.0 112.0,98.0 C121.0,93.5 126.0,90.5 128.0,85.0 Z"/><path fill="none" stroke="' + ink5 + '" stroke-width="2.0" stroke-linecap="round" d="M124.0,86.5 C106.0,88.0 91.0,93.5 78.5,99.5"/></g>' +
        '<g class="fm-leaf-r" style="transform-origin:131px 86px"><path fill="#8AB456" stroke="' + ink5 + '" stroke-width="3.6" stroke-linejoin="round" d="M130.0,85.0 C145.5,73.5 162.0,82.0 172.0,94.0 C180.5,104.5 186.5,114.0 185.0,124.0 C172.5,119.5 164.0,107.5 151.0,100.5 C140.5,95.0 133.5,90.5 130.0,85.0 Z"/><path fill="none" stroke="' + ink5 + '" stroke-width="2.0" stroke-linecap="round" d="M134.0,87.5 C151.0,91.0 166.0,100.0 177.0,111.5"/></g>' +
      '</g>';
      var face5 = '<g class="fm-face">' +
        '<g class="fm-cheeks"><ellipse cx="89.0" cy="150.5" rx="9.5" ry="5.0" fill="#F2896B"/><ellipse cx="166.0" cy="150.5" rx="9.5" ry="5.0" fill="#F2896B"/></g>' +
        '<g class="fm-eye-l" style="transform-origin:101.5px 132.5px">' +
          '<circle class="fm-sclera-l" cx="101.5" cy="132.5" r="14.5" fill="#FFFDF8" stroke="' + ink5 + '" stroke-width="3.4"/>' +
          '<g class="fm-spiral-l" style="transform-origin:101.5px 132.5px"><path fill="none" stroke="' + ink5 + '" stroke-width="2.5" stroke-linecap="round" d="' + spiralPath(101.5, 132.5, 10.2, 2.35) + '"/></g>' +
        '</g>' +
        '<g class="fm-eye-r" style="transform-origin:152.5px 132.5px">' +
          '<circle class="fm-sclera-r" cx="152.5" cy="132.5" r="14.5" fill="#FFFDF8" stroke="' + ink5 + '" stroke-width="3.4"/>' +
          '<g class="fm-spiral-r" style="transform-origin:152.5px 132.5px"><path fill="none" stroke="' + ink5 + '" stroke-width="2.5" stroke-linecap="round" d="' + spiralPath(152.5, 132.5, 10.2, 2.35) + '"/></g>' +
        '</g>' +
        '<g class="fm-brow-l" style="transform-origin:105px 111px"><path fill="none" stroke="' + ink5 + '" stroke-width="3.2" stroke-linecap="round" d="M97.5,114.0 C102.5,112.5 106.5,109.5 109.5,106.5"/></g>' +
        '<g class="fm-brow-r" style="transform-origin:149px 111px"><path fill="none" stroke="' + ink5 + '" stroke-width="3.2" stroke-linecap="round" d="M144.5,106.5 C147.5,109.5 151.5,112.5 156.5,114.0"/></g>' +
        '<g class="fm-mouth" style="transform-origin:127.5px 154px">' +
          '<path fill="none" stroke="' + ink5 + '" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round" d="M107.5,155.0 Q112.5,150.5 117.5,155.0 T127.5,155.0 T137.5,155.0 T146.5,153.5"/>' +
          '<g class="fm-tongue" style="transform-origin:137px 155px"><path fill="#F18276" stroke="' + ink5 + '" stroke-width="2.8" stroke-linejoin="round" d="M133.0,154.0 L140.5,163.5 C143.5,167.0 148.5,163.0 145.5,158.0 L141.0,153.0 Z"/><path fill="none" stroke="' + ink5 + '" stroke-width="1.6" stroke-linecap="round" d="M138.0,155.5 L142.0,160.5"/></g>' +
        '</g>' +
      '</g>';
      var inner5 = body5 + leaves5 + face5 + '<g class="fm-smear"></g>';
      return '<defs><clipPath id="' + clipId + '"><path d="' + puddle5 + '"/></clipPath></defs><g class="fm-root">' +
        (silhouette ? silReplace(inner5, silCol) : inner5) + '</g>';
    }

    // ---------- 5. E28 — Espresso Jitter (INKED) ----------
    if (id === 'E28') {
      var b28 = 'M136.0,60.0 C180.0,60.0 218.0,88.0 230.5,134.0 C238.5,168.0 236.5,204.0 216.0,225.0 C197.0,238.0 166.0,240.0 136.0,240.0 C96.0,240.0 62.0,233.0 46.5,212.0 C31.0,190.0 31.0,148.0 45.0,114.0 C61.0,78.0 95.0,60.0 136.0,60.0 Z';
      var ink28 = '#401C0E';
      var body28 = '<g class="fm-body-wrap" style="transform-origin:136px 240px">' +
        '<path class="fm-body" fill="#DC582E" stroke="' + ink28 + '" stroke-width="4.6" stroke-linejoin="round" d="' + b28 + '"/>' +
        '<g class="fm-cel" clip-path="url(#' + clipId + ')">' +
          '<path fill="#C24120" d="M196,64 C222,94 232,138 228,182 C222,218 190,234 132,237 C86,239 54,228 40,210 L26,252 L248,252 L248,54 Z"/>' +
          (theme === 'dark' ? '<path fill="none" stroke="#F5A482" stroke-width="3" opacity="0.20" d="' + b28 + '"/>' : '') +
        '</g>' +
        '<g class="fm-hi" clip-path="url(#' + clipId + ')">' +
          '<path fill="none" stroke="#F7A77C" stroke-width="11" stroke-linecap="round" d="M59,122 C63,101 75,86 92,79"/>' +
          '<circle cx="53" cy="136" r="4.0" fill="#F7A77C"/>' +
        '</g>' +
      '</g>';
      var jitter28 = '<g class="fm-jitter-lines">' +
        '<path fill="none" stroke="' + ink28 + '" stroke-width="2.8" stroke-linecap="round" d="M214.0,80.0 C223.5,84.5 229.5,92.5 232.0,101.5"/>' +
        '<path fill="none" stroke="' + ink28 + '" stroke-width="2.4" stroke-linecap="round" d="M206.0,85.0 C214.0,89.0 219.5,95.5 222.0,103.5"/>' +
        '<path fill="none" stroke="' + ink28 + '" stroke-width="2.8" stroke-linecap="round" d="M22.0,169.0 C19.5,180.0 21.0,192.0 25.0,202.0"/>' +
        '<path fill="none" stroke="' + ink28 + '" stroke-width="2.4" stroke-linecap="round" d="M30.5,173.0 C28.5,182.0 29.5,191.5 32.5,200.0"/>' +
      '</g>';
      var leaves28 = '<g class="fm-leaves">' +
        '<g class="fm-stem" style="transform-origin:136px 64px"><path fill="#86A652" stroke="' + ink28 + '" stroke-width="3.2" d="M132.5,64.0 L132.5,48.0 L140.5,48.0 L140.5,64.0 Z"/></g>' +
        '<g class="fm-leaf-l" style="transform-origin:133px 51px"><path fill="#A6BE6E" stroke="' + ink28 + '" stroke-width="3.8" stroke-linejoin="round" d="M133.5,52.0 C123.5,35.5 103.5,27.0 87.5,27.5 C93.5,45.5 113.5,58.5 133.5,52.0 Z"/><path fill="none" stroke="#62783B" stroke-width="2.0" stroke-linecap="round" d="M130.0,49.0 C116.5,42.5 104.5,37.0 95.5,33.0"/></g>' +
        '<g class="fm-leaf-r" style="transform-origin:138px 51px"><path fill="#A6BE6E" stroke="' + ink28 + '" stroke-width="3.8" stroke-linejoin="round" d="M138.0,51.0 C143.5,31.0 162.5,17.0 183.5,17.0 C181.0,39.5 162.5,56.5 138.0,51.0 Z"/><path fill="none" stroke="#62783B" stroke-width="2.0" stroke-linecap="round" d="M141.0,48.0 C154.0,38.0 166.0,29.5 175.0,24.0"/></g>' +
      '</g>';
      var face28 = '<g class="fm-face">' +
        '<g class="fm-cheeks"><ellipse cx="78.0" cy="149.0" rx="11.5" ry="5.6" fill="#F08A68"/><ellipse cx="192.0" cy="149.0" rx="11.5" ry="5.6" fill="#F08A68"/></g>' +
        '<g class="fm-eye-l" style="transform-origin:99px 128px">' +
          '<circle class="fm-sclera-l" cx="99.0" cy="128.0" r="16.2" fill="#FFFDF8" stroke="' + ink28 + '" stroke-width="3.5"/>' +
          '<g class="fm-pupil-l"><circle cx="101.5" cy="128.5" r="8.2" fill="' + ink28 + '"/><circle cx="97.8" cy="124.2" r="2.7" fill="#FFFDF8"/></g>' +
        '</g>' +
        '<g class="fm-eye-r" style="transform-origin:171px 128px">' +
          '<circle class="fm-sclera-r" cx="171.0" cy="128.0" r="16.2" fill="#FFFDF8" stroke="' + ink28 + '" stroke-width="3.5"/>' +
          '<g class="fm-pupil-r"><circle cx="168.5" cy="128.5" r="8.2" fill="' + ink28 + '"/><circle cx="164.8" cy="124.2" r="2.7" fill="#FFFDF8"/></g>' +
        '</g>' +
        '<g class="fm-brow-l" style="transform-origin:100px 104px"><path fill="none" stroke="' + ink28 + '" stroke-width="4.2" stroke-linecap="round" d="M89.0,106.5 C95.5,101.5 103.0,100.5 109.5,104.0"/></g>' +
        '<g class="fm-brow-r" style="transform-origin:170px 104px"><path fill="none" stroke="' + ink28 + '" stroke-width="4.2" stroke-linecap="round" d="M160.5,104.0 C167.0,100.5 174.5,101.5 181.0,106.5"/></g>' +
        '<g class="fm-mouth" style="transform-origin:135px 152px">' +
          '<path fill="#FFFDF8" stroke="' + ink28 + '" stroke-width="3.6" stroke-linejoin="round" d="M112.5,147.0 C121.0,143.5 149.0,143.5 157.5,147.0 C159.0,156.0 151.0,164.5 135.0,164.5 C119.0,164.5 111.0,156.0 112.5,147.0 Z"/>' +
          '<path fill="none" stroke="' + ink28 + '" stroke-width="2.2" stroke-linecap="round" d="M114.0,153.0 Q135.0,159.0 156.0,153.0"/>' +
        '</g>' +
      '</g>';
      var prop28 =
        '<g class="fm-prop-cup" style="transform-origin:135px 194px">' +
          '<path fill="none" stroke="' + ink28 + '" stroke-width="6.5" stroke-linecap="round" d="M158.0,180.0 C172.0,178.0 171.0,198.0 154.0,197.0"/>' +
          '<path fill="none" stroke="#F7EBDD" stroke-width="2.8" stroke-linecap="round" d="M158.0,180.0 C172.0,178.0 171.0,198.0 154.0,197.0"/>' +
          '<path fill="#FFF8EE" stroke="' + ink28 + '" stroke-width="3.6" stroke-linejoin="round" d="M111.0,177.0 C111.0,203.0 119.0,213.5 135.0,213.5 C151.0,213.5 159.0,203.0 159.0,177.0 Z"/>' +
          '<path fill="#E8DCCB" opacity="0.7" d="M144.0,180.0 C144.0,198.0 138.0,209.0 128.0,212.0 C145.0,213.0 156.0,202.0 157.5,179.0 Z"/>' +
          '<ellipse cx="135.0" cy="177.0" rx="24.0" ry="7.2" fill="#FFFDF8" stroke="' + ink28 + '" stroke-width="3.2"/>' +
          '<ellipse cx="135.0" cy="177.5" rx="18.8" ry="4.4" fill="#5D3219"/>' +
          '<path fill="none" stroke="#9B643D" stroke-width="1.5" stroke-linecap="round" d="M124.0,177.0 Q135.0,174.5 145.0,177.0"/>' +
        '</g>' +
        '<g class="fm-arm-l" style="transform-origin:84px 180px"><path fill="#DC582E" stroke="' + ink28 + '" stroke-width="3.8" stroke-linecap="round" d="M84.0,182.0 C89.0,196.0 100.0,198.0 115.0,195.0 C121.0,193.5 121.5,186.5 115.0,184.5 C106.0,182.5 96.0,182.0 89.0,177.0"/></g>' +
        '<g class="fm-arm-r" style="transform-origin:188px 180px"><path fill="#DC582E" stroke="' + ink28 + '" stroke-width="3.8" stroke-linecap="round" d="M188.0,180.0 C181.0,197.0 170.0,200.0 155.0,197.5 C149.0,196.0 149.5,188.5 156.0,187.0 C165.0,185.0 174.0,183.0 181.0,176.0"/></g>' +
        '<g class="fm-steam" style="transform-origin:135px 168px">' +
          '<path fill="none" stroke="#FFF8EB" stroke-width="2.6" stroke-linecap="round" opacity="0.72" d="M125.0,170.0 C121.0,162.0 128.0,155.0 124.0,147.0"/>' +
          '<path fill="none" stroke="#FFF8EB" stroke-width="3.0" stroke-linecap="round" opacity="0.82" d="M135.0,168.0 C131.0,158.0 140.0,149.0 134.0,138.0"/>' +
          '<path fill="none" stroke="#FFF8EB" stroke-width="2.5" stroke-linecap="round" opacity="0.68" d="M144.0,170.0 C140.0,163.0 147.0,156.0 143.0,148.0"/>' +
        '</g>';
      var inner28 = jitter28 + body28 + leaves28 + face28 + prop28 + '<g class="fm-smear"></g>';
      return '<defs><clipPath id="' + clipId + '"><path d="' + b28 + '"/></clipPath></defs><g class="fm-root">' +
        (silhouette ? silReplace(inner28, silCol) : inner28) + '</g>';
    }

    // ---------- 6. v2_019 — Soggy Cardboard Box (EASTER EGG, INKED) ----------
    if (id === 'v2_019') {
      var ink19 = '#5E3216';
      var holeLClip = uid + '-hl', holeRClip = uid + '-hr';
      var holeLPath = 'M116.0,144.0 L122.0,134.0 L132.0,127.0 L141.0,122.0 L152.0,129.0 L161.0,135.0 L161.0,149.0 L158.0,161.0 L148.0,171.0 L136.0,174.0 L125.0,169.0 L118.0,159.0 Z';
      var holeRPath = 'M170.0,136.0 L176.0,126.0 L187.0,119.0 L196.0,116.0 L205.0,123.0 L213.0,132.0 L212.0,146.0 L206.0,157.0 L195.0,165.0 L183.0,164.0 L173.0,156.0 L169.0,147.0 Z';
      var boxBack = '<g class="fm-box-back">' +
        '<path fill="#7A4929" stroke="' + ink19 + '" stroke-width="3.2" stroke-linejoin="round" d="M40.0,78.0 L152.0,56.0 L215.0,82.0 L108.0,104.0 Z"/>' +
        '<path fill="#B68A57" stroke="' + ink19 + '" stroke-width="2.8" stroke-linejoin="round" d="M36.0,75.0 L152.0,54.0 L172.0,63.0 L62.0,85.0 Z"/>' +
        '<path fill="#8E5F39" d="M88.0,72.0 L168.0,66.0 L178.0,88.0 L98.0,96.0 Z"/>' +
      '</g>';
      var leaves19 = '<g class="fm-leaves">' +
        '<g class="fm-stem" style="transform-origin:132px 76px"><path fill="#7FA447" stroke="' + ink19 + '" stroke-width="2.6" stroke-linejoin="round" d="M126.5,77.0 L125.0,52.0 L135.5,52.0 L136.0,77.0 Z"/></g>' +
        '<g class="fm-leaf-l" style="transform-origin:128px 54px"><path fill="#9EC36E" stroke="' + ink19 + '" stroke-width="2.8" stroke-linejoin="round" d="M128.0,55.0 C115.0,39.0 95.0,31.0 90.0,33.0 C89.0,49.0 104.0,67.0 128.0,55.0 Z"/><path fill="none" stroke="#647B3D" stroke-width="2.0" stroke-linecap="round" d="M124.5,52.0 C112.0,44.0 101.0,39.0 96.0,37.0"/></g>' +
        '<g class="fm-leaf-r" style="transform-origin:133px 54px"><path fill="#A6C871" stroke="' + ink19 + '" stroke-width="2.8" stroke-linejoin="round" d="M132.5,55.0 C139.0,37.0 156.0,26.0 172.0,27.0 C172.0,45.0 158.0,63.0 132.5,55.0 Z"/><path fill="none" stroke="#647B3D" stroke-width="2.0" stroke-linecap="round" d="M135.5,52.0 C147.0,43.0 158.0,36.0 165.0,33.0"/></g>' +
      '</g>';
      var boxBody = '<g class="fm-box-body">' +
        '<path fill="#C09260" stroke="' + ink19 + '" stroke-width="3.2" stroke-linejoin="round" d="M35.0,96.0 L98.0,111.0 L108.0,225.0 L34.0,196.0 C31.0,166.0 37.0,130.0 35.0,96.0 Z"/>' +
        '<path fill="#A67647" opacity="0.45" d="M35.0,96.0 L98.0,111.0 L102.0,154.0 L36.0,132.0 Z"/>' +
        '<path fill="#D9AE79" stroke="' + ink19 + '" stroke-width="3.2" stroke-linejoin="round" d="M98.0,111.0 L220.0,88.0 L220.0,200.0 L108.0,225.0 C102.0,190.0 98.0,148.0 98.0,111.0 Z"/>' +
        '<path fill="none" stroke="#8C5D34" stroke-width="2.0" stroke-linecap="round" d="M180.0,195.0 L194.0,168.0 L215.0,188.0 M112.0,196.0 C128.0,188.0 144.0,182.0 156.0,183.0 M46.0,182.0 L62.0,174.0"/>' +
        '<path fill="none" stroke="#8C5D34" stroke-width="1.5" stroke-linecap="round" d="M196.0,104.0 L204.0,98.0 M203.0,110.0 L212.0,103.0 M62.0,124.0 L72.0,119.0"/>' +
        '<path fill="#B38352" stroke="' + ink19 + '" stroke-width="2.2" stroke-linejoin="round" d="M158.0,100.0 L165.0,113.0 L170.0,98.0 Z"/>' +
      '</g>';
      var boxTape = '<g class="fm-box-tape">' +
        '<path fill="#E8CA9C" stroke="' + ink19 + '" stroke-width="2.2" stroke-linejoin="round" d="M58.0,176.0 L63.0,180.0 L68.0,175.0 L73.0,180.0 L78.0,176.0 L79.0,213.0 L58.0,206.0 Z"/>' +
      '</g>';
      var boxFlaps =
        '<g class="fm-box-flap-l" style="transform-origin:98px 111px">' +
          '<path fill="#DFB684" stroke="' + ink19 + '" stroke-width="3.2" stroke-linejoin="round" d="M35.0,78.0 L98.0,98.0 L76.0,141.0 L7.0,114.0 Z"/>' +
          '<path fill="#B08050" stroke="' + ink19 + '" stroke-width="2.2" d="M7.0,114.0 L76.0,141.0 L75.0,147.0 L7.0,119.0 Z"/>' +
          '<path fill="none" stroke="#9B6E42" stroke-width="1.6" stroke-linecap="round" d="M30.0,106.0 L42.0,100.0 M38.0,112.0 L50.0,105.0"/>' +
        '</g>' +
        '<g class="fm-box-flap-r" style="transform-origin:220px 88px">' +
          '<path fill="#C99966" stroke="' + ink19 + '" stroke-width="3.2" stroke-linejoin="round" d="M220.0,88.0 L247.0,107.0 L242.0,114.0 L216.0,99.0 Z"/>' +
        '</g>' +
        '<g class="fm-box-flap-front" style="transform-origin:158px 98px">' +
          '<path fill="#E3BC8C" stroke="' + ink19 + '" stroke-width="3.0" stroke-linejoin="round" d="M88.0,93.0 L185.0,70.0 L220.0,88.0 L98.0,111.0 Z"/>' +
          '<path fill="#B38352" stroke="' + ink19 + '" stroke-width="1.8" stroke-linejoin="round" d="M158.0,99.0 L165.0,114.0 L170.0,97.0 Z"/>' +
        '</g>';
      var eyeHoles =
        '<g class="fm-eye-hole-l">' +
          '<path fill="#8D442C" stroke="' + ink19 + '" stroke-width="3.0" stroke-linejoin="round" d="' + holeLPath + '"/>' +
          '<path fill="#BD5E3F" d="M123.0,144.0 L133.0,131.0 L143.0,129.0 L154.0,137.0 L156.0,154.0 L147.0,167.0 L133.0,168.0 L123.0,156.0 Z"/>' +
          '<clipPath id="' + holeLClip + '"><path d="' + holeLPath + '"/></clipPath>' +
          '<g class="fm-eye-l" clip-path="url(#' + holeLClip + ')" style="transform-origin:140px 149px">' +
            '<ellipse class="fm-sclera-l" cx="140.5" cy="151.0" rx="15.5" ry="14.5" fill="#FFFDF8" stroke="' + ink19 + '" stroke-width="2.8"/>' +
            '<g class="fm-pupil-l"><circle cx="142.5" cy="147.5" r="7.2" fill="' + ink19 + '"/><circle cx="139.8" cy="144.8" r="2.1" fill="#FFFDF8"/></g>' +
            '<g class="fm-lid-l"><path fill="#B45336" stroke="' + ink19 + '" stroke-width="2.8" d="M119.0,128.0 L163.0,135.0 L161.0,146.0 C148.0,142.0 132.0,139.0 119.0,139.0 Z"/></g>' +
          '</g>' +
        '</g>' +
        '<g class="fm-eye-hole-r">' +
          '<path fill="#8D442C" stroke="' + ink19 + '" stroke-width="3.0" stroke-linejoin="round" d="' + holeRPath + '"/>' +
          '<path fill="#BD5E3F" d="M175.0,137.0 L185.0,124.0 L196.0,123.0 L206.0,133.0 L207.0,147.0 L198.0,159.0 L185.0,159.0 L175.0,148.0 Z"/>' +
          '<clipPath id="' + holeRClip + '"><path d="' + holeRPath + '"/></clipPath>' +
          '<g class="fm-eye-r" clip-path="url(#' + holeRClip + ')" style="transform-origin:192px 143px">' +
            '<ellipse class="fm-sclera-r" cx="191.5" cy="143.5" rx="14.5" ry="13.5" fill="#FFFDF8" stroke="' + ink19 + '" stroke-width="2.8"/>' +
            '<g class="fm-pupil-r"><circle cx="189.5" cy="140.5" r="6.8" fill="' + ink19 + '"/><circle cx="187.0" cy="138.0" r="2.0" fill="#FFFDF8"/></g>' +
            '<g class="fm-lid-r"><path fill="#B45336" stroke="' + ink19 + '" stroke-width="2.8" d="M169.0,128.0 L214.0,122.0 L214.0,134.0 C200.0,134.0 184.0,138.0 169.0,141.0 Z"/></g>' +
          '</g>' +
        '</g>';
      var inner19 = boxBack + leaves19 + boxBody + boxTape + boxFlaps + eyeHoles + '<g class="fm-smear"></g>';
      return '<g class="fm-root">' + (silhouette ? silReplace(inner19, silCol) : inner19) + '</g>';
    }

    // ---------- 7. E172 — Homer-Bush Shy Hide (INKED, 2-PLANE!) ----------
    if (id === 'E172') {
      var ink172 = '#2E360D';
      var faceClip = uid + '-e172p';
      var bushBack = '<g class="fm-bush-back">' +
        '<path fill="#729A4C" stroke="' + ink172 + '" stroke-width="3.6" stroke-linejoin="round" d="' + E172_BUSH_OUTER + '"/>' +
        '<ellipse cx="135.0" cy="132.0" rx="58.0" ry="52.0" fill="#465E28"/>' +
      '</g>';
      var looseLeaves = '<g class="fm-loose-leaves">' +
        '<path fill="#86AF55" stroke="' + ink172 + '" stroke-width="2.2" d="M40,42 C32,34 25,36 28,44 C33,47 38,46 40,42 Z"/>' +
        '<path fill="#86AF55" stroke="' + ink172 + '" stroke-width="2.2" d="M51,36 C49,26 42,24 41,31 C43,36 48,38 51,36 Z"/>' +
        '<path fill="#86AF55" stroke="' + ink172 + '" stroke-width="2.2" d="M206,48 C208,37 202,33 199,40 C199,45 203,48 206,48 Z"/>' +
        '<path fill="#86AF55" stroke="' + ink172 + '" stroke-width="2.2" d="M214,52 C222,45 227,48 221,54 C216,56 213,54 214,52 Z"/>' +
        '<path fill="#86AF55" stroke="' + ink172 + '" stroke-width="2.2" d="M28,125 C17,120 14,127 21,130 C25,131 28,128 28,125 Z"/>' +
        '<path fill="#86AF55" stroke="' + ink172 + '" stroke-width="2.2" d="M225,102 C234,94 239,99 232,106 C228,107 225,105 225,102 Z"/>' +
      '</g>';
      var innerFace = '<g class="fm-body" clip-path="url(#' + faceClip + ')" style="transform-origin:135px 135px">' +
        '<ellipse cx="135.0" cy="138.0" rx="50.0" ry="50.0" fill="#E5683D" stroke="#4D1C0E" stroke-width="3.2"/>' +
        '<g class="fm-blush-lines">' +
          '<ellipse cx="105.0" cy="144.0" rx="11.0" ry="6.0" fill="#F38D72" opacity="0.72"/>' +
          '<ellipse cx="165.0" cy="144.0" rx="11.0" ry="6.0" fill="#F38D72" opacity="0.72"/>' +
          '<path fill="none" stroke="#C63A22" stroke-width="2.0" stroke-linecap="round" d="M97,145 L101,141 M103,146 L107,141 M109,146 L113,141 M129,136 L133,131 M135,137 L139,131 M141,136 L144,132 M157,145 L161,141 M163,146 L167,141 M169,146 L173,141"/>' +
        '</g>' +
        '<g class="fm-eye-l" style="transform-origin:116px 129px">' +
          '<ellipse class="fm-sclera-l" cx="116.0" cy="129.0" rx="11.5" ry="11.5" fill="#FFFDF8" stroke="#4D1C0E" stroke-width="2.8"/>' +
          '<g class="fm-pupil-l"><circle cx="116.5" cy="129.0" r="4.0" fill="#4D1C0E"/><circle cx="115.0" cy="127.4" r="1.2" fill="#FFFDF8"/></g>' +
        '</g>' +
        '<g class="fm-eye-r" style="transform-origin:160px 127px">' +
          '<ellipse class="fm-sclera-r" cx="160.0" cy="127.0" rx="11.0" ry="10.8" fill="#FFFDF8" stroke="#4D1C0E" stroke-width="2.8"/>' +
          '<g class="fm-pupil-r"><circle cx="159.5" cy="127.0" r="3.8" fill="#4D1C0E"/><circle cx="158.0" cy="125.5" r="1.2" fill="#FFFDF8"/></g>' +
        '</g>' +
        '<g class="fm-brow-l" style="transform-origin:114px 109px"><path fill="none" stroke="#4D1C0E" stroke-width="3.0" stroke-linecap="round" d="M107.0,111.5 C112.0,111.5 117.0,108.5 119.5,105.0"/></g>' +
        '<g class="fm-brow-r" style="transform-origin:156px 108px"><path fill="none" stroke="#4D1C0E" stroke-width="3.0" stroke-linecap="round" d="M148.5,105.0 C152.5,108.5 157.5,110.5 162.5,110.0"/></g>' +
        '<g class="fm-mouth" style="transform-origin:137px 148px"><path fill="none" stroke="#4D1C0E" stroke-width="3.2" stroke-linecap="round" d="M130.0,151.0 C134.5,147.0 141.0,147.0 144.5,150.0"/></g>' +
        '<g class="fm-paw-l" style="transform-origin:100px 160px">' +
          '<ellipse cx="95.0" cy="157.0" rx="4.2" ry="7.0" transform="rotate(-24 95 157)" fill="#E5683D" stroke="#4D1C0E" stroke-width="2.4"/>' +
          '<ellipse cx="101.0" cy="160.0" rx="4.2" ry="7.5" transform="rotate(-20 101 160)" fill="#E5683D" stroke="#4D1C0E" stroke-width="2.4"/>' +
          '<ellipse cx="107.0" cy="163.0" rx="4.2" ry="7.5" transform="rotate(-14 107 163)" fill="#E5683D" stroke="#4D1C0E" stroke-width="2.4"/>' +
        '</g>' +
        '<g class="fm-paw-r" style="transform-origin:174px 150px">' +
          '<ellipse cx="171.0" cy="151.0" rx="4.2" ry="7.2" transform="rotate(24 171 151)" fill="#E5683D" stroke="#4D1C0E" stroke-width="2.4"/>' +
          '<ellipse cx="177.0" cy="147.0" rx="4.2" ry="7.2" transform="rotate(22 177 147)" fill="#E5683D" stroke="#4D1C0E" stroke-width="2.4"/>' +
        '</g>' +
      '</g>';
      var bushFront = '<g class="fm-bush-front">' +
        // Scalloped lower hedge tufts framing paws & face pocket
        '<path fill="#628B42" stroke="' + ink172 + '" stroke-width="2.8" stroke-linejoin="round" d="M36.0,172.0 C42.0,160.0 54.0,156.0 60.0,166.0 C68.0,150.0 82.0,148.0 88.0,160.0 C94.0,166.0 100.0,172.0 108.0,171.0 C114.0,180.0 124.0,184.0 132.0,188.0 C140.0,178.0 150.0,170.0 162.0,168.0 C168.0,154.0 182.0,148.0 190.0,160.0 C198.0,148.0 212.0,152.0 216.0,166.0 C226.0,168.0 230.0,184.0 222.0,196.0 C216.0,210.0 198.0,218.0 182.0,216.0 C168.0,226.0 144.0,228.0 128.0,222.0 C112.0,228.0 88.0,226.0 74.0,218.0 C54.0,218.0 38.0,204.0 34.0,186.0 Z"/>' +
        // Lush 3-leaf sage frond clusters around perimeter & framing rim
        '<g fill="#8BB558" stroke="' + ink172 + '" stroke-width="2.1" stroke-linejoin="round">' +
          '<path d="M68,164 C62,150 68,142 75,152 C80,140 89,144 85,158 C94,154 97,164 86,168 C78,170 72,169 68,164 Z"/>' +
          '<path d="M168,158 C162,146 170,136 178,148 C184,136 194,142 188,156 C198,152 200,162 190,166 C181,168 173,165 168,158 Z"/>' +
          '<path d="M44,108 C35,98 40,86 50,96 C54,84 64,88 60,102 C68,98 70,108 58,112 C51,114 46,112 44,108 Z"/>' +
          '<path d="M196,94 C190,82 198,74 206,84 C212,72 222,78 216,92 C226,88 228,98 216,102 C207,103 200,100 196,94 Z"/>' +
          '<path d="M114,82 C110,66 120,58 128,72 C136,56 148,60 144,76 C154,68 162,78 152,88 C139,90 124,89 114,82 Z"/>' +
          '<path d="M74,200 C66,184 76,176 85,190 C92,174 104,180 99,196 C108,190 112,202 100,208 C89,210 80,207 74,200 Z"/>' +
          '<path d="M150,198 C144,182 156,174 164,188 C172,174 184,180 178,196 C188,192 188,204 176,208 C166,210 156,206 150,198 Z"/>' +
          '<path d="M112,214 C106,198 118,190 126,204 C134,190 146,196 140,210 C130,218 120,218 112,214 Z"/>' +
        '</g>' +
        // Delicate leaf vein accents matching e172.webp
        '<path fill="none" stroke="' + ink172 + '" stroke-width="1.6" stroke-linecap="round" opacity="0.68" d="M76,162 L75,152 M80,162 L85,155 M178,158 L178,147 M184,158 L188,151 M128,82 L128,70 M138,80 L144,72 M86,198 L85,187 M93,198 L98,191 M164,198 L164,186 M171,197 L176,190"/>' +
      '</g>';
      var inner172 = bushBack + looseLeaves + innerFace + bushFront + '<g class="fm-smear"></g>';
      return '<defs><clipPath id="' + faceClip + '"><ellipse cx="135" cy="134" rx="52" ry="51"/></clipPath></defs><g class="fm-root">' +
        (silhouette ? silReplace(bushBack + looseLeaves, silCol) : inner172) + '</g>';
    }

    // ---------- 8. v2_067 — Wink Tongue Pull-Eye Taunt (INKED) ----------
    if (id === 'v2_067') {
      var ink67 = '#571D10';
      var b67 = 'M113.0,55.0 C162.0,55.0 197.0,88.0 202.0,140.0 C205.0,184.0 183.0,216.0 142.0,221.0 C104.0,225.0 66.0,219.0 46.0,192.0 C28.0,166.0 30.0,118.0 52.0,86.0 C69.0,63.0 89.0,55.0 113.0,55.0 Z';
      var feet67 = '<g class="fm-feet">' +
        '<path fill="#E36C40" stroke="' + ink67 + '" stroke-width="4.0" stroke-linejoin="round" d="M72.0,210.0 L72.0,231.0 C65.0,236.0 65.0,242.0 74.0,243.0 L98.0,243.0 C105.0,242.0 104.0,234.0 100.0,229.0 L100.0,214.0 Z"/>' +
        '<path fill="#E36C40" stroke="' + ink67 + '" stroke-width="4.0" stroke-linejoin="round" d="M138.0,212.0 L139.0,232.0 C139.0,238.0 144.0,241.0 152.0,241.0 L169.0,241.0 C176.0,240.0 176.0,233.0 168.0,229.0 L164.0,210.0 Z"/>' +
      '</g>';
      var armL67 = '<g class="fm-arm-l" style="transform-origin:44px 154px">' +
        '<path fill="#E36C40" stroke="' + ink67 + '" stroke-width="4.0" stroke-linejoin="round" stroke-linecap="round" d="M45.0,147.0 L24.0,174.0 C13.0,172.0 4.0,175.0 5.0,183.0 C9.0,186.0 15.0,186.0 20.0,186.0 C10.0,192.0 8.0,200.0 16.0,202.0 C22.0,201.0 27.0,196.0 30.0,194.0 C27.0,204.0 32.0,210.0 38.0,207.0 C42.0,202.0 42.0,194.0 42.0,188.0 L54.0,170.0 Z"/>' +
      '</g>';
      var body67 = '<g class="fm-body-wrap" style="transform-origin:116px 242px">' +
        '<path class="fm-body" fill="#E36C40" stroke="' + ink67 + '" stroke-width="4.4" stroke-linejoin="round" d="' + b67 + '"/>' +
        '<g class="fm-cel" clip-path="url(#' + clipId + ')">' +
          '<path fill="#C94E28" d="M168,62 C194,94 202,138 194,178 C184,210 156,220 112,222 C74,224 46,214 34,196 L24,234 L214,234 L214,54 Z"/>' +
          (theme === 'dark' ? '<path fill="none" stroke="#F5A482" stroke-width="2.8" opacity="0.20" d="' + b67 + '"/>' : '') +
        '</g>' +
        '<g class="fm-hi" clip-path="url(#' + clipId + ')">' +
          '<ellipse cx="66.0" cy="86.0" rx="14.0" ry="6.2" transform="rotate(-44 66 86)" fill="#F9AE84"/>' +
          '<circle cx="48.5" cy="109.0" r="3.6" fill="#F9AE84"/>' +
        '</g>' +
      '</g>';
      var leaves67 = '<g class="fm-leaves">' +
        '<g class="fm-stem" style="transform-origin:113px 60px"><path fill="#84A34F" stroke="' + ink67 + '" stroke-width="3.0" stroke-linejoin="round" d="M108.5,61.0 L108.0,36.0 L118.0,36.0 L118.0,61.0 Z"/></g>' +
        '<g class="fm-leaf-l" style="transform-origin:110px 41px"><path fill="#9BBB67" stroke="' + ink67 + '" stroke-width="3.4" stroke-linejoin="round" d="M111.0,42.0 C100.0,22.0 82.0,18.0 70.5,24.0 C72.0,42.0 92.0,51.0 111.0,42.0 Z"/><path fill="none" stroke="#586B34" stroke-width="2.0" stroke-linecap="round" d="M107.0,39.5 C95.0,34.0 84.0,30.0 78.0,28.0"/></g>' +
        '<g class="fm-leaf-r" style="transform-origin:115px 41px"><path fill="#9BBB67" stroke="' + ink67 + '" stroke-width="3.4" stroke-linejoin="round" d="M114.0,41.0 C115.0,22.0 127.0,13.0 139.0,16.0 C142.0,34.0 131.0,48.0 114.0,41.0 Z"/><path fill="none" stroke="#586B34" stroke-width="2.0" stroke-linecap="round" d="M117.0,38.0 C125.0,30.0 131.0,24.0 135.0,20.0"/></g>' +
      '</g>';
      var face67 = '<g class="fm-face">' +
        '<g class="fm-cheeks"><ellipse cx="98.0" cy="142.0" rx="11.5" ry="5.6" fill="#F29472"/></g>' +
        '<g class="fm-eye-l" style="transform-origin:112px 118px">' +
          '<ellipse class="fm-sclera-l" cx="112.0" cy="118.0" rx="16.5" ry="15.0" fill="#FFFDF8" stroke="' + ink67 + '" stroke-width="3.4"/>' +
          '<g class="fm-pupil-l"><circle cx="118.0" cy="120.0" r="8.2" fill="' + ink67 + '"/><circle cx="114.5" cy="116.5" r="2.6" fill="#FFFDF8"/></g>' +
        '</g>' +
        '<g class="fm-eye-r" style="transform-origin:164px 115px">' +
          '<path fill="none" stroke="' + ink67 + '" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" d="M150.0,115.0 L170.0,104.0 M150.0,115.0 L172.0,122.0"/>' +
        '</g>' +
        '<g class="fm-brow-l" style="transform-origin:106px 102px"><path fill="none" stroke="' + ink67 + '" stroke-width="4.8" stroke-linecap="round" d="M90.0,100.0 C104.0,98.0 116.0,106.0 128.0,110.0"/></g>' +
        '<g class="fm-brow-r" style="transform-origin:159px 94px"><path fill="none" stroke="' + ink67 + '" stroke-width="4.0" stroke-linecap="round" d="M148.0,102.0 C154.0,92.0 164.0,87.0 172.0,88.0"/></g>' +
        '<g class="fm-nose"><ellipse cx="163.0" cy="129.0" rx="11.0" ry="8.0" transform="rotate(-12 163 129)" fill="#EC784A" stroke="' + ink67 + '" stroke-width="3.4"/></g>' +
        '<g class="fm-mouth" style="transform-origin:148px 154px">' +
          '<path fill="none" stroke="' + ink67 + '" stroke-width="3.8" stroke-linecap="round" d="M124.0,145.0 C140.0,158.0 158.0,156.0 173.0,142.0"/>' +
          '<g class="fm-tongue" style="transform-origin:148px 152px">' +
            '<path fill="#EA8A8A" stroke="' + ink67 + '" stroke-width="3.4" stroke-linejoin="round" d="M141.0,151.0 C147.0,172.0 157.0,180.0 167.0,178.0 C176.0,174.0 174.0,157.0 163.0,147.0 Z"/>' +
            '<path fill="none" stroke="' + ink67 + '" stroke-width="2.0" stroke-linecap="round" d="M150.0,154.0 C155.0,162.0 158.0,168.0 162.0,172.0"/>' +
          '</g>' +
        '</g>' +
      '</g>';
      var handTaunt = '<g class="fm-hand-taunt" style="transform-origin:178px 132px">' +
        '<path fill="#E36C40" stroke="' + ink67 + '" stroke-width="3.8" stroke-linejoin="round" stroke-linecap="round" d="M172.0,129.0 C180.0,123.0 189.0,115.0 190.0,96.0 C190.0,85.0 201.0,85.0 201.0,96.0 L201.0,110.0 C206.0,86.0 218.0,82.0 220.0,94.0 L214.0,113.0 C226.0,92.0 236.0,95.0 235.0,105.0 L223.0,124.0 C236.0,110.0 245.0,116.0 239.0,126.0 L218.0,145.0 C204.0,153.0 186.0,147.0 172.0,135.0 Z"/>' +
        '<path fill="none" stroke="' + ink67 + '" stroke-width="2.4" stroke-linecap="round" d="M196.0,125.0 C204.0,130.0 209.0,137.0 209.0,144.0"/>' +
      '</g>';
      var mot67 = '<g class="fm-motion-lines">' +
        '<path fill="none" stroke="' + ink67 + '" stroke-width="2.2" stroke-linecap="round" d="M236.0,92.0 C244.0,101.0 247.0,112.0 246.0,123.0"/>' +
        '<path fill="none" stroke="' + ink67 + '" stroke-width="1.8" stroke-linecap="round" d="M243.0,94.0 C249.0,102.0 251.0,112.0 250.0,121.0"/>' +
      '</g>';
      var inner67 = feet67 + armL67 + body67 + leaves67 + face67 + handTaunt + mot67 + '<g class="fm-smear"></g>';
      return '<defs><clipPath id="' + clipId + '"><path d="' + b67 + '"/></clipPath></defs><g class="fm-root">' +
        (silhouette ? silReplace(inner67, silCol) : inner67) + '</g>';
    }

    // ---------- 9. E168 — Brain Packing Bindle Exit (EASTER EGG, INKED!) ----------
    if (id === 'E168') {
      var ink68 = '#541B0D';
      var bowlBody = '<g class="fm-body-lower">' +
        '<path class="fm-body" fill="#E76033" stroke="' + ink68 + '" stroke-width="4.2" stroke-linejoin="round" d="M40.0,129.0 L170.0,129.0 C186.0,152.0 185.0,192.0 166.0,217.0 C148.0,236.0 126.0,240.0 105.0,240.0 C80.0,240.0 54.0,229.0 41.0,206.0 C28.0,180.0 30.0,150.0 40.0,129.0 Z"/>' +
        '<path fill="#C7431F" d="M148,136 C168,158 172,190 156,214 C138,232 108,237 78,234 C118,242 152,232 168,210 C181,188 180,156 168,136 Z"/>' +
        '<ellipse cx="105.0" cy="129.0" rx="64.0" ry="15.0" fill="#F2946C" stroke="' + ink68 + '" stroke-width="3.6"/>' +
        '<ellipse cx="105.0" cy="129.5" rx="52.0" ry="10.2" fill="#7C321F" stroke="' + ink68 + '" stroke-width="2.6"/>' +
        '<path fill="#521B10" d="M62.0,132.5 C78.0,125.0 132.0,125.0 148.0,132.5 C132.0,141.0 78.0,141.0 62.0,132.5 Z"/>' +
      '</g>';
      var face68 = '<g class="fm-face">' +
        '<g class="fm-cheeks"><ellipse cx="75.0" cy="196.0" rx="11.0" ry="5.5" fill="#F49378"/><ellipse cx="163.0" cy="186.0" rx="10.0" ry="5.2" fill="#F49378"/></g>' +
        '<g class="fm-eye-l" style="transform-origin:97px 168px">' +
          '<circle class="fm-sclera-l" cx="97.0" cy="168.0" r="15.5" fill="#FFFDF8" stroke="' + ink68 + '" stroke-width="3.2"/>' +
          '<g class="fm-pupil-l"><circle cx="97.0" cy="168.0" r="6.8" fill="' + ink68 + '"/><circle cx="94.5" cy="165.5" r="2.2" fill="#FFFDF8"/></g>' +
          '<path fill="none" stroke="#9D3117" stroke-width="2.0" stroke-linecap="round" d="M88.0,188.0 C96.0,191.5 106.0,190.5 112.0,185.0"/>' +
        '</g>' +
        '<g class="fm-eye-r" style="transform-origin:150px 164px">' +
          '<circle class="fm-sclera-r" cx="150.0" cy="164.0" r="14.5" fill="#FFFDF8" stroke="' + ink68 + '" stroke-width="3.2"/>' +
          '<g class="fm-pupil-r"><circle cx="150.0" cy="164.0" r="6.4" fill="' + ink68 + '"/><circle cx="147.8" cy="161.8" r="2.0" fill="#FFFDF8"/></g>' +
          '<path fill="none" stroke="#9D3117" stroke-width="2.0" stroke-linecap="round" d="M142.0,182.5 C149.0,185.5 157.0,184.5 162.0,179.5"/>' +
        '</g>' +
        '<g class="fm-mouth" style="transform-origin:127px 192px"><path fill="none" stroke="' + ink68 + '" stroke-width="3.4" stroke-linecap="round" d="M117.0,191.5 C124.0,197.0 133.0,196.0 139.0,189.0"/></g>' +
      '</g>';
      var hinge68 = '<g class="fm-hinge">' +
        '<rect x="46.0" y="114.0" width="17.0" height="11.0" rx="2.5" transform="rotate(-24 54 120)" fill="#B59876" stroke="' + ink68 + '" stroke-width="2.4"/>' +
        '<circle cx="54.0" cy="119.5" r="2.2" fill="#5E462F"/>' +
      '</g>';
      var lid68 = '<g class="fm-lid-top" style="transform-origin:54px 124px">' +
        '<g class="fm-leaves">' +
          '<g class="fm-stem" style="transform-origin:66px 76px"><path fill="#7FA447" stroke="' + ink68 + '" stroke-width="2.6" stroke-linejoin="round" d="M62.0,78.0 L51.0,55.0 L58.0,52.0 L69.0,74.0 Z"/></g>' +
          '<g class="fm-leaf-l" style="transform-origin:54px 54px"><path fill="#9EC36E" stroke="' + ink68 + '" stroke-width="2.8" stroke-linejoin="round" d="M54.0,55.0 C35.0,50.0 21.0,57.0 21.0,63.0 C32.0,72.0 47.0,71.0 54.0,55.0 Z"/><path fill="none" stroke="#5D7437" stroke-width="1.8" stroke-linecap="round" d="M50.0,58.0 C39.0,60.0 30.0,62.0 25.0,63.0"/></g>' +
          '<g class="fm-leaf-r" style="transform-origin:56px 53px"><path fill="#9EC36E" stroke="' + ink68 + '" stroke-width="2.8" stroke-linejoin="round" d="M56.0,54.0 C56.0,34.0 64.0,22.0 71.0,23.0 C77.0,36.0 73.0,50.0 56.0,54.0 Z"/><path fill="none" stroke="#5D7437" stroke-width="1.8" stroke-linecap="round" d="M59.0,50.0 C63.0,40.0 66.0,32.0 68.0,27.0"/></g>' +
        '</g>' +
        '<ellipse cx="89.0" cy="96.0" rx="52.0" ry="11.0" transform="rotate(-38 89 96)" fill="#6D2818" stroke="' + ink68 + '" stroke-width="3.2"/>' +
        '<path fill="#E76033" stroke="' + ink68 + '" stroke-width="3.8" stroke-linejoin="round" d="M46.0,127.0 C33.0,96.0 46.0,67.0 71.0,54.0 C96.0,42.0 124.0,49.0 132.0,64.0 C102.0,81.0 68.0,104.0 46.0,127.0 Z"/>' +
        '<ellipse cx="82.0" cy="63.5" rx="11.5" ry="4.5" transform="rotate(-18 82 63.5)" fill="#F9B08A"/>' +
      '</g>';
      var spiralTrail68 = '<g class="fm-spiral-trail">' +
        '<path fill="none" stroke="#B6A89B" stroke-width="2.4" stroke-linecap="round" d="M126.0,124.0 C128.0,106.0 144.0,94.0 149.0,104.0 C152.0,111.0 140.0,112.0 141.0,103.0 C143.0,92.0 156.0,82.0 166.0,82.0"/>' +
      '</g>';
      var brain68 = '<g class="fm-brain-buddy" style="transform-origin:195px 70px">' +
        '<g class="fm-bindle-stick">' +
          '<path fill="none" stroke="#855132" stroke-width="4.0" stroke-linecap="round" d="M150.0,22.0 L232.0,87.0"/>' +
          '<path fill="#DF6E54" stroke="' + ink68 + '" stroke-width="2.2" stroke-linejoin="round" d="M155.0,27.0 C142.0,33.0 138.0,49.0 146.0,60.0 C154.0,68.0 168.0,64.0 172.0,53.0 C175.0,42.0 169.0,30.0 155.0,27.0 Z"/>' +
          '<path fill="#DF6E54" stroke="' + ink68 + '" stroke-width="2.0" d="M154.0,26.0 L147.0,17.0 L155.0,22.0 L161.0,16.0 Z"/>' +
          '<circle cx="151.0" cy="40.0" r="2.2" fill="#FFF8EB"/><circle cx="160.0" cy="41.0" r="2.2" fill="#FFF8EB"/><circle cx="154.0" cy="49.0" r="2.2" fill="#FFF8EB"/><circle cx="163.0" cy="51.0" r="1.9" fill="#FFF8EB"/>' +
        '</g>' +
        '<path fill="#FDB9B6" stroke="' + ink68 + '" stroke-width="2.4" stroke-linecap="round" d="M180.0,78.0 L176.0,96.0 C177.0,101.0 183.0,99.0 184.0,92.0 L189.0,80.0"/>' +
        '<path fill="#FDB9B6" stroke="' + ink68 + '" stroke-width="2.4" stroke-linecap="round" d="M198.0,82.0 L198.0,98.0 C200.0,103.0 206.0,101.0 206.0,93.0 L205.0,82.0"/>' +
        '<path fill="#FDB9B6" stroke="' + ink68 + '" stroke-width="2.8" stroke-linejoin="round" d="M170.0,62.0 C163.0,58.0 166.0,45.0 176.0,44.0 C180.0,36.0 194.0,35.0 200.0,41.0 C209.0,37.0 220.0,43.0 221.0,52.0 C228.0,56.0 227.0,68.0 220.0,74.0 C217.0,83.0 205.0,86.0 197.0,82.0 C188.0,87.0 176.0,84.0 173.0,76.0 C165.0,74.0 164.0,66.0 170.0,62.0 Z"/>' +
        '<path fill="none" stroke="#BA676A" stroke-width="1.8" stroke-linecap="round" d="M178,52 C182,48 188,49 189,54 M199,48 C203,44 209,46 209,52 M177,70 C181,74 185,73 187,69 M207,69 C211,72 215,71 217,67"/>' +
        '<circle cx="192.0" cy="61.5" r="2.2" fill="' + ink68 + '"/><circle cx="206.0" cy="61.5" r="2.2" fill="' + ink68 + '"/>' +
        '<path fill="none" stroke="' + ink68 + '" stroke-width="1.8" stroke-linecap="round" d="M196.0,68.0 Q199.0,65.5 202.0,68.0"/>' +
        '<ellipse cx="187.5" cy="65.0" rx="2.8" ry="1.6" fill="#F28988"/><ellipse cx="210.5" cy="65.0" rx="2.8" ry="1.6" fill="#F28988"/>' +
        '<path fill="#FDB9B6" stroke="' + ink68 + '" stroke-width="2.2" stroke-linecap="round" d="M214.0,74.0 C219.0,78.0 223.0,76.0 225.0,72.0"/>' +
      '</g>';
      var inner68 = bowlBody + face68 + hinge68 + lid68 + spiralTrail68 + brain68 + '<g class="fm-smear"></g>';
      return '<g class="fm-root">' + (silhouette ? silReplace(inner68, silCol) : inner68) + '</g>';
    }

    return '';
  }

  function findMischiefMeta(id) {
    if (!id) return null;
    return MISCHIEF_MAP[String(id).toLowerCase()] || null;
  }

  function wrappedGetPartsMarkup(id, uid, opts) {
    var m = findMischiefMeta(id);
    if (m) return buildMischiefParts(m, safeUid(uid), opts);
    return origGetParts.call(BASE, id, uid, opts);
  }

  function wrappedRender(id, opts) {
    var m = findMischiefMeta(id);
    if (!m) return origRender.call(BASE, id, opts);
    var o = opts || {};
    var uid = safeUid(o.uid);
    var sizeAttr = '';
    if (o.size) sizeAttr = ' width="' + o.size + '" height="' + o.size + '"';
    else {
      if (o.width) sizeAttr += ' width="' + o.width + '"';
      if (o.height) sizeAttr += ' height="' + o.height + '"';
    }
    var cls = 'fm-svg fm-id-' + m.id.toLowerCase() + (o.className ? ' ' + o.className : '');
    var label = o.ariaLabel || m.name;
    var titleEl = o.title ? '<title>' + String(o.title).replace(/</g, '&lt;') + '</title>' : '';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" class="' + cls + '"' +
      sizeAttr + ' role="img" aria-label="' + String(label).replace(/"/g, '&quot;') + '">' +
      titleEl + buildMischiefParts(m, uid, o) + '</svg>';
  }

  BASE.MISCHIEF_META = MISCHIEF_META;
  BASE.ALL_META = BASE.TOP10_META.concat(MISCHIEF_META);
  BASE.getPartsMarkup = wrappedGetPartsMarkup;
  BASE.render = wrappedRender;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
