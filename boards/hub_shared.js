/* Shared Studio Chrome, Fail-Closed SHA-256 Gate, Theme Persistence, Tabs & Lightbox for the 7 Mega-Hubs */
(function () {
  const HUBS = [
    { id: '01', label: '01 Mascots', href: '01_mascot_universe_and_council_vault.html' },
    { id: '02', label: '02 Hero 15', href: '02_focus_hero_compositions_studio.html' },
    { id: '03', label: '03 Materials', href: '03_backdrops_glass_and_materials_vault.html' },
    { id: '04', label: '04 Plan & Dial', href: '04_plan_worlds_and_dial_liquid_lab.html' },
    { id: '05', label: '05 HUD & Crown', href: '05_mini_hud_and_3d_crown_studio.html' },
    { id: '06', label: '06 Physics Lab', href: '06_buttons_tactile_physics_and_dopamine_lab.html' },
    { id: '07', label: '07 Wild Vault', href: '07_elite_ui_ux_and_wild_ideas_vault.html' },
  ];

  const Gate = window.FlowAtelierGate || null;
  const LEGACY_THEME_KEY = 'fe_hub_theme_v1';
  const THEME_KEY = Gate ? Gate.THEME_KEY : 'fe_theme_v4';

  // Inline SVG favicon so bare HTTP servers never log a /favicon.ico 404
  if (!document.querySelector('link[rel="icon"]')) {
    const ic = document.createElement('link');
    ic.rel = 'icon';
    ic.href = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='18' r='10' fill='%23C94522'/%3E%3Cpath d='M16 9c-2-4-6-4-7-2 2 2 5 3 7 2Zm0 0c2-4 6-4 7-2-2 2-5 3-7 2Z' fill='%2378A652'/%3E%3C/svg%3E";
    document.head.appendChild(ic);
  }

  function normalizeTheme(val) {
    if (val === 'day') return 'light';
    return val === 'dark' ? 'dark' : 'light';
  }

  function getInitialTheme() {
    if (Gate && typeof Gate.getTheme === 'function') {
      return normalizeTheme(Gate.getTheme());
    }
    try {
      const saved = localStorage.getItem(THEME_KEY) || localStorage.getItem(LEGACY_THEME_KEY);
      if (saved) return normalizeTheme(saved);
    } catch (_) {}
    return normalizeTheme(document.documentElement.getAttribute('data-theme'));
  }

  function applyTheme(theme) {
    const norm = normalizeTheme(theme);
    if (Gate && typeof Gate.setTheme === 'function') {
      Gate.setTheme(norm);
    } else {
      document.documentElement.setAttribute('data-theme', norm);
      try { localStorage.setItem(THEME_KEY, norm); } catch (_) {}
    }
    const lbl = document.getElementById('hub-theme-lbl');
    if (lbl) lbl.textContent = norm === 'dark' ? 'Nocturne' : 'Day Silk';
    document.dispatchEvent(new CustomEvent('hub:theme-change', { detail: { theme: norm } }));
  }

  function isGateUnlocked() {
    if (!Gate || typeof Gate.isUnlocked !== 'function') return false;
    return !!Gate.isUnlocked();
  }

  function syncLockState() {
    const unlocked = isGateUnlocked();
    document.documentElement.setAttribute('data-studio-state', unlocked ? 'unlocked' : 'locked');
    const wrap = document.querySelector('.hub-wrap');
    const bar = document.getElementById('hub-topbar-mount');
    if (wrap) wrap.inert = !unlocked;
    if (bar) bar.inert = !unlocked;
    return unlocked;
  }

  function mountGateOverlay() {
    if (document.getElementById('hub-gate-overlay')) return;
    const ov = document.createElement('div');
    ov.id = 'hub-gate-overlay';
    ov.className = 'hub-gate-overlay';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.setAttribute('aria-labelledby', 'hub-gate-title');
    ov.innerHTML = `
      <div class="hub-gate-card" id="hub-gate-card">
        <div class="hub-gate-icon" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
        </div>
        <h2 id="hub-gate-title">Co-Founder Studio</h2>
        <p>This design lab vault is sealed. Enter your studio key to unlock all 7 Mega-Hubs for this browser session.</p>
        <form class="hub-gate-form" id="hub-gate-form" autocomplete="off">
          <input type="password" class="hub-gate-input" id="hub-gate-input" placeholder="Studio key" aria-label="Studio key" />
          <button type="submit" class="hub-gate-btn" id="hub-gate-submit">Unlock Vault</button>
        </form>
        <div class="hub-gate-err" id="hub-gate-err" role="alert"></div>
        <a class="hub-gate-back" href="../index.html">&larr; Return to Flow Engine</a>
      </div>
    `;
    document.body.appendChild(ov);

    const form = document.getElementById('hub-gate-form');
    const input = document.getElementById('hub-gate-input');
    const err = document.getElementById('hub-gate-err');
    const card = document.getElementById('hub-gate-card');
    const submitBtn = document.getElementById('hub-gate-submit');

    function failShake(msg) {
      err.textContent = msg;
      card.classList.remove('is-shake');
      void card.offsetWidth;
      card.classList.add('is-shake');
      input.select();
    }

    form.addEventListener('submit', async e => {
      e.preventDefault();
      err.textContent = '';
      if (!Gate || typeof Gate.verify !== 'function') {
        failShake('Studio verifier unavailable.');
        return;
      }
      const val = input.value;
      if (!val.trim()) {
        failShake('Enter your studio key.');
        return;
      }
      submitBtn.disabled = true;
      try {
        const res = await Gate.verify(val);
        if (res && res.ok) {
          input.value = '';
          err.textContent = '';
          syncLockState();
          document.dispatchEvent(new CustomEvent('hub:unlock'));
        } else {
          failShake('Wrong key. Private lab stays sealed.');
        }
      } catch (_) {
        failShake('Verification error. Private lab stays sealed.');
      } finally {
        submitBtn.disabled = false;
      }
    });

    if (!isGateUnlocked()) {
      setTimeout(() => { try { input.focus(); } catch (_) {} }, 60);
    }
  }

  function mountTopbar(activeId) {
    mountGateOverlay();
    syncLockState();

    const existing = document.getElementById('hub-topbar-mount');
    if (!existing) return;
    const navHtml = HUBS.map(h =>
      `<a href="${h.href}" class="${h.id === activeId ? 'is-current' : ''}">${h.label}</a>`
    ).join('');
    existing.className = 'hub-topbar';
    existing.innerHTML = `
      <div class="hub-topbar-left">
        <a class="portal-back" href="../index.html">&larr; Portal</a>
      </div>
      <nav class="hub-nav" aria-label="Design Lab Mega-Hubs">${navHtml}</nav>
      <div class="hub-topbar-right">
        <button type="button" class="theme-toggle" id="hub-theme-btn" aria-label="Toggle Day and Nocturne theme">
          <span class="theme-dot"></span>
          <span class="theme-label" id="hub-theme-lbl">Day Silk</span>
        </button>
        <button type="button" class="lock-btn" id="hub-lock-btn" aria-label="Lock Co-Founder Studio" title="Lock Studio">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
          <span>Lock</span>
        </button>
      </div>
    `;
    const btn = document.getElementById('hub-theme-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        const cur = normalizeTheme(document.documentElement.getAttribute('data-theme'));
        applyTheme(cur === 'dark' ? 'light' : 'dark');
      });
    }
    const lockBtn = document.getElementById('hub-lock-btn');
    if (lockBtn) {
      lockBtn.addEventListener('click', () => {
        if (Gate && typeof Gate.lock === 'function') {
          Gate.lock();
        } else {
          try { sessionStorage.removeItem('fe_studio_unlocked'); } catch (_) {}
        }
        syncLockState();
        document.dispatchEvent(new CustomEvent('hub:lock'));
        const inp = document.getElementById('hub-gate-input');
        if (inp) setTimeout(() => { try { inp.focus(); } catch (_) {} }, 50);
      });
    }
    applyTheme(getInitialTheme());
  }

  function initTabs() {
    const tabs = Array.from(document.querySelectorAll('.hub-tab[data-tab]'));
    const panels = Array.from(document.querySelectorAll('.hub-panel[data-panel]'));
    if (!tabs.length) return;
    function activate(tabId, pushHash) {
      tabs.forEach(t => {
        const on = t.dataset.tab === tabId;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      panels.forEach(p => {
        p.classList.toggle('is-active', p.dataset.panel === tabId);
      });
      if (pushHash && history.replaceState) {
        history.replaceState(null, '', '#' + tabId);
      }
      document.dispatchEvent(new CustomEvent('hub:tab-change', { detail: { tab: tabId } }));
    }
    tabs.forEach(t => t.addEventListener('click', () => activate(t.dataset.tab, true)));
    const hash = (location.hash || '').replace(/^#/, '');
    if (hash && tabs.some(t => t.dataset.tab === hash)) activate(hash, false);
    else activate(tabs[0].dataset.tab, false);
  }

  function openLightbox(src, title) {
    if (!src) return;
    let lb = document.getElementById('hub-lb');
    if (!lb) {
      lb = document.createElement('div');
      lb.id = 'hub-lb';
      lb.className = 'hub-lb';
      lb.setAttribute('role', 'dialog');
      lb.setAttribute('aria-modal', 'true');
      lb.innerHTML = `
        <div class="hub-lb-bar">
          <span id="hub-lb-title"></span>
          <button type="button" class="pill-btn" id="hub-lb-close">Close · Esc</button>
        </div>
        <div class="hub-lb-stage"><img id="hub-lb-img" alt="" /></div>
      `;
      document.body.appendChild(lb);
      lb.querySelector('#hub-lb-close').addEventListener('click', () => lb.classList.remove('open'));
      lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('hub-lb-stage')) lb.classList.remove('open'); });
      window.addEventListener('keydown', e => { if (e.key === 'Escape' && lb.classList.contains('open')) lb.classList.remove('open'); });
    }
    lb.querySelector('#hub-lb-title').textContent = title || '';
    const img = lb.querySelector('#hub-lb-img');
    img.src = src;
    img.alt = title || 'Preview';
    lb.classList.add('open');
  }

  window.addEventListener('storage', () => { syncLockState(); });
  window.FlowHub = { mountTopbar, initTabs, applyTheme, openLightbox, syncLockState };
})();
