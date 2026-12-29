/* Shared Velvet-Rope SHA-256 Gate & Unified Theme Helper for Flow Engine v4 Design Lab.
 * Classic script (zero ES modules) so http://, https://, AND file:// work identically.
 * Stores ONLY the SHA-256 digest — zero plaintext passcode anywhere in design_lab/.
 */
(function (global) {
  'use strict';

  var STUDIO_HASH = '1fe64ea41797ad6f6631ffe12ecde1da637a5d44e3c8f278c8e11af34b703347';
  var UNLOCK_KEY = 'fe_studio_unlocked';
  var THEME_KEY = 'fe_theme_v4';
  var LEGACY_HUB_THEME_KEY = 'fe_hub_theme_v1';

  /* UTF-8 encoder fallback for pure-JS SHA-256 */
  function toUtf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') {
      return new TextEncoder().encode(str);
    }
    var out = [];
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c < 0x80) {
        out.push(c);
      } else if (c < 0x800) {
        out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      } else if (c >= 0xd800 && c <= 0xdbff && i + 1 < str.length) {
        var c2 = str.charCodeAt(++i);
        var cp = 0x10000 + (((c & 0x3ff) << 10) | (c2 & 0x3ff));
        out.push(
          0xf0 | (cp >> 18),
          0x80 | ((cp >> 12) & 0x3f),
          0x80 | ((cp >> 6) & 0x3f),
          0x80 | (cp & 0x3f)
        );
      } else {
        out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }
    return new Uint8Array(out);
  }

  /* Compact FIPS 180-4 SHA-256 fallback (used when crypto.subtle is unavailable, e.g. file://) */
  var K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];

  function rrot(x, n) { return (x >>> n) | (x << (32 - n)); }

  function sha256Pure(str) {
    var msg = toUtf8Bytes(str);
    var bitLen = msg.length * 8;
    var paddedLen = Math.ceil((msg.length + 9) / 64) * 64;
    var padded = new Uint8Array(paddedLen);
    padded.set(msg, 0);
    padded[msg.length] = 0x80;
    var hi = Math.floor(bitLen / 0x100000000);
    var lo = bitLen >>> 0;
    var view = new DataView(padded.buffer);
    view.setUint32(paddedLen - 8, hi, false);
    view.setUint32(paddedLen - 4, lo, false);

    var h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
    var h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    var w = new Uint32Array(64);

    for (var offset = 0; offset < paddedLen; offset += 64) {
      for (var i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4, false);
      for (var j = 16; j < 64; j++) {
        var s0 = rrot(w[j - 15], 7) ^ rrot(w[j - 15], 18) ^ (w[j - 15] >>> 3);
        var s1 = rrot(w[j - 2], 17) ^ rrot(w[j - 2], 19) ^ (w[j - 2] >>> 10);
        w[j] = (w[j - 16] + s0 + w[j - 7] + s1) >>> 0;
      }
      var a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (var t = 0; t < 64; t++) {
        var S1 = rrot(e, 6) ^ rrot(e, 11) ^ rrot(e, 25);
        var ch = (e & f) ^ ((~e) & g);
        var temp1 = (h + S1 + ch + K[t] + w[t]) >>> 0;
        var S0 = rrot(a, 2) ^ rrot(a, 13) ^ rrot(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var temp2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + temp1) >>> 0;
        d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
      }
      h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
      h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
    }

    var words = [h0, h1, h2, h3, h4, h5, h6, h7];
    var hex = '';
    for (var idx = 0; idx < words.length; idx++) {
      hex += ('00000000' + words[idx].toString(16)).slice(-8);
    }
    return hex;
  }

  function bytesToHex(buf) {
    var arr = new Uint8Array(buf);
    var hex = '';
    for (var i = 0; i < arr.length; i++) {
      hex += ('0' + arr[i].toString(16)).slice(-2);
    }
    return hex;
  }

  function sha256Hex(str) {
    var text = String(str == null ? '' : str);
    if (global.crypto && global.crypto.subtle && typeof global.crypto.subtle.digest === 'function') {
      return global.crypto.subtle.digest('SHA-256', toUtf8Bytes(text))
        .then(bytesToHex)
        .catch(function () { return sha256Pure(text); });
    }
    return Promise.resolve(sha256Pure(text));
  }

  function isUnlocked() {
    try {
      return global.sessionStorage.getItem(UNLOCK_KEY) === STUDIO_HASH;
    } catch (_) {
      return false;
    }
  }

  function markDomState(unlocked) {
    if (global.document && global.document.documentElement) {
      global.document.documentElement.setAttribute('data-studio-state', unlocked ? 'unlocked' : 'locked');
    }
  }

  function verify(passcode) {
    var normalized = String(passcode == null ? '' : passcode).trim();
    if (!normalized) {
      return Promise.resolve({ ok: false, digest: '' });
    }
    return sha256Hex(normalized).then(function (digest) {
      var ok = digest === STUDIO_HASH;
      if (ok) {
        try { global.sessionStorage.setItem(UNLOCK_KEY, STUDIO_HASH); } catch (_) {}
        markDomState(true);
      }
      return { ok: ok, digest: digest };
    });
  }

  function lock() {
    try { global.sessionStorage.removeItem(UNLOCK_KEY); } catch (_) {}
    markDomState(false);
  }

  function getTheme() {
    try {
      var saved = global.localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
      var legacy = global.localStorage.getItem(LEGACY_HUB_THEME_KEY);
      if (legacy === 'dark') return 'dark';
      if (legacy === 'day' || legacy === 'light') return 'light';
    } catch (_) {}
    var cur = global.document && global.document.documentElement
      ? global.document.documentElement.getAttribute('data-theme')
      : '';
    return cur === 'dark' ? 'dark' : 'light';
  }

  function setTheme(theme) {
    var canonical = theme === 'dark' ? 'dark' : 'light';
    if (global.document && global.document.documentElement) {
      global.document.documentElement.setAttribute('data-theme', canonical);
    }
    try {
      global.localStorage.setItem(THEME_KEY, canonical);
    } catch (_) {}
    return canonical;
  }

  function syncBootState() {
    markDomState(isUnlocked());
    setTheme(getTheme());
  }

  if (global.document && global.document.documentElement) {
    syncBootState();
  }

  global.FlowAtelierGate = Object.freeze({
    STUDIO_HASH: STUDIO_HASH,
    UNLOCK_KEY: UNLOCK_KEY,
    THEME_KEY: THEME_KEY,
    sha256Hex: sha256Hex,
    sha256Pure: sha256Pure,
    isUnlocked: isUnlocked,
    verify: verify,
    lock: lock,
    getTheme: getTheme,
    setTheme: setTheme,
    syncBootState: syncBootState
  });
})(typeof window !== 'undefined' ? window : globalThis);
