/* ==========================================================================
   THE FLOW ENGINE v4 — THE 5-ROOM BEAT-SYNCED ATELIER RUNTIME
   Classic script (zero ES modules, works on http://, https://, AND file://)
   Zero plaintext passcode · Zero fake clipboard · Zero blank src=""
   ========================================================================== */
(function () {
  'use strict';

  var Gate = window.FlowAtelierGate;
  var REDUCED_MOTION = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CAN_HOVER = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var IS_HTTP = /^https?:$/.test(location.protocol);

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }

  /* ------------------------------------------------------------------------
   * 1. HONEST CLIPBOARD HELPER (never fakes "Copied!")
   * ------------------------------------------------------------------------ */
  function copyTextHonest(text, statusEl, fallbackBox, fallbackTextarea) {
    function showManual() {
      if (fallbackBox && fallbackTextarea) {
        fallbackTextarea.value = text;
        fallbackBox.classList.remove('hidden');
        fallbackTextarea.focus();
        fallbackTextarea.select();
      }
      if (statusEl) {
        statusEl.style.color = 'var(--brass)';
        statusEl.textContent = 'Select and press Ctrl+C to copy.';
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function' && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () {
        if (fallbackBox) fallbackBox.classList.add('hidden');
        if (statusEl) {
          statusEl.style.color = 'var(--sage)';
          statusEl.textContent = 'Copied to clipboard.';
        }
        return true;
      }).catch(function () {
        showManual();
        return false;
      });
    }
    showManual();
    return Promise.resolve(false);
  }

  /* ------------------------------------------------------------------------
   * 2. THEME SWITCHER (unified fe_theme_v4 + 15-deg twilight wipe)
   * ------------------------------------------------------------------------ */
  var wipeOverlay = $('#theme-wipe-overlay');
  var themeIcon = $('#theme-icon');

  function syncThemeUI(theme) {
    var dark = theme === 'dark';
    if (themeIcon) themeIcon.textContent = dark ? '\u2600' : '\u263E';
    $$('[data-theme-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    });
  }

  function toggleThemeWithWipe() {
    var cur = Gate ? Gate.getTheme() : (document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
    var next = cur === 'dark' ? 'light' : 'dark';
    if (wipeOverlay && !REDUCED_MOTION) {
      wipeOverlay.style.background = next === 'dark'
        ? 'linear-gradient(105deg, rgba(14,12,10,0.0) 0%, rgba(14,12,10,0.92) 48%, rgba(213,175,110,0.34) 50%, rgba(14,12,10,0.0) 100%)'
        : 'linear-gradient(105deg, rgba(246,241,231,0.0) 0%, rgba(246,241,231,0.94) 48%, rgba(201,69,34,0.28) 50%, rgba(246,241,231,0.0) 100%)';
      wipeOverlay.classList.remove('is-wiping');
      void wipeOverlay.offsetWidth;
      wipeOverlay.classList.add('is-wiping');
    }
    if (Gate) {
      Gate.setTheme(next);
    } else {
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('fe_theme_v4', next); } catch (_) {}
    }
    syncThemeUI(next);
  }

  syncThemeUI(Gate ? Gate.getTheme() : document.documentElement.getAttribute('data-theme'));
  $$('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', toggleThemeWithWipe);
  });
  window.addEventListener('storage', function (e) {
    if (e.key === 'fe_theme_v4' && (e.newValue === 'light' || e.newValue === 'dark')) {
      document.documentElement.setAttribute('data-theme', e.newValue);
      syncThemeUI(e.newValue);
    }
  });

  /* ------------------------------------------------------------------------
   * 3. MOBILE MENU DRAWER
   * ------------------------------------------------------------------------ */
  var mobileMenuBtn = $('#mobile-menu-btn');
  var mobileDrawer = $('#mobile-drawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', function () {
      var open = mobileDrawer.classList.toggle('hidden') === false;
      mobileMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('a, button', mobileDrawer).forEach(function (el) {
      el.addEventListener('click', function () {
        mobileDrawer.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 960 && !mobileDrawer.classList.contains('hidden')) {
        mobileDrawer.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ------------------------------------------------------------------------
   * 4. WEB AUDIO ENGINE + 6-INSTRUMENT BEAT-SYNC SYMPHONY
   *    - HTTP(S): dual chained masterFadeGain x duckGain (zero fade/duck pop!)
   *    - file://: audio.volume scalar fallback (avoids Chromium silent CORS taint!)
   *    - Bar 0-1 beats[] bridge (0.34x) -> bass_hits[] clay squash-bob at 7.271s
   *    - prevT cursor reset on 58.182s -> 0s loop seam
   *    - 0 rAF when paused / document.hidden / prefers-reduced-motion
   *    - BreathSession.stop() NEVER suspends ctx while Symphony plays!
   * ------------------------------------------------------------------------ */
  var audioEl = $('#atelier-audio');
  var ribbonEl = $('#symphony-ribbon');
  var phraseEl = $('#symphony-phrase-text');
  var heroAudioLabel = $('#hero-audio-label');
  var eqSpans = $$('.eq-bars span');
  var beatMascots = $$('.beat-mascot');
  var swellRims = $$('.swell-rim');

  var audioCtx = null;
  var mediaSource = null;
  var masterFadeGain = null;
  var duckGain = null;
  var useGraphForMedia = false;

  var symphonyPlaying = false;
  var resumeOnVisible = false;
  var activeFxCount = 0;
  var duckReleaseTimer = null;

  /* Fallback scalars (used on file:// where createMediaElementSource is silent) */
  var fallbackFade = 0;
  var fallbackFadeTarget = 0;
  var fallbackDuck = 1;
  var fallbackDuckTarget = 1;
  var lastFrameWall = 0;

  /* Beat map state */
  var beatsData = window.FE_BEATS || null;
  if (IS_HTTP && typeof fetch === 'function') {
    fetch('assets/site_v4/audio/symphony_beats.json')
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (json) { if (json && Array.isArray(json.bass_hits)) beatsData = json; })
      .catch(function () { /* keep window.FE_BEATS */ });
  }

  var prevT = -1;
  var beatIdx = 0;
  var bassIdx = 0;
  var swellIdx = 0;
  var violinIdx = 0;
  var barIdx = 0;
  var bobAmp = 0;
  var bobFlip = 1;
  var swellActiveEnd = 0;
  var swellActiveStart = 0;
  var swellKind = 'swell';
  var violinActiveEnd = 0;
  var lastBeatTime = 0;
  var beatRafId = null;

  function ensureAudioCtx() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) {
      audioCtx = new AC();
    }
    /* Must run synchronously inside user gesture on iOS Safari */
    if (audioCtx.state === 'suspended' || audioCtx.state === 'interrupted') {
      try { audioCtx.resume(); } catch (_) {}
    }
    return audioCtx;
  }

  function ensureMediaGraph() {
    if (!IS_HTTP || !audioEl || mediaSource) return useGraphForMedia;
    var ctx = ensureAudioCtx();
    if (!ctx) return false;
    try {
      mediaSource = ctx.createMediaElementSource(audioEl);
      masterFadeGain = ctx.createGain();
      duckGain = ctx.createGain();
      masterFadeGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      duckGain.gain.setValueAtTime(1.0, ctx.currentTime);
      mediaSource.connect(masterFadeGain);
      masterFadeGain.connect(duckGain);
      duckGain.connect(ctx.destination);
      useGraphForMedia = true;
    } catch (_) {
      useGraphForMedia = false;
    }
    return useGraphForMedia;
  }

  function maybeSuspendCtx() {
    if (audioCtx && !symphonyPlaying && activeFxCount <= 0 && audioCtx.state === 'running') {
      try { audioCtx.suspend(); } catch (_) {}
    }
  }

  function duckSymphony(holdMs) {
    var ms = typeof holdMs === 'number' ? holdMs : 260;
    if (duckReleaseTimer) clearTimeout(duckReleaseTimer);
    if (symphonyPlaying) {
      if (useGraphForMedia && duckGain && audioCtx) {
        duckGain.gain.setTargetAtTime(0.5, audioCtx.currentTime, 0.04);
      } else {
        fallbackDuckTarget = 0.5;
      }
      duckReleaseTimer = setTimeout(function () {
        if (useGraphForMedia && duckGain && audioCtx) {
          duckGain.gain.setTargetAtTime(1.0, audioCtx.currentTime, 0.28);
        } else {
          fallbackDuckTarget = 1.0;
        }
      }, ms);
    }
  }

  function holdDuck(on) {
    if (duckReleaseTimer) { clearTimeout(duckReleaseTimer); duckReleaseTimer = null; }
    if (!symphonyPlaying) return;
    if (useGraphForMedia && duckGain && audioCtx) {
      duckGain.gain.setTargetAtTime(on ? 0.5 : 1.0, audioCtx.currentTime, on ? 0.04 : 0.28);
    } else {
      fallbackDuckTarget = on ? 0.5 : 1.0;
    }
  }

  function syncAudioButtons() {
    $$('[data-audio-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', symphonyPlaying ? 'true' : 'false');
      btn.classList.toggle('is-playing', symphonyPlaying);
    });
    if (heroAudioLabel) heroAudioLabel.textContent = symphonyPlaying ? 'Pause Atelier' : 'Hear the Atelier';
    if (ribbonEl) ribbonEl.classList.toggle('is-open', symphonyPlaying);
  }

  function resetBeatVisuals() {
    for (var i = 0; i < beatMascots.length; i++) {
      beatMascots[i].style.transform = '';
    }
    for (var j = 0; j < swellRims.length; j++) {
      swellRims[j].style.setProperty('--swell-o', '0');
    }
    for (var k = 0; k < eqSpans.length; k++) {
      eqSpans[k].style.transform = '';
    }
  }

  function resetCursors() {
    beatIdx = 0;
    bassIdx = 0;
    swellIdx = 0;
    violinIdx = 0;
    barIdx = 0;
  }

  function seekCursors(t) {
    resetCursors();
    if (!beatsData) return;
    while (beatIdx < beatsData.beats.length && beatsData.beats[beatIdx] < t) beatIdx++;
    while (bassIdx < beatsData.bass_hits.length && beatsData.bass_hits[bassIdx].t < t) bassIdx++;
    while (swellIdx < beatsData.guitar_swells.length && beatsData.guitar_swells[swellIdx].t < t) swellIdx++;
    while (violinIdx < beatsData.violin_phrases.length && beatsData.violin_phrases[violinIdx].t < t) violinIdx++;
    for (var i = 0; i < beatsData.bars.length; i++) {
      if (beatsData.bars[i].t <= t) barIdx = i;
    }
  }

  function stopBeatLoop() {
    if (beatRafId !== null) {
      cancelAnimationFrame(beatRafId);
      beatRafId = null;
    }
    resetBeatVisuals();
  }

  function beatTick(now) {
    if (!symphonyPlaying || document.hidden || REDUCED_MOTION) {
      stopBeatLoop();
      return;
    }
    var dt = lastFrameWall ? Math.min((now - lastFrameWall) / 1000, 0.08) : 0.016;
    lastFrameWall = now;

    /* File:// smooth volume fallback curve */
    if (!useGraphForMedia && audioEl) {
      var fadeTau = fallbackFadeTarget > fallbackFade ? 0.55 : 0.14;
      fallbackFade += (fallbackFadeTarget - fallbackFade) * (1 - Math.exp(-dt / fadeTau));
      var duckTau = fallbackDuckTarget < fallbackDuck ? 0.04 : 0.28;
      fallbackDuck += (fallbackDuckTarget - fallbackDuck) * (1 - Math.exp(-dt / duckTau));
      audioEl.volume = clamp(fallbackFade * fallbackDuck, 0, 1);
    }

    if (beatsData && audioEl) {
      var dur = beatsData.duration_sec || 58.182;
      var t = audioEl.currentTime % dur;

      /* Seamless loop wrap reset (58.18s -> 0s) */
      if (prevT >= 0 && t < prevT - 0.5) {
        resetCursors();
        swellActiveEnd = 0;
        violinActiveEnd = 0;
      } else if (prevT >= 0 && Math.abs(t - prevT) > 1.5) {
        seekCursors(t);
      }
      prevT = t;

      /* Active bar phrase text */
      while (barIdx + 1 < beatsData.bars.length && beatsData.bars[barIdx + 1].t <= t) {
        barIdx++;
      }
      var curBar = beatsData.bars[barIdx];
      if (curBar && phraseEl && phraseEl.textContent !== curBar.label) {
        phraseEl.textContent = curBar.label;
      }

      /* Bar 0-1 gentle beats[] bridge BEFORE first bass hit at 7.271s */
      while (beatIdx < beatsData.beats.length && beatsData.beats[beatIdx] <= t) {
        if (t < 7.2) {
          bobAmp = Math.max(bobAmp, 0.34);
          bobFlip = -bobFlip;
          lastBeatTime = t;
        }
        beatIdx++;
      }

      /* Full weighted bass hits (starting 7.271s) */
      while (bassIdx < beatsData.bass_hits.length && beatsData.bass_hits[bassIdx].t <= t) {
        var hit = beatsData.bass_hits[bassIdx];
        bobAmp = Math.max(bobAmp, hit.vel || 0.7);
        bobFlip = -bobFlip;
        lastBeatTime = t;
        bassIdx++;
      }

      /* Guitar swells & chimes */
      while (swellIdx < beatsData.guitar_swells.length && beatsData.guitar_swells[swellIdx].t <= t) {
        var sw = beatsData.guitar_swells[swellIdx];
        swellActiveStart = sw.t;
        swellActiveEnd = sw.t + sw.dur;
        swellKind = sw.kind || 'swell';
        swellIdx++;
      }

      /* Violin phrases */
      while (violinIdx < beatsData.violin_phrases.length && beatsData.violin_phrases[violinIdx].t <= t) {
        var vp = beatsData.violin_phrases[violinIdx];
        violinActiveEnd = vp.t + vp.dur;
        violinIdx++;
      }

      /* Damped clay impulse: exp(-dt/0.095) volume-preserving squash/bob */
      bobAmp *= Math.exp(-dt / 0.095);
      if (bobAmp < 0.008) bobAmp = 0;

      var y = (-3.6 * bobAmp).toFixed(2);
      var sy = (1 + 0.032 * bobAmp).toFixed(4);
      var sx = (1 - 0.017 * bobAmp).toFixed(4);
      for (var i = 0; i < beatMascots.length; i++) {
        var m = beatMascots[i];
        var dir = parseFloat(m.getAttribute('data-leaf-dir') || '1') * bobFlip;
        var deg = (dir * 1.5 * bobAmp).toFixed(2);
        m.style.transform = bobAmp > 0
          ? 'translate3d(0,' + y + 'px,0) scale(' + sx + ',' + sy + ') rotate(' + deg + 'deg)'
          : '';
      }

      /* Brass rim swell sheen */
      var swellOpacity = 0;
      if (t >= swellActiveStart && t <= swellActiveEnd && swellActiveEnd > swellActiveStart) {
        var p = (t - swellActiveStart) / (swellActiveEnd - swellActiveStart);
        var env = Math.sin(p * Math.PI);
        swellOpacity = swellKind === 'chime' ? env * 0.42 : env * 0.68;
      }
      for (var j = 0; j < swellRims.length; j++) {
        swellRims[j].style.setProperty('--swell-o', swellOpacity.toFixed(3));
      }

      /* 5-bar brass EQ driven by bar intensity + violin + bass pulse */
      var intensity = curBar ? curBar.intensity : 0.65;
      var violinLift = t <= violinActiveEnd ? 0.24 : 0;
      for (var k = 0; k < eqSpans.length; k++) {
        var wave = 0.5 + 0.5 * Math.sin(t * 5.2 + k * 1.35 + lastBeatTime);
        var h = clamp(0.22 + (intensity * 0.44 + violinLift) * wave + bobAmp * 0.34, 0.2, 1);
        eqSpans[k].style.transform = 'scaleY(' + h.toFixed(3) + ')';
      }
    }

    beatRafId = requestAnimationFrame(beatTick);
  }

  function startSymphony() {
    if (!audioEl) return;
    ensureMediaGraph();
    if (audioCtx && (audioCtx.state === 'suspended' || audioCtx.state === 'interrupted')) {
      try { audioCtx.resume(); } catch (_) {}
    }
    symphonyPlaying = true;
    resumeOnVisible = false;
    syncAudioButtons();
    if (useGraphForMedia && masterFadeGain && audioCtx) {
      masterFadeGain.gain.cancelScheduledValues(audioCtx.currentTime);
      masterFadeGain.gain.setValueAtTime(Math.max(masterFadeGain.gain.value, 0.0001), audioCtx.currentTime);
      /* 1.8s smooth fade-in to 0.55 */
      masterFadeGain.gain.linearRampToValueAtTime(0.55, audioCtx.currentTime + 1.8);
      duckGain.gain.setTargetAtTime(1.0, audioCtx.currentTime, 0.08);
    } else {
      fallbackFade = 0;
      fallbackFadeTarget = 0.55;
      fallbackDuck = 1;
      fallbackDuckTarget = 1;
      audioEl.volume = 0;
    }

    /* Immediate first breathing nod at t=0.1s so beat-sync feels alive immediately! */
    bobAmp = Math.max(bobAmp, 0.36);
    seekCursors(audioEl.currentTime % (beatsData ? beatsData.duration_sec : 58.182));
    var p = audioEl.play();
    if (p && typeof p.catch === 'function') {
      p.catch(function () {
        symphonyPlaying = false;
        syncAudioButtons();
        stopBeatLoop();
      });
    }
    lastFrameWall = 0;
    if (!REDUCED_MOTION && beatRafId === null) {
      beatRafId = requestAnimationFrame(beatTick);
    }
  }

  function pauseSymphony(keepResumeFlag) {
    symphonyPlaying = false;
    if (!keepResumeFlag) resumeOnVisible = false;
    syncAudioButtons();
    stopBeatLoop();
    if (useGraphForMedia && masterFadeGain && audioCtx) {
      masterFadeGain.gain.cancelScheduledValues(audioCtx.currentTime);
      masterFadeGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.05);
    } else {
      fallbackFadeTarget = 0;
    }
    setTimeout(function () {
      if (!symphonyPlaying && audioEl) {
        audioEl.pause();
        maybeSuspendCtx();
      }
    }, 160);
  }

  $$('[data-audio-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (symphonyPlaying) pauseSymphony(false);
      else startSymphony();
    });
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) {
      if (symphonyPlaying) {
        resumeOnVisible = true;
        pauseSymphony(true);
      }
      pauseAllReels();
    } else {
      if (resumeOnVisible) startSymphony();
      syncVisibleReels();
    }
  });

  /* Subtle procedural SFX helper (shares audioCtx cleanly, never breaks Symphony) */
  function playShortFx(kind) {
    duckSymphony(kind === 'clink' ? 320 : 210);
    var ctx = ensureAudioCtx();
    if (!ctx) return;
    var now = ctx.currentTime;
    activeFxCount++;
    function doneAfter(ms) {
      setTimeout(function () {
        activeFxCount = Math.max(0, activeFxCount - 1);
        maybeSuspendCtx();
      }, ms);
    }
    try {
      if (kind === 'clink') {
        var osc = ctx.createOscillator();
        var g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1480, now);
        osc.frequency.exponentialRampToValueAtTime(2220, now + 0.08);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.11, now + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(now); osc.stop(now + 0.26);
        doneAfter(300);
      } else if (kind === 'crown') {
        var osc2 = ctx.createOscillator();
        var g2 = ctx.createGain();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(420, now);
        osc2.frequency.exponentialRampToValueAtTime(190, now + 0.05);
        g2.gain.setValueAtTime(0.12, now);
        g2.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
        osc2.connect(g2); g2.connect(ctx.destination);
        osc2.start(now); osc2.stop(now + 0.08);
        doneAfter(140);
      } else {
        var osc3 = ctx.createOscillator();
        var g3 = ctx.createGain();
        osc3.type = 'sine';
        osc3.frequency.setValueAtTime(320, now);
        osc3.frequency.exponentialRampToValueAtTime(240, now + 0.035);
        g3.gain.setValueAtTime(0.06, now);
        g3.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
        osc3.connect(g3); g3.connect(ctx.destination);
        osc3.start(now); osc3.stop(now + 0.05);
        doneAfter(100);
      }
    } catch (_) {
      doneAfter(60);
    }
  }

  /* ------------------------------------------------------------------------
   * 5. HERO MULTI-PLANE DEPTH & SINGLE SPLIT CURTAIN
   * ------------------------------------------------------------------------ */
  var heroWrap = $('#hero-stage-wrap');
  var heroCurtain = $('#hero-curtain');
  var splitHandle = $('#split-handle');
  var splitPct = 52;

  function setSplit(pct) {
    splitPct = clamp(pct, 8, 92);
    if (heroCurtain) heroCurtain.style.setProperty('--split', splitPct.toFixed(1) + '%');
    if (splitHandle) splitHandle.setAttribute('aria-valuenow', String(Math.round(splitPct)));
  }
  setSplit(52);

  if (splitHandle && heroCurtain) {
    var dragging = false;
    function updateFromClientX(clientX) {
      var rect = heroCurtain.getBoundingClientRect();
      if (rect.width <= 0) return;
      setSplit(((clientX - rect.left) / rect.width) * 100);
    }
    splitHandle.addEventListener('pointerdown', function (e) {
      dragging = true;
      splitHandle.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });
    splitHandle.addEventListener('pointermove', function (e) {
      if (dragging) updateFromClientX(e.clientX);
    });
    splitHandle.addEventListener('pointerup', function () { dragging = false; });
    splitHandle.addEventListener('pointercancel', function () { dragging = false; });
    splitHandle.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); setSplit(splitPct - 4); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); setSplit(splitPct + 4); }
      else if (e.key === 'Home') { e.preventDefault(); setSplit(8); }
      else if (e.key === 'End') { e.preventDefault(); setSplit(92); }
    });
    heroCurtain.addEventListener('click', function (e) {
      if (e.target === splitHandle) return;
      updateFromClientX(e.clientX);
    });
  }

  /* Desktop pointer tilt (disabled on touch devices & reduced motion) */
  if (heroWrap && CAN_HOVER && !REDUCED_MOTION) {
    heroWrap.addEventListener('pointermove', function (e) {
      var r = heroWrap.getBoundingClientRect();
      if (!r.width || !r.height) return;
      var nx = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
      var ny = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
      heroWrap.style.setProperty('--tilt-x', nx.toFixed(3));
      heroWrap.style.setProperty('--tilt-y', ny.toFixed(3));
    });
    heroWrap.addEventListener('pointerleave', function () {
      heroWrap.style.setProperty('--tilt-x', '0');
      heroWrap.style.setProperty('--tilt-y', '0');
    });
  }

  /* Single passive rAF scroll choreographer: Hero parallax + Room 4 obsidian shift + opaque dark header */
  var siteHeader = $('.site-header');
  var peakSection = $('#room-peak');
  var scrollRafQueued = false;
  function updateHeaderNocturne() {
    if (!siteHeader || !peakSection) return;
    if (document.body.getAttribute('data-view') === 'founder') {
      siteHeader.classList.remove('is-over-nocturne');
      return;
    }
    var pr = peakSection.getBoundingClientRect();
    var nh = siteHeader.getBoundingClientRect().height || 62;
    siteHeader.classList.toggle('is-over-nocturne', pr.top <= nh && pr.bottom > nh);
  }
  function updateScrollChoreo() {
    scrollRafQueued = false;
    updateHeaderNocturne();
    if (REDUCED_MOTION) return;
    var sy = Math.min(window.scrollY || 0, 900);
    if (heroWrap) heroWrap.style.setProperty('--hero-sy', sy.toFixed(1) + 'px');
    if (peakSection) {
      var pr = peakSection.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      var progress = clamp((vh * 0.95 - pr.top) / (vh * 0.55), 0.15, 1);
      peakSection.style.setProperty('--peak-o', progress.toFixed(3));
    }
  }
  window.addEventListener('scroll', function () {
    if (!scrollRafQueued) {
      scrollRafQueued = true;
      requestAnimationFrame(updateScrollChoreo);
    }
  }, { passive: true });
  updateScrollChoreo();

  /* ------------------------------------------------------------------------
   * 6. LAZY MP4 REELS (IntersectionObserver + visibilitychange)
   * ------------------------------------------------------------------------ */
  var reelVideos = $$('video.lazy-reel');
  var reelManualPause = {};
  var reelVisible = {};

  function syncReel(v) {
    if (document.hidden || REDUCED_MOTION || reelManualPause[v.id] || !reelVisible[v.id]) {
      try { v.pause(); } catch (_) {}
      return;
    }
    var p = v.play();
    if (p && typeof p.catch === 'function') p.catch(function () {});
  }
  function pauseAllReels() {
    reelVideos.forEach(function (v) { try { v.pause(); } catch (_) {} });
  }
  function syncVisibleReels() {
    reelVideos.forEach(syncReel);
  }
  if ('IntersectionObserver' in window) {
    var rObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        reelVisible[en.target.id] = en.isIntersecting;
        syncReel(en.target);
      });
    }, { threshold: 0.25 });
    reelVideos.forEach(function (v) { rObs.observe(v); });
  }

  /* ------------------------------------------------------------------------
   * 7. ROOM 2: STICKY CLOCK SPINE + PLAN 5 VIEWS + AI PROMPT + SPARK JAR + CROWN
   * ------------------------------------------------------------------------ */
  var clockSteps = $$('[data-clock-step]');
  var activeClockTime = $('#active-clock-time');
  var activeClockCap = $('#active-clock-caption');
  if ('IntersectionObserver' in window && clockSteps.length) {
    var clkObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id;
        clockSteps.forEach(function (st) {
          var hit = st.getAttribute('data-clock-step') === id;
          st.classList.toggle('is-active', hit);
          if (hit) {
            if (activeClockTime) activeClockTime.textContent = st.getAttribute('data-clock-display');
            if (activeClockCap) activeClockCap.textContent = st.getAttribute('data-clock-note');
          }
        });
      });
    }, { rootMargin: '-32% 0px -52% 0px' });
    ['beat-plan', 'beat-spark', 'beat-crown'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) clkObs.observe(el);
    });
  }

  /* Plan 5-view switcher */
  var planTabs = $$('[data-plan-view]');
  var planStill = $('#plan-still-img');
  var planReelBtn = $('#plan-reel-btn');
  var videoPlan = $('#video-plan');

  planTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      playShortFx('tick');
      planTabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      if (planStill) {
        planStill.src = tab.getAttribute('data-plan-view');
        planStill.alt = tab.getAttribute('data-plan-name');
        planStill.classList.add('is-visible');
      }
      if (videoPlan) reelManualPause[videoPlan.id] = true;
      if (videoPlan) syncReel(videoPlan);
      if (planReelBtn) planReelBtn.classList.remove('is-active');
    });
  });

  if (planReelBtn && videoPlan) {
    planReelBtn.addEventListener('click', function () {
      playShortFx('tick');
      planTabs.forEach(function (t) {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      if (planStill) planStill.classList.remove('is-visible');
      reelManualPause[videoPlan.id] = false;
      reelVisible[videoPlan.id] = true;
      syncReel(videoPlan);
      planReelBtn.classList.add('is-active');
    });
  }

  /* Honest Copy Master Prompt */
  var MASTER_PROMPT = [
    'Turn my messy brain dump into a realistic focus schedule for today.',
    'Keep each focus sprint between 25 and 60 minutes, paired with a calm 5 to 15 minute break.',
    'Reply as clean lines in this format:',
    '- 45m Finish the first draft -> 10m Stretch and water',
    '- 25m Reply to key messages -> 5m Walk outside',
    '',
    'My brain dump:',
    '[paste thoughts here]'
  ].join('\n');

  var copyPromptBtn = $('#copy-prompt-btn');
  if (copyPromptBtn) {
    copyPromptBtn.addEventListener('click', function () {
      playShortFx('tick');
      copyTextHonest(MASTER_PROMPT, $('#copy-prompt-status'), $('#clipboard-fallback'), $('#clipboard-fallback-text'));
    });
  }

  /* Blind-Safe Spark Jar Sandbox (pure state -> stable DOM nodes!) */
  var sparkState = {
    sealed: true,
    sparks: [
      'Sketch calm morning checklist card',
      'Check train schedule for Sunday trip'
    ]
  };
  var sparkCountBadge = $('#spark-count-badge');
  var sparkSealedMsg = $('#spark-sealed-msg');
  var sparkList = $('#spark-list');
  var sparkToggleBtn = $('#spark-toggle-btn');
  var sparkToast = $('#spark-toast');
  var sparkInput = $('#spark-input');
  var sparkForm = $('#spark-form');
  var sparkDrop = $('#spark-drop-fx');
  var sparkImgSealed = $('#spark-img-sealed');
  var sparkImgUnsealed = $('#spark-img-unsealed');
  var sparkToastTimer = null;

  function flashSparkToast(msg) {
    if (!sparkToast) return;
    sparkToast.textContent = msg;
    if (sparkToastTimer) clearTimeout(sparkToastTimer);
    sparkToastTimer = setTimeout(function () { sparkToast.textContent = ''; }, 2800);
  }

  function renderSparkJar() {
    var n = sparkState.sparks.length;
    if (sparkCountBadge) {
      sparkCountBadge.textContent = sparkState.sealed
        ? '\u2726 ' + n + ' sealed'
        : '\u2726 ' + n + ' unlocked';
    }
    if (sparkImgSealed && sparkImgUnsealed) {
      sparkImgSealed.classList.toggle('is-hidden-img', !sparkState.sealed);
      sparkImgUnsealed.classList.toggle('is-hidden-img', sparkState.sealed);
    }
    if (sparkToggleBtn) {
      sparkToggleBtn.textContent = sparkState.sealed
        ? 'Finish Block · Unseal Jar'
        : 'Reseal Jar · Back to Focus';
    }
    if (sparkSealedMsg && sparkList) {
      if (sparkState.sealed) {
        sparkSealedMsg.classList.remove('hidden');
        sparkSealedMsg.textContent = n === 0
          ? 'Jar is empty and sealed. Toss in any stray thought without opening your list.'
          : 'Jar is sealed while you focus. ' + n + ' note' + (n === 1 ? '' : 's') + ' safely hidden until break starts.';
        sparkList.classList.add('hidden');
      } else {
        sparkSealedMsg.classList.toggle('hidden', n > 0);
        if (n === 0) sparkSealedMsg.textContent = 'Jar unsealed and all clear. Nice clean slate.';
        sparkList.classList.toggle('hidden', n === 0);
        sparkList.textContent = '';
        sparkState.sparks.forEach(function (note, idx) {
          var li = document.createElement('li');
          li.className = 'spark-row';
          var span = document.createElement('span');
          span.textContent = note;
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'spark-queue-btn';
          btn.textContent = 'Queue as Focus Block \u2192';
          btn.addEventListener('click', function () {
            playShortFx('tick');
            sparkState.sparks.splice(idx, 1);
            renderSparkJar();
            flashSparkToast('Queued "' + note + '" for your next block.');
          });
          li.appendChild(span);
          li.appendChild(btn);
          sparkList.appendChild(li);
        });
      }
    }
  }
  renderSparkJar();

  if (sparkForm && sparkInput) {
    sparkForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var val = sparkInput.value.trim();
      if (!val) {
        flashSparkToast('Type a quick spark first.');
        return;
      }
      playShortFx('clink');
      sparkState.sparks.unshift(val);
      sparkInput.value = '';
      if (sparkDrop && !REDUCED_MOTION) {
        sparkDrop.classList.remove('is-dropping');
        void sparkDrop.offsetWidth;
        sparkDrop.classList.add('is-dropping');
      }
      renderSparkJar();
      flashSparkToast(sparkState.sealed ? 'Bottled safely. No peeking.' : 'Added to unsealed jar.');
    });
  }
  if (sparkToggleBtn) {
    sparkToggleBtn.addEventListener('click', function () {
      playShortFx('clink');
      sparkState.sealed = !sparkState.sealed;
      renderSparkJar();
    });
  }

  /* Tactile Glass Watch Crown (click OR drag >= 18px + auto-snap 02:00 timer) */
  var crownTrack = $('#crown-track');
  var crownKnob = $('#crown-knob');
  var crownToggleBtn = $('#crown-toggle-btn');
  var crownStateLabel = $('#crown-state-label');
  var crownTimerText = $('#crown-timer-text');
  var crownStillRun = $('#crown-still-running');
  var crownStillPull = $('#crown-still-pulled');
  var crownReelBtn = $('#crown-reel-btn');
  var videoCrown = $('#video-crown');

  var crownPulled = false;
  var crownSec = 120;
  var crownTimerId = null;

  function formatMMSS(sec) {
    var s = Math.max(0, Math.floor(sec));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }

  function setCrownState(pulled, manualReelOff) {
    if (crownTimerId) { clearInterval(crownTimerId); crownTimerId = null; }
    crownPulled = pulled;
    if (crownTrack) crownTrack.classList.toggle('is-pulled', pulled);
    if (crownKnob) crownKnob.setAttribute('aria-pressed', pulled ? 'true' : 'false');
    if (crownStateLabel) crownStateLabel.textContent = pulled ? 'Crown Pulled · Grace Active' : 'Crown Seated · In Flow';
    if (crownToggleBtn) crownToggleBtn.textContent = pulled ? 'Push In · Resume' : 'Pull Crown · 2m Grace';

    if (manualReelOff !== false && videoCrown) {
      reelManualPause[videoCrown.id] = true;
      syncReel(videoCrown);
      if (crownReelBtn) crownReelBtn.classList.remove('is-active');
      if (crownStillRun && crownStillPull) {
        crownStillRun.classList.toggle('is-visible', !pulled);
        crownStillPull.classList.toggle('is-visible', pulled);
      }
    }

    if (pulled) {
      crownSec = 120;
      if (crownTimerText) crownTimerText.textContent = 'Auto-resume in ' + formatMMSS(crownSec);
      crownTimerId = setInterval(function () {
        crownSec--;
        if (crownSec <= 0) {
          playShortFx('crown');
          setCrownState(false, true);
        } else if (crownTimerText) {
          crownTimerText.textContent = 'Auto-resume in ' + formatMMSS(crownSec);
        }
      }, 1000);
    } else if (crownTimerText) {
      crownTimerText.textContent = 'Grace ready: 02:00';
    }
  }

  function toggleCrown() {
    playShortFx('crown');
    setCrownState(!crownPulled, true);
  }
  if (crownToggleBtn) crownToggleBtn.addEventListener('click', toggleCrown);

  if (crownKnob) {
    var knobStartX = null;
    var knobDragged = false;
    crownKnob.addEventListener('pointerdown', function (e) {
      knobStartX = e.clientX;
      knobDragged = false;
      crownKnob.setPointerCapture(e.pointerId);
    });
    crownKnob.addEventListener('pointermove', function (e) {
      if (knobStartX === null) return;
      var dx = e.clientX - knobStartX;
      if (!knobDragged && Math.abs(dx) >= 18) {
        knobDragged = true;
        if (dx >= 18 && !crownPulled) { playShortFx('crown'); setCrownState(true, true); }
        else if (dx <= -18 && crownPulled) { playShortFx('crown'); setCrownState(false, true); }
      }
    });
    crownKnob.addEventListener('pointerup', function () {
      if (!knobDragged) toggleCrown();
      knobStartX = null;
    });
    crownKnob.addEventListener('pointercancel', function () { knobStartX = null; });
  }

  if (crownReelBtn && videoCrown) {
    crownReelBtn.addEventListener('click', function () {
      playShortFx('tick');
      if (crownStillRun) crownStillRun.classList.remove('is-visible');
      if (crownStillPull) crownStillPull.classList.remove('is-visible');
      reelManualPause[videoCrown.id] = false;
      reelVisible[videoCrown.id] = true;
      syncReel(videoCrown);
      crownReelBtn.classList.add('is-active');
    });
  }

  /* Mini-HUD 3-chip selector */
  var hudTabs = $$('[data-hud-src]');
  var hudImg = $('#hud-preview-img');
  hudTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      playShortFx('tick');
      hudTabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      if (hudImg) {
        hudImg.src = tab.getAttribute('data-hud-src');
        hudImg.alt = tab.getAttribute('data-hud-alt');
      }
    });
  });

  /* ------------------------------------------------------------------------
   * 8. ROOM 3: 15 x 15 ATELIER CONFIGURATOR (Exact Matrix Truth!)
   * ------------------------------------------------------------------------ */
  var LAYOUTS = [
    { id: 'f2', code: 'F2', name: 'Studio Split', starred: true, bestDay: 'day_silk', bestDark: 'nocturne_silk', darkFile: 'f2_dark.webp', whyDay: 'Soft silk curves frame the dial while the left rail stays crisp and readable.', whyDark: 'Warm obsidian silk keeps the left task rail grounded.' },
    { id: 'f4', code: 'F4', name: 'Golden Spiral', bestDay: 'siena_organza', bestDark: 'observatory_dusk', whyDay: 'Warm peach waves gently guide your eye from the dial to Start.', whyDark: 'Twilight depth echoes the curving dial balance.' },
    { id: 'f5', code: 'F5', name: 'Baroque Diag', bestDay: 'silk_mist', bestDark: 'kintsugi_gold', whyDay: 'Diagonal shimmer mirrors the bottom-left to top-right climb.', whyDark: 'Molten gold veins lift along the diagonal rhythm.' },
    { id: 'f6', code: 'F6', name: 'Horizon', bestDay: 'alabaster_linen', bestDark: 'sumi_laminar', darkFile: 'f6_dark.webp', whyDay: 'Clean woven cloth gives the dial wide open sky.', whyDark: 'Calm ink currents anchor the bottom dock.' },
    { id: 'f7', code: 'F7', name: 'Swiss Grid', bestDay: 'alabaster_linen', bestDark: 'yakisugi_cedar', darkFile: 'f7_dark.webp', whyDay: 'Crisp straight lines love calm woven linen.', whyDark: 'Vertical dark woodgrain echoes the three-bay instrument grid.' },
    { id: 'f8', code: 'F8', name: 'Quiet Ma', starred: true, bestDay: 'komorebi_plaster', bestDark: 'nocturne_silk', darkFile: 'f8_dark.webp', whyDay: 'Sunlit olive-leaf corners leave a calm plaster gallery wall around the dial.', whyDark: 'Deep quiet silk holds the generous open margin.' },
    { id: 'f9', code: 'F9', name: 'Z-Pattern', bestDay: 'warli_linen', bestDark: 'amber_caustics', whyDay: 'Playful subtle rhythm keeps your eye gliding smoothly across corners.', whyDark: 'Warm amber caustics trace the zigzag gaze.' },
    { id: 'classic', code: 'CL', name: 'Classic Stack', bestDay: 'day_silk', bestDark: 'nocturne_silk', whyDay: 'The timeless original pairing: balanced, warm, and familiar.', whyDark: 'Centered midnight calm with zero clutter.' },
    { id: 'f10', code: 'F10', name: 'Rack Focus', bestDay: 'kyoto_washi', bestDark: 'yakisugi_cedar', whyDay: 'Textured paper edges frame the center spotlight once the timer locks in.', whyDark: 'Cedar grain pulls your attention cleanly to center.' },
    { id: 'f11', code: 'F11', name: 'Shakkei Portal', bestDay: 'komorebi_plaster', bestDark: 'observatory_dusk', darkFile: 'f11_dark.webp', whyDay: 'Feels like looking out a sunny morning studio window.', whyDark: 'Deep twilight outside an open observatory frame.' },
    { id: 'f12', code: 'F12', name: 'Astrolabe', bestDay: 'porcelain_prism', bestDark: 'observatory_dusk', darkFile: 'f12_dark.webp', whyDay: 'Crystal light echoes the orbiting rings cleanly.', whyDark: 'Dusk sky turns the spinning watch orbits into a dome.' },
    { id: 'f13', code: 'F13', name: 'Notan Split', bestDay: 'kyoto_washi', bestDark: 'notan_slate', darkFile: 'f13_dark.webp', whyDay: 'Handmade paper reflects the bold 38/62 slab balance.', whyDark: 'Split charcoal plaster literally echoes the monolith.' },
    { id: 'f14', code: 'F14', name: 'Watermark', bestDay: 'porcelain_prism', bestDark: 'amber_caustics', whyDay: 'Smooth glass light lets the giant faint word breathe cleanly.', whyDark: 'Warm glowing depth keeps the faint watermark readable.' },
    { id: 'f15', code: 'F15', name: 'Living Stage', bestDay: 'siena_organza', bestDark: 'sumi_laminar', whyDay: 'Soft horizontal waves form a warm floor beneath your timer.', whyDark: 'Dark ink currents stretch neatly under the slim dock.' },
    { id: 'kintsugi', code: 'R1', name: 'Kintsugi', starred: true, bestDay: 'silk_mist', bestDark: 'kintsugi_gold', darkFile: 'kintsugi_dark.webp', whyDay: 'Soft mist lets the gold halo sit gently behind the dial.', whyDark: 'Obsidian mended with molten gold feels like museum craft.' }
  ];

  var WALLS = [
    /* 8 Daylight */
    { id: 'day_silk', tone: 'light', name: 'Day Silk', best: 'F2 Studio Split', shot: 'assets/site_v4/compositions/f2_day.webp', tex: 'assets/app_mirror/src_assets/texture_main_bg_opt.webp' },
    { id: 'komorebi_plaster', tone: 'light', name: 'Komorebi Plaster', starred: true, best: 'F8 Quiet Ma', shot: 'assets/site_v4/backdrops/light_komorebi_plaster.webp', tex: 'assets/app_mirror/src_assets/texture_komorebi_plaster.webp' },
    { id: 'kyoto_washi', tone: 'light', name: 'Kyoto Washi', best: 'F8 Quiet Ma', shot: 'assets/site_v4/backdrops/light_kyoto_washi.webp', tex: 'assets/app_mirror/src_assets/texture_light_kyoto_washi.webp' },
    { id: 'alabaster_linen', tone: 'light', name: 'Alabaster Linen', best: 'F6 Horizon', shot: 'assets/site_v4/backdrops/light_alabaster_linen.webp', tex: 'assets/app_mirror/src_assets/texture_light_alabaster_linen.webp' },
    { id: 'warli_linen', tone: 'light', name: 'Warli Linen', best: 'F5 Baroque Diag', shot: 'assets/site_v4/backdrops/light_warli_linen.webp', tex: 'assets/app_mirror/src_assets/texture_light_warli_linen.webp' },
    { id: 'silk_mist', tone: 'light', name: 'Silk Mist', best: 'F5 Baroque Diag', shot: 'assets/site_v4/backdrops/light_silk_mist.webp', tex: 'assets/app_mirror/src_assets/texture_light_silk_mist.webp' },
    { id: 'porcelain_prism', tone: 'light', name: 'Porcelain Prism', best: 'F12 Astrolabe', shot: 'assets/site_v4/backdrops/light_porcelain_prism.webp', tex: 'assets/app_mirror/src_assets/texture_light_porcelain_prism.webp' },
    { id: 'siena_organza', tone: 'light', name: 'Siena Organza', best: 'F4 Golden Spiral', shot: 'assets/site_v4/backdrops/light_siena_organza.webp', tex: 'assets/app_mirror/src_assets/texture_light_siena_organza.webp' },
    /* 7 Midnight */
    { id: 'nocturne_silk', tone: 'dark', name: 'Nocturne Silk', best: 'F2 Studio Split', shot: 'assets/site_v4/compositions/f2_dark.webp', tex: 'assets/app_mirror/src_assets/texture_nb_dark_nocturne_silk.webp' },
    { id: 'sumi_laminar', tone: 'dark', name: 'Sumi Laminar', best: 'F6 Horizon', shot: 'assets/site_v4/compositions/f6_dark.webp', tex: 'assets/app_mirror/src_assets/texture_nb_dark_laminar_ink.webp' },
    { id: 'kintsugi_gold', tone: 'dark', name: 'Kintsugi Gold', best: 'R1 Kintsugi', shot: 'assets/site_v4/compositions/kintsugi_dark.webp', tex: 'assets/app_mirror/src_assets/texture_nb_dark_kintsugi_obsidian.webp' },
    { id: 'observatory_dusk', tone: 'dark', name: 'Observatory Dusk', best: 'F11 Shakkei Portal', shot: 'assets/site_v4/compositions/f11_dark.webp', tex: 'assets/app_mirror/src_assets/texture_nb_dark_observatory_dusk.webp' },
    { id: 'yakisugi_cedar', tone: 'dark', name: 'Yakisugi Cedar', best: 'F7 Swiss Grid', shot: 'assets/site_v4/compositions/f7_dark.webp', tex: 'assets/app_mirror/src_assets/texture_dark_smoked_bronze_satin.webp' },
    { id: 'amber_caustics', tone: 'dark', name: 'Amber Caustics', best: 'F9 Z-Pattern', shot: 'assets/site_v4/backdrops/dark_smoked_amber_caustics.webp', tex: 'assets/app_mirror/src_assets/texture_dark_smoked_amber_caustics.webp' },
    { id: 'notan_slate', tone: 'dark', name: 'Notan Slate', best: 'F13 Notan Split', shot: 'assets/site_v4/compositions/f13_dark.webp', tex: 'assets/app_mirror/src_assets/texture_dark_warli_obsidian.webp' }
  ];

  var atelierState = { tone: 'light', layoutId: 'f8', wallId: 'komorebi_plaster' };
  var layoutPillsBox = $('#atelier-layout-pills');
  var wallSwatchesBox = $('#atelier-wall-swatches');
  var atLayoutImg = $('#atelier-layout-img');
  var atDayOnlyPill = $('#atelier-day-only-pill');
  var atPairLine = $('#atelier-pair-line');
  var atWallImg = $('#atelier-wall-img');
  var atTexThumb = $('#atelier-texture-thumb');
  var atWallName = $('#atelier-wall-name');
  var atWallMeta = $('#atelier-wall-meta');
  var atWallGroupLabel = $('#atelier-wall-group-label');
  var atToneDay = $('#atelier-tone-day');
  var atToneDark = $('#atelier-tone-dark');
  var atMatchBtn = $('#atelier-match-btn');

  function findLayout(id) { return LAYOUTS.find(function (l) { return l.id === id; }) || LAYOUTS[0]; }
  function findWall(id) { return WALLS.find(function (w) { return w.id === id; }) || WALLS[0]; }

  /* Exact real combined live-app capture lookup (100 v4 + 40 legacy = 134 unique combos!) */
  var MX4_WALL_MAP = {
    komorebi_plaster: 'komorebi_plaster',
    silk_mist: 'silk_mist',
    porcelain_prism: 'porcelain_prism',
    siena_organza: 'siena_organza',
    kyoto_washi: 'kyoto_washi',
    yakisugi_cedar: 'smoked_bronze_satin',
    notan_slate: 'warli_obsidian',
    amber_caustics: 'smoked_amber_caustics',
    kintsugi_gold: 'nb_kintsugi_obsidian',
    observatory_dusk: 'nb_observatory_dusk'
  };
  var MX4_LAYOUT_SET = { f2:1, f7:1, f8:1, f10:1, f11:1, f12:1, f13:1, f14:1, f15:1, kintsugi:1 };
  var MX40_WALL_MAP = {
    day_silk: 'day',
    nocturne_silk: 'nb1',
    sumi_laminar: 'nb2',
    kintsugi_gold: 'nb3',
    observatory_dusk: 'nb4'
  };
  var MX40_LAYOUT_SET = { classic:1, f2:1, f4:1, f5:1, f6:1, f7:1, f8:1, f9:1 };

  function resolveExactComboShot(wallId, layoutId) {
    if (MX4_WALL_MAP[wallId] && MX4_LAYOUT_SET[layoutId]) {
      return 'assets/matrix_v4/' + MX4_WALL_MAP[wallId] + '__' + layoutId + '.webp';
    }
    if (MX40_WALL_MAP[wallId] && MX40_LAYOUT_SET[layoutId]) {
      return 'assets/matrix_40/' + MX40_WALL_MAP[wallId] + '_' + layoutId + '.webp';
    }
    return null;
  }

  function renderAtelier() {
    var ly = findLayout(atelierState.layoutId);
    var wl = findWall(atelierState.wallId);
    var isDark = atelierState.tone === 'dark';

    if (atToneDay && atToneDark) {
      atToneDay.classList.toggle('is-active', !isDark);
      atToneDay.setAttribute('aria-pressed', !isDark ? 'true' : 'false');
      atToneDark.classList.toggle('is-active', isDark);
      atToneDark.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    }
    if (atWallGroupLabel) {
      atWallGroupLabel.textContent = isDark ? '7 Midnight Walls' : '8 Daylight Walls';
    }

    var exactShot = resolveExactComboShot(wl.id, ly.id);
    var layoutSrc = exactShot || ('assets/site_v4/compositions/' + ly.id + '_day.webp');
    var shownInDay = false;
    if (!exactShot && isDark) {
      if (ly.darkFile) layoutSrc = 'assets/site_v4/compositions/' + ly.darkFile;
      else shownInDay = true;
    }
    if (atLayoutImg) {
      atLayoutImg.src = layoutSrc;
      atLayoutImg.alt = exactShot
        ? ly.code + ' ' + ly.name + ' on ' + wl.name + ' exact live-app capture'
        : ly.code + ' ' + ly.name + ' layout capture';
    }
    if (atDayOnlyPill) atDayOnlyPill.classList.toggle('hidden', !shownInDay);

    if (atWallImg) {
      atWallImg.src = wl.shot;
      atWallImg.alt = wl.name + ' real painted wall preview';
    }
    if (atTexThumb) {
      atTexThumb.src = wl.tex;
      atTexThumb.alt = wl.name + ' surface texture swatch';
    }
    if (atWallName) atWallName.textContent = wl.name + (wl.starred ? ' \u2605' : '');
    if (atWallMeta) atWallMeta.textContent = (wl.tone === 'dark' ? 'Midnight wall' : 'Daylight wall') + ' · best with ' + wl.best;

    var recommendedWall = findWall(isDark ? ly.bestDark : ly.bestDay);
    if (atPairLine) {
      atPairLine.textContent = '';
      var s1 = document.createElement('strong'); s1.textContent = ly.code + ' ' + ly.name;
      var s2 = document.createElement('strong'); s2.textContent = wl.name;
      atPairLine.appendChild(s1);
      atPairLine.appendChild(document.createTextNode(' with '));
      atPairLine.appendChild(s2);
      var suffix = wl.id === recommendedWall.id
        ? ': ' + (isDark ? ly.whyDark : ly.whyDay)
        : ' (recommended match: ' + recommendedWall.name + ').';
      atPairLine.appendChild(document.createTextNode(suffix));
    }

    if (layoutPillsBox) {
      layoutPillsBox.textContent = '';
      LAYOUTS.forEach(function (l) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'layout-pill' + (l.id === ly.id ? ' is-active' : '') + (l.starred ? ' is-starred' : '');
        b.textContent = l.code + ' ' + l.name;
        b.addEventListener('click', function () {
          playShortFx('tick');
          atelierState.layoutId = l.id;
          renderAtelier();
        });
        layoutPillsBox.appendChild(b);
      });
    }

    if (wallSwatchesBox) {
      wallSwatchesBox.textContent = '';
      WALLS.filter(function (w) { return w.tone === (isDark ? 'dark' : 'light'); }).forEach(function (w) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'wall-swatch' + (w.id === wl.id ? ' is-active' : '');
        var img = document.createElement('img');
        img.src = w.tex;
        img.alt = '';
        img.width = 28; img.height = 28;
        img.loading = 'lazy'; img.decoding = 'async';
        var span = document.createElement('span');
        span.textContent = w.name + (w.starred ? ' \u2605' : '');
        b.appendChild(img);
        b.appendChild(span);
        b.addEventListener('click', function () {
          playShortFx('tick');
          atelierState.wallId = w.id;
          renderAtelier();
        });
        wallSwatchesBox.appendChild(b);
      });
    }
  }
  if (atToneDay) atToneDay.addEventListener('click', function () {
    playShortFx('tick');
    atelierState.tone = 'light';
    if (findWall(atelierState.wallId).tone !== 'light') {
      atelierState.wallId = findLayout(atelierState.layoutId).bestDay;
    }
    renderAtelier();
  });
  if (atToneDark) atToneDark.addEventListener('click', function () {
    playShortFx('tick');
    atelierState.tone = 'dark';
    if (findWall(atelierState.wallId).tone !== 'dark') {
      atelierState.wallId = findLayout(atelierState.layoutId).bestDark;
    }
    renderAtelier();
  });
  if (atMatchBtn) atMatchBtn.addEventListener('click', function () {
    playShortFx('crown');
    var ly = findLayout(atelierState.layoutId);
    atelierState.wallId = atelierState.tone === 'dark' ? ly.bestDark : ly.bestDay;
    renderAtelier();
  });
  renderAtelier();

  /* ------------------------------------------------------------------------
   * 9. ROOM 4: SOUL-ROULETTE + SPIRAL SCRUBBER + 30s SIGH (Safe Stop!)
   * ------------------------------------------------------------------------ */
  var SOULS = {
    god: { img: 'assets/app_mirror/mascots/v2_226.webp', line: '"Lock the phone in another zip code. Ride this wave clean."' },
    proc: { img: 'assets/app_mirror/mascots/v2_024.webp', line: '"Bold move staring at that blank doc like it owes you money."' },
    delu: { img: 'assets/app_mirror/mascots/v2_180.webp', line: '"Carving your own marble bust before answering one email. Respect."' },
    fried: { img: 'assets/app_mirror/mascots/v2_239.webp', line: '"Brain is hitting wet concrete. Shrink it to five ugly minutes, or call it a clean night."' }
  };
  var VOICE_NOTES = {
    minimal: 'Minimal: quiet watchmaker lines, zero jokes, calm clarity.',
    witty: 'Witty: dry British eyebrow when you stall, zero guilt.',
    spicy: 'Even Spicy automatically softens to warm Ghibli when you are tired or on break.',
    ghibli: 'Ghibli: warm tea, open windows, gentle rain, zero pressure.'
  };
  var soulImg = $('#soul-mascot-img');
  var soulLine = $('#soul-line');
  $$('[data-soul]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      playShortFx('tick');
      $$('[data-soul]').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      var s = SOULS[btn.getAttribute('data-soul')] || SOULS.god;
      if (soulImg) soulImg.src = s.img;
      if (soulLine) soulLine.textContent = s.line;
    });
  });
  var voiceNote = $('#voice-note');
  $$('[data-voice]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      playShortFx('tick');
      $$('[data-voice]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      if (voiceNote) voiceNote.textContent = VOICE_NOTES[btn.getAttribute('data-voice')] || '';
    });
  });

  /* Lv1 -> Lv5 Spiral Scrubber (exact Rust thresholds!) */
  var SPIRAL = [
    { lv: 1, badge: 'Lv1 · under 26s', title: 'Quiet glance', img: 'assets/app_mirror/mascots/v2_036.webp', line: 'A calm glance before your tab turns into a detour. Zero red banners, zero lectures.' },
    { lv: 2, badge: 'Lv2 · 26 to 75s', title: 'Gentle nudge', img: 'assets/app_mirror/mascots/v2_134.webp', line: 'A tiny side-eye tap on your shoulder: "Still want that sprint?"' },
    { lv: 3, badge: 'Lv3 · 76 to 150s', title: 'First-roast tray', img: 'assets/app_mirror/mascots/v2_024.webp', line: '"I am yanking the wall cord before this turns into a 40-minute documentary on medieval spoons."' },
    { lv: 4, badge: 'Lv4 · 151 to 259s', title: 'Peak slapstick', img: 'assets/app_mirror/mascots/v2_180.webp', line: 'Full theatrical rescue: one click trims the timer down so starting feels doable again.' },
    { lv: 5, badge: 'Lv5 · 260s+ Compassion', title: 'Co-founder in the trenches', img: 'assets/app_mirror/mascots/v2_239.webp', compassion: true, line: 'Carve off 5 ugly minutes just to draw first blood, or shut it down clean and win at dawn.' }
  ];
  var spiralRange = $('#spiral-range');
  var midnightToggle = $('#midnight-skip-toggle');
  var spiralImg = $('#spiral-mascot-img');
  var spiralBadge = $('#spiral-lv-badge');
  var spiralTitle = $('#spiral-title');
  var spiralLine = $('#spiral-line');
  var recLv5Img = $('#recovery-img-lv5');
  var recBreakImg = $('#recovery-img-break');
  var sampleTimerEl = $('#sample-timer-readout');
  var sampleBreakOn = false;

  function renderSpiral() {
    var raw = spiralRange ? parseInt(spiralRange.value, 10) : 1;
    var midnight = midnightToggle && midnightToggle.checked;
    var eff = (raw === 4 && midnight) ? 5 : raw;
    var item = SPIRAL[eff - 1] || SPIRAL[0];
    if (spiralImg) spiralImg.src = item.img;
    if (spiralBadge) {
      spiralBadge.textContent = (raw === 4 && midnight) ? 'Midnight rescue · straight to compassion' : item.badge;
      spiralBadge.classList.toggle('is-compassion', !!item.compassion);
    }
    if (spiralTitle) spiralTitle.textContent = item.title;
    if (spiralLine) spiralLine.textContent = item.line;
  }
  if (spiralRange) spiralRange.addEventListener('input', renderSpiral);
  if (midnightToggle) midnightToggle.addEventListener('change', renderSpiral);
  renderSpiral();

  $$('[data-shrink-min]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      playShortFx('tick');
      sampleBreakOn = false;
      if (recLv5Img && recBreakImg) {
        recLv5Img.classList.remove('is-hidden-img');
        recBreakImg.classList.add('is-hidden-img');
      }
      var m = parseInt(btn.getAttribute('data-shrink-min'), 10);
      if (sampleTimerEl) sampleTimerEl.textContent = 'Sample block shrunk: ' + (m < 10 ? '0' : '') + m + ':00 left';
    });
  });

  var rescueBreakBtn = $('#rescue-break-btn');
  if (rescueBreakBtn) {
    rescueBreakBtn.addEventListener('click', function () {
      playShortFx('clink');
      sampleBreakOn = !sampleBreakOn;
      if (recLv5Img && recBreakImg) {
        recLv5Img.classList.toggle('is-hidden-img', sampleBreakOn);
        recBreakImg.classList.toggle('is-hidden-img', !sampleBreakOn);
      }
      rescueBreakBtn.textContent = sampleBreakOn ? 'Back to Recovery' : '5m Break';
      if (sampleTimerEl) sampleTimerEl.textContent = sampleBreakOn ? 'Sage Break: 05:00 (plan queue kept safe)' : 'Sample block: 18:20 left';
    });
  }

  /* 30s Sigh BreathSession — explicit Stop, NEVER calls ctx.suspend() while Symphony plays! */
  var sighStartBtn = $('#sigh-start-btn');
  var sighStopBtn = $('#sigh-stop-btn');
  var sighPhase = $('#sigh-phase');
  var sighClock = $('#sigh-clock');
  var breathRing = $('#breath-ring');

  var breathSession = {
    active: false,
    rafId: null,
    osc1: null,
    osc2: null,
    gain: null,
    startMs: 0,
    stop: function () {
      if (!this.active) return;
      this.active = false;
      if (this.rafId !== null) { cancelAnimationFrame(this.rafId); this.rafId = null; }
      var g = this.gain, o1 = this.osc1, o2 = this.osc2;
      this.gain = null; this.osc1 = null; this.osc2 = null;
      if (g && audioCtx) {
        try {
          var now = audioCtx.currentTime;
          g.gain.cancelScheduledValues(now);
          g.gain.setValueAtTime(Math.max(g.gain.value, 0.0001), now);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
          if (o1) o1.stop(now + 0.09);
          if (o2) o2.stop(now + 0.09);
        } catch (_) {}
      }
      setTimeout(function () {
        try { if (g) g.disconnect(); if (o1) o1.disconnect(); if (o2) o2.disconnect(); } catch (_) {}
        activeFxCount = Math.max(0, activeFxCount - 1);
        maybeSuspendCtx();
      }, 120);
      holdDuck(false);
      if (breathRing) breathRing.style.transform = 'scale(0.76)';
      if (sighStartBtn) sighStartBtn.classList.remove('hidden');
      if (sighStopBtn) sighStopBtn.classList.add('hidden');
      if (sighPhase) sighPhase.textContent = 'Guided double-inhale breath';
      if (sighClock) sighClock.textContent = 'Ready · 00:30 · Two inhales in, one long slow exhale';
    },
    start: function () {
      if (this.active) this.stop();
      var self = this;
      this.active = true;
      this.startMs = performance.now();
      holdDuck(true);
      if (sighStartBtn) sighStartBtn.classList.add('hidden');
      if (sighStopBtn) sighStopBtn.classList.remove('hidden');

      var ctx = ensureAudioCtx();
      if (ctx) {
        activeFxCount++;
        try {
          var g = ctx.createGain();
          var o1 = ctx.createOscillator();
          var o2 = ctx.createOscillator();
          o1.type = 'sine'; o2.type = 'sine';
          o1.frequency.setValueAtTime(146.83, ctx.currentTime); /* D3 — matches D-major Symphony! */
          o2.frequency.setValueAtTime(220.0, ctx.currentTime);  /* A3 fifth */
          g.gain.setValueAtTime(0.0001, ctx.currentTime);
          o1.connect(g); o2.connect(g); g.connect(ctx.destination);
          o1.start(); o2.start();
          this.gain = g; this.osc1 = o1; this.osc2 = o2;
        } catch (_) {}
      }

      function step(now) {
        if (!self.active) return;
        var elapsed = (now - self.startMs) / 1000;
        if (elapsed >= 30) {
          self.stop();
          if (sighPhase) sighPhase.textContent = 'Breath complete. Welcome back.';
          return;
        }
        var cycle = elapsed % 10; /* 3 calm double-inhale cycles */
        var scale = 0.76, label = 'Inhale slowly through your nose', targetVol = 0.04;
        if (cycle < 3.0) {
          var p1 = cycle / 3.0;
          scale = 0.76 + p1 * 0.24;
          targetVol = 0.02 + p1 * 0.04;
          label = 'Inhale softly...';
        } else if (cycle < 4.5) {
          var p2 = (cycle - 3.0) / 1.5;
          scale = 1.0 + p2 * 0.16;
          targetVol = 0.06 + p2 * 0.02;
          label = 'Second quick top-off sip...';
        } else {
          var p3 = (cycle - 4.5) / 5.5;
          scale = 1.16 - p3 * 0.4;
          targetVol = 0.08 * (1 - p3) + 0.008;
          label = 'Long easy exhale...';
        }
        if (breathRing && !REDUCED_MOTION) breathRing.style.transform = 'scale(' + scale.toFixed(3) + ')';
        if (self.gain && audioCtx) {
          self.gain.gain.setTargetAtTime(targetVol, audioCtx.currentTime, 0.12);
        }
        if (sighPhase) sighPhase.textContent = label;
        if (sighClock) sighClock.textContent = 'Remaining: 00:' + String(Math.ceil(30 - elapsed)).padStart(2, '0');
        self.rafId = requestAnimationFrame(step);
      }
      this.rafId = requestAnimationFrame(step);
    }
  };
  if (sighStartBtn) sighStartBtn.addEventListener('click', function () { breathSession.start(); });
  if (sighStopBtn) sighStopBtn.addEventListener('click', function () { breathSession.stop(); });
  window.addEventListener('pagehide', function () { breathSession.stop(); });

  /* ------------------------------------------------------------------------
   * 10. MODALS (Download Funnel, SHA-256 Studio Gate, Lightbox) + Focus Trap
   * ------------------------------------------------------------------------ */
  var activeModal = null;
  var prevFocus = null;

  function openModal(modal) {
    if (!modal) return;
    prevFocus = document.activeElement;
    modal.classList.remove('hidden');
    document.body.classList.add('fe-modal-open');
    activeModal = modal;
    var first = modal.querySelector('input, button, a[href]');
    if (first) setTimeout(function () { first.focus(); }, 20);
  }
  function closeModal() {
    if (!activeModal) return;
    activeModal.classList.add('hidden');
    activeModal = null;
    document.body.classList.remove('fe-modal-open');
    if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
  }
  $$('.fe-modal').forEach(function (m) {
    m.addEventListener('click', function (e) { if (e.target === m) closeModal(); });
    $$('[data-close-modal]', m).forEach(function (b) { b.addEventListener('click', closeModal); });
  });
  window.addEventListener('keydown', function (e) {
    if (!activeModal) return;
    if (e.key === 'Escape') { closeModal(); return; }
    if (e.key === 'Tab') {
      var focusables = $$('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled])', activeModal)
        .filter(function (el) { return !el.classList.contains('hidden') && el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* Lightbox bindings */
  var lbModal = $('#lightbox-modal');
  var lbImg = $('#lightbox-img');
  var lbTitle = $('#lightbox-title');
  function openLightbox(src, title) {
    if (!lbModal || !lbImg) return;
    lbImg.src = src;
    lbImg.alt = title || 'Preview';
    if (lbTitle) lbTitle.textContent = title || 'Preview';
    openModal(lbModal);
  }
  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-lightbox-src]');
    if (!trigger) return;
    e.preventDefault();
    openLightbox(trigger.getAttribute('data-lightbox-src'), trigger.getAttribute('data-lightbox-title'));
  });

  /* Real Download & Local Tester Pass Modal */
  var dlModal = $('#download-modal');
  var passForm = $('#pass-form');
  var passInput = $('#pass-handle-input');
  var passResult = $('#pass-result');
  var passCodeText = $('#pass-code-text');
  var passCopyBtn = $('#pass-copy-btn');
  var passCopyStatus = $('#pass-copy-status');

  function deterministicPassId(raw) {
    var h = 2166136261;
    for (var i = 0; i < raw.length; i++) {
      h ^= raw.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    var num = String(Math.abs(h >>> 0) % 9000 + 1000);
    return 'FE-ATELIER-' + num;
  }

  function showSavedPass() {
    try {
      var saved = JSON.parse(localStorage.getItem('fe_tester_pass_v4') || 'null');
      if (saved && saved.code && passResult && passCodeText) {
        passCodeText.textContent = saved.code;
        passResult.classList.remove('hidden');
      }
    } catch (_) {}
  }
  showSavedPass();

  $$('[data-open-download]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      playShortFx('tick');
      openModal(dlModal);
      if (btn.getAttribute('data-open-download') === 'pass' && passInput) {
        setTimeout(function () { passInput.focus(); }, 60);
      }
    });
  });

  if (passForm && passInput) {
    passForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var handle = passInput.value.trim();
      if (!handle) {
        if (passCopyStatus) passCopyStatus.textContent = 'Enter a handle or email first.';
        return;
      }
      var code = deterministicPassId(handle.toLowerCase());
      try {
        localStorage.setItem('fe_tester_pass_v4', JSON.stringify({ handle: handle, code: code }));
      } catch (_) {}
      if (passCodeText) passCodeText.textContent = code;
      if (passResult) passResult.classList.remove('hidden');
      if (passCopyStatus) passCopyStatus.textContent = '';
      playShortFx('clink');
    });
  }
  if (passCopyBtn && passCodeText) {
    passCopyBtn.addEventListener('click', function () {
      copyTextHonest(passCodeText.textContent, passCopyStatus, null, null);
    });
  }

  /* ------------------------------------------------------------------------
   * 11. SHA-256 CO-FOUNDER STUDIO GATE & EXACT 14-ITEM APP MIRROR
   * ------------------------------------------------------------------------ */
  var studioBuilt = false;
  var studioViewEl = $('#studio-view');
  var gateModal = $('#gate-modal');
  var gateCard = $('#gate-modal-card');
  var gateForm = $('#gate-form');
  var gateInput = $('#gate-input');
  var gateError = $('#gate-error');

  function buildStudioContent() {
    if (studioBuilt) return;
    studioBuilt = true;

    var SCORE = [
      { n: '15', l: 'Hero Layouts', s: '+ 3 Dial Faces + 3 Start Feels' },
      { n: '15', l: 'Live Backdrops', s: '8 Light (incl. Komorebi) + 7 Dark' },
      { n: '493', l: 'Mascot Entries', s: '475 ready WebPs · 18 awaiting bake' },
      { n: '64', l: 'Rust IPC Commands', s: 'src-tauri/src/lib.rs' },
      { n: '50 / 61', l: 'Passing Tests', s: '50 Rust #[test] · 61 Vitest specs' },
      { n: '82', l: 'Shield Rule Groups', s: '196+ default · 210 catalog + launchers' },
      { n: '50', l: 'Plan Undo / Redo', s: 'Ctrl+Z / Ctrl+Shift+Z' },
      { n: '0', l: 'Live Full-Panel Blurs', s: '100% legacy root JSON compat' }
    ];
    var sbBox = $('#studio-scoreboard');
    if (sbBox) {
      SCORE.forEach(function (item) {
        var d = document.createElement('div');
        d.className = 'score-tile';
        d.innerHTML = '<div class="score-num"></div><div class="score-label"></div><div class="score-sub"></div>';
        d.querySelector('.score-num').textContent = item.n;
        d.querySelector('.score-label').textContent = item.l;
        d.querySelector('.score-sub').textContent = item.s;
        sbBox.appendChild(d);
      });
    }

    var MIRROR = [
      { cat: 'Focus', title: '1. Living Liquid Watch Dial', desc: '240x240 watch face with 3-harmonic translucent liquid meniscus, 60 ticks, and RTL rolling odometer digits.', variants: [['Day Standby', 'assets/site_v4/features/focus_day_standby.webp'], ['Dark Flow', 'assets/site_v4/features/focus_dark_running.webp']] },
      { cat: 'Focus', title: '2. Optical Glass Watch Crown', desc: 'Brushed gold stem pull for 2-minute honest grace (earned 1 per 40m focus), automatic snap-back at 00:00.', variants: [['Day Pulled', 'assets/site_v4/features/crown_pulled_day.webp'], ['Dark Pulled', 'assets/site_v4/features/crown_pulled_dark.webp']] },
      { cat: 'Focus', title: '3. 3m Ignition Ramp', desc: 'Shrinks starting friction into 180s; at 03:00 keep rolling or seal a micro-win.', variants: [['Day Ramp', 'assets/site_v4/features/ignition_ramp_day.webp']] },
      { cat: 'Focus', title: '4. Sage Break Mode', desc: 'Terracotta shifts to sage tea-house mode with 40 Hz fade-out and automatic kindness override.', variants: [['Day Break', 'assets/site_v4/features/break_sage_day.webp'], ['Dark Break', 'assets/site_v4/features/break_sage_dark.webp']] },
      { cat: 'Rescue', title: '5. Blind-Safe Spark Jar', desc: 'Rust hides notes while Focusing; auto-unseals on Break with 1-click Queue as Focus Block.', variants: [['Sealed Dark', 'assets/site_v4/features/spark_jar_sealed_dark.webp'], ['Unsealed Day', 'assets/site_v4/features/spark_jar_unsealed_day.webp']] },
      { cat: 'Rescue', title: '6. Compassionate Recovery Lv5', desc: 'Guided 30s Sigh, 5m/10m shrink, 5m Break without clearing Plan queue, plus 4 friction tags.', variants: [['Dark Lv5', 'assets/site_v4/features/recovery_lv5_dark.webp'], ['Day Lv5', 'assets/site_v4/features/recovery_lv5_day.webp']] },
      { cat: 'Rescue', title: '7. Focus Shield v2', desc: '82 rule groups (196+ default / 210 catalog), Steam/Epic/Riot detection, Smart Study Exemption, golden heal.', variants: [['Dark Modal', 'assets/site_v4/features/shield_modal_dark.webp'], ['Day Modal', 'assets/site_v4/features/shield_modal_day.webp']] },
      { cat: 'Plan', title: '8. Five Plan Views', desc: 'Strike List, Pass Stubs, Hour Rail, Horizon Grid, and Slim Strip with drag lift and 50-step undo.', variants: [['Strike', 'assets/site_v4/features/plan_tactical_day.webp'], ['Stubs', 'assets/site_v4/features/plan_ticket_day.webp'], ['Rail', 'assets/site_v4/features/plan_timeline_day.webp'], ['Grid', 'assets/site_v4/features/plan_bento_dark.webp'], ['Strip', 'assets/site_v4/features/plan_ribbon_day.webp']] },
      { cat: 'Plan', title: '9. AI Bridge (FLOW_PLAN_V1)', desc: 'Zero built-in API fees: paste output from any AI or loose bullets straight into Plan.', variants: [['Day Bridge', 'assets/site_v4/features/ai_bridge_plan_day.webp']] },
      { cat: 'System', title: '10. Preferences Studio', desc: 'Clean 4x2 Light backdrop grid, dark overlays, 1-click Match button, Companion voices, and Flow rules.', variants: [['4x2 Light', 'assets/site_v4/features/prefs_look_day_v2.webp'], ['Look Dark', 'assets/site_v4/features/prefs_look_dark.webp'], ['Match Btn', 'assets/site_v4/features/prefs_layout_match_day.webp'], ['Voice Dark', 'assets/site_v4/features/prefs_voice_dark.webp'], ['Flow Day', 'assets/site_v4/features/prefs_flow_day.webp']] },
      { cat: 'System', title: '11. Floating Mini-HUD', desc: 'Lazy-created floating pill (Ctrl+M) with protruding watch crown and <= 44px dot-eye sprites.', isHud: true, variants: [['Day Glass', 'assets/site_v4/features/hud_day.webp'], ['Obsidian', 'assets/site_v4/features/hud_dark.webp'], ['Grace', 'assets/site_v4/features/hud_grace_dark.webp']] },
      { cat: 'Archive', title: '12. Ledger & Evening Seal', desc: 'Morning/Afternoon/Evening totals, 18px dial hallmarks, Shield leak report, and brass lamp closeout.', variants: [['Ledger Day', 'assets/site_v4/features/ledger_day.webp'], ['Ledger Dark', 'assets/site_v4/features/ledger_dark.webp'], ['Lamp-Off', 'assets/site_v4/features/lamp_off_night.webp']] },
      { cat: 'Archive', title: '13. Analytics, Compendium & Palette', desc: '7-day velocity waits for 15 sprints; sticker compendium with vault silhouettes; Ctrl+K command palette.', variants: [['Analytics', 'assets/site_v4/features/analytics_day.webp'], ['Compendium', 'assets/site_v4/features/compendium_dark.webp'], ['Palette', 'assets/site_v4/features/command_palette_dark.webp']] },
      { cat: 'Archive', title: '14. Monograph Privacy Card', desc: '1200x800 local PNG export hiding task titles, reflections, and personal avatar photo by default.', variants: [['Day Card', 'assets/site_v4/features/monograph_day.webp']] }
    ];

    var cats = ['All', 'Focus', 'Rescue', 'Plan', 'System', 'Archive'];
    var activeCat = 'All';
    var mf = $('#mirror-filters');
    var mg = $('#mirror-grid');

    function renderMirror() {
      if (!mg) return;
      mg.textContent = '';
      MIRROR.filter(function (m) { return activeCat === 'All' || m.cat === activeCat; }).forEach(function (m) {
        var card = document.createElement('article');
        card.className = 'mirror-card';
        var imgWrap = document.createElement('div');
        imgWrap.className = 'mirror-img-wrap' + (m.isHud ? ' is-hud' : '');
        var img = document.createElement('img');
        img.src = m.variants[0][1];
        img.alt = m.title + ' (' + m.variants[0][0] + ')';
        img.loading = 'lazy'; img.decoding = 'async';
        imgWrap.addEventListener('click', function () {
          openLightbox(img.src, m.title + ' (' + img.getAttribute('data-var-label') + ')');
        });
        img.setAttribute('data-var-label', m.variants[0][0]);
        imgWrap.appendChild(img);

        var body = document.createElement('div');
        body.className = 'mirror-body';
        var top = document.createElement('div');
        top.className = 'mirror-body-top';
        var h3 = document.createElement('h3'); h3.textContent = m.title;
        var cat = document.createElement('span'); cat.className = 'mirror-cat'; cat.textContent = m.cat;
        top.appendChild(h3); top.appendChild(cat);
        var p = document.createElement('p'); p.textContent = m.desc;
        body.appendChild(top); body.appendChild(p);

        if (m.variants.length > 1) {
          var vbar = document.createElement('div');
          vbar.className = 'mirror-variants';
          m.variants.forEach(function (v, idx) {
            var vb = document.createElement('button');
            vb.type = 'button';
            vb.className = 'mirror-var-btn' + (idx === 0 ? ' is-active' : '');
            vb.textContent = v[0];
            vb.addEventListener('click', function () {
              img.src = v[1];
              img.alt = m.title + ' (' + v[0] + ')';
              img.setAttribute('data-var-label', v[0]);
              $$('.mirror-var-btn', vbar).forEach(function (x) { x.classList.toggle('is-active', x === vb); });
            });
            vbar.appendChild(vb);
          });
          body.appendChild(vbar);
        }
        card.appendChild(imgWrap);
        card.appendChild(body);
        mg.appendChild(card);
      });
    }

    if (mf) {
      cats.forEach(function (c) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn-ghost' + (c === activeCat ? ' is-active' : '');
        b.textContent = c;
        b.addEventListener('click', function () {
          activeCat = c;
          $$('.btn-ghost', mf).forEach(function (x) { x.classList.toggle('is-active', x === b); });
          renderMirror();
        });
        mf.appendChild(b);
      });
    }
    renderMirror();

    var POLISH = [
      ['FocusPage.tsx', 'Leak escalation props (leakEscalationLevel, totalLeakSeconds, lowEnergyMode) not yet forwarded to <FocusMascotCompanion>.'],
      ['F11 @ 800px height', 'HORIZON SILL label sits slightly behind the bottom Shield pill on compact 800px-tall windows.'],
      ['F11 / F13 .is-flow', 'Plinth opacity (0.42 to 0.45) dims dark-mode secondary buttons during active sprints; crisp in Standby.'],
      ['Ed25519 License Key', 'Dev build still ships a placeholder verifying public key until production keypair signing.']
    ];
    var pn = $('#polish-notes');
    if (pn) {
      POLISH.forEach(function (n) {
        var d = document.createElement('div');
        d.className = 'polish-card';
        var st = document.createElement('strong'); st.textContent = n[0];
        var tx = document.createTextNode(n[1]);
        d.appendChild(st); d.appendChild(tx);
        pn.appendChild(d);
      });
    }

    var HUBS = [
      ['01 Mascot Universe', 'boards/01_mascot_universe_and_council_vault.html', '493 mascot entries, tiers, micro-safe filters, and council grades.'],
      ['02 Focus Hero 15', 'boards/02_focus_hero_compositions_studio.html', 'All 15 real hero layouts synced to the 15x15 pairing matrix.'],
      ['03 Backdrops & Glass', 'boards/03_backdrops_glass_and_materials_vault.html', '8 Light + 7 Dark live backdrops plus untouched liquid glass study.'],
      ['04 Plan & Dial Lab', 'boards/04_plan_worlds_and_dial_liquid_lab.html#mischief-lab', 'NEW Mischief & Hook Lab (M1–M4 3-poke traps) plus preserved 2D Animation Atelier (CL1–MX2), SVG Kinetic Lab (S1–S6), Minimalist 2.5D Lab (T1–T5), 3-Director Arena & Dial v2.'],
      ['05 Mini-HUD & Crown', 'boards/05_mini_hud_and_3d_crown_studio.html', 'All crown angles, dark HUD studies, and legible contrast pills.'],
      ['06 Tactile Physics Lab', 'boards/06_buttons_tactile_physics_and_dopamine_lab.html', 'Watch Crown, Morph CTA, 9 tactile buttons, Sigh + Stop, Sonner stack.'],
      ['07 Wild Ideas Vault', 'boards/07_elite_ui_ux_and_wild_ideas_vault.html', 'Spark Jar v2_154 showcase and elite exploratory concepts.']
    ];
    var hd = $('#hub-deck');
    if (hd) {
      HUBS.forEach(function (h) {
        var card = document.createElement('article');
        card.className = 'hub-card';
        var head = document.createElement('div');
        head.className = 'hub-card-head';
        var title = document.createElement('h3'); title.textContent = h[0];
        var link = document.createElement('a');
        link.className = 'hub-card-link';
        link.href = h[1];
        link.textContent = 'Open Hub \u2197';
        head.appendChild(title); head.appendChild(link);
        var p = document.createElement('p'); p.textContent = h[2];
        var f = document.createElement('div'); f.className = 'hub-card-file'; f.textContent = h[1];
        card.appendChild(head); card.appendChild(p); card.appendChild(f);
        hd.appendChild(card);
      });
    }
  }

  function setView(view) {
    var wantFounder = view === 'founder';
    if (wantFounder && (!Gate || !Gate.isUnlocked())) {
      document.body.setAttribute('data-view', 'user');
      if (studioViewEl) studioViewEl.setAttribute('inert', '');
      openGateModal();
      return false;
    }
    if (wantFounder) {
      buildStudioContent();
      document.documentElement.setAttribute('data-studio-state', 'unlocked');
      document.body.setAttribute('data-view', 'founder');
      if (studioViewEl) studioViewEl.removeAttribute('inert');
      if (location.hash !== '#studio' && history.replaceState) {
        history.replaceState(null, '', '#studio');
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
      return true;
    }
    document.body.setAttribute('data-view', 'user');
    if (studioViewEl) studioViewEl.setAttribute('inert', '');
    if (location.hash === '#studio' && history.replaceState) {
      history.replaceState(null, '', location.pathname + location.search.replace(/([?&])studio(&|$)/, function (_, a, b) { return b === '&' ? a : ''; }));
    }
    return true;
  }

  function openGateModal() {
    if (gateError) gateError.textContent = '';
    if (gateInput) gateInput.value = '';
    openModal(gateModal);
  }

  window.feSwitchView = setView;

  $$('[data-open-studio]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (Gate && Gate.isUnlocked()) setView('founder');
      else openGateModal();
    });
  });

  if (gateForm && gateInput) {
    gateForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!Gate) {
        if (gateError) gateError.textContent = 'Gate script missing. Studio stays sealed.';
        return;
      }
      Gate.verify(gateInput.value).then(function (res) {
        if (res.ok) {
          closeModal();
          setView('founder');
        } else {
          if (gateError) gateError.textContent = 'Wrong key. Private lab stays sealed.';
          if (gateCard && !REDUCED_MOTION) {
            gateCard.classList.remove('is-shake');
            void gateCard.offsetWidth;
            gateCard.classList.add('is-shake');
          }
          gateInput.select();
        }
      });
    });
  }

  var backBtn = $('#studio-back-btn');
  var lockBtn = $('#studio-lock-btn');
  if (backBtn) backBtn.addEventListener('click', function () { setView('user'); });
  if (lockBtn) lockBtn.addEventListener('click', function () {
    if (Gate) Gate.lock();
    setView('user');
  });

  function checkStudioRoute() {
    var hasHash = location.hash === '#studio';
    var hasQuery = /[?&]studio(?:=|$|&)/.test(location.search);
    if (hasHash || hasQuery) {
      setView('founder');
    } else if (document.body.getAttribute('data-view') === 'founder') {
      setView('user');
    }
  }
  window.addEventListener('hashchange', checkStudioRoute);
  checkStudioRoute();
})();
