/* NET FORGE v0.77.3 — Tactical Cyber HUD Controller
   (Slim Icon Dock + Instant Hover Tooltip + Live Traffic Sparkline + Tactical/Classic Theme Switcher) */
(function () {
  'use strict';
  if (window.__NF6500_TACTICAL_HUD) return;
  window.__NF6500_TACTICAL_HUD = true;

  const DOCK_KEY = 'netforge.slimDock.v1';
  const THEME_KEY = 'netforge.themeMode.v1';
  const API = () => window.NetForgeUniversalInventory || null;

  // 1. 3-Way Theme Switcher (Tactical Dark OLED -> Classic Blue -> Blocky Arcade 2.5D)
  const THEME_ORDER = ['tactical', 'classic', 'blocky'];


  const BLOCKY_FOOTER_LABELS = {
    nf1TabTerminal: 'Terminal',
    nf1TabLog: 'Log',
    nf1TabChaos: 'Insiden',
    nf64CliBtn: 'CLI',
    nf64IpCalcBtn: 'IP',
    nf68XrayBtn: 'X-Ray',
    nf63LofiBtn: 'Lo-Fi',
    nf60OpenBtn: 'Ujian',
    nf44ShopBtn: 'Toko',
    nf45BadgeBtn: 'Lencana',
    nf45AutoChaosBtn: 'Auto',
    nf75WasteBtn: 'Hapus',
    nf75HelpBtn: 'Panduan',
    nf65ThemeBtn: 'Tema'
  };


  function tagTopNavIcons() {
    document.querySelectorAll('header.topbar .topnav a, header.topbar .topnav button').forEach(el => {
      const txt = (el.textContent || el.getAttribute('aria-label') || '').toLowerCase();
      const href = (el.getAttribute('href') || '').toLowerCase();
      const id = (el.id || '').toLowerCase();
      if (!el.title && el.textContent.trim()) el.title = el.textContent.trim();
      let kind = 'other';
      if (id.includes('settings') || txt.includes('pengaturan') || txt.includes('profil')) kind = 'settings';
      else if (href.includes('mission') || txt.includes('misi')) kind = 'misi';
      else if (href.includes('pve') || txt.includes('lab')) kind = 'lab';
      else if (href.includes('log') || txt.includes('laporan')) kind = 'laporan';
      else if (href.includes('progress') || txt.includes('pencapaian') || txt.includes('lencana')) kind = 'pencapaian';
      else if (id.includes('rate') || txt.includes('rating')) kind = 'rating';
      else if (id.includes('feedback') || txt.includes('feedback')) kind = 'feedback';
      el.dataset.nfNav = kind;
    });
  }

  function syncBlockyFooterLabels(isBlocky) {
    Object.keys(BLOCKY_FOOTER_LABELS).forEach(id => {
      const btn = document.getElementById(id);
      if (!btn) return;
      if (isBlocky) {
        if (!btn.dataset.origLabel) btn.dataset.origLabel = btn.textContent;
        if (btn.textContent !== BLOCKY_FOOTER_LABELS[id]) btn.textContent = BLOCKY_FOOTER_LABELS[id];
      } else if (btn.dataset.origLabel) {
        btn.textContent = btn.dataset.origLabel;
        delete btn.dataset.origLabel;
      }
    });
  }

  function syncBlockyAvatar(isBlocky) {
    const sel = 'img.iga-portrait, #nf4034Coach img, #nf1IgaWidget img, #nf322Overlay img[src*="iga-"], #nf41VictoryModal img[src*="iga-"]';
    document.querySelectorAll(sel).forEach(img => {
      const cur = img.getAttribute('src') || '';
      if (cur.includes('badge-verified') || cur.includes('badge-qa-')) return;
      if (isBlocky) {
        if (!img.dataset.origSrc && !cur.includes('iga-blocky')) img.dataset.origSrc = cur || './icons/iga-talk.svg';
        if (!cur.includes('iga-blocky')) img.src = './icons/iga-blocky.svg';
      } else if (img.dataset.origSrc) {
        img.src = img.dataset.origSrc;
      }
    });
  }

  function applyTheme(mode, silent) {
    const m = THEME_ORDER.includes(mode) ? mode : 'tactical';
    document.body.classList.toggle('nf65-theme-classic', m === 'classic');
    document.body.classList.toggle('nf65-theme-blocky', m === 'blocky');
    try { localStorage.setItem(THEME_KEY, m); } catch (_) {}
    syncBlockyAvatar(m === 'blocky');
    syncBlockyFooterLabels(m === 'blocky');
    tagTopNavIcons();

    const nextIdx = (THEME_ORDER.indexOf(m) + 1) % THEME_ORDER.length;
    const nextMode = THEME_ORDER[nextIdx];
    const btnLabels = { tactical: '🌌 Dark', classic: '☀️ Klasik', blocky: '🧱 Blocky' };
    const fullNames = {
      tactical: 'Tactical Dark OLED (#0B0F19)',
      classic: 'Classic Blue (Proyektor Terang)',
      blocky: 'Blocky / Arcade 2.5D (Isometrik)'
    };
    if (!silent && typeof showToast === 'function') showToast('Tema aktif: ' + fullNames[m]);

    const btn = document.getElementById('nf65ThemeBtn');
    if (btn) {
      btn.textContent = btnLabels[m];
      btn.title = `Tema aktif: ${fullNames[m]} — Klik untuk ganti ke ${fullNames[nextMode]}`;
    }
    const sBtn = document.getElementById('nf65SettingsThemeBtn');
    const sTxt = document.getElementById('nf65SettingsThemeTxt');
    if (sBtn) sBtn.textContent = `Ganti ke ${btnLabels[nextMode]}`;
    if (sTxt) sTxt.textContent = `Tema aktif: ${fullNames[m]}`;
  }

  function toggleTheme() {
    const cur = document.body.classList.contains('nf65-theme-blocky')
      ? 'blocky'
      : (document.body.classList.contains('nf65-theme-classic') ? 'classic' : 'tactical');
    const next = THEME_ORDER[(THEME_ORDER.indexOf(cur) + 1) % THEME_ORDER.length];
    applyTheme(next);
  }

  function initTheme() {
    let saved = 'tactical';
    try { saved = localStorage.getItem(THEME_KEY) || 'tactical'; } catch (_) {}
    applyTheme(saved, true);
  }

  function injectSettingsThemeCard() {
    const body = document.querySelector('#nf30Overlay .nf30-body');
    if (!body || document.getElementById('nf65SettingsThemeCard')) return Boolean(document.getElementById('nf65SettingsThemeCard'));
    const card = document.createElement('div');
    card.id = 'nf65SettingsThemeCard';
    card.innerHTML = `<span id="nf65SettingsThemeTxt">Tema aktif: Tactical Dark OLED (#0B0F19)</span><button type="button" id="nf65SettingsThemeBtn">☀️ Pakai Classic Blue</button>`;
    body.appendChild(card);
    card.querySelector('#nf65SettingsThemeBtn').addEventListener('click', toggleTheme);
    initTheme();
    return true;
  }

  // 2. Collapsible Left Inventory Icon Dock + Instant Hover Tooltip
  function applyDockState(slim) {
    document.body.classList.toggle('nf65-dock-slim', Boolean(slim));
    const btn = document.getElementById('nf65DockToggle');
    if (btn) {
      btn.textContent = slim ? '◨' : '◧ Ringkas';
      btn.title = slim
        ? 'Perluas panel Inventori Perangkat (Alt+B)'
        : 'Ringkas Inventori jadi Dock Ikon agar kanvas lebih luas (Alt+B)';
      btn.setAttribute('aria-pressed', String(Boolean(slim)));
    }
    const tip = document.getElementById('nf65DockTip');
    if (tip && !slim) tip.classList.remove('show');
    try { localStorage.setItem(DOCK_KEY, slim ? '1' : '0'); } catch (_) {}
  }

  function ensureDockTooltip() {
    let tip = document.getElementById('nf65DockTip');
    if (tip) return tip;
    tip = document.createElement('div');
    tip.id = 'nf65DockTip';
    tip.setAttribute('role', 'tooltip');
    document.body.appendChild(tip);
    return tip;
  }

  function bindSlimDockTooltips() {
    const list = document.getElementById('nf400List');
    if (!list || list.dataset.nf65TipBound === '1') return Boolean(list);
    list.dataset.nf65TipBound = '1';
    const tip = ensureDockTooltip();

    list.addEventListener('pointerover', e => {
      if (!document.body.classList.contains('nf65-dock-slim')) return;
      const btn = e.target.closest('button.nf400-device');
      if (!btn) return;
      const name = btn.querySelector('strong')?.textContent || btn.dataset.type || 'Perangkat';
      const sub = btn.querySelector('small')?.textContent || '';
      tip.innerHTML = `${name}${sub ? `<small>${sub}</small>` : ''}`;
      const r = btn.getBoundingClientRect();
      tip.style.left = Math.round(r.right + 10) + 'px';
      tip.style.top = Math.round(r.top + r.height / 2 - 20) + 'px';
      tip.classList.add('show');
    });

    list.addEventListener('pointerout', e => {
      const btn = e.target.closest('button.nf400-device');
      if (btn && !btn.contains(e.relatedTarget)) {
        tip.classList.remove('show');
      }
    });
    list.addEventListener('scroll', () => tip.classList.remove('show'), { passive: true });
    return true;
  }

  function injectDockToggle() {
    const head = document.querySelector('aside.panel.left > .panelhead');
    if (!head || document.getElementById('nf65DockToggle')) return Boolean(document.getElementById('nf65DockToggle'));
    const btn = document.createElement('button');
    btn.id = 'nf65DockToggle';
    btn.type = 'button';
    btn.addEventListener('click', () => {
      applyDockState(!document.body.classList.contains('nf65-dock-slim'));
    });
    head.appendChild(btn);
    let saved = false;
    try { saved = localStorage.getItem(DOCK_KEY) === '1'; } catch (_) {}
    applyDockState(saved);
    return true;
  }

  document.addEventListener('keydown', e => {
    if (e.altKey && (e.key === 'b' || e.key === 'B')) {
      e.preventDefault();
      applyDockState(!document.body.classList.contains('nf65-dock-slim'));
    }
  });

  // 3. Live Mini Network Traffic Sparkline + Quick Theme Button in Command Center Bar
  const samples = new Array(22).fill(0);
  let sparkTimer = null;

  function drawSparkline() {
    const canvas = document.getElementById('nf65Sparkline');
    const lbl = document.getElementById('nf65Mbps');
    if (!canvas || !lbl || document.hidden) return;

    const api = API();
    const state = api?.getState?.() || { nodes: [], edges: [] };
    const activeLinks = (state.edges || []).filter(e => api?.isLinkActive?.(e)).length;
    const baseMbps = activeLinks > 0 ? activeLinks * 14 + Math.random() * (activeLinks * 9 + 6) : 0;
    const mbps = Math.round(baseMbps);

    samples.push(mbps);
    if (samples.length > 22) samples.shift();

    const maxVal = Math.max(40, ...samples);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, h - 2);
    ctx.lineTo(w, h - 2);
    ctx.stroke();

    ctx.strokeStyle = activeLinks > 0 ? '#22D3EE' : '#475569';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    samples.forEach((v, i) => {
      const x = (i / (samples.length - 1)) * (w - 2) + 1;
      const y = h - 2 - (v / maxVal) * (h - 5);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    lbl.textContent = mbps + ' Mbps';
    lbl.style.color = activeLinks > 0 ? '#22D3EE' : '#64748B';
  }

  function injectTelemetryAndThemeBtn() {
    const bar = document.getElementById('nf43DrawerBar');
    if (!bar) return false;

    const tabs = bar.querySelector('.nf43-tabs');
    if (tabs && !document.getElementById('nf65ThemeBtn')) {
      const tb = document.createElement('button');
      tb.id = 'nf65ThemeBtn';
      tb.type = 'button';
      tb.addEventListener('click', toggleTheme);
      tabs.appendChild(tb);
      initTheme();
    }

    if (!document.getElementById('nf65Telemetry')) {
      const wrap = document.createElement('div');
      wrap.id = 'nf65Telemetry';
      wrap.title = 'Simulasi trafik jaringan real-time berdasarkan tautan aktif';
      wrap.innerHTML = '<canvas id="nf65Sparkline" width="56" height="18" aria-hidden="true"></canvas><span id="nf65Mbps">0 Mbps</span>';
      const health = document.getElementById('nf45HealthPill');
      if (health && health.parentElement === bar) bar.insertBefore(wrap, health);
      else bar.appendChild(wrap);
      if (!sparkTimer) sparkTimer = setInterval(drawSparkline, 900);
      drawSparkline();
    }
    return true;
  }


  // 4. v0.77.3 — Node Micro-HUD IP Chips + Pop-in Micro-Interaction + Hop-by-Hop ICMP Packet Pulse
  const seenNodeIds = new Set();

  function syncNodeMicroHud() {
    const api = API();
    const container = document.getElementById('nf400Nodes');
    if (!api || !container) return;
    const state = api.getState?.() || { nodes: [], edges: [] };
    const nodes = Array.isArray(state.nodes) ? state.nodes : [];
    const activeEdges = (state.edges || []).filter(e => api.isLinkActive?.(e));
    const classic = api.classicView?.()?.nodes || [];
    const cfgById = new Map(classic.map(c => [String(c.id), c.config || {}]));

    const linkedSet = new Set();
    for (const e of activeEdges) {
      linkedSet.add(String(e.a));
      linkedSet.add(String(e.b));
    }

    const byId = new Map(nodes.map(n => [String(n.id), n]));
    for (const id of seenNodeIds) if (!byId.has(id)) seenNodeIds.delete(id);
    container.querySelectorAll('.nf400-node').forEach(el => {
      const id = String(el.dataset.node || el.dataset.id || el.dataset.nodeId || '');
      const n = byId.get(id);
      if (!n) return;

      // Subtle pop-in glow for newly added devices
      if (!seenNodeIds.has(id)) {
        seenNodeIds.add(id);
        if (seenNodeIds.size > 1) {
          el.classList.add('nf66-just-placed');
          setTimeout(() => el.classList.remove('nf66-just-placed'), 420);
        }
      }

      const cfg = cfgById.get(id) || {};
      const ip = (n.ip && String(n.ip).trim()) || cfg.ip || (n.type === 'router' ? '192.168.10.1' : '');
      const pref = String(cfg.prefix || '24').replace(/^\//, '');
      const isLinked = linkedSet.has(id);
      const isL2Only = n.type === 'switch' || n.type === 'modem';

      let pill = el.querySelector('.nf66-ip-pill');
      if (!pill) {
        pill = document.createElement('div');
        pill.className = 'nf66-ip-pill';
        el.appendChild(pill);
      }

      let cls = 'nf66-ip-pill';
      let label = '';
      if (ip) {
        cls += isLinked ? ' st-ok' : ' st-warn';
        label = `${ip}/${pref}`;
      } else if (isL2Only) {
        cls += isLinked ? ' st-l2' : '';
        label = isLinked ? (n.type === 'modem' ? 'WAN LINK UP' : 'L2 LINK UP') : 'Standby';
      } else {
        cls += ' st-warn';
        label = cfg.mode === 'dhcp' ? (isLinked ? 'DHCP menunggu router' : 'DHCP menunggu link') : (isLinked ? 'Belum ada IP' : 'Offline');
      }

      if (pill.className !== cls) pill.className = cls;
      const html = `<span class="nf66-dot"></span><span>${label}</span>`;
      if (pill.innerHTML !== html) pill.innerHTML = html;

      // v0.77.3: VLAN / Trunk micro-badge on canvas device card
      const vlanVal = String((n.vlan && String(n.vlan).trim()) || cfg.vlan || '').trim();
      const ifaceVal = String((n.iface && String(n.iface).trim()) || cfg.iface || '').trim().toLowerCase();
      let vpill = el.querySelector('.nf67-vlan-pill');
      if (vlanVal || ifaceVal === 'trunk') {
        if (!vpill) {
          vpill = document.createElement('div');
          vpill.className = 'nf67-vlan-pill';
          el.appendChild(vpill);
        }
        const vTxt = ifaceVal === 'trunk' ? `TRUNK ${vlanVal || 'ALL'}` : `VLAN ${vlanVal}`;
        if (vpill.textContent !== vTxt) vpill.textContent = vTxt;
      } else if (vpill) {
        vpill.remove();
      }
    });
  }

  function spawnPulseRing(xPct, yPct, tone) {
    const vp = document.getElementById('nf4024Viewport');
    if (!vp) return;
    const ring = document.createElement('div');
    ring.className = 'nf66-pulse-ring' + (tone ? ' ' + tone : '');
    ring.style.left = xPct + '%';
    ring.style.top = yPct + '%';
    vp.appendChild(ring);
    setTimeout(() => ring.remove(), 620);
  }

  function animatePacketPath(nodeIds, opts = {}) {
    const api = API();
    const vp = document.getElementById('nf4024Viewport');
    if (!api || !vp || !Array.isArray(nodeIds) || !nodeIds.length) return;
    const nodes = api.getState?.()?.nodes || [];
    const byId = new Map(nodes.map(n => [String(n.id), n]));
    const pts = nodeIds.map(id => byId.get(String(id))).filter(Boolean);
    if (!pts.length) return;

    const label = opts.label || 'ICMP';
    const isDrop = Boolean(opts.drop);
    const bounce = Boolean(opts.bounce) && !isDrop && pts.length > 1;

    const orb = document.createElement('div');
    orb.className = 'nf66-pkt-orb' + (isDrop ? ' drop' : '');
    orb.textContent = isDrop ? 'DROP ✕' : label;
    orb.style.left = pts[0].x + '%';
    orb.style.top = pts[0].y + '%';
    vp.appendChild(orb);
    spawnPulseRing(pts[0].x, pts[0].y, isDrop ? 'drop' : '');

    if (isDrop || pts.length === 1) {
      setTimeout(() => orb.remove(), 900);
      return;
    }

    const hops = bounce ? [...pts, ...pts.slice(0, -1).reverse()] : pts;
    let idx = 1;
    function stepNext() {
      if (idx >= hops.length) {
        setTimeout(() => orb.remove(), 260);
        return;
      }
      const p = hops[idx];
      const isReturnLeg = bounce && idx >= pts.length;
      if (isReturnLeg && !orb.classList.contains('reply')) {
        orb.classList.add('reply');
        orb.textContent = 'REPLY ✓';
      }
      orb.style.left = p.x + '%';
      orb.style.top = p.y + '%';
      if (idx === pts.length - 1 || idx === hops.length - 1) {
        setTimeout(() => spawnPulseRing(p.x, p.y, isReturnLeg ? 'mint' : ''), 320);
      }
      idx++;
      setTimeout(stepNext, 440);
    }
    setTimeout(stepNext, 40);
  }

  let hudObs = null;
  function attachNodeHudObserver() {
    const container = document.getElementById('nf400Nodes');
    if (!container || hudObs) return Boolean(container);
    let hudRaf = false;
    hudObs = new MutationObserver(muts => {
      const own = n => Boolean(n?.nodeType===1 && n.matches?.('.nf66-ip-pill,.nf67-vlan-pill'));
      const relevant = muts.some(m => !m.target?.closest?.('.nf66-ip-pill,.nf67-vlan-pill') && [...m.addedNodes,...m.removedNodes].some(n=>!own(n)));
      if (document.hidden) return;
      if (!relevant || hudRaf) return;
      hudRaf = true;
      requestAnimationFrame(() => { hudRaf = false; syncNodeMicroHud(); if (xrayActive) refreshXrayOverlay(); });
    });
    hudObs.observe(container, { childList: true, subtree: true });
    syncNodeMicroHud();
    setInterval(() => {
      // v0.78.0: skip DOM churn while the tab is hidden (CPU/battery).
      if (document.hidden) return;
      if (document.body.classList.contains('nf65-theme-blocky')) { syncBlockyAvatar(true); syncBlockyFooterLabels(true); } syncNodeMicroHud(); if (xrayActive) refreshXrayOverlay(); ensureLabMenu(); }, 1200);
    return true;
  }


  // 5. v0.77.3 — Mode X-Ray Jaringan (Subnet & VLAN Color Aura Overlay)
  let xrayActive = false;
  let xrayMode = 'subnet'; // 'subnet' | 'vlan'
  const XRAY_PALETTE = [
    { c: '#22D3EE', g: 'rgba(34, 211, 238, 0.32)' },
    { c: '#A855F7', g: 'rgba(168, 85, 247, 0.34)' },
    { c: '#34D399', g: 'rgba(52, 211, 153, 0.32)' },
    { c: '#F59E0B', g: 'rgba(245, 158, 11, 0.32)' },
    { c: '#F43F5E', g: 'rgba(244, 63, 94, 0.32)' },
    { c: '#38BDF8', g: 'rgba(56, 189, 248, 0.32)' }
  ];

  function calcNetKey(ip, pref) {
    const parts = String(ip || '').trim().split('.');
    if (parts.length !== 4 || parts.some(p => !/^\d+$/.test(p) || Number(p) > 255)) return '';
    const p = Math.max(0, Math.min(32, parseInt(pref || '24', 10) || 24));
    let num = 0;
    for (const s of parts) num = ((num << 8) | Number(s)) >>> 0;
    const mask = p === 0 ? 0 : ((0xffffffff << (32 - p)) >>> 0);
    const net = (num & mask) >>> 0;
    return `${(net >>> 24) & 255}.${(net >>> 16) & 255}.${(net >>> 8) & 255}.${net & 255}/${p}`;
  }

  function ensureXrayLegend() {
    const canvas = document.getElementById('nf400Canvas');
    if (!canvas) return null;
    let el = document.getElementById('nf68XrayLegend');
    if (!el) {
      el = document.createElement('div');
      el.id = 'nf68XrayLegend';
      el.innerHTML = `
        <div class="nf68-xray-head">
          <strong>🩻 X-RAY JARINGAN</strong>
          <div class="nf68-xray-switch">
            <button type="button" data-xray-mode="subnet" class="active">Subnet</button>
            <button type="button" data-xray-mode="vlan">VLAN</button>
          </div>
        </div>
        <div class="nf68-xray-items" id="nf68XrayItems"></div>
      `;
      canvas.appendChild(el);
      el.querySelectorAll('[data-xray-mode]').forEach(b => {
        b.addEventListener('click', () => {
          xrayMode = b.dataset.xrayMode;
          el.querySelectorAll('[data-xray-mode]').forEach(x => x.classList.toggle('active', x === b));
          refreshXrayOverlay();
        });
      });
    }
    return el;
  }

  function refreshXrayOverlay() {
    const container = document.getElementById('nf400Nodes');
    if (!container) return;
    if (!xrayActive) {
      container.querySelectorAll('.nf400-node').forEach(el => {
        el.removeAttribute('data-xray-color');
        el.removeAttribute('data-xray-dashed');
        el.style.removeProperty('--xray-c');
        el.style.removeProperty('--xray-glow');
      });
      return;
    }
    ensureXrayLegend();
    const api = API();
    const state = api?.getState?.() || { nodes: [] };
    const classic = api?.classicView?.()?.nodes || [];
    const cfgById = new Map(classic.map(c => [String(c.id), c.config || {}]));
    const byId = new Map((state.nodes || []).map(n => [String(n.id), n]));

    const groupColors = new Map();
    let colorIdx = 0;
    const pickColor = key => {
      if (!groupColors.has(key)) {
        groupColors.set(key, XRAY_PALETTE[colorIdx % XRAY_PALETTE.length]);
        colorIdx++;
      }
      return groupColors.get(key);
    };

    container.querySelectorAll('.nf400-node').forEach(el => {
      const id = String(el.dataset.node || el.dataset.id || el.dataset.nodeId || '');
      const n = byId.get(id);
      if (!n) return;
      const cfg = cfgById.get(id) || {};
      let key = '';
      let dashed = false;

      if (xrayMode === 'subnet') {
        const ip = (n.ip && String(n.ip).trim()) || cfg.ip || (n.type === 'router' ? '192.168.10.1' : '');
        const pref = String(cfg.prefix || '24').replace(/^\//, '');
        key = ip ? calcNetKey(ip, pref) : (n.type === 'switch' ? 'L2 Switch' : 'Belum ber-IP');
      } else {
        const vlan = String((n.vlan && String(n.vlan).trim()) || cfg.vlan || '').trim();
        const iface = String((n.iface && String(n.iface).trim()) || cfg.iface || '').trim().toLowerCase();
        if (iface === 'trunk') {
          key = `TRUNK (${vlan || 'ALL'})`;
          dashed = true;
        } else if (vlan) {
          key = `VLAN ${vlan}`;
        } else {
          key = 'Default (Untagged)';
        }
      }

      const pal = (key === 'Belum ber-IP' || key === 'Default (Untagged)')
        ? { c: '#64748B', g: 'rgba(100, 116, 139, 0.22)' }
        : pickColor(key);

      el.setAttribute('data-xray-color', key);
      if (dashed) el.setAttribute('data-xray-dashed', '1');
      else el.removeAttribute('data-xray-dashed');
      el.style.setProperty('--xray-c', pal.c);
      el.style.setProperty('--xray-glow', pal.g);
    });

    const itemsBox = document.getElementById('nf68XrayItems');
    if (itemsBox) {
      const entries = [...groupColors.entries()];
      itemsBox.innerHTML = entries.length
        ? entries.map(([k, p]) => `<span class="nf68-xray-chip"><span class="nf68-xray-swatch" style="background:${p.c}"></span>${k}</span>`).join('')
        : '<span style="color:#94A3B8;font-size:10.5px;">Belum ada Subnet/VLAN terkonfigurasi di kanvas.</span>';
    }
  }

  function toggleXray(forceState) {
    xrayActive = typeof forceState === 'boolean' ? forceState : !xrayActive;
    document.body.classList.toggle('nf68-xray-on', xrayActive);
    const btn = document.getElementById('nf68XrayBtn');
    if (btn) {
      btn.classList.toggle('active', xrayActive);
      btn.setAttribute('aria-pressed', String(xrayActive));
      btn.textContent = xrayActive ? '🩻 X-Ray: ON' : '🩻 X-Ray';
    }
    refreshXrayOverlay();
  }

  function injectXrayButton() {
    const tabs = document.querySelector('#nf43DrawerBar .nf43-tabs');
    if (!tabs || document.getElementById('nf68XrayBtn')) return Boolean(document.getElementById('nf68XrayBtn'));
    const b = document.createElement('button');
    b.id = 'nf68XrayBtn';
    b.type = 'button';
    b.textContent = '🩻 X-Ray';
    b.title = 'Mode X-Ray Jaringan: lihat aura zona Subnet & VLAN di kanvas (Alt+X)';
    b.addEventListener('click', () => toggleXray());
    tabs.appendChild(b);
    return true;
  }

  document.addEventListener('keydown', e => {
    if (e.altKey && (e.key === 'x' || e.key === 'X')) {
      e.preventDefault();
      toggleXray();
    }
  });


  // 6. v0.77.3 — Group #nf400Modebar inspection tools (#nf3ModeBar, #nf4LabelToggle, #nf5DiagBtn)
  //    into one sleek `🔬 Alat Lab ▾` popover so the top canvas bar stays airy on 1366px laptops!
  function ensureLabMenu() {
    const modebar = document.getElementById('nf400Modebar');
    if (!modebar) return false;
    let wrap = document.getElementById('nf72LabMenuWrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'nf72LabMenuWrap';
      wrap.innerHTML = `
        <button type="button" id="nf72LabMenuBtn" aria-expanded="false">
          <span id="nf72LabDot" aria-hidden="true"></span>
          <span>🔬 Alat Lab ▾</span>
        </button>
        <div id="nf72LabPopover" hidden role="region" aria-label="Alat Inspeksi & Diagnostik">
          <div class="nf72-pop-title">Mode Inspeksi &amp; Diagnostik</div>
          <div id="nf72LabSlot" style="display:flex;flex-direction:column;gap:7px;"></div>
        </div>`;
      modebar.appendChild(wrap);
      const btn = wrap.querySelector('#nf72LabMenuBtn');
      const pop = wrap.querySelector('#nf72LabPopover');
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const open = pop.hidden;
        pop.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
      });
      document.addEventListener('click', e => {
        if (!pop.hidden && !wrap.contains(e.target)) {
          pop.hidden = true;
          btn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    const slot = document.getElementById('nf72LabSlot');
    if (slot) {
      ['nf3ModeBar', 'nf4LabelToggle', 'nf5DiagBtn'].forEach(id => {
        const el = document.getElementById(id);
        if (el && el.parentElement !== slot) slot.appendChild(el);
      });
    }

    // Mirror Smart Diagnostics health status onto the compact dot
    const diagBtn = document.getElementById('nf5DiagBtn');
    const dot = document.getElementById('nf72LabDot');
    if (diagBtn && dot) {
      dot.className = diagBtn.classList.contains('has-error')
        ? 'err'
        : (diagBtn.classList.contains('has-warn') ? 'warn' : '');
    }
    return true;
  }

  window.NetForgeTacticalHUD = {
    version: (window.NETFORGE_RELEASE?.version || '0'),
    setSlimDock: applyDockState,
    toggleDock: () => applyDockState(!document.body.classList.contains('nf65-dock-slim')),
    setTheme: applyTheme,
    toggleTheme,
    syncNodeMicroHud,
    animatePacketPath,
    toggleXray,
    refreshXrayOverlay
  };

  initTheme();
  let tries = 0;
  (function boot() {
    const a = injectDockToggle();
    const b = bindSlimDockTooltips();
    const c = injectTelemetryAndThemeBtn();
    const d = injectSettingsThemeCard();
    const e = attachNodeHudObserver();
    const f = injectXrayButton();
    const g = ensureLabMenu();
    if ((a && b && c && d && e && f && g) || ++tries > 24) return;
    setTimeout(boot, 350);
  })();

  // =========================================================================
  // v0.77.3 — Toast, Modal Cara Main (How to Play), Mode Hapus Cepat & Alt+G
  // =========================================================================
  let toastTimer = null;
  let wasteMode = false;

  function showToast(msg) {
    let el = document.getElementById('nf75Toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'nf75Toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.hidden = false;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('show');
      el.hidden = true;
      el.textContent = '';
    }, 2200);
  }

  function ensureHowToModal() {
    if (document.getElementById('nf75HowToModal')) return;
    const modal = document.createElement('div');
    modal.id = 'nf75HowToModal';
    modal.hidden = true;
    modal.innerHTML = `
      <div class="nf75-howto-card" role="dialog" aria-modal="true" aria-label="Cara Bermain NET FORGE">
        <div class="nf75-howto-head">
          <h3>📖 Cara Bermain NET FORGE</h3>
        </div>
        <ol>
          <li>Pilih perangkat dari panel <b>Inventory</b> di kiri untuk menaruhnya ke kanvas.</li>
          <li>Aktifkan mode <b>Kabel</b>, lalu klik dua perangkat untuk menyambungkannya.</li>
          <li>Klik ikon <b>⚙</b> pada perangkat untuk mengatur <b>IP, Gateway, dan VLAN</b>. Saat Router (DHCP) tersambung, IP unik akan otomatis dibagikan.</li>
          <li>Badge <b>⚠ N</b> menandakan peringatan kabel/link belum terhubung, sedangkan <b>! N</b> menandakan error (seperti konflik IP) — klik badge untuk membuka <b>Diagnostik</b>.</li>
          <li>Gunakan <b>🩻 X-Ray</b> untuk melihat IP &amp; subnet sekaligus, <b>🗑️ Hapus</b> (klik perangkat) untuk hapus cepat, atau <b>Alt + G</b> untuk ganti tema.</li>
        </ol>
        <div class="nf75-howto-foot">
          <button type="button" id="nf75HowToClose">Siap, Mulai!</button>
        </div>
      </div>`;
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.id === 'nf75HowToClose') modal.hidden = true;
    });
  }

  function setWasteMode(on) {
    wasteMode = !!on;
    document.body.classList.toggle('nf75-waste-mode', wasteMode);
    const btn = document.getElementById('nf75WasteBtn');
    if (btn) btn.classList.toggle('active', wasteMode);
    if (wasteMode) showToast('Mode Hapus Cepat aktif: klik perangkat di kanvas untuk menghapus');
  }

  function mountUxButtons() {
    const tabs = document.querySelector('#nf43DrawerBar .nf43-tabs');
    if (!tabs) return;
    if (!document.getElementById('nf75WasteBtn')) {
      const wBtn = document.createElement('button');
      wBtn.type = 'button';
      wBtn.id = 'nf75WasteBtn';
      wBtn.textContent = '🗑️ Hapus';
      wBtn.title = 'Mode Hapus Cepat — Klik perangkat di kanvas untuk langsung menghapus';
      wBtn.addEventListener('click', () => setWasteMode(!wasteMode));
      tabs.appendChild(wBtn);
    }
    if (!document.getElementById('nf75HelpBtn')) {
      const hBtn = document.createElement('button');
      hBtn.type = 'button';
      hBtn.id = 'nf75HelpBtn';
      hBtn.textContent = '❓ Panduan';
      hBtn.title = 'Buka panduan singkat Cara Bermain';
      hBtn.addEventListener('click', () => {
        window.NetForgeCancelTool?.cancel?.();
        window.NetForgePortConnect?.exit?.();
        ensureHowToModal();
        const m = document.getElementById('nf75HowToModal');
        if (m) m.hidden = false;
      });
      tabs.appendChild(hBtn);
    }
  }

  function handleWasteTrigger(e) {
    if (!wasteMode) return;
    const nodeEl = e.target.closest('#nf400Canvas .nf400-node, #board .node');
    if (!nodeEl) return;
    const id = nodeEl.dataset.node || nodeEl.dataset.id;
    const api = API();
    if (!id || !api || typeof api.exportGraph !== 'function' || typeof api.importGraph !== 'function') return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.type === 'pointerdown') {
      const g = api.exportGraph();
      const target = g?.nodes?.find(n => String(n.id) === String(id));
      let deleted = false;
      try {
        if (typeof api.deleteNode === 'function') {
          deleted = !!api.deleteNode(id);
        }
      } catch (_) {}
      if (!deleted && g && Array.isArray(g.nodes)) {
        const before = g.nodes.length;
        g.nodes = g.nodes.filter(n => String(n.id) !== String(id));
        g.edges = (g.edges || []).filter(ed => String(ed.a) !== String(id) && String(ed.b) !== String(id));
        if (g.nodes.length < before) {
          api.importGraph(g);
          deleted = true;
        }
      }
      setWasteMode(false);
      if (deleted) showToast('Perangkat ' + (target && window.nfDevLabel ? window.nfDevLabel(target) : (target?.name || id)) + ' dihapus 🗑️');
    }
  }
  document.addEventListener('pointerdown', handleWasteTrigger, true);
  document.addEventListener('click', handleWasteTrigger, true);

  document.addEventListener('keydown', (e) => {
    if (e.altKey && (e.key === 'g' || e.key === 'G')) {
      e.preventDefault();
      toggleTheme();
    } else if (e.key === 'Escape') {
      const m = document.getElementById('nf75HowToModal');
      if (m && !m.hidden) m.hidden = true;
      if (wasteMode) setWasteMode(false);
    }
  });

  setTimeout(() => { ensureHowToModal(); mountUxButtons(); tagTopNavIcons();   document.querySelectorAll('header.topbar .topnav a, header.topbar .topnav button').forEach(el => {
    if (!el.title) el.title = (el.textContent || '').trim();
  }); }, 900);
  // Mount once per actual drawer replacement; no permanent polling loop.
  let mountQueued=false;
  const scheduleMount=()=>{if(mountQueued||document.hidden)return;mountQueued=true;requestAnimationFrame(()=>{mountQueued=false;mountUxButtons()})};
  if(typeof MutationObserver==='function')new MutationObserver(records=>{
    if(records.some(r=>[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1&&(n.matches?.('#nf43DrawerBar,.nf43-tabs,#nf75WasteBtn,#nf75HelpBtn')||n.querySelector?.('#nf43DrawerBar,.nf43-tabs')))))scheduleMount();
  }).observe(document.body,{childList:true,subtree:true});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){scheduleMount();syncNodeMicroHud()}});

})();
