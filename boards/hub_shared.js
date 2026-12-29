/* Shared Studio Chrome, Theme Persistence, Tabs & Lightbox for the 7 Flow Engine Mega-Hubs */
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

  const STORAGE_KEY = 'fe_hub_theme_v1';

  // Ensure crisp inline SVG favicon so bare HTTP servers never log a /favicon.ico 404
  if (!document.querySelector('link[rel="icon"]')) {
    const ic = document.createElement('link');
    ic.rel = 'icon';
    ic.href = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='18' r='10' fill='%23D54B27'/%3E%3Cpath d='M16 9c-2-4-6-4-7-2 2 2 5 3 7 2Zm0 0c2-4 6-4 7-2-2 2-5 3-7 2Z' fill='%2378A652'/%3E%3C/svg%3E";
    document.head.appendChild(ic);
  }

  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'dark' || saved === 'day') return saved;
    } catch (_) {}
    return document.documentElement.getAttribute('data-theme') || 'day';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(STORAGE_KEY, theme); } catch (_) {}
    const lbl = document.getElementById('hub-theme-lbl');
    if (lbl) lbl.textContent = theme === 'dark' ? 'Obsidian Dark' : 'Champagne Day';
    document.dispatchEvent(new CustomEvent('hub:theme-change', { detail: { theme } }));
  }

  function mountTopbar(activeId) {
    const existing = document.getElementById('hub-topbar-mount');
    if (!existing) return;
    const navHtml = HUBS.map(h =>
      `<a href="${h.href}" class="${h.id === activeId ? 'is-current' : ''}">${h.label}</a>`
    ).join('');
    existing.className = 'hub-topbar';
    existing.innerHTML = `
      <div class="hub-topbar-left">
        <a class="portal-back" href="../index.html">← Back to Portal</a>
      </div>
      <nav class="hub-nav" aria-label="Design Lab Mega-Hubs">${navHtml}</nav>
      <button type="button" class="theme-toggle" id="hub-theme-btn" aria-label="Toggle Day and Dark theme">
        <span class="theme-dot"></span>
        <span id="hub-theme-lbl">Champagne Day</span>
      </button>
    `;
    const btn = document.getElementById('hub-theme-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme') || 'day';
        applyTheme(cur === 'dark' ? 'day' : 'dark');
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

  window.FlowHub = { mountTopbar, initTabs, applyTheme, openLightbox };
})();
