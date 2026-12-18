/* Sporty Desk v2 — the odds terminal.
   TradingView-grade front end for Sporty Analytics: candlestick + line odds
   charts with the model's fair price, EMA/momentum overlays, a value screener,
   a watchlist ticker, and a team-fundamentals side panel. Runs alongside
   app.js without touching it (same Desk tab, same /desk.json feed), built on
   the site's own green-fragrance palette. */
'use strict';
(function () {
  const DESK_TAB = 'desk';
  const LS_UI = 'fo:desk:ui2';
  const LS_WATCH = 'fo:desk:watch';
  const LS_DRAW = 'fo:desk:dv2:';

  /* ---------------- tiny utils ---------------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function price(o) { return o == null ? '—' : Number(o).toFixed(2); }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function lsGet(k, d) {
    try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); }
    catch (e) { return d; }
  }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function sym3(name) {
    const w = String(name || '').replace(/[^A-Za-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
    if (!w.length) return '???';
    if (w.length === 1) return w[0].slice(0, 3).toUpperCase();
    return (w[0][0] + w[1][0] + (w[1][1] || w[0][1])).toUpperCase();
  }
  function when(ts) {
    if (!ts) return 'Time unavailable';
    const d = new Date(ts * 1000);
    try {
      return d.toLocaleString('en-NG', { timeZone: 'Africa/Lagos', weekday: 'short',
        day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true }) + ' WAT';
    } catch (e) { return d.toLocaleString(); }
  }
  function timeShort(ts) {
    const d = new Date(ts * 1000);
    try {
      return d.toLocaleTimeString('en-NG', { timeZone: 'Africa/Lagos', hour: 'numeric',
        minute: '2-digit', hour12: true });
    } catch (e) { return d.toLocaleTimeString(); }
  }
  function dayShort(ts) {
    const d = new Date(ts * 1000);
    try {
      return d.toLocaleDateString('en-NG', { timeZone: 'Africa/Lagos', weekday: 'short',
        day: 'numeric', month: 'short' });
    } catch (e) { return d.toLocaleDateString(); }
  }
  function countdown(ts) {
    if (!ts) return null;
    const s = ts - Date.now() / 1000;
    if (s <= -7200) return null;            // off the desk window
    if (s <= 0) return 'LIVE';
    const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
    if (d > 0) return d + 'd ' + h + 'h';
    if (h > 0) return h + 'h ' + m + 'm';
    return m + 'm ' + Math.floor(s % 60) + 's';
  }

  /* ---------------- state ---------------- */
  let feed = null, loading = false, lastLoadedAt = 0;
  const ui0 = lsGet(LS_UI, {});
  let view = ui0.view || 'chart';          // chart | screener | watch
  let sel = ui0.sel || null;               // selected event id
  /* deep link: ?desk=v2 opens the Desk chart view even with no saved state */
  if (new URLSearchParams(location.search).get('desk') === 'v2') view = 'chart';
  let tf = ui0.tf || '4H';                 // 1H | 4H | 1D | 3D | ALL
  let ctype = ui0.ctype || 'candle';       // line | candle | area
  let emaOn = ui0.emaOn !== false, fairOn = ui0.fairOn !== false, momOn = ui0.momOn !== false, valOn = ui0.valOn !== false, bandOn = ui0.bandOn !== false;
  let probOn = ui0.probOn === true;              // PROB view: y-axis as implied probability
  let replay = { on: false, i: 0, playing: false, timer: null, speed: 1 };
  let trackOn = ui0.trackOn === true;
  let drawerOn = !!ui0.drawerOn;
  let sortMode = ui0.sortMode || 'gap';    // gap | move | time
  let pickerOn = false, pickerQ = '', pickerWatchOnly = false;
  let selOut = null;                       // selected outcome name (null = best-gap auto)
  let matchCache = {};                     // event id -> /api/match payload
  let matchLoading = null;                 // id currently fetching
  let cross = null;                        // {x, y} css px inside price canvas
  let vport = null, viewKey = '', dragMoved = false;   // pan/zoom viewport
  let vscale = 1, voff = 0;                 // price-axis zoom + offset
  const ZMAXW = 60, ZLEFT = -12, ZRIGHT = 4;
  let tool = 'cross';                      // cross | ray
  let pending = null;                      // first click of a ray
  let countdownTimer = null, redrawQueued = false;
  let theme = ui0.theme || 'dark';
  let alertOn = false, alertDir = 'hi';   // price-alert panel
  const matchDraws = {};                   // event id -> drawings array (live)

  /* ---------------- themes ---------------- */
  const THEMES = {
    dark: {
      grid: 'rgba(148,163,178,.10)', gridV: 'rgba(148,163,178,.07)', axis: '#66768a',
      up: '#00e571', down: '#f87171', line: '#00e571', lineGlow: 'rgba(0,229,113,.55)',
      fill0: 'rgba(0,229,113,.22)', fill1: 'rgba(0,229,113,0)', fillUp: 'rgba(0,229,113,.10)', fillDown: 'rgba(248,113,113,.10)',
      emaFast: 'rgba(0,229,113,.85)', emaSlow: 'rgba(240,169,46,.8)',
      fair: 'rgba(240,169,46,.9)', fairTagBg: 'rgba(240,169,46,.95)', fairTagText: '#140f04',
      ray: 'rgba(240,169,46,.85)', gold: '#f0a92e', zoneUp: '#ff5fa2', zoneDn: '#00e5b0', hline: '#b48cff', band: 'rgba(96,146,255,.15)', bandEdge: '#7da2ff',
      lastBg: '#00e571', lastDownBg: '#f87171', lastText: '#04120a',
      cross: 'rgba(154,167,180,.45)', tagBg: '#182430', tagBg2: '#1d2530', tagText: '#e8eef3',
      momUp: 'rgba(0,229,113,.8)', momDown: 'rgba(248,113,113,.8)'
    },
    light: {
      grid: 'rgba(42,46,57,.14)', gridV: 'rgba(42,46,57,.08)', axis: '#787b86',
      up: '#0a9e6b', down: '#e5484d', line: '#0a9e6b', lineGlow: 'rgba(10,158,107,.35)',
      fill0: 'rgba(10,158,107,.16)', fill1: 'rgba(10,158,107,0)', fillUp: 'rgba(10,158,107,.10)', fillDown: 'rgba(229,72,77,.10)',
      emaFast: 'rgba(10,158,107,.9)', emaSlow: 'rgba(191,131,10,.85)',
      fair: 'rgba(191,131,10,.9)', fairTagBg: '#f0a92e', fairTagText: '#231a04',
      ray: 'rgba(191,131,10,.85)', gold: '#c98a12', zoneUp: '#d81b7a', zoneDn: '#009e79', hline: '#7a3ff2', band: 'rgba(70,110,255,.10)', bandEdge: '#3b66e0',
      lastBg: '#0a9e6b', lastDownBg: '#e5484d', lastText: '#ffffff',
      cross: 'rgba(120,123,134,.5)', tagBg: '#eef1f6', tagBg2: '#e8ebf1', tagText: '#131722',
      momUp: 'rgba(10,158,107,.75)', momDown: 'rgba(229,72,77,.75)'
    }
  };
  function T(k) { return (THEMES[theme] || THEMES.dark)[k]; }
  function rootOpen() { return '<div class="dk-root' + (theme === 'light' ? ' light' : '') + '">'; }

  function saveUi() {
    lsSet(LS_UI, { view, sel, tf, ctype, emaOn, fairOn, momOn, valOn, bandOn, probOn, trackOn, drawerOn, sortMode, theme });
  }
  function watchList() { const v = lsGet(LS_WATCH, []); return Array.isArray(v) ? v : []; }
  function watchHas(id) { return watchList().indexOf(String(id)) >= 0; }
  function watchToggle(id) {
    id = String(id);
    const w = watchList();
    const i = w.indexOf(id);
    if (i >= 0) w.splice(i, 1); else w.unshift(id);
    lsSet(LS_WATCH, w);
  }
  const LS_ALERT = 'fo:desk:alerts';
  function alertList() { const v = lsGet(LS_ALERT, []); return Array.isArray(v) ? v : []; }
  function alertSave(a) { lsSet(LS_ALERT, a); }
  function alertKey(evId, out, dir, target) { return String(evId) + '|' + out + '|' + dir + '|' + target; }
  function alertLatest(ev, out) {
    const pts = (ev.series || {})[out] || [];
    if (pts.length) return pts[pts.length - 1].p;
    return (ev.current || {})[out];
  }
  function checkAlerts() {
    const evs = events();
    const list = alertList();
    let changed = false;
    for (const al of list) {
      if (al.hit) continue;
      const ev = evs.find(e => String(e.id) === String(al.evId));
      if (!ev) continue;
      const p = alertLatest(ev, al.out);
      if (p == null) continue;
      if ((al.dir === 'hi' && p >= al.target) || (al.dir === 'lo' && p <= al.target)) {
        al.hit = Date.now(); changed = true;
        const label = sym3(ev.home) + '/' + sym3(ev.away);
        toast('\ud83d\udd14 ' + label + ' ' + outLabel(ev, al.out) + ' don reach ' + price(p) + ' (target ' + (al.dir === 'hi' ? '\u2265 ' : '\u2264 ') + price(al.target) + ')');
        try { if (window.Notification && Notification.permission === 'granted') new Notification('Sporty Desk alert: ' + label, { body: outLabel(ev, al.out) + ' now ' + price(p) }); } catch (e) {}
      }
    }
    if (changed) alertSave(list);
    return changed;
  }
  function alertPanelHtml(ev) {
    const outNames = Object.keys(ev.current || {});
    const active = selOut && outNames.indexOf(selOut) >= 0 ? selOut : (bestGap(ev) || { name: outNames[0] }).name;
    const cur = alertLatest(ev, active);
    const rows = alertList().map(function (al) {
      const aev = events().find(e => String(e.id) === String(al.evId));
      const sym = aev ? sym3(aev.home) + '/' + sym3(aev.away) : 'old match';
      const p = aev ? alertLatest(aev, al.out) : null;
      return '<div class="dk-arow' + (al.hit ? ' hit' : '') + '">' +
        '<div style="min-width:0"><div class="sym">' + esc(sym) + '</div>' +
        '<div class="small muted">' + esc(aev ? outLabel(aev, al.out) : al.out) + ' · ' + (al.dir === 'hi' ? 'reach \u2265' : 'fall \u2264') + ' <b>' + price(al.target) + '</b>' +
        (p != null ? ' · now ' + price(p) : '') + '</div></div>' +
        '<span class="dk-aflag' + (al.hit ? ' on' : '') + '">' + (al.hit ? 'HIT' : 'armed') + '</span>' +
        '<button class="dk-star" data-desk-action="alertdel" data-alert="' + esc(al.id) + '" title="Remove alert">\u2715</button></div>';
    }).join('');
    return '<aside class="dk-drawer dk-apanel">' +
      '<div class="dk-drawer-head"><b>\ud83d\udd14 Price alerts</b>' +
      '<button class="dk-iconbtn" data-desk-action="alert" style="padding:4px 9px">\u2715</button></div>' +
      '<div class="dk-dbody">' +
      '<div class="small muted" style="margin:0 0 10px">E dey ping the moment the odds reach your target — e dey check every minute while the Desk dey open.</div>' +
      '<div><b style="font-size:12px">' + esc(sym3(ev.home) + '/' + sym3(ev.away)) + '</b>' +
      '<div class="small muted">' + esc(outLabel(ev, active)) + ' · now ' + price(cur) + '</div>' +
      '<div class="dk-aseg">' +
      '<button class="' + (alertDir === 'hi' ? 'on' : '') + '" data-desk-action="alertdir" data-dir="hi">REACH \u2265</button>' +
      '<button class="' + (alertDir === 'lo' ? 'on' : '') + '" data-desk-action="alertdir" data-dir="lo">FALL \u2264</button>' +
      '</div>' +
      '<input id="dk-alert-target" class="dk-ainput" type="number" step="0.01" min="1.01" value="' + (cur != null ? Number(cur).toFixed(2) : '') + '" placeholder="target odds">' +
      '<button class="dk-asave" data-desk-action="alertsave">Arm alert</button></div>' +
      '<div style="margin-top:14px">' + (rows || '<div class="small muted">No alert yet — arm the first one up top.</div>') + '</div>' +
      '</div></aside>';
  }

  function drawsGet(id) {
    if (matchDraws[id]) return matchDraws[id];
    const v = lsGet(LS_DRAW + id, []);
    matchDraws[id] = Array.isArray(v) ? v : [];
    return matchDraws[id];
  }
  function drawsSave(id, arr) { matchDraws[id] = arr; lsSet(LS_DRAW + id, arr); }

  /* ---------------- data ---------------- */
  function isActive() {
    try { return window.state && window.state.tab === DESK_TAB; } catch (e) { return false; }
  }
  function pageHead() { try { if (typeof header === 'function') return header(); } catch (e) {} return ''; }
  function apiBase() { return (typeof API_BASE === 'string') ? API_BASE : ''; }

  function loadDesk(force) {
    if (loading) return;
    if (!force && feed && !feed.error && Date.now() - lastLoadedAt < 120 * 1000) return;
    loading = true;
    fetch(apiBase() + '/desk.json?t=' + Date.now())
      .then(r => { if (!r.ok) throw new Error('Desk feed is not ready yet.'); return r.json(); })
      .then(j => {
        feed = j; lastLoadedAt = Date.now();
        if (sel && !(feed.events || []).some(e => String(e.id) === String(sel))) sel = null;
        checkAlerts();
        refreshResults();
        if (isActive()) { render(); scheduleSparks(); }
      })
      .catch(e => { feed = { error: (e && e.message) || 'Desk feed unavailable' }; if (isActive()) render(); })
      .finally(() => { loading = false; });
  }
  function events() { return (feed && feed.events) || []; }
  function current() {
    const evs = events().slice();
    if (sel) {
      const c = evs.find(e => String(e.id) === String(sel));
      if (c) return c;
    }
    return evs[0] || null;
  }

  function gapPct(market, fair) {
    if (!market || !fair || market <= 0 || fair <= 0) return null;
    return Math.round((market - fair) / fair * 1000) / 10;
  }
  function bestGap(ev) {
    let best = null;
    for (const name of Object.keys(ev.current || {})) {
      const g = gapPct(ev.current[name], ev.fair && ev.fair[name]);
      if (g != null && (best == null || g > best.g)) best = { name, g };
    }
    return best;
  }
  /* momentum: % move of the chosen outcome across the whole series */
  function movePct(ev, name) {
    const pts = (ev.series || {})[name || (bestGap(ev) || {}).name] || [];
    if (pts.length < 2) return null;
    const a = pts[0].p, b = pts[pts.length - 1].p;
    if (!a) return null;
    return Math.round((b - a) / a * 1000) / 10;
  }
  /* view-space converters: PROB mode maps price -> implied probability (1/price) */
  function p2v(p) { return probOn ? (p > 0 ? 1 / p : p) : p; }
  function v2p(v) { return probOn ? (v > 0 ? 1 / v : v) : v; }
  function fmtV(v) { return probOn ? (v * 100).toFixed(1) + '%' : v.toFixed(2); }
  /* steam detector: strongest shortening (or drift) move across outcomes in the last ~90 min */
  function steamInfo(ev) {
    const now = Date.now() / 1000;
    let best = null;
    for (const name of Object.keys(ev.current || {})) {
      const pts = (ev.series || {})[name] || [];
      if (pts.length < 3) continue;
      let ref = null;
      for (const p of pts) { if (p.t <= now - 5400) ref = p; }
      if (!ref) ref = pts[0];
      if (!ref || !ref.p) continue;
      const cur = pts[pts.length - 1];
      const mv = (cur.p - ref.p) / ref.p * 100;
      if (!best || Math.abs(mv) > Math.abs(best.mv)) best = { name: name, mv: Math.round(mv * 10) / 10 };
    }
    return best && Math.abs(best.mv) >= 8 ? best : null;
  }
  function steamBadgeHtml(ev) {
    const s = steamInfo(ev);
    if (!s) return '';
    const up = s.mv > 0;
    const col = up ? '#ff6b5e' : '#ffb020';
    return '<span title="Sharp odds move in the last ~90 minutes' + (up ? ': money leaving this selection' : ': money coming in on this selection') + '" style="color:' + col + ';font-weight:800;font-size:10px;white-space:nowrap;background:rgba(255,176,32,.07);border:1px solid rgba(255,176,32,.3);border-radius:9px;padding:2px 8px">' +
      '⚡ ' + (up ? 'DRIFT' : 'STEAM') + ' ' + sym3(s.name) + ' ' + (up ? '+' : '') + s.mv + '%</span>';
  }
  function steamRowHtml(ev) {
    const s = steamInfo(ev);
    if (!s) return '';
    const up = s.mv > 0;
    return '<span style="display:inline-block;margin-top:2px;color:' + (up ? '#ff6b5e' : '#ffb020') + ';font-weight:800;font-size:9.5px">' + (up ? '⚡ drift ' : '⚡ steam ') + sym3(s.name) + ' ' + (up ? '+' : '') + s.mv + '%</span>';
  }

  function loadMatch(id) {
    if (matchCache[id] || matchLoading === id) { if (isActive()) renderDrawer(); return; }
    matchLoading = id;
    fetch(apiBase() + '/api/match?event=' + encodeURIComponent(id) + '&t=' + Date.now())
      .then(r => { if (!r.ok) throw new Error('no'); return r.json(); })
      .then(j => {
        matchCache[id] = (j && (j.event || j)) || null;
        matchLoading = null;
        if (isActive()) renderDrawer();
      })
      .catch(() => { matchLoading = null; matchCache[id] = { error: true }; if (isActive()) renderDrawer(); });
  }

  /* ---------------- styles ---------------- */
  function injectCss() {
    if (document.getElementById('desk-v5-css')) return;
    const s = document.createElement('style');
    s.id = 'desk-v5-css';
    s.textContent = `
/* ===== Sporty Desk v2 ===== */
.dk-root{--g:#00e571;--gold:#f0a92e;--red:#f87171;--bd:#1d2530;--mut:#9aa7b4;--panel:#0b1016;--panel2:#0e141b;}
.dk-hero{display:flex;align-items:center;gap:10px;margin:2px 0 14px;flex-wrap:wrap}
.dk-hero .live-dot{width:8px;height:8px;border-radius:50%;background:var(--g);box-shadow:0 0 10px var(--g);animation:dkPulse 1.7s ease-in-out infinite;flex:none}
@keyframes dkPulse{0%,100%{opacity:1}50%{opacity:.35}}
.dk-hero b{font-size:14px;font-weight:800;letter-spacing:.18em;color:var(--g);text-shadow:0 0 14px rgba(0,229,113,.5);text-transform:uppercase}
.dk-hero .dk-ver{font-size:10px;font-weight:800;letter-spacing:.1em;color:#0a0f0d;background:var(--g);border-radius:999px;padding:2px 8px;box-shadow:0 0 14px rgba(0,229,113,.4)}
.dk-tabs{display:flex;gap:6px;margin-left:auto}
.dk-tab{border:1px solid #2a333b;background:#0e141b;color:#b9c6d2;border-radius:999px;padding:7px 14px;font-size:11.5px;font-weight:800;letter-spacing:.08em;cursor:pointer;text-transform:uppercase}
.dk-tab.on{color:var(--g);border-color:var(--g);background:rgba(0,229,113,.13);box-shadow:0 0 14px rgba(0,229,113,.22)}
.dk-term{position:relative;background:linear-gradient(180deg,#0c1218,#080c11);border:1px solid var(--bd);border-radius:20px;overflow:hidden;box-shadow:0 18px 60px rgba(0,0,0,.5)}
.dk-symbar{display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid var(--bd);flex-wrap:wrap}
.dk-symbol{display:flex;align-items:center;gap:9px;border:1px solid #2a333b;background:#0e141b;border-radius:10px;padding:8px 12px;cursor:pointer;color:#fff;font-weight:800;font-size:14px;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:.03em}
.dk-symbol:hover{border-color:rgba(0,229,113,.6);box-shadow:0 0 14px rgba(0,229,113,.15)}
.dk-symbol .caret{color:var(--mut);font-size:10px}
.dk-league{border:1px solid var(--bd);background:#0e141b;color:#cfd9e2;border-radius:999px;padding:6px 11px;font-size:10.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dk-kick{display:flex;flex-direction:column;line-height:1.25;min-width:0}
.dk-kick .t{font-size:12.5px;font-weight:800;color:#e8eef3;white-space:nowrap}
.dk-kick .c{font-size:10.5px;font-weight:800;letter-spacing:.08em;color:var(--g);text-transform:uppercase}
.dk-kick .c.soon{color:var(--gold)}
.dk-symbar .grow{flex:1}
.dk-iconbtn{border:1px solid #2a333b;background:#0e141b;color:#cfd9e2;border-radius:9px;padding:8px 11px;font-size:12px;font-weight:800;cursor:pointer}
.dk-iconbtn:hover{border-color:rgba(0,229,113,.55);color:var(--g)}
.dk-iconbtn.on{color:var(--gold);border-color:rgba(240,169,46,.65);background:rgba(240,169,46,.1)}
.dk-iconbtn.starred{color:var(--gold)}
.dk-apanel{position:absolute;right:0;top:0;bottom:0;width:min(320px,94%);z-index:40;box-shadow:-20px 0 50px rgba(0,0,0,.6)}
.dk-aseg{display:flex;gap:6px;margin:8px 0}
.dk-aseg button{flex:1;border:1px solid #2a333b;background:#0e141b;color:#cfd9e2;border-radius:8px;padding:7px 4px;font-size:10px;font-weight:800;cursor:pointer}
.dk-aseg button.on{color:var(--gold);border-color:rgba(240,169,46,.65);background:rgba(240,169,46,.1)}
.dk-ainput{width:100%;box-sizing:border-box;background:#0e141b;border:1px solid #2a333b;border-radius:8px;color:#e8eef3;padding:9px 10px;font-size:13px;font-weight:700}
.dk-asave{width:100%;margin-top:8px;background:var(--gold);color:#140f04;border:0;border-radius:8px;padding:10px;font-size:12px;font-weight:900;cursor:pointer}
.dk-arow{display:flex;align-items:center;gap:8px;padding:8px 0;border-top:1px solid var(--bd)}
.dk-arow .sym{font-size:12px;font-weight:800}
.dk-aflag{font-size:9px;font-weight:900;letter-spacing:.08em;padding:3px 8px;border-radius:999px;background:#141c24;color:#8fa2b5;white-space:nowrap}
.dk-aflag.on{background:rgba(0,229,113,.15);color:#00e571}
.dk-arow.hit{background:rgba(0,229,113,.06)}
.dk-root.light .dk-aseg button{background:#eef1f6;border-color:#c8d0da;color:#333}
.dk-root.light .dk-ainput{background:#eef1f6;border-color:#c8d0da;color:#131722}
.dk-root.light .dk-aflag{background:#e8ebf1;color:#667}
.dk-root.light .dk-drawer.dk-apanel{background:#f8f9fd}
.dk-toolbar{display:flex;align-items:center;gap:10px;padding:9px 14px;border-bottom:1px solid var(--bd);flex-wrap:wrap}
.dk-seg{display:flex;border:1px solid #2a333b;border-radius:9px;overflow:hidden;background:#0e141b}
.dk-seg button{border:0;background:transparent;color:#9aa7b4;padding:7px 12px;font-size:11px;font-weight:800;letter-spacing:.06em;cursor:pointer}
.dk-seg button.on{color:#04120a;background:var(--g);font-weight:900}
.dk-chip{border:1px solid #2a333b;background:#0e141b;color:#b9c6d2;border-radius:8px;padding:7px 11px;font-size:11px;font-weight:800;letter-spacing:.05em;cursor:pointer}
.dk-chip.on{color:var(--g);border-color:rgba(0,229,113,.65);background:rgba(0,229,113,.12)}
.dk-chip:hover{border-color:rgba(0,229,113,.5)}
.dk-toolchip.on{color:var(--gold);border-color:rgba(240,169,46,.65);background:rgba(240,169,46,.1)}
.dk-main{display:flex;min-height:480px;min-height:clamp(480px,calc(100svh - 380px),1600px)}
.dk-chartcol{flex:1;min-width:0;display:flex;flex-direction:column}
.dk-cwrap{touch-action:none;cursor:grab;position:relative;flex:1;background:radial-gradient(1000px 320px at 50% -10%,rgba(0,229,113,.07),transparent 70%),#070b10}
.dk-cwrap canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.dk-legend{position:absolute;top:10px;left:12px;z-index:3;display:flex;gap:14px;align-items:center;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:11px;color:#cfd9e2;pointer-events:none;flex-wrap:wrap}
.dk-legend b{color:#fff;font-weight:800}
.dk-legend .up{color:var(--g)}.dk-legend .down{color:var(--red)}.dk-legend .fairv{color:var(--gold)}
.dk-tipline{position:absolute;top:10px;right:70px;z-index:3;font-size:10px;font-weight:800;letter-spacing:.08em;color:var(--mut);text-transform:uppercase;pointer-events:none}
.dk-vbar{display:flex;align-items:center;gap:14px;padding:10px 14px;border-top:1px solid var(--bd);background:#0b1016;flex-wrap:wrap;font-family:ui-monospace,SFMono-Regular,Consolas,monospace}
.dk-vbar .lab{font-size:9px;font-weight:800;letter-spacing:.14em;color:#77869a;text-transform:uppercase;font-family:inherit}
.dk-vbar .big{font-size:16px;font-weight:800;color:#fff}
.dk-vbar .chg{font-size:12px;font-weight:800}
.dk-vbar .up{color:var(--g)}.dk-vbar .down{color:var(--red)}
.dk-gap{display:inline-flex;align-items:center;gap:5px;border:1px solid rgba(0,229,113,.55);background:rgba(0,229,113,.12);color:var(--g);border-radius:999px;padding:4px 11px;font-weight:800;font-size:11.5px;box-shadow:0 0 14px rgba(0,229,113,.25);white-space:nowrap}
.dk-gap.hot{color:var(--gold);border-color:rgba(240,169,46,.6);background:rgba(240,169,46,.1);box-shadow:0 0 14px rgba(240,169,46,.28)}
.dk-signal{font-size:11px;color:#c9f2dd;letter-spacing:.02em;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dk-drawer{width:330px;flex:none;border-left:1px solid var(--bd);background:#0a0f15;display:flex;flex-direction:column}
.dk-drawer-head{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid var(--bd)}
.dk-drawer-head b{font-size:10.5px;font-weight:800;letter-spacing:.16em;color:var(--g);text-transform:uppercase}
.dk-dbody{overflow:auto;padding:12px 14px;display:grid;gap:10px}
.dk-fsec{background:#0e141b;border:1px solid var(--bd);border-radius:12px;padding:11px 12px}
.dk-fsec h4{margin:0 0 8px;font-size:9.5px;font-weight:800;letter-spacing:.14em;color:#77869a;text-transform:uppercase}
.dk-team{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 0}
.dk-team .nm{font-size:12.5px;font-weight:700;color:#e8eef3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dk-team .val{font-family:ui-monospace,Consolas,monospace;font-size:12px;font-weight:800;color:var(--g);white-space:nowrap}
.dk-team .val.mid{color:#e8eef3}
.dk-sub{font-size:10.5px;color:var(--mut);margin-top:2px}
.dk-chips5{display:flex;gap:4px}
.dk-chips5 span{width:18px;height:18px;border-radius:5px;display:inline-flex;align-items:center;justify-content:center;font-size:9.5px;font-weight:900;background:#182430;color:#9aa7b4}
.dk-chips5 .W{background:rgba(0,229,113,.2);color:var(--g)}
.dk-chips5 .L{background:rgba(248,113,113,.16);color:var(--red)}
.dk-chips5 .D{background:#243141;color:#d5dceb}
.dk-inj{display:flex;flex-direction:column;gap:5px}
.dk-inj .i{display:flex;justify-content:space-between;gap:8px;font-size:11.5px;color:#e2e8f0}
.dk-inj .i .r{color:var(--gold);font-size:10px;flex:none}
.dk-edge{display:flex;flex-direction:column;gap:7px}
.dk-edge .e{display:flex;align-items:center;justify-content:space-between;gap:8px;background:rgba(0,229,113,.07);border:1px solid rgba(0,229,113,.28);border-radius:9px;padding:8px 10px}
.dk-edge .e .m{font-size:11.5px;font-weight:700;color:#e8eef3;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dk-edge .e .o{font-family:ui-monospace,Consolas,monospace;font-size:12px;font-weight:800;color:var(--g);flex:none}
.dk-edge .e .o small{display:block;font-size:9px;color:#77869a;font-weight:700;letter-spacing:.06em}
.dk-skel{height:12px;border-radius:6px;background:linear-gradient(90deg,#131a23,#1a2330,#131a23);background-size:200% 100%;animation:dkShim 1.4s linear infinite}
@keyframes dkShim{0%{background-position:200% 0}100%{background-position:-200% 0}}
.dk-screener{padding:6px 10px 12px}
.dk-scr-head{display:flex;align-items:center;gap:10px;padding:10px 6px;flex-wrap:wrap}
.dk-scr-head .hint{font-size:11.5px;color:var(--mut)}
.dk-srow{display:grid;grid-template-columns:30px 24px minmax(150px,1.5fr) minmax(80px,1fr) 74px 74px 84px 70px 96px 40px;gap:10px;align-items:center;padding:10px 10px;border:1px solid var(--bd);border-radius:14px;background:#0b1016;margin-bottom:8px;cursor:pointer;transition:border-color .15s,box-shadow .15s}
.dk-srow:hover{border-color:rgba(0,229,113,.55);box-shadow:0 0 18px rgba(0,229,113,.12)}
.dk-srow.top{border-color:rgba(0,229,113,.45)}
.dk-srow .rk{font-size:16px;font-weight:800;color:var(--gold);text-align:center}
.dk-srow .sym{font-family:ui-monospace,Consolas,monospace;font-weight:800;font-size:13px;color:#fff}
.dk-srow .teams{font-size:10.5px;color:var(--mut);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dk-srow .lg{font-size:10px;color:#8b99a6;letter-spacing:.04em;text-transform:uppercase;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dk-srow .num{font-family:ui-monospace,Consolas,monospace;font-size:12.5px;font-weight:800;color:#e8eef3;text-align:right}
.dk-srow .num.fair{color:var(--gold)}
.dk-srow .mv{font-family:ui-monospace,Consolas,monospace;font-size:11.5px;font-weight:800;text-align:right}
.dk-srow .mv.up{color:var(--g)}.dk-srow .mv.down{color:var(--red)}
.dk-spark{width:96px;height:26px;display:block}
.dk-star{border:0;background:transparent;color:#4a5568;font-size:16px;cursor:pointer;padding:0}
.dk-star.on{color:var(--gold)}
.dk-ticker{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:10px;border-bottom:1px solid var(--bd);background:#080c11}
.dk-ticker::-webkit-scrollbar{display:none}
.dk-tick{flex:none;display:flex;align-items:center;gap:8px;border:1px solid var(--bd);background:#0e141b;border-radius:999px;padding:7px 12px;cursor:pointer}
.dk-tick:hover{border-color:rgba(0,229,113,.5)}
.dk-tick .s{font-family:ui-monospace,Consolas,monospace;font-weight:800;font-size:11.5px;color:#fff}
.dk-tick .p{font-family:ui-monospace,Consolas,monospace;font-size:11.5px;font-weight:800;color:#e8eef3}
.dk-tick .u{font-size:10.5px;font-weight:800}
.dk-tick .u.up{color:var(--g)}.dk-tick .u.down{color:var(--red)}
.dk-picker{position:fixed;inset:0;z-index:120;background:rgba(2,5,8,.78);backdrop-filter:blur(6px);display:flex;align-items:flex-start;justify-content:center;padding:8vh 16px 16px}
.dk-picker .box{width:min(560px,100%);max-height:78vh;display:flex;flex-direction:column;background:#0b1016;border:1px solid #285d4c;border-radius:16px;box-shadow:0 30px 90px rgba(0,0,0,.7);overflow:hidden}
.dk-picker .sr{display:flex;gap:8px;padding:12px;border-bottom:1px solid var(--bd)}
.dk-picker input{flex:1;border:1px solid #2a333b;background:#0e141b;border-radius:10px;color:#fff;padding:10px 12px;font-size:14px;font-weight:600;outline:none}
.dk-picker input:focus{border-color:var(--g)}
.dk-picker .list{overflow:auto;padding:8px}
.dk-empty{padding:26px 16px;text-align:center;color:var(--mut);font-size:13px;line-height:1.6}
/* v38 front-end polish */
.dk-legend{background:rgba(8,13,19,.82);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(29,37,48,.9);border-radius:10px;padding:7px 11px;box-shadow:0 6px 22px rgba(0,0,0,.45)}
.dk-root.light .dk-legend{background:rgba(255,255,255,.88);border-color:#d7dde6;box-shadow:0 6px 18px rgba(20,30,45,.12)}
.dk-chip,.dk-seg button,.dk-tab,.dk-iconbtn,.dk-symbol{transition:border-color .15s ease,box-shadow .15s ease,transform .12s ease,background .15s ease}
.dk-seg button.on{background:linear-gradient(180deg,#00f383,#00cb60);box-shadow:0 2px 12px rgba(0,229,113,.4)}
.dk-root.light .dk-seg button.on{background:linear-gradient(180deg,#00c95f,#00a850)}
.dk-tab.on{background:linear-gradient(180deg,rgba(0,229,113,.24),rgba(0,229,113,.1));box-shadow:0 0 14px rgba(0,229,113,.22)}
.dk-chip.on{box-shadow:0 0 12px rgba(0,229,113,.2)}
.dk-iconbtn:hover{transform:translateY(-1px)}
.dk-symbol{background:linear-gradient(180deg,#101820,#0c1218)}
.dk-root.light .dk-symbol{background:linear-gradient(180deg,#fff,#f2f5f9)}
.dk-term{box-shadow:0 18px 60px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.045)}
.dk-srow{transition:border-color .15s,box-shadow .15s,transform .15s}
.dk-srow:hover{transform:translateY(-1px)}
@media(max-width:900px){
  .dk-drawer{position:absolute;right:0;top:0;bottom:0;width:min(340px,92%);z-index:5;box-shadow:-20px 0 50px rgba(0,0,0,.6);max-height:none}
  .dk-srow{grid-template-columns:26px 20px minmax(120px,1.6fr) 64px 74px 70px 84px;gap:7px}
  .dk-srow .lg,.dk-srow .fair,.dk-srow .spk{display:none}
}
@media(max-width:620px){
  .dk-main{min-height:420px;min-height:clamp(420px,calc(100svh - 470px),900px)}
  .dk-vbar{gap:9px;padding:9px 10px}
  .dk-signal{display:none}
  .dk-hero b{font-size:12px}
}
/* full-bleed TradingView mode */
body.dk-full{padding-bottom:0}
body.dk-full .head{display:none}
body.dk-full .wrap{max-width:none;padding:0}
body.dk-full .dk-hero{margin:0;padding:10px 14px 8px;flex:none}
body.dk-full .dk-root{height:calc(100vh - var(--dk-navh,56px));height:calc(100dvh - var(--dk-navh,56px));display:flex;flex-direction:column}
body.dk-full .dk-term{flex:1;min-height:0;display:flex;flex-direction:column;border-radius:0;border:0;box-shadow:none}
body.dk-full .dk-main{flex:1 1 auto;min-height:0}
body.dk-full .dk-symbar,body.dk-full .dk-toolbar,body.dk-full .dk-vbar{flex:none}
body.dk-full a[href="smartslip.html"]{display:none}
}`;
    document.head.appendChild(s);
    if (!document.getElementById('desk-v5-light-css')) {
      const s2 = document.createElement('style');
      s2.id = 'desk-v5-light-css';
      s2.textContent = `
.dk-root.light{--g:#0a9e6b;--red:#e5484d;--gold:#c98a12;--bd:#e0e3eb;--mut:#6a7381}
.dk-root.light .dk-term{background:linear-gradient(180deg,#ffffff,#f8f9fd);box-shadow:0 18px 60px rgba(20,30,50,.08)}
.dk-root.light .dk-symbar,.dk-root.light .dk-toolbar,.dk-root.light .dk-vbar{background:#ffffff;border-color:#e0e3eb}
.dk-root.light .dk-symbol,.dk-root.light .dk-league,.dk-root.light .dk-iconbtn,.dk-root.light .dk-chip,.dk-root.light .dk-seg,.dk-root.light .dk-tick{background:#f3f5f9;border-color:#dcdfe6;color:#2a2e39}
.dk-root.light .dk-seg button{color:#787b86}
.dk-root.light .dk-seg button.on{color:#fff;background:#0a9e6b}
.dk-root.light .dk-chip.on{color:#0a7a52;border-color:rgba(10,158,107,.6);background:rgba(10,158,107,.1)}
.dk-root.light .dk-chip:hover{border-color:rgba(10,158,107,.5)}
.dk-root.light .dk-cwrap{background:radial-gradient(1000px 320px at 50% -10%,rgba(10,158,107,.05),transparent 70%),#ffffff}
.dk-root.light .dk-momwrap{background:#ffffff}
.dk-root.light .dk-legend,.dk-root.light .dk-vbar{color:#131722}
.dk-root.light .dk-legend b,.dk-root.light .dk-vbar .big,.dk-root.light .dk-tick .s,.dk-root.light .dk-tick .p,.dk-root.light .dk-edge .m{color:#131722}
.dk-root.light .dk-vbar .lab,.dk-root.light .dk-momwrap>span,.dk-root.light .dk-fsec h4,.dk-root.light .dk-srow .lg,.dk-root.light .dk-srow .teams,.dk-root.light .dk-sub{color:#787b86}
.dk-root.light .dk-gap{color:#0a7a52;border-color:rgba(10,158,107,.55);background:rgba(10,158,107,.08);box-shadow:none}
.dk-root.light .dk-gap.hot{color:#a06a00;border-color:rgba(191,131,10,.55);background:rgba(240,169,46,.12);box-shadow:none}
.dk-root.light .dk-drawer{background:#f8f9fd}
.dk-root.light .dk-fsec{background:#ffffff;border-color:#e0e3eb}
.dk-root.light .dk-srow{background:#ffffff;border-color:#e0e3eb}
.dk-root.light .dk-srow .sym,.dk-root.light .dk-srow .num,.dk-root.light .dk-team .nm,.dk-root.light .dk-inj .i,.dk-root.light .dk-kick .t{color:#131722}
.dk-root.light .dk-srow .num.fair{color:#a06a00}
.dk-root.light .dk-team .val{color:#0a7a52}
.dk-root.light .dk-team .val.mid{color:#131722}
.dk-root.light .dk-ticker{background:#f8f9fd}
.dk-root.light .dk-signal{color:#0a6b4a}
.dk-root.light .dk-inj .i .r{color:#a06a00}
.dk-root.light .dk-star{color:#c3c9d1}
.dk-root.light .dk-star.on{color:#c98a12}
.dk-root.light .dk-srow .rk{color:#c98a12}
`;
      document.head.appendChild(s2);
    }
  }

  /* ---------------- render shell ---------------- */
  function hero() {
    let right = '';
    if (feed && feed.generatedAt && !feed.error) right = 'updated ' + when(new Date(feed.generatedAt).getTime() / 1000);
    if (feed && feed.error) right = 'reconnecting…';
    return '<div class="dk-hero"><span class="live-dot"></span><b>Sporty Desk</b>' +
      '<span class="dk-ver">v2 \u00b7 b41</span>' +
      '<div class="dk-tabs">' +
      tabBtn('chart', 'Chart') + tabBtn('screener', 'Screener') + tabBtn('watch', 'Watchlist') +
      '</div>' +
      '<span class="small muted" style="width:100%;text-align:right;order:9">' + esc(right) + '</span></div>';
  }
  function tabBtn(v, label) {
    return '<button class="dk-tab' + (view === v ? ' on' : '') + '" data-desk-action="dtab" data-view="' + v + '">' + label + '</button>';
  }
  function render() {
    try { document.body.classList.add('dk-full'); } catch (e) {}
    injectCss();
    const app = document.querySelector('#app');
    if (!app) return;
    let body;
    if (!feed) {
      body = '<article class="card"><div class="muted small">Loading the terminal…</div></article>';
    } else if (feed.error) {
      body = '<article class="card"><div class="small">Desk feed problem: ' + esc(feed.error) + '</div>' +
        '<div class="footnote">Refresh in a moment — the desk service dey come up.</div></article>';
    } else if (!events().length) {
      body = '<article class="card"><div class="small">No price history collected yet.</div>' +
        '<div class="footnote">History collection start when this build land — price snapshots dey enter every ~20 minutes. Matches go show here as their first snapshots land.</div></article>';
    } else {
      body = view === 'screener' ? screenerView() : view === 'watch' ? watchView() : chartView();
    }
    app.innerHTML = pageHead() + hero() + body;
    if (pickerOn) mountPickerOverlay();
    afterMount();
  }

  function mountPickerOverlay() {
    let host = document.querySelector('.dk-picker');
    if (host) host.remove();
    host = document.createElement('div');
    host.className = 'dk-picker';
    host.setAttribute('data-desk-action', 'pickbg');
    host.innerHTML = '<div class="box"><div class="sr">' +
      '<input type="text" placeholder="Search team, league or code…" autocomplete="off" spellcheck="false">' +
      '<button class="dk-iconbtn" data-desk-action="pickbg">✕</button></div>' +
      '<div class="list"></div></div>';
    document.body.appendChild(host);
    mountPicker();
  }

  /* ---------------- chart view ---------------- */
  function outLabel(ev, name) {
    if (!name) return '—';
    if (/^draw$/i.test(name)) return 'X';
    if (name === ev.home) return sym3(ev.home);
    if (name === ev.away) return sym3(ev.away);
    return name.length > 12 ? sym3(name) : name;
  }
  function rr(g, x, y, w2, h2, r2) {
    r2 = Math.min(r2, h2 / 2, w2 / 2);
    g.beginPath();
    g.moveTo(x + r2, y);
    g.arcTo(x + w2, y, x + w2, y + h2, r2);
    g.arcTo(x + w2, y + h2, x, y + h2, r2);
    g.arcTo(x, y + h2, x, y, r2);
    g.arcTo(x, y, x + w2, y, r2);
    g.closePath();
  }
  function chipBtn(action, label, on, attr, attrVal) {
    return '<button class="dk-chip' + (on ? ' on' : '') + '" data-desk-action="' + action + '"' +
      (attr ? ' ' + attr + '="' + esc(attrVal) + '"' : '') + '>' + label + '</button>';
  }
  function chartView() {
    const ev = current();
    if (!ev) return '<article class="card"><div class="muted small">That match don comot from the desk window.</div></article>';
    if (!sel) { sel = String(ev.id); saveUi(); }
    const outNames = Object.keys(ev.current || {});
    const active = selOut && outNames.indexOf(selOut) >= 0 ? selOut : (bestGap(ev) || { name: outNames[0] }).name;
    const cd = countdown(ev.kickoffTs);
    const star = watchHas(ev.id);
    const starred = events().filter(e => watchHas(e.id)).length;
    let bar = '<div class="dk-symbar">' +
      '<button class="dk-symbol" data-desk-action="picker"><span>' + esc(sym3(ev.home) + '/' + sym3(ev.away)) + '</span><span class="caret">▼</span></button>' +
      '<span class="dk-league" title="' + esc(ev.league || ev.sport) + '">' + esc(ev.league || ev.sport) + '</span>' +
      steamBadgeHtml(ev) + '<span class="dk-kick"><span class="t">' + esc(when(ev.kickoffTs)) + '</span>' +
      '<span class="c' + (cd && cd !== 'LIVE' && /^([0-9]+)h/.test(cd) ? ' soon' : '') + '">' + (cd ? esc(cd) + (cd === 'LIVE' ? '' : ' to kickoff') : 'off the desk') + '</span></span>' +
      '<span class="grow"></span>' +
      '<button class="dk-iconbtn' + (star ? ' starred' : '') + '" data-desk-action="star" title="Watchlist">' + (star ? '★' : '☆') + '</button>' +
      '<button class="dk-iconbtn' + (alertOn ? ' on' : (alertList().some(function(al){return String(al.evId) === String(ev.id);}) ? ' starred' : '')) + '" data-desk-action="alert" title="Price alerts">🔔</button>' +
      '<button class="dk-iconbtn' + (trackOn ? ' on' : (trackList().some(function(tk){return String(tk.evId) === String(ev.id);}) ? ' starred' : '')) + '" data-desk-action="track" title="Slip tracker">🎯</button>' +
      ((ev.kickoffTs || 0) * 1000 <= Date.now() ? '' : '<button class="dk-iconbtn' + (window.slipHas && window.slipHas(ev.id, active) ? ' on' : '') + '" data-desk-action="slipadd" title="Add this pick to the slip">' + (window.slipHas && window.slipHas(ev.id, active) ? '✓ Slip' : '+ Slip') + '</button>') +
      '<button class="dk-iconbtn' + (drawerOn ? ' on' : '') + '" data-desk-action="drawer" title="Team fundamentals">◧ Fundamentals</button>' +
      '<button class="dk-iconbtn" data-desk-action="theme" title="Light / dark theme">' + (theme === 'dark' ? '☀' : '☾') + '</button>' +
      '<button class="dk-iconbtn" data-desk-action="share" title="Share chart image">⇪ Share</button>' +
      '</div>';
    let tools = '<div class="dk-toolbar">' +
      '<span class="dk-seg">' + ['1H', '4H', '1D', '3D', 'ALL'].map(z =>
        '<button class="' + (tf === z ? 'on' : '') + '" data-desk-action="zoom" data-zoom="' + z + '">' + z + '</button>').join('') + '</span>' +
      '<span class="dk-seg">' +
      '<button class="' + (ctype === 'line' ? 'on' : '') + '" data-desk-action="ctype" data-ct="line">LINE</button>' +
      '<button class="' + (ctype === 'candle' ? 'on' : '') + '" data-desk-action="ctype" data-ct="candle">CANDLES</button>' +
      '<button class="' + (ctype === 'area' ? 'on' : '') + '" data-desk-action="ctype" data-ct="area">AREA</button></span>' +
      chipBtn('ema', 'EMA', emaOn) + chipBtn('fair', 'FAIR', fairOn) + chipBtn('mom', 'MOMENTUM', momOn) + chipBtn('val', 'VALUE', valOn) + chipBtn('band', 'BAND', bandOn) + chipBtn('prob', 'PROB', probOn) +
      chipBtn('replay', replay.on ? '\u2b1b EXIT REPLAY' : '\u23f5 REPLAY', replay.on) +
      chipBtn('tool', tool === 'ray' ? '◉ RAY: TAP 2' : '╱ RAY', tool === 'ray', 'data-tool', 'ray') +
      chipBtn('tool', tool === 'zone' ? '▭ ZONE: TAP 2' : '▭ ZONE', tool === 'zone', 'data-tool', 'zone') +
      chipBtn('tool', tool === 'hline' ? '─ HLINE: TAP PRICE' : '─ HLINE', tool === 'hline', 'data-tool', 'hline') +
      (drawsGet(String(ev.id)).length ? chipBtn('undo', '↶ UNDO', false) + chipBtn('clear', '🗑 CLEAR', false) : '') +
      '</div>';
    const chips = '<div class="dk-toolbar" style="border-bottom:0;padding-top:8px">' +
      '<span class="lab" style="font-size:9px;font-weight:800;letter-spacing:.14em;color:#77869a;text-transform:uppercase">Series</span>' +
      outNames.map(n => chipBtn('selout', esc(outLabel(ev, n)) + ' ' + price(ev.current[n]), n === active, 'data-out', n)).join('') +
      '</div>';
    let rbar = '';
    if (replay.on) {
      const rSec = tf === '1H' ? 3600 : tf === '4H' ? 14400 : tf === '1D' ? 86400 : 0;
      const rBarsC = bucketize((ev.series || {})[active] || [], rSec && ctype === 'candle' ? rSec : 0);
      const rmax = Math.max(rBarsC.length - 1, 0);
      const rTime = rBarsC.length ? shortKick(rBarsC[Math.min(replay.i, rmax)].t) : '';
      rbar = '<div class="dk-toolbar" style="border-bottom:0">' +
        '<span class="dk-seg"><button class="' + (replay.playing ? 'on' : '') + '" data-desk-action="rplay">' + (replay.playing ? '\u23f8 PAUSE' : '\u25b6 PLAY') + '</button>' +
        '<button data-desk-action="rstep" data-dir="-1">\u23ee</button>' +
        '<button data-desk-action="rstep" data-dir="1">\u23ed</button></span>' +
        '<span class="dk-seg">' + [0.25, 0.5, 1, 2, 4].map(function (s) {
          return '<button class="' + (replay.speed === s ? 'on' : '') + '" data-desk-action="rspeed" data-sp="' + s + '">' + s + '\u00d7</button>';
        }).join('') + '</span>' +
        '<input type="range" data-desk-action="rslide" min="0" max="' + rmax + '" value="' + Math.min(replay.i, rmax) + '" style="flex:1;min-width:70px;accent-color:#00e571">' +
        '<span data-dk="rtime" style="color:#ffb020;font-weight:800;font-size:10px;white-space:nowrap">\u25c9 ' + esc(rTime) + '</span>' +
        '</div>';
    }
    const momH = momOn ? '<div class="dk-momwrap" style="position:relative;height:64px;border-top:1px solid var(--bd)"><canvas data-dk="mom"></canvas><span style="position:absolute;top:5px;left:12px;font-size:9px;font-weight:800;letter-spacing:.14em;color:#77869a;text-transform:uppercase">Momentum · per candle change</span></div>' : '';
    const chartcol =
      '<div class="dk-chartcol">' + chips + rbar +
      '<div class="dk-cwrap" data-dk="wrap">' +
      '<div class="dk-legend" data-dk="legend"></div>' +
      '<span class="dk-tipline" data-dk="tip"></span>' +
      '<canvas data-dk="price"></canvas>' +
      '</div>' + momH +
      '<div class="dk-vbar" data-dk="vbar"></div>' +
      '</div>';
    const drawer = drawerOn ?
      '<aside class="dk-drawer" data-dk="drawer"><div class="dk-drawer-head"><b>Team fundamentals</b>' +
      '<button class="dk-iconbtn" data-desk-action="drawer" style="padding:4px 9px">✕</button></div>' +
      '<div class="dk-dbody" data-dk="dbody"></div></aside>' : '';
    return rootOpen() + '<div class="dk-term">' + bar + tools +
      '<div class="dk-main">' + chartcol + (alertOn ? alertPanelHtml(ev) : '') + (trackOn ? trackPanelHtml(ev) : '') + drawer + '</div></div></div>';
  }

  /* ---------------- screener ---------------- */
  function sortedEvents() {
    const evs = events().slice();
    if (sortMode === 'gap') evs.sort((a, b) => { const ga = bestGap(a), gb = bestGap(b); return (gb ? gb.g : -1) - (ga ? ga.g : -1); });
    else if (sortMode === 'move') evs.sort((a, b) => Math.abs(movePct(b) || 0) - Math.abs(movePct(a) || 0));
    else evs.sort((a, b) => (a.kickoffTs || 0) - (b.kickoffTs || 0));
    return evs;
  }
  function screenerView() {
    const evs = sortedEvents();
    const head = '<div class="dk-scr-head"><span class="hint"><b style="color:#e8eef3">' + evs.length + '</b> priced matches · ranked by the gap between market and our fair price. Tap a row to open e chart.</span>' +
      '<span class="grow" style="flex:1"></span>' +
      chipBtn('sort', 'BY GAP', sortMode === 'gap', 'data-sort', 'gap') +
      chipBtn('sort', 'BY MOVE', sortMode === 'move', 'data-sort', 'move') +
      chipBtn('sort', 'BY TIME', sortMode === 'time', 'data-sort', 'time') + '</div>';
    const rows = evs.map((ev, i) => {
      const bg = bestGap(ev);
      const name = bg ? bg.name : Object.keys(ev.current || {})[0];
      const mv = movePct(ev, name);
      const isWatch = watchHas(ev.id);
      return '<div class="dk-srow' + (i === 0 ? ' top' : '') + '" data-desk-action="open" data-event="' + esc(ev.id) + '" role="button" tabindex="0">' +
        '<span class="rk">' + (i + 1) + '</span>' +
        '<button class="dk-star' + (isWatch ? ' on' : '') + '" data-desk-action="star" data-event="' + esc(ev.id) + '">' + (isWatch ? '★' : '☆') + '</button>' +
        '<div style="min-width:0"><div class="sym">' + esc(sym3(ev.home) + '/' + sym3(ev.away)) + '</div>' +
        '<div class="teams">' + esc(ev.home + ' vs ' + ev.away) + steamRowHtml(ev) + '</div></div>' +
        '<div style="min-width:0" class="lg">' + esc(ev.league || ev.sport) + '</div>' +
        '<span class="num">' + price(ev.current[name]) + '</span>' +
        '<span class="num fair">' + price(ev.fair && ev.fair[name]) + '</span>' +
        '<span>' + gapPill(bg ? bg.g : null) + '</span>' +
        '<span class="mv ' + (mv == null ? '' : mv >= 0 ? 'up' : 'down') + '">' + (mv == null ? '—' : (mv >= 0 ? '▲ +' : '▼ ') + mv + '%') + '</span>' +
        '<canvas class="dk-spark" data-spark="' + esc(ev.id) + '" data-out="' + esc(name || '') + '"></canvas>' +
        '<span class="small muted" style="text-align:right;font-size:10px;white-space:nowrap">' + esc(shortKick(ev.kickoffTs)) + '</span>' +
        '</div>';
    }).join('');
    return rootOpen() + '<div class="dk-term"><div class="dk-screener">' + head +
      (rows || '<div class="dk-empty">Nothing priced on the desk yet.</div>') + '</div></div></div>';
  }
  function gapPill(g) {
    if (g == null) return '<span class="dk-gap" style="opacity:.45">—</span>';
    const hot = g >= 12;
    return '<span class="dk-gap' + (hot ? ' hot' : '') + '">' + (g >= 0 ? '+' : '') + g.toFixed(1) + '%</span>';
  }
  function shortKick(ts) {
    if (!ts) return '—';
    const d = new Date(ts * 1000);
    const today = new Date();
    try {
      const sameDay = d.toLocaleDateString('en-NG', { timeZone: 'Africa/Lagos' }) ===
        today.toLocaleDateString('en-NG', { timeZone: 'Africa/Lagos' });
      return sameDay ? 'Today ' + timeShort(ts) : dayShort(ts);
    } catch (e) { return dayShort(ts); }
  }

  /* ---------------- watchlist view ---------------- */
  function watchView() {
    const wl = watchList();
    const evs = events().filter(e => wl.indexOf(String(e.id)) >= 0);
    const ticks = evs.map(ev => {
      const bg = bestGap(ev) || { name: Object.keys(ev.current || {})[0] };
      const name = bg.name;
      const mv = movePct(ev, name);
      return '<button class="dk-tick" data-desk-action="open" data-event="' + esc(ev.id) + '">' +
        '<span class="s">' + esc(sym3(ev.home) + '/' + sym3(ev.away)) + '</span>' +
        '<span class="p">' + price(ev.current[name]) + '</span>' +
        '<span class="u ' + (mv == null ? '' : mv >= 0 ? 'up' : 'down') + '">' +
        (mv == null ? '' : (mv >= 0 ? '▲' : '▼') + Math.abs(mv) + '%') + '</span></button>';
    }).join('');
    const cards = evs.map(ev => {
      const bg = bestGap(ev);
      const name = bg ? bg.name : Object.keys(ev.current || {})[0];
      const mv = movePct(ev, name);
      return '<div class="dk-srow" data-desk-action="open" data-event="' + esc(ev.id) + '" role="button" tabindex="0" style="grid-template-columns:24px minmax(150px,1.6fr) 74px 74px 84px 70px 96px 40px">' +
        '<button class="dk-star on" data-desk-action="unstar" data-event="' + esc(ev.id) + '">★</button>' +
        '<div style="min-width:0"><div class="sym">' + esc(sym3(ev.home) + '/' + sym3(ev.away)) + '</div>' +
        '<div class="teams">' + esc(ev.home + ' vs ' + ev.away) + steamRowHtml(ev) + '</div></div>' +
        '<span class="num">' + price(ev.current[name]) + '</span>' +
        '<span class="num fair">' + price(ev.fair && ev.fair[name]) + '</span>' +
        '<span>' + gapPill(bg ? bg.g : null) + '</span>' +
        '<span class="mv ' + (mv == null ? '' : mv >= 0 ? 'up' : 'down') + '">' + (mv == null ? '—' : (mv >= 0 ? '▲ +' : '▼ ') + mv + '%') + '</span>' +
        '<canvas class="dk-spark" data-spark="' + esc(ev.id) + '" data-out="' + esc(name || '') + '"></canvas>' +
        '<span class="small muted" style="text-align:right;font-size:10px;white-space:nowrap">' + esc(shortKick(ev.kickoffTs)) + '</span></div>';
    }).join('');
    return rootOpen() + '<div class="dk-term">' +
      (ticks ? '<div class="dk-ticker">' + ticks + '</div>' : '') +
      '<div class="dk-screener">' +
      '<div class="dk-scr-head"><span class="hint">' + (evs.length ? evs.length + ' watched. Tap the ★ to remove one.' : 'Your watchlist dey empty — open the screener and tap ☆ on any match.') + '</span></div>' +
      (cards || '<div class="dk-empty">Nothing starred yet. The screener na the fastest way in.</div>') +
      '</div></div></div>';
  }

  /* ---------------- fundamentals drawer ---------------- */
  function renderDrawer() {
    const box = document.querySelector('[data-dk="dbody"]');
    if (!box) return;
    const ev = current();
    if (!ev) { box.innerHTML = ''; return; }
    const md = matchCache[String(ev.id)];
    if (!md) {
      box.innerHTML = '<div class="dk-skel" style="width:70%"></div><div class="dk-skel" style="width:90%"></div>' +
        '<div class="dk-skel" style="width:55%"></div><div class="dk-skel" style="width:82%"></div>';
      loadMatch(String(ev.id));
      return;
    }
    if (md.error) {
      box.innerHTML = '<div class="dk-empty">Fundamentals no reach this match yet. Factors dey enter as the collector runs.</div>';
      return;
    }
    const pred = md.prediction || {};
    const fx = pred.factors || md.factors || {};
    const H = fx.home || {}, A = fx.away || {}, H2 = fx.h2h || {};
    const inj = (n, d) => !n ? '' : '<span class="i"><span>' + n + (d ? ' — ' + esc(d) : '') + '</span></span>';
    const injNames = side => (side.names || []).map((n, i) =>
      '<span class="i"><span>' + esc(n || 'Player') + '</span><span class="r">' +
      esc((side.reasons || [])[i] || (i < (side.missing || 0) ? 'out' : 'doubt')) + '</span></span>').join('');
    const picks = (pred.picks || []).slice(0, 3).map(p => {
      const prob = Number(p.probability) || 0;
      const fair = prob > 0 ? (1 / prob) : null;
      const mk = Number(p.odds) || null;
      const edge = fair && mk ? Math.round((mk / fair - 1) * 1000) / 10 : null;
      return '<div class="e"><span class="m">' + esc(String(p.market || '').toUpperCase() + ' · ' + (p.selection || '')) + '</span>' +
        '<span class="o">' + (mk ? price(mk) : 'fair ' + (fair ? price(fair) : '—')) +
        (edge != null ? '<small>' + (edge >= 0 ? '+' : '') + edge + '% edge</small>' : '') + '</span></div>';
    }).join('');
    const formRow = (label, side, splitKey) => {
      const f = side.form, sf = side[splitKey];
      const v = (sf && sf.ppg != null ? sf : f);
      return '<div class="team"><span class="nm">' + esc(label) + '</span>' +
        '<span class="val">' + (v && v.ppg != null ? v.ppg.toFixed(2) + ' <small style="color:#77869a">ppg/' + (v.n || '?') + '</small>' : '—') + '</span></div>';
    };
    const lineup = fx.lineup_out
      ? '<div class="team"><span class="nm">Starting XIs</span><span class="val">Confirmed ✓</span></div>' +
        (fx.coach_home ? '<div class="sub">Coaches: ' + esc(fx.coach_home) + (fx.coach_away ? ' vs ' + esc(fx.coach_away) : '') + '</div>' : '')
      : '<div class="sub">Lineups not confirmed yet — XIs usually land about 1 hour before kickoff.</div>';
    box.innerHTML =
      '<div class="dk-fsec"><h4>Form · points per game</h4>' +
      formRow(ev.home, H, 'home_form') + formRow(ev.away, A, 'away_form') +
      ((H.rest_days != null || A.rest_days != null) ? '<div class="sub">Rest days — ' + esc(ev.home) + ': ' + (H.rest_days != null ? H.rest_days : '?') + ' · ' + esc(ev.away) + ': ' + (A.rest_days != null ? A.rest_days : '?') + '</div>' : '') +
      '</div>' +
      '<div class="dk-fsec"><h4>Goals record</h4>' +
      '<div class="team"><span class="nm">' + esc(ev.home) + '</span><span class="val mid">' + (H.avg_goals != null ? Number(H.avg_goals).toFixed(2) + ' <small style="color:#77869a">avg/match</small>' : '—') + '</span></div>' +
      '<div class="team"><span class="nm">' + esc(ev.away) + '</span><span class="val mid">' + (A.avg_goals != null ? Number(A.avg_goals).toFixed(2) + ' <small style="color:#77869a">avg/match</small>' : '—') + '</span></div></div>' +
      '<div class="dk-fsec"><h4>Head to head' + (H2.n ? ' · last ' + H2.n : '') + '</h4>' +
      (H2.n ? '<div class="team"><span class="nm">' + esc(ev.home) + ' wins</span><span class="val">' + H2.home_w + '</span></div>' +
        '<div class="team"><span class="nm">Draws</span><span class="val mid">' + H2.draws + '</span></div>' +
        '<div class="team"><span class="nm">' + esc(ev.away) + ' wins</span><span class="val">' + H2.away_w + '</span></div>'
        : '<div class="sub">No saved meetings for this pairing yet.</div>') + '</div>' +
      '<div class="dk-fsec"><h4>Injuries &amp; absences</h4>' +
      (((H.missing || H.doubtful) || (A.missing || A.doubtful))
        ? '<div class="sub" style="margin-bottom:6px">' + esc(ev.home) + ': ' + (H.missing || 0) + ' out · ' + (H.doubtful || 0) + ' doubtful — ' +
          esc(ev.away) + ': ' + (A.missing || 0) + ' out · ' + (A.doubtful || 0) + ' doubtful</div>' +
          '<div class="dk-inj">' + injNames(H) + injNames(A) + '</div>'
        : '<div class="sub">No injury reports on file for either side.</div>') + '</div>' +
      '<div class="dk-fsec"><h4>Lineups &amp; coaches</h4>' + lineup + '</div>' +
      '<div class="dk-fsec" style="border-color:rgba(0,229,113,.35);background:rgba(0,229,113,.05)"><h4 style="color:var(--g)">Our edge · best of the model</h4>' +
      (picks || '<div class="sub">No published picks for this match yet.</div>') + '</div>';
  }

  /* ---------------- picker ---------------- */
  function mountPicker() {
    const host = document.querySelector('.dk-picker');
    if (!host) return;
    const input = host.querySelector('input');
    if (input) {
      input.value = pickerQ;
      input.addEventListener('input', () => { pickerQ = input.value; updatePickerList(); });
      input.addEventListener('keydown', e => { if (e.key === 'Enter') { const f = pickerMatches()[0]; if (f) { select(f.id); closePicker(); } } });
      setTimeout(() => { try { input.focus(); } catch (e) {} }, 30);
    }
    updatePickerList();
  }
  function pickerMatches() {
    const q = pickerQ.trim().toLowerCase();
    let evs = events();
    if (pickerWatchOnly) evs = evs.filter(e => watchHas(e.id));
    if (!q) return sortedEvents().slice(0, 40);
    return evs.filter(e =>
      (e.home + ' ' + e.away + ' ' + (e.league || '') + ' ' + sym3(e.home) + sym3(e.away)).toLowerCase().indexOf(q) >= 0
    ).slice(0, 40);
  }
  function updatePickerList() {
    const host = document.querySelector('.dk-picker .list');
    if (!host) return;
    const hits = pickerMatches();
    host.innerHTML = hits.length ? hits.map((ev, i) => {
      const bg = bestGap(ev);
      const on = sel && String(ev.id) === String(sel);
      return '<div class="dk-srow" style="grid-template-columns:26px minmax(140px,1.7fr) minmax(70px,1fr) 74px 60px;cursor:pointer;padding:8px 10px"' +
        ' data-desk-action="pick" data-event="' + esc(ev.id) + '">' +
        '<span class="rk" style="font-size:12px">' + (i + 1) + '</span>' +
        '<div style="min-width:0"><div class="sym">' + esc(sym3(ev.home) + '/' + sym3(ev.away)) + '</div>' +
        '<div class="teams">' + esc(ev.home + ' vs ' + ev.away) + steamRowHtml(ev) + '</div></div>' +
        '<span class="lg" style="display:block">' + esc(ev.league || ev.sport) + '</span>' +
        '<span>' + gapPill(bg ? bg.g : null) + '</span>' +
        '<span class="num">' + price(ev.current[bg ? bg.name : Object.keys(ev.current || {})[0]]) + '</span></div>';
    }).join('') : '<div class="dk-empty">No match answers "' + esc(pickerQ) + '".</div>';
  }
  function closePicker() {
    pickerOn = false; pickerQ = '';
    const el = document.querySelector('.dk-picker');
    if (el) el.remove();
  }

  /* ---------------- canvas engine ---------------- */
  const AXIS_W = 58, AXIS_H = 22, PADL = 6;
  let geom = null;   // last drawn chart geometry, for crosshair + tools

  function bucketize(pts, sec) {
    if (!sec) return pts.map(p => ({ t: p.t, o: p.p, h: p.p, l: p.p, c: p.p }));
    const b = {};
    for (const p of pts) {
      const k = Math.floor(p.t / sec) * sec;
      const c0 = b[k] || (b[k] = { t: k, o: p.p, h: p.p, l: p.p, c: p.p });
      c0.h = Math.max(c0.h, p.p); c0.l = Math.min(c0.l, p.p); c0.c = p.p;
    }
    return Object.keys(b).sort((a, z) => a - z).map(k => b[k]);
  }
  function ema(vals, span) {
    const a = 2 / (span + 1);
    const out = []; let e = null;
    for (const v of vals) { e = e == null ? v : a * v + (1 - a) * e; out.push(e); }
    return out;
  }
  function niceStep(x) {
    if (!(x > 0)) return 0.01;
    const p = Math.pow(10, Math.floor(Math.log10(x)));
    for (const m of [1, 2, 2.5, 5, 10]) if (m * p >= x) return m * p;
    return 10 * p;
  }
  function fit(cv, wrap) {
    const w = wrap.clientWidth, h = wrap.clientHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    }
    const g = cv.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { g, w, h };
  }
  function drawMain() {
    const wrap = document.querySelector('[data-dk="wrap"]');
    const cv = document.querySelector('[data-dk="price"]');
    if (!wrap || !cv) return;
    const ev = current();
    if (!ev) return;
    const outs = Object.keys(ev.current || {});
    const name = selOut && outs.indexOf(selOut) >= 0 ? selOut : (bestGap(ev) || { name: outs[0] }).name;
    let pts = (ev.series || {})[name] || [];
    if (probOn) pts = pts.map(function (pt) { return pt && pt.p ? { t: pt.t, p: 1 / pt.p } : pt; });
    if (!pts.length) {
      geom = null;
      const f0 = fit(cv, wrap), g0 = f0.g, w0 = f0.w, h0 = f0.h;
      g0.clearRect(0, 0, w0, h0);
      g0.fillStyle = T('axis'); g0.font = '11px ui-monospace,Consolas,monospace';
      g0.textAlign = 'center'; g0.textBaseline = 'middle';
      g0.fillText('first price snapshot lands when the market opens', (w0 - AXIS_W) / 2 + 10, h0 / 2);
      return;
    }
    const { g, w, h } = fit(cv, wrap);
    const plotW = w - AXIS_W, plotH = h - AXIS_H;
    const sec = tf === '1H' ? 3600 : tf === '4H' ? 14400 : tf === '1D' ? 86400 : 0;
    let bars = bucketize(pts, sec && ctype === 'candle' ? sec : 0);
    if (replay.on) bars = bars.slice(0, Math.min(replay.i + 1, bars.length));
    const times = bars.map(b => b.t);
    let t0 = times[0], t1 = times[times.length - 1];
    const spanT = Math.max(t1 - t0, tf === '1H' ? 1800 : 600);
    t0 -= spanT * 0.03; t1 += spanT * 0.05;
    /* pan + zoom viewport (TradingView style) */
    const fullT0 = t0, fullT1 = t1;
    const vKey = tf + '|' + String(ev.id) + '|' + name;
    if (viewKey !== vKey) { vport = null; viewKey = vKey; vscale = 1; voff = 0; }
    if (!vport) vport = { a: 0, b: 1 };
    const spanFull = Math.max(fullT1 - fullT0, 1);
    const barSpace = spanFull / Math.max(bars.length, 1);
    const minWin = Math.max(0.002, 2.2 * barSpace / spanFull);
    const visTol = Math.max(sec || 0, barSpace) * 0.75;
    t0 = fullT0 + vport.a * spanFull;
    t1 = fullT0 + vport.b * spanFull;
    const vis = bars.filter(function (b) { return b.t >= t0 - visTol && b.t <= t1 + visTol; });
    const vsrc = vis.length ? vis : bars;
    let lo = Infinity, hi = -Infinity;
    for (const b of vsrc) { lo = Math.min(lo, b.l); hi = Math.max(hi, b.h); }
    const fv = ev.fair && ev.fair[name] ? p2v(ev.fair[name]) : null;
    if (fairOn && fv) { lo = Math.min(lo, fv); hi = Math.max(hi, fv); }
    if (bandOn && ev.band && ev.band[name]) { for (const bp of ev.band[name]) { lo = Math.min(lo, p2v(bp.hi)); hi = Math.max(hi, p2v(bp.lo)); } }
    let spanP = Math.max(hi - lo, 0.03);
    const dLo = lo, dHi = hi;
    lo -= spanP * 0.09; hi += spanP * 0.09;
    let vEff = vscale;
    if (vport && vport.b - vport.a > 1) vEff = vscale * (vport.b - vport.a);
    const cP = (lo + hi) / 2, halfP = (hi - lo) / 2 * vEff;
    lo = cP - halfP + voff; hi = cP + halfP + voff;
    spanP = hi - lo;
    const X = t => PADL + (t - t0) / (t1 - t0) * (plotW - PADL);
    const Y = p => plotH - (p - lo) / (hi - lo) * plotH;
    geom = { X, Y, t0, t1, lo, hi, plotW, plotH, w, h, name, ev, bars, sec, fullSpan: spanFull, minWin: minWin, dLo: dLo, dHi: dHi, spanBase: spanP / vEff, cPb: cP, vEffNow: vEff };
    if (replay.on) geom.replayT = bars[bars.length - 1].t;
    g.clearRect(0, 0, w, h);
    /* grid + axis labels */
    g.font = '10px ui-monospace,SFMono-Regular,Consolas,monospace';
    const step = niceStep(spanP / 5);
    g.textAlign = 'left'; g.textBaseline = 'middle';
    for (let p = Math.ceil(lo / step) * step; p <= hi; p += step) {
      const y = Y(p);
      g.strokeStyle = T('grid'); g.lineWidth = 1;
      g.beginPath(); g.moveTo(PADL, y); g.lineTo(plotW, y); g.stroke();
      g.fillStyle = T('axis'); g.fillText(fmtV(p), plotW + 6, y);
    }
    const tStep = tf === '1H' ? 1800 : tf === '4H' ? 14400 : 86400;
    g.textAlign = 'center'; g.textBaseline = 'top';
    for (let t = Math.ceil(t0 / tStep) * tStep; t <= t1; t += tStep) {
      const x = X(t);
      if (x < PADL || x > plotW - 8) continue;
      g.strokeStyle = T('gridV');
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, plotH); g.stroke();
      g.fillStyle = T('axis');
      g.fillText(tf === '1H' || tf === '4H' ? timeShort(t) : dayShort(t), clamp(x, 24, plotW - 24), plotH + 5);
    }
    /* area fill under line modes */
    if (ctype !== 'candle') {
      const grad = g.createLinearGradient(0, 0, 0, plotH);
      grad.addColorStop(0, T('fill0'));
      grad.addColorStop(1, T('fill1'));
      g.beginPath();
      g.moveTo(X(vsrc[0].t), Y(vsrc[0].c));
      for (const b of vsrc) g.lineTo(X(b.t), Y(b.c));
      g.lineTo(X(vsrc[vsrc.length - 1].t), plotH); g.lineTo(X(vsrc[0].t), plotH); g.closePath();
      g.fillStyle = grad; g.fill();
    }
    /* EMA overlays */
    if (emaOn && bars.length > 3) {
      const closes = bars.map(b => b.c);
      const drawEma = (span, col) => {
        const e = ema(closes, span);
        g.beginPath(); g.moveTo(X(bars[0].t), Y(e[0]));
        for (let i = 1; i < bars.length; i++) g.lineTo(X(bars[i].t), Y(e[i]));
        g.strokeStyle = col; g.lineWidth = 1.4; g.stroke();
      };
      drawEma(3, T('emaFast'));
      drawEma(8, T('emaSlow'));
    }
    /* fair price line */
    if (fairOn && !replay.on && ev.fair && ev.fair[name]) {
      const fy = Y(fv);
      g.save();
      g.setLineDash([5, 4]);
      g.strokeStyle = T('fair'); g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(PADL, fy); g.lineTo(plotW, fy); g.stroke();
      g.restore();
      g.fillStyle = T('fairTagBg');
      rr(g, plotW, fy - 8, AXIS_W, 16, 4); g.fill();
      g.fillStyle = T('fairTagText'); g.textAlign = 'left'; g.textBaseline = 'middle';
      g.font = '800 9.5px ui-monospace,Consolas,monospace';
      g.fillText('FAIR ' + fmtV(fv), plotW + 4, fy);
    }
    /* bookmaker spread band: best-worst bookmaker price shaded around the line */
    geom.band = null;
    if (bandOn && ev.band && ev.band[name]) {
      const bt = bars.length ? bars[bars.length - 1].t : 0;
      const bp = ev.band[name].filter(function (p) {
        return (!bt || p.t <= bt + 1) && p.t >= t0 - visTol && p.t <= t1 + visTol;
      });
      if (bp.length) {
        g.beginPath();
        g.moveTo(X(bp[0].t), Y(p2v(bp[0].hi)));
        for (let i = 1; i < bp.length; i++) g.lineTo(X(bp[i].t), Y(p2v(bp[i].hi)));
        for (let i = bp.length - 1; i >= 0; i--) g.lineTo(X(bp[i].t), Y(p2v(bp[i].lo)));
        g.closePath();
        g.fillStyle = T('band'); g.fill();
        geom.band = bp;
      }
    }
    /* beat the close: the closing line (last price on/just after kickoff) for live and finished matches */
    geom.closeV = null;
    if (!replay.on && ev.kickoffTs && ev.kickoffTs * 1000 <= Date.now()) {
      const cutoff = ev.kickoffTs + 900;
      let cl = null;
      for (let i = 0; i < pts.length; i++) { if (pts[i].t <= cutoff) cl = pts[i]; else break; }
      if (cl && cl.p) {
        const cvy = Y(cl.p);
        if (cvy >= 0 && cvy <= plotH) {
          g.save(); g.setLineDash([7, 5]);
          g.strokeStyle = '#7c8dff'; g.globalAlpha = 0.85; g.lineWidth = 1.2;
          g.beginPath(); g.moveTo(PADL, cvy); g.lineTo(plotW, cvy); g.stroke();
          g.restore(); g.globalAlpha = 1;
          g.fillStyle = T('tagBg2'); rr(g, plotW, cvy - 8, AXIS_W, 16, 4); g.fill();
          g.fillStyle = T('tagText'); g.textAlign = 'left'; g.textBaseline = 'middle';
          g.font = '800 9px ui-monospace,Consolas,monospace';
          g.fillText('CLOSE ' + fmtV(cl.p), plotW + 3, cvy);
        }
        geom.closeV = cl.p;
      }
    }
    /* candles or line */
    if (ctype === 'candle' && sec) {
      const slot = plotW / Math.max(vsrc.length, 1);
      const bw = clamp(slot * 0.86, 2, 18);
      for (let i = 0; i < vsrc.length; i++) {
        const b = vsrc[i], x = X(b.t);
        const up = b.c >= b.o;
        g.strokeStyle = up ? T('up') : T('down');
        g.fillStyle = up ? T('up') : T('down');
        g.lineWidth = 1;
        g.beginPath(); g.moveTo(x, Y(b.h)); g.lineTo(x, Y(b.l)); g.stroke();
        const yo = Y(b.o), yc = Y(b.c);
        const top = Math.min(yo, yc), bh = Math.max(Math.abs(yc - yo), 1.2);
        g.fillRect(x - bw / 2, top, bw, bh);
      }
    } else {
      g.beginPath(); g.moveTo(X(vsrc[0].t), Y(vsrc[0].c));
      for (const b of vsrc) g.lineTo(X(b.t), Y(b.c));
      g.strokeStyle = T('line'); g.lineWidth = 1.8;
      g.shadowColor = T('lineGlow'); g.shadowBlur = 7;
      g.stroke(); g.shadowBlur = 0;
      if (vsrc.length === 1) {
        const x0 = X(vsrc[0].t), y0 = Y(vsrc[0].c);
        g.beginPath(); g.arc(x0, y0, 5, 0, Math.PI * 2);
        g.fillStyle = T('line'); g.fill();
        g.beginPath(); g.arc(x0, y0, 2.2, 0, Math.PI * 2);
        g.fillStyle = '#04120a'; g.fill();
        g.fillStyle = T('axis'); g.font = '11px ui-monospace,Consolas,monospace'; g.textAlign = 'center';
        g.fillText('1 price so far - more land every 15 min till kickoff', x0, Math.min(y0 + 22, plotH - 8));
      }
    }
    /* last price: dotted line + axis pill (TradingView style) */
    if (bars.length) {
      const lb = bars[bars.length - 1];
      const py = Y(lb.c);
      if (py >= 0 && py <= plotH) {
        const lv = bars.length > 1 ? bars[bars.length - 2] : null;
        const lUp = !lv || lb.c >= lv.c;
        g.save();
        g.setLineDash([2, 3]);
        g.strokeStyle = lUp ? T('up') : T('down'); g.lineWidth = 1;
        g.globalAlpha = .5;
        g.beginPath(); g.moveTo(PADL, py); g.lineTo(plotW, py); g.stroke();
        g.restore();
        const ptxt = fmtV(lb.c);
        g.font = '800 10px ui-monospace,Consolas,monospace';
        rr(g, plotW + 1, py - 9, AXIS_W - 2, 18, 5);
        g.fillStyle = lUp ? T('up') : T('down'); g.fill();
        g.fillStyle = '#04120a'; g.textAlign = 'left'; g.textBaseline = 'middle';
        g.fillText(ptxt, plotW + 6, py);
      }
    }
    /* value markers: the exact points the model sees value (market paying over fair) */
    geom.valmap = {};
    if (valOn && !replay.on && ev.fair && ev.fair[name]) {
      const fair = ev.fair[name];
      const fairV = p2v(fair);
      const isAbove = function (c) { return probOn ? c < fairV / 1.03 : c > fair * 1.03; };
      const peaks = [], opens = [], closes = [];
      let run = null;
      const flushRun = function () { if (run) peaks.push({ b: run.peak, gap: run.peakGap }); run = null; };
      for (let i = 0; i < vsrc.length; i++) {
        const b = vsrc[i];
        const above = isAbove(b.c);
        if (above) {
          const gp = (v2p(b.c) - fair) / fair;
          if (!run) {
            run = { peak: b, peakGap: gp };
            if (i === 0 || !isAbove(vsrc[i - 1].c)) opens.push(b);
          }
          if (gp > run.peakGap) { run.peak = b; run.peakGap = gp; }
        } else if (run) {
          closes.push(vsrc[i - 1]); flushRun();
        }
      }
      flushRun();
      for (const b of opens) {
        const x = X(b.t), y = Y(b.l);
        g.beginPath(); g.moveTo(x, y + 9); g.lineTo(x - 4.5, y + 16); g.lineTo(x + 4.5, y + 16); g.closePath();
        g.fillStyle = T('gold'); g.fill();
      }
      for (const b of closes) {
        const x = X(b.t), y = Y(b.h);
        g.beginPath(); g.moveTo(x, y - 9); g.lineTo(x - 4.5, y - 16); g.lineTo(x + 4.5, y - 16); g.closePath();
        g.fillStyle = T('axis'); g.globalAlpha = 0.75; g.fill(); g.globalAlpha = 1;
      }
      for (const pk of peaks) {
        geom.valmap[String(pk.b.t)] = pk.gap;
        const x = X(pk.b.t), y = Y(pk.b.h);
        g.beginPath(); g.arc(x, y - 7, 3, 0, Math.PI * 2);
        g.fillStyle = T('gold'); g.fill();
        g.font = '800 8.5px ui-monospace,Consolas,monospace';
        g.textAlign = 'center'; g.textBaseline = 'alphabetic';
        g.fillText('+' + (pk.gap * 100).toFixed(1) + '%', x, y - 13);
        g.textAlign = 'left';
      }
    }
    /* user rays */
    const drs = drawsGet(String(ev.id));
    g.setLineDash([]);
    for (const d of drs) {
      if (!d) continue;
      if (d.h != null) {
        const yh = Y(p2v(d.h));
        g.strokeStyle = T('hline'); g.lineWidth = 1.3;
        g.setLineDash([6, 4]);
        g.beginPath(); g.moveTo(PADL, yh); g.lineTo(plotW, yh); g.stroke();
        g.setLineDash([]);
        g.fillStyle = T('hline');
        g.fillRect(plotW, clamp(yh - 8, 0, plotH - 16), AXIS_W, 16);
        g.fillStyle = '#04070a'; g.textAlign = 'left'; g.textBaseline = 'middle';
        g.font = '800 10px ui-monospace,Consolas,monospace';
        g.fillText(fmtV(p2v(d.h)), plotW + 5, clamp(yh, 8, plotH - 8));
        continue;
      }
      if (!d.a || !d.b) continue;
      if (d.z) {
        const xa = Math.min(X(d.a.t), X(d.b.t)), xb = Math.max(X(d.a.t), X(d.b.t));
        const ya = Y(p2v(d.a.p)), yb = Y(p2v(d.b.p));
        const col = d.b.p >= d.a.p ? T('zoneUp') : T('zoneDn');
        g.fillStyle = col; g.globalAlpha = 0.16;
        g.fillRect(xa, Math.min(ya, yb), Math.max(xb - xa, 3), Math.abs(yb - ya));
        g.globalAlpha = 1;
        g.strokeStyle = col; g.lineWidth = 1.2;
        g.strokeRect(xa, Math.min(ya, yb), Math.max(xb - xa, 3), Math.abs(yb - ya));
        g.fillStyle = col; g.font = '800 9px ui-monospace,Consolas,monospace';
        g.textAlign = 'left'; g.textBaseline = 'top';
        g.fillText('ZONE ' + fmtV(p2v(Math.min(d.a.p, d.b.p))) + '\u2013' + fmtV(p2v(Math.max(d.a.p, d.b.p))), xa + 4, Math.min(ya, yb) + 3);
      } else {
        g.beginPath(); g.moveTo(X(d.a.t), Y(p2v(d.a.p))); g.lineTo(X(d.b.t), Y(p2v(d.b.p)));
        g.strokeStyle = T('ray'); g.lineWidth = 1.4; g.stroke();
      }
    }
    if (pending) {
      g.beginPath(); g.arc(X(pending.t), Y(p2v(pending.p)), 4, 0, Math.PI * 2);
      g.strokeStyle = T('gold'); g.lineWidth = 1.5; g.stroke();
    }
    /* last price tag */
    const last = bars[bars.length - 1];
    const ly = clamp(Y(last.c), 10, plotH - 10);
    g.fillStyle = last.c >= bars[0].o ? T('lastBg') : T('lastDownBg');
    g.fillRect(plotW, ly - 8, AXIS_W, 16);
    g.fillStyle = T('lastText'); g.textAlign = 'left'; g.textBaseline = 'middle';
    g.font = '800 10px ui-monospace,Consolas,monospace';
    g.fillText(fmtV(last.c), plotW + 5, ly);
    drawMom();
    drawOverlay();
    setLegend(null);
    setVbar();
  }

  function drawMom() {
    const wrap = document.querySelector('.dk-momwrap');
    const cv = wrap && wrap.querySelector('canvas');
    if (!wrap || !cv || !geom) return;
    const { g, w, h } = fit(cv, wrap);
    g.clearRect(0, 0, w, h);
    const bars = geom.bars;
    const plotW = w - AXIS_W;
    const mid = Math.round(h / 2) + 6;
    g.strokeStyle = T('grid'); g.lineWidth = 1;
    g.beginPath(); g.moveTo(PADL, mid); g.lineTo(plotW, mid); g.stroke();
    if (bars.length < 2) {
      g.fillStyle = T('axis'); g.font = '10px ui-monospace,Consolas,monospace';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('need two snapshots for momentum', plotW / 2, mid - 12);
      return;
    }
    const tolM = Math.max(geom.sec || 0, (geom.t1 - geom.t0) / Math.max(bars.length, 1)) * 0.75;
    const visM = bars.filter(function (b) { return b.t >= geom.t0 - tolM && b.t <= geom.t1 + tolM; });
    const vsrcM = visM.length ? visM : bars;
    const ds = [];
    for (let i = 1; i < vsrcM.length; i++) ds.push({ t: vsrcM[i].t, d: vsrcM[i].c - vsrcM[i - 1].c });
    let maxD = 0.004;
    for (const x of ds) maxD = Math.max(maxD, Math.abs(x.d));
    const slot = plotW / Math.max(ds.length, 1);
    const bw = clamp(slot * 0.86, 2, 14);
    const amp = mid - 14;
    for (const x of ds) {
      const px = geom.X(x.t);
      const hgt = Math.abs(x.d) / maxD * amp;
      g.fillStyle = x.d >= 0 ? T('momUp') : T('momDown');
      g.fillRect(px - bw / 2, x.d >= 0 ? mid - hgt : mid, bw, hgt);
    }
    const lastD = ds[ds.length - 1];
    g.fillStyle = lastD.d >= 0 ? T('up') : T('down');
    g.fillRect(plotW, mid - 8, AXIS_W, 16);
    g.fillStyle = T('lastText'); g.textAlign = 'left'; g.textBaseline = 'middle';
    g.font = '800 9.5px ui-monospace,Consolas,monospace';
    g.fillText((lastD.d >= 0 ? '+' : '') + lastD.d.toFixed(3), plotW + 5, mid);
  }

  function ensureOverlay() {
    const wrap = document.querySelector('[data-dk="wrap"]');
    if (!wrap || wrap.querySelector('[data-dk="over"]')) return;
    const ov = document.createElement('canvas');
    ov.setAttribute('data-dk', 'over');
    ov.style.pointerEvents = 'none';
    wrap.appendChild(ov);
  }
  function drawOverlay() {
    const wrap = document.querySelector('[data-dk="wrap"]');
    const cv = wrap && wrap.querySelector('[data-dk="over"]');
    if (!wrap || !cv || !geom) return;
    const { g, w, h } = fit(cv, wrap);
    g.clearRect(0, 0, w, h);
    if (!cross) { setLegend(null); return; }
    const { plotW, plotH, X, Y, bars } = geom;
    const cx = clamp(cross.x, PADL, plotW);
    const cy = clamp(cross.y, 0, plotH);
    /* snap x to nearest bar */
    let best = null, bestD = Infinity;
    for (const b of bars) { const d = Math.abs(X(b.t) - cx); if (d < bestD) { bestD = d; best = b; } }
    if (best) {
      const bx = X(best.t);
      g.strokeStyle = T('cross'); g.lineWidth = 1;
      g.setLineDash([3, 3]);
      g.beginPath(); g.moveTo(bx, 0); g.lineTo(bx, plotH); g.stroke();
      g.setLineDash([]);
      g.fillStyle = T('tagBg');
      const label = (geom.sec ? timeShort(best.t) : dayShort(best.t)) + (geom.sec && best.t % 86400 === 0 ? '' : '');
      rr(g, clamp(bx - 42, PADL, plotW - 84), plotH + 2, 84, 16, 4); g.fill();
      g.fillStyle = T('tagText'); g.font = '9.5px ui-monospace,Consolas,monospace';
      g.textAlign = 'left'; g.textBaseline = 'middle';
      g.fillText(label, clamp(bx - 38, PADL + 2, plotW - 80), plotH + 10);
    }
    g.strokeStyle = T('cross'); g.setLineDash([3, 3]);
    g.beginPath(); g.moveTo(PADL, cy); g.lineTo(plotW, cy); g.stroke();
    g.setLineDash([]);
    const pvx = geom.lo + (plotH - cy) / plotH * (geom.hi - geom.lo);
    g.fillStyle = T('tagBg2'); rr(g, plotW, cy - 8, AXIS_W, 16, 4); g.fill();
    g.fillStyle = T('tagText'); g.font = '800 10px ui-monospace,Consolas,monospace';
    g.textAlign = 'left'; g.textBaseline = 'middle';
    g.fillText(fmtV(pvx), plotW + 5, cy);
    setLegend(best);
  }
  function emaAt(span, upto) {
    if (!geom || !geom.bars) return 0;
    const closes = geom.bars.slice(0, upto == null ? geom.bars.length : upto + 1).map(function (b) { return b.c; });
    if (closes.length < 2) return closes[0] || 0;
    const e = ema(closes, span);
    return e[e.length - 1];
  }
  function shortBk(n) {
    n = String(n || '');
    return n.length > 10 ? n.slice(0, 9) + '…' : n;
  }
  function setLegend(bar) {
    const el = document.querySelector('[data-dk="legend"]');
    if (!el || !geom) return;
    const ev = geom.ev, name = geom.name;
    const bars = geom.bars;
    const last = bar || bars[bars.length - 1];
    const idx = bars.indexOf(last);
    const prev = idx > 0 ? bars[idx - 1] : null;
    const dPct = prev ? Math.round((last.c - prev.c) / prev.c * 1000) / 10 : null;
    const up = dPct == null || dPct >= 0;
    const fairV = ev.fair && ev.fair[name];
    el.innerHTML =
      '<b>' + esc(outLabel(ev, name)) + '</b>' +
      '<span>O <span class="' + (last.o <= last.c ? 'up' : 'down') + '">' + fmtV(last.o) + '</span>' +
      ' H <span class="up">' + fmtV(last.h) + '</span>' +
      ' L <span class="down">' + fmtV(last.l) + '</span>' +
      ' C <b class="' + (up ? 'up' : 'down') + '">' + fmtV(last.c) + '</b></span>' +
      (dPct != null ? '<span class="' + (up ? 'up' : 'down') + '">' + (up ? '▲ +' : '▼ ') + dPct + '%</span>' : '') +
      (fairV && !replay.on ? '<span class="fairv">FAIR ' + fmtV(p2v(fairV)) + (ev.fairSrc && ev.fairSrc[name] === 'market' ? ' mkt' : '') + '</span>' : '') +
      (emaOn && bars.length > 3 ? '<span style="color:' + T('emaFast') + ';font-weight:800;font-size:10px">EMA3 ' + fmtV(emaAt(3, idx)) + '</span>' +
      '<span style="color:' + T('emaSlow') + ';font-weight:800;font-size:10px">EMA8 ' + fmtV(emaAt(8, idx)) + '</span>' : '') +
      (!replay.on && geom.valmap && geom.valmap[String(last.t)] != null ? '<span style="color:#ffb020;font-weight:800;font-size:10px">VALUE +' + (geom.valmap[String(last.t)] * 100).toFixed(1) + '% over fair</span>' : '') +
    (bandOn && geom.band && geom.band.length ? (function () { const arr = geom.band; let bp = arr[arr.length - 1]; if (bar) { for (let i = 0; i < arr.length; i++) { if (arr[i].t <= bar.t) bp = arr[i]; else break; } } return '<span style="color:' + T('bandEdge') + ';font-weight:800;font-size:10px" title="best and worst bookmaker price - the book selling each extreme">BAND ' + fmtV(p2v(bp.hi)) + (bp.hiBk ? ' ' + esc(shortBk(bp.hiBk)) : '') + ' / ' + fmtV(p2v(bp.lo)) + (bp.loBk ? ' ' + esc(shortBk(bp.loBk)) : '') + '</span>'; })() : '') +
    (!replay.on && geom.closeV != null ? (function () { const dp = Math.round((last.c - geom.closeV) / geom.closeV * 1000) / 10; return '<span style="color:#7c8dff;font-weight:800;font-size:10px" title="where the market closed at kickoff vs now">CLOSE ' + fmtV(geom.closeV) + ' \u00b7 now ' + (dp >= 0 ? '+' : '') + dp + '% vs close</span>'; })() : '') +
    (bar ? '<span class="muted" style="font-size:9.5px">' + esc(shortKick(bar.t)) + '</span>' : '');
  }
  function setVbar() {
    const el = document.querySelector('[data-dk="vbar"]');
    if (!el || !geom) return;
    const ev = geom.ev, name = geom.name, bars = geom.bars;
    const a = bars[0], z = bars[bars.length - 1];
    const mv = a.o ? Math.round((z.c - a.o) / a.o * 1000) / 10 : null;
    const up = mv == null || mv >= 0;
    const bg = bestGap(ev);
    const gap = bg && bg.name === name ? bg.g : gapPct(ev.current[name], ev.fair && ev.fair[name]);
    let hi = -Infinity, lo = Infinity;
    for (const b of bars) { hi = Math.max(hi, b.h); lo = Math.min(lo, b.l); }
    const signal = gap == null ? 'no fair price on file yet — value off'
      : gap >= 8 ? 'market paying ' + gap.toFixed(1) + '% over our fair price — value zone on ' + outLabel(ev, name)
      : gap <= -8 ? 'market ' + Math.abs(gap).toFixed(1) + '% under our fair price on ' + outLabel(ev, name) + ' — the model likes the other side'
      : 'price sits on the model — no edge, stay flat';
    el.innerHTML =
      '<span><span class="lab">Last</span> <span class="big">' + fmtV(z.c) + '</span>' +
      (mv != null ? ' <span class="chg ' + (up ? 'up' : 'down') + '">' + (up ? '▲ +' : '▼ ') + mv + '%</span>' : '') + '</span>' +
      '<span><span class="lab">Range</span> <span style="color:#e8eef3;font-weight:800">' + lo.toFixed(2) + ' – ' + hi.toFixed(2) + '</span></span>' +
      gapPill(gap) +
      '<span class="dk-signal">' + esc(signal) + '</span>';
  }
  function pxToData(pt) {
    if (!geom) return null;
    const { plotW, plotH, t0, t1, lo, hi } = geom;
    const x = clamp(pt.x, PADL, plotW), y = clamp(pt.y, 0, plotH);
    return { t: t0 + (x - PADL) / (plotW - PADL) * (t1 - t0), p: v2p(lo + (plotH - y) / plotH * (hi - lo)) };
  }
  function drawSparks() {
    document.querySelectorAll('canvas[data-spark]').forEach(cv => {
      const id = cv.getAttribute('data-spark');
      const out = cv.getAttribute('data-out');
      const ev = events().find(e => String(e.id) === String(id));
      if (!ev) return;
      const pts = (ev.series || {})[out] || [];
      const { g, w, h } = fit(cv, cv.parentElement || cv);
      g.clearRect(0, 0, w, h);
      if (pts.length < 2) return;
      let lo = Infinity, hi = -Infinity;
      for (const p of pts) { lo = Math.min(lo, p.p); hi = Math.max(hi, p.p); }
      const span = Math.max(hi - lo, 0.02);
      const up = pts[pts.length - 1].p >= pts[0].p;
      g.beginPath();
      for (let i = 0; i < pts.length; i++) {
        const x = 2 + i / (pts.length - 1) * (w - 4);
        const y = 3 + (1 - (pts[i].p - lo) / span) * (h - 6);
        i ? g.lineTo(x, y) : g.moveTo(x, y);
      }
      g.strokeStyle = up ? T('up') : T('down');
      g.lineWidth = 1.4; g.stroke();
      g.lineTo(w - 2, h); g.lineTo(2, h); g.closePath();
      g.fillStyle = up ? T('fillUp') : T('fillDown');
      g.fill();
    });
  }
  function scheduleSparks() { requestAnimationFrame(drawSparks); }

  /* ---------------- mount + interaction ---------------- */
  let ro = null, rafPend = false;
  function afterMount() {
    clearInterval(countdownTimer); countdownTimer = null;
    if (view === 'chart') {
      const wrap = document.querySelector('[data-dk="wrap"]');
      if (wrap) {
        ensureOverlay();
        if (ro) { try { ro.disconnect(); } catch (e) {} }
        if (window.ResizeObserver) {
          ro = new ResizeObserver(() => {
            if (rafPend) return;
            rafPend = true;
            requestAnimationFrame(() => { rafPend = false; drawMain(); });
          });
          ro.observe(wrap);
        }
        wrap.addEventListener('mousemove', onPoint);
        wrap.addEventListener('mouseleave', onLeave);
        wrap.addEventListener('touchmove', onTouch, { passive: true });
        wrap.addEventListener('touchend', onLeave);
        wrap.addEventListener('click', onClickChart);
        wirePanZoom();
        requestAnimationFrame(drawMain);
      }
      startCountdown();
      if (drawerOn) renderDrawer();
    } else if (view === 'screener' || view === 'watch') {
      scheduleSparks();
    }
  }
  function wirePanZoom() {
    const wrap = document.querySelector('[data-dk="wrap"]');
    if (!wrap || wrap.dataset.pz) return;
    wrap.dataset.pz = '1';
    wrap.style.touchAction = 'none';
    const ptrs = new Map();
    let pan = null, pinch = null, mode = null, pax = null;
    function scheduleDraw() {
      if (rafPend) return;
      rafPend = true;
      requestAnimationFrame(function () { rafPend = false; drawMain(); });
    }
    function zoomAt(px, factor) {
      if (!geom || !vport) return;
      const w0 = vport.b - vport.a;
      const frac = clamp((px - PADL) / Math.max(geom.plotW - PADL, 1), 0, 1);
      const anchor = vport.a + frac * w0;
      const nw = clamp(w0 * factor, geom.minWin || 0.002, ZMAXW);
      let na = anchor - frac * nw, nb = na + nw;
      if (na < ZLEFT) { na = ZLEFT; nb = na + nw; }
      if (nb > ZRIGHT) { nb = ZRIGHT; na = nb - nw; }
      vport.a = clamp(na, ZLEFT, 0.985); vport.b = clamp(nb, vport.a + (geom.minWin || 0.002), ZRIGHT);
      scheduleDraw();
    }
    wrap.addEventListener('pointerdown', function (e) {
      if (!geom || !vport) return;
      const rectD = wrap.getBoundingClientRect();
      const xIn = e.clientX - rectD.left, yIn = e.clientY - rectD.top;
      mode = null; pax = null;
      if (xIn > geom.plotW) { mode = 'paxis'; pax = { y: e.clientY, s: vscale }; ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); return; }
      if (yIn > geom.plotH) { mode = 'xaxis'; pax = { x: e.clientX, w0: vport.b - vport.a, cx: (vport.a + vport.b) / 2 }; ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); return; }
      const yTopD = geom.Y(geom.dHi), yBotD = geom.Y(geom.dLo);
      if (yIn <= yBotD && Math.abs(yIn - yTopD) <= 24) {
        mode = 'vtop'; dragMoved = true;
        pax = { y: e.clientY, h0: Math.max(yBotD - yTopD, 1), ve: geom.vEffNow, wf: (vport.b - vport.a > 1 ? vport.b - vport.a : 1), loR: geom.lo, dLo: geom.dLo, dHi: geom.dHi, cPb: geom.cPb, sb: geom.spanBase };
        ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
        try { wrap.setPointerCapture(e.pointerId); } catch (err) {}
        return;
      }
      if (yIn >= yTopD && Math.abs(yIn - yBotD) <= 24) {
        mode = 'vbot'; dragMoved = true;
        pax = { y: e.clientY, h0: Math.max(yBotD - yTopD, 1), ve: geom.vEffNow, wf: (vport.b - vport.a > 1 ? vport.b - vport.a : 1), loR: geom.lo, dLo: geom.dLo, dHi: geom.dHi, cPb: geom.cPb, sb: geom.spanBase };
        ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
        try { wrap.setPointerCapture(e.pointerId); } catch (err) {}
        return;
      }
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (ptrs.size === 1) {
        pan = { x: e.clientX, y: e.clientY, voff: voff, a: vport.a, b: vport.b };
        dragMoved = false;
        wrap.style.cursor = 'grabbing';
        try { wrap.setPointerCapture(e.pointerId); } catch (err) {}
      } else if (ptrs.size === 2) {
        mode = null; pax = null;
        const ps = [], pys = [];
        ptrs.forEach(function (p) { ps.push(p.x); pys.push(p.y); });
        pinch = { d: Math.abs(ps[0] - ps[1]) || 1, a: vport.a, b: vport.b, dv: Math.abs(pys[0] - pys[1]) || 1, s: vscale };
        pan = null;
      }
    });
    wrap.addEventListener('pointermove', function (e) {
      if (!ptrs.has(e.pointerId)) return;
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (mode === 'paxis' && pax) {
        const dy = e.clientY - pax.y;
        vscale = clamp(pax.s * Math.exp(dy / 220), 0.35, 30);
        scheduleDraw(); return;
      }
      if (mode === 'xaxis' && pax && geom) {
        const dx = e.clientX - pax.x;
        const nw = clamp(pax.w0 * Math.exp(-dx / 160), geom.minWin || 0.002, ZMAXW);
        let na = pax.cx - nw / 2, nb = na + nw;
        if (na < ZLEFT) { na = ZLEFT; nb = na + nw; }
        if (nb > ZRIGHT) { nb = ZRIGHT; na = nb - nw; }
        vport.a = clamp(na, ZLEFT, 0.985); vport.b = clamp(nb, vport.a + (geom.minWin || 0.002), ZRIGHT);
        scheduleDraw(); return;
      }
      if ((mode === 'vtop' || mode === 'vbot') && pax && geom) {
        const dy = e.clientY - pax.y;
        let h1 = mode === 'vtop' ? pax.h0 - dy : pax.h0 + dy;
        h1 = Math.max(h1, 14);
        const ve1 = clamp(pax.ve * pax.h0 / h1, 0.2, 60);
        const R0 = pax.sb * pax.ve, R1 = pax.sb * ve1;
        const anchor = mode === 'vtop' ? pax.dLo : pax.dHi;
        const kNum = anchor - pax.loR;
        const loR1 = anchor - kNum * (R1 / R0);
        voff = loR1 - pax.cPb + R1 / 2;
        vscale = clamp(ve1 / pax.wf, 0.35, 30);
        scheduleDraw(); return;
      }
      if (ptrs.size === 2 && pinch && geom) {
        const ps = [], pys = [];
        ptrs.forEach(function (p) { ps.push(p.x); pys.push(p.y); });
        const d = Math.abs(ps[0] - ps[1]) || 1;
        const dv = Math.abs(pys[0] - pys[1]) || 1;
        if (dv > d * 1.15) {
          vscale = clamp(pinch.s * (pinch.dv / dv), 0.35, 30);
          scheduleDraw(); return;
        }
        const rect = wrap.getBoundingClientRect();
        const px = (ps[0] + ps[1]) / 2 - rect.left;
        const w0 = pinch.b - pinch.a;
        const frac = clamp((px - PADL) / Math.max(geom.plotW - PADL, 1), 0, 1);
        const anchor = pinch.a + frac * w0;
        const factor = clamp(pinch.d / d, 0.2, 5);
        const nw = clamp(w0 * factor, geom.minWin || 0.002, 14);
        let na = anchor - frac * nw, nb = na + nw;
        if (na < -5) { na = -5; nb = na + nw; }
        if (nb > 4) { nb = 4; na = nb - nw; }
        vport.a = clamp(na, -5, 0.985); vport.b = clamp(nb, vport.a + (geom.minWin || 0.002), 4);
        scheduleDraw();
        return;
      }
      if (pan && geom && view) {
        const dx = e.clientX - pan.x;
        const dy = e.clientY - pan.y;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragMoved = true;
        const rect = wrap.getBoundingClientRect();
        const w0 = pan.b - pan.a;
        const dNorm = -dx / Math.max(rect.width - AXIS_W, 1) * w0;
        vport.a = clamp(pan.a + dNorm, ZLEFT, 0.985);
        vport.b = vport.a + Math.max(w0, 0.02);
        const vNow = vscale * (vport && vport.b - vport.a > 1 ? vport.b - vport.a : 1);
        if (vNow > 1.001) {
          voff = pan.voff + dy / Math.max(geom.plotH, 1) * (geom.hi - geom.lo);
        }
        scheduleDraw();
      }
    });
    function endPtr(e) {
      ptrs.delete(e.pointerId);
      if (ptrs.size < 2) pinch = null;
      if (ptrs.size === 0) {
        pan = null;
        wrap.style.cursor = 'grab';
        setTimeout(function () { dragMoved = false; }, 60);
      } else if (ptrs.size === 1) {
        const p = [];
        ptrs.forEach(function (q) { p.push(q); });
        pan = { x: p[0].x, y: p[0].y, voff: voff, a: vport.a, b: vport.b };
      } else { mode = null; pax = null; }
    }
    wrap.addEventListener('pointerup', endPtr);
    wrap.addEventListener('pointercancel', endPtr);
    wrap.addEventListener('wheel', function (e) {
      if (!geom) return;
      e.preventDefault();
      const rect = wrap.getBoundingClientRect();
      zoomAt(e.clientX - rect.left, e.deltaY > 0 ? 1.12 : 1 / 1.12);
    }, { passive: false });
    wrap.addEventListener('dblclick', function () { vport = null; vscale = 1; voff = 0; scheduleDraw(); });
  }
  function posOf(e) {
    const wrap = document.querySelector('[data-dk="wrap"]');
    if (!wrap) return null;
    const r = wrap.getBoundingClientRect();
    const cx = (e.touches && e.touches.length ? e.touches[0].clientX : e.clientX) - r.left;
    const cy = (e.touches && e.touches.length ? e.touches[0].clientY : e.clientY) - r.top;
    return { x: cx, y: cy };
  }
  function onPoint(e) {
    const p = posOf(e);
    if (!p) return;
    if (cross && Math.abs(cross.x - p.x) < 1 && Math.abs(cross.y - p.y) < 1) return;
    cross = p;
    if (!rafPend) {
      rafPend = true;
      requestAnimationFrame(() => { rafPend = false; drawOverlay(); });
    }
  }
  function onTouch(e) { onPoint(e); }
  function onLeave() { if (!cross) return; cross = null; drawOverlay(); }
  function onClickChart() {
    if (dragMoved) return;
    if (tool === 'cross' || !cross || !geom || !sel) return;
    const d = pxToData(cross);
    if (!d) return;
    if (tool === 'hline') {
      const arr = drawsGet(String(sel));
      arr.push({ h: d.p });
      drawsSave(String(sel), arr);
      render();
      return;
    }
    if (!pending) { pending = d; drawMain(); return; }
    const arr = drawsGet(String(sel));
    arr.push(tool === 'zone' ? { a: pending, b: d, z: 1 } : { a: pending, b: d });
    drawsSave(String(sel), arr);
    pending = null;
    render();
  }
  function startCountdown() {
    const ev = current();
    if (!ev || !ev.kickoffTs) return;
    const tick = () => {
      const el = document.querySelector('.dk-kick .c');
      if (!el) { clearInterval(countdownTimer); return; }
      const cd = countdown(ev.kickoffTs);
      el.textContent = cd ? (cd === 'LIVE' ? 'LIVE' : cd + ' to kickoff') : 'off the desk';
    };
    tick();
    countdownTimer = setInterval(tick, 1000);
  }

  /* ---------------- share ---------------- */
  function shareChart() {
    const ev = current();
    const src = document.querySelector('[data-dk="price"]');
    if (!ev || !src || !src.width) { toast('Chart not ready yet'); return; }
    const W = 1080, H = 1400;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const g = c.getContext('2d');
    g.fillStyle = '#04070a'; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(0,229,113,.06)'; g.fillRect(0, 0, W, 8);
    g.fillStyle = '#00e571'; g.beginPath(); g.arc(64, 86, 11, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffffff'; g.font = '900 44px -apple-system,Segoe UI,Roboto,Inter,sans-serif';
    g.textAlign = 'left'; g.textBaseline = 'middle';
    g.fillText('SPORTY DESK', 92, 88);
    g.fillStyle = '#00e571'; g.font = '800 26px ui-monospace,Consolas,monospace';
    g.fillText(sym3(ev.home) + '/' + sym3(ev.away), 92, 148);
    g.fillStyle = '#9aa7b4'; g.font = '500 22px -apple-system,Segoe UI,Roboto,Inter,sans-serif';
    g.fillText(ev.home + ' vs ' + ev.away + '  ·  ' + (ev.league || ev.sport), 92, 196);
    g.fillStyle = '#cfd9e2'; g.fillText(when(ev.kickoffTs), 92, 236);
    try { g.drawImage(src, 40, 286, W - 80, 930); } catch (e) {}
    const vb = document.querySelector('[data-dk="vbar"]');
    const note = vb ? vb.textContent.replace(/\s+/g, ' ').trim() : '';
    g.fillStyle = '#c9f2dd'; g.font = '600 24px -apple-system,Segoe UI,Roboto,Inter,sans-serif';
    wrapText(g, note.slice(0, 180), 92, 1268, W - 184, 32);
    g.strokeStyle = '#1d2530'; g.beginPath(); g.moveTo(40, 1320); g.lineTo(W - 40, 1320); g.stroke();
    g.fillStyle = '#66768a'; g.font = '600 20px -apple-system,Segoe UI,Roboto,Inter,sans-serif';
    g.fillText('odafewomabelieve.github.io/sporty-demo  ·  odds movement + model fair price', 40, 1372);
    const fin = () => {
      c.toBlob(b => {
        if (!b) { toast('Could not build the image'); return; }
        const file = new File([b], 'sporty-desk-' + sym3(ev.home) + sym3(ev.away) + '.png', { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: 'Sporty Desk — ' + sym3(ev.home) + '/' + sym3(ev.away) })
            .catch(() => download());
        } else download();
        function download() {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(b);
          a.download = file.name;
          document.body.appendChild(a); a.click(); a.remove();
          toast('Image saved — share am anywhere');
        }
      }, 'image/png');
    };
    fin();
  }
  function wrapText(g, text, x, y, maxW, lh) {
    const words = String(text || '').split(' ');
    let line = '', yy = y;
    for (const wd of words) {
      const t = line ? line + ' ' + wd : wd;
      if (g.measureText(t).width > maxW && line) { g.fillText(line, x, yy); line = wd; yy += lh; }
      else line = t;
    }
    if (line) g.fillText(line, x, yy);
  }
  function toast(msg) {
    let t = document.querySelector('.dk-toast');
    if (!t) {
      t = document.createElement('div');
      t.className = 'dk-toast';
      t.style.cssText = 'position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:200;background:#0e141b;color:#c9f2dd;border:1px solid rgba(0,229,113,.5);border-radius:999px;padding:10px 18px;font-size:13px;font-weight:700;box-shadow:0 10px 40px rgba(0,0,0,.6)';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.opacity = '1';
    clearTimeout(t._h);
    t._h = setTimeout(() => { t.style.opacity = '0'; }, 2600);
  }

  /* ---------------- slip tracker ---------------- */
  let resultsCache = null, resultsAt = 0;
  function trackList() { try { return JSON.parse(localStorage.getItem('dk_tracks') || '[]'); } catch (e) { return []; } }
  function trackSave(arr) { try { localStorage.setItem('dk_tracks', JSON.stringify(arr)); } catch (e) {} }
  function normTeam(s) { return String(s || '').toLowerCase().replace(/[^a-z]/g, ''); }
  function findResult(ev) {
    if (!resultsCache || !resultsCache.matches) return null;
    const h = normTeam(ev.home), a = normTeam(ev.away);
    if (!h || !a) return null;
    return resultsCache.matches.find(function (m) {
      const mh = normTeam(m.home), ma = normTeam(m.away);
      const hok = mh.length > 3 ? (mh.indexOf(h) >= 0 || h.indexOf(mh) >= 0) : mh === h;
      const aok = ma.length > 3 ? (ma.indexOf(a) >= 0 || a.indexOf(ma) >= 0) : ma === a;
      return hok && aok && Math.abs((m.kickoff || 0) - (ev.kickoffTs || 0)) < 36 * 3600;
    }) || null;
  }
  function closingOdds(ev, out) {
    const pts = (ev.series || {})[out] || [];
    if (!pts.length) return null;
    const ko = ev.kickoffTs || 0;
    const pre = pts.filter(function (p) { return p.t <= ko; });
    const use = pre.length ? pre : pts;
    return use[use.length - 1].p;
  }
  function gradePick(tk, ev) {
    if (tk.status !== 'open' || !ev) return tk;
    const nowS = Date.now() / 1000;
    const ko = ev.kickoffTs || 0;
    if (ko && nowS > ko && tk.close == null) {
      const c = closingOdds(ev, tk.out);
      if (c != null) { tk.close = Number(c); tk.clv = Math.round((tk.odds - c) / c * 1000) / 10; }
    }
    const ft = (function () { const m = findResult(ev); return m && m.score && m.score.fullTime && m.score.fullTime.home != null ? m.score.fullTime : null; })();
    if (ft) {
      const hg = ft.home, ag = ft.away, n = String(tk.out).trim().toLowerCase();
      let win = null;
      if (n === 'home') win = hg > ag;
      else if (n === 'draw') win = hg === ag;
      else if (n === 'away') win = ag > hg;
      else if (n === 'home or draw') win = hg >= ag;
      else if (n === 'home or away') win = hg !== ag;
      else if (n === 'draw or away') win = hg <= ag;
      else if (n === 'yes') win = hg > 0 && ag > 0;
      else if (n === 'no') win = !(hg > 0 && ag > 0);
      else {
        const om = n.match(/^(over|under)\s+(\d+(?:\.\d+)?)$/);
        if (om) { const line = parseFloat(om[2]); const tot = hg + ag; win = om[1] === 'over' ? tot > line : tot < line; }
      }
      if (win !== null) tk.status = win ? 'won' : 'lost';
    }
    return tk;
  }
  function refreshResults() {
    if (resultsCache && Date.now() - resultsAt < 10 * 60 * 1000) return;
    fetch(apiBase() + '/api/results').then(r => r.json()).then(function (d) {
      resultsCache = d; resultsAt = Date.now();
      let changed = false;
      const list = trackList().map(function (tk) {
        const ev = events().find(e => String(e.id) === String(tk.evId));
        const before = tk.status + '|' + tk.close;
        gradePick(tk, ev);
        if ((tk.status + '|' + tk.close) !== before) changed = true;
        return tk;
      });
      if (changed) { trackSave(list); if (isActive()) render(); }
    }).catch(function () {});
  }
  function trackPanelHtml(ev) {
    const outNames = Object.keys(ev.current || {});
    const active = selOut && outNames.indexOf(selOut) >= 0 ? selOut : (bestGap(ev) || { name: outNames[0] }).name;
    const list = trackList();
    let changed = false;
    const rows = list.filter(function (tk) { return String(tk.evId) === String(ev.id); }).map(function (tk) {
      const before = tk.status + '|' + tk.close;
      gradePick(tk, ev);
      if ((tk.status + '|' + tk.close) !== before) changed = true;
      const flag = tk.status === 'won' ? '<span class="dk-aflag on">WON</span>'
        : tk.status === 'lost' ? '<span class="dk-aflag" style="color:#ff6b6b;border-color:rgba(255,107,107,.5)">LOST</span>'
        : '<span class="dk-aflag">open</span>';
      const clv = tk.close != null ? '<div class="small muted">close ' + price(tk.close) +
        (tk.clv != null ? ' · <b style="color:' + (tk.clv >= 0 ? 'var(--g)' : '#ff6b6b') + '">' + (tk.clv >= 0 ? '+' : '') + tk.clv + '% vs close</b>' : '') + '</div>' : '';
      return '<div class="dk-arow">' +
        '<div style="min-width:0"><div class="sym">' + esc(outLabel(ev, tk.out)) + ' @ <b>' + price(tk.odds) + '</b></div>' +
        '<div class="small muted">' + esc(shortKick(tk.created)) + '</div>' + clv + '</div>' +
        flag +
        '<button class="dk-star" data-desk-action="trackdel" data-track="' + esc(tk.id) + '" title="Remove pick">\u2715</button></div>';
    }).join('');
    if (changed) trackSave(list);
    const nWon = rows ? list.filter(function (tk) { return String(tk.evId) === String(ev.id) && tk.status === 'won'; }).length : 0;
    const nLost = list.filter(function (tk) { return String(tk.evId) === String(ev.id) && tk.status === 'lost'; }).length;
    const nOpen = list.filter(function (tk) { return String(tk.evId) === String(ev.id) && tk.status === 'open'; }).length;
    const sel = outNames.map(function (n) {
      return '<option value="' + esc(n) + '"' + (n === active ? ' selected' : '') + '>' + esc(outLabel(ev, n)) + ' ' + price(ev.current[n]) + '</option>';
    }).join('');
    return '<aside class="dk-drawer dk-apanel">' +
      '<div class="dk-drawer-head"><b>\ud83c\udfaf Slip tracker</b>' +
      '<button class="dk-iconbtn" data-desk-action="track" style="padding:4px 9px">\u2715</button></div>' +
      '<div class="dk-dbody">' +
      '<div class="small muted" style="margin:0 0 10px">Log your pick sharp — the desk go grade am against the closing odds (did you beat the market?) and the final score.</div>' +
      '<div><b style="font-size:12px">' + esc(sym3(ev.home) + '/' + sym3(ev.away)) + '</b>' +
      '<select id="dk-track-out" class="dk-ainput" style="margin-top:8px">' + sel + '</select>' +
      '<input id="dk-track-odds" class="dk-ainput" type="number" step="0.01" min="1.01" value="' + (ev.current[active] != null ? Number(ev.current[active]).toFixed(2) : '') + '" placeholder="odds you take">' +
      '<button class="dk-asave" data-desk-action="tracksave">Log pick</button></div>' +
      '<div style="margin-top:14px">' + (rows || '<div class="small muted">No pick yet — log the first one up top.</div>') + '</div>' +
      (rows ? '<div class="small muted" style="margin-top:10px">' + nWon + ' won · ' + nLost + ' lost · ' + nOpen + ' open</div>' : '') +
      '</div></aside>';
  }

  /* ---------------- replay ---------------- */
  function replayMax() {
    const ev = current(); if (!ev) return 0;
    const outs = Object.keys(ev.current || {});
    const name = selOut && outs.indexOf(selOut) >= 0 ? selOut : (bestGap(ev) || { name: outs[0] }).name;
    const sec = tf === '1H' ? 3600 : tf === '4H' ? 14400 : tf === '1D' ? 86400 : 0;
    const bars = bucketize((ev.series || {})[name] || [], sec && ctype === 'candle' ? sec : 0);
    return Math.max(bars.length - 1, 0);
  }
  function replayStop() {
    replay.playing = false;
    if (replay.timer) { clearTimeout(replay.timer); replay.timer = null; }
  }
  function replaySchedule() {
    if (replay.timer) clearTimeout(replay.timer);
    const iv = replay.speed <= 0.25 ? 2600 : replay.speed <= 0.5 ? 1300 : replay.speed >= 4 ? 140 : replay.speed >= 2 ? 325 : 650;
    replay.timer = setTimeout(replayTick, iv);
  }
  function replayTick() {
    if (!replay.on || !replay.playing) return;
    const mx = replayMax();
    if (replay.i >= mx) { replay.playing = false; replay.timer = null; updateRbar(); return; }
    replay.i += 1;
    replayRender();
    if (replay.playing) replaySchedule();
  }
  function replayRender() {
    drawMain(); drawMom(); setLegend(); setVbar(); updateRbar();
  }
  function updateRbar() {
    const s = document.querySelector('[data-desk-action="rslide"]');
    if (s) s.value = String(Math.min(replay.i, parseInt(s.max, 10) || 0));
    const lb = document.querySelector('[data-dk="rtime"]');
    if (lb && geom && geom.replayT) lb.textContent = '\u25c9 ' + shortKick(geom.replayT);
    const pb = document.querySelector('[data-desk-action="rplay"]');
    if (pb) pb.textContent = replay.playing ? '\u23f8 PAUSE' : '\u25b6 PLAY';
  }

  /* ---------------- wiring ---------------- */
  function select(id) {
    sel = String(id);
    selOut = null;
    pending = null;
    if (view !== 'chart') view = 'chart';
    saveUi();
    render();
    window.scrollTo(0, 0);
  }
  document.addEventListener('click', function (e) {
    const t = e.target.closest('[data-desk-action]');
    if (!t) return;
    const a = t.getAttribute('data-desk-action');
    const evId = t.getAttribute('data-event');
    let handled = true;
    if (a === 'dtab') { view = t.getAttribute('data-view') || 'chart'; }
    else if (a === 'picker') { pickerOn = true; }
    else if (a === 'pick') { closePicker(); select(evId); window.scrollTo(0, 0); return; }
    else if (a === 'open') { select(evId); window.scrollTo(0, 0); return; }
    else if (a === 'pickbg') { closePicker(); }
    else if (a === 'star') { watchToggle(evId || sel); }
    else if (a === 'unstar') { watchToggle(evId); }
    else if (a === 'zoom') { tf = t.getAttribute('data-zoom') || 'ALL'; }
    else if (a === 'ctype') { ctype = t.getAttribute('data-ct') || 'candle'; }
    else if (a === 'ema') { emaOn = !emaOn; }
    else if (a === 'fair') { fairOn = !fairOn; }
    else if (a === 'mom') { momOn = !momOn; }
    else if (a === 'val') { valOn = !valOn; }
    else if (a === 'band') { bandOn = !bandOn; }
    else if (a === 'prob') { probOn = !probOn; vport = null; vscale = 1; voff = 0; }
    else if (a === 'replay') {
      if (replay.on) { replayStop(); replay.on = false; }
      else { replay.on = true; replay.i = 0; replayStop(); replay.playing = true; replaySchedule(); }
    }
    else if (a === 'rplay') { if (replay.playing) replayStop(); else { replay.playing = true; replaySchedule(); } }
    else if (a === 'rstep') {
      replayStop();
      const dir = t.getAttribute('data-dir') === '-1' ? -1 : 1;
      replay.i = Math.max(0, Math.min(replayMax(), replay.i + dir));
    }
    else if (a === 'rspeed') {
      replay.speed = parseFloat(t.getAttribute('data-sp')) || 1;
      if (replay.playing) { replayStop(); replay.playing = true; replaySchedule(); }
    }
    else if (a === 'track') { trackOn = !trackOn; }
    else if (a === 'tracksave') {
      const ev = current();
      const so = document.getElementById('dk-track-out');
      const si = document.getElementById('dk-track-odds');
      const val = si ? parseFloat(si.value) : NaN;
      if (!ev || !so || !so.value || !(val > 1)) { toast('Pick the market and a valid odds first'); return; }
      const list = trackList();
      list.unshift({ id: String(ev.id) + '|' + so.value + '|' + Date.now(), evId: String(ev.id), out: so.value, odds: val, created: Date.now(), status: 'open' });
      trackSave(list);
      toast('🎯 Logged: ' + outLabel(ev, so.value) + ' @ ' + price(val));
    }
    else if (a === 'trackdel') {
      const id = t.getAttribute('data-track');
      trackSave(trackList().filter(tk => tk.id !== id));
    }
    else if (a === 'theme') { theme = theme === 'dark' ? 'light' : 'dark'; }
    else if (a === 'drawer') { drawerOn = !drawerOn; }
    else if (a === 'alert') { alertOn = !alertOn; }
    else if (a === 'alertdir') { alertDir = t.getAttribute('data-dir') || 'hi'; }
    else if (a === 'alertdel') {
      const id = t.getAttribute('data-alert');
      alertSave(alertList().filter(al => al.id !== id));
    }
    else if (a === 'alertsave') {
      const inp = document.getElementById('dk-alert-target');
      const val = inp ? parseFloat(inp.value) : NaN;
      const ev = current();
      if (!ev || !(val > 1)) { toast('Enter a valid target odds (above 1.00)'); return; }
      const outNames = Object.keys(ev.current || {});
      const active = selOut && outNames.indexOf(selOut) >= 0 ? selOut : (bestGap(ev) || { name: outNames[0] }).name;
      const list = alertList();
      list.unshift({ id: alertKey(ev.id, active, alertDir, val), evId: String(ev.id), out: active, dir: alertDir, target: val, created: Date.now(), hit: null });
      alertSave(list);
      try { if (window.Notification && Notification.permission === 'default') Notification.requestPermission(function(){}); } catch (e2) {}
      toast('🔔 Alert armed: ' + sym3(ev.home) + '/' + sym3(ev.away) + ' ' + (alertDir === 'hi' ? '≥ ' : '≤ ') + price(val));
    }
    else if (a === 'slipadd') {
      const ev = current();
      const ons = Object.keys((ev && ev.current) || {});
      const act = selOut && ons.indexOf(selOut) >= 0 ? selOut : (ev ? (bestGap(ev) || { name: ons[0] }).name : null);
      if (!ev || !act || !window.addToSlip || (ev.kickoffTs || 0) * 1000 <= Date.now()) return;
      const bpt = (geom && geom.name === act && geom.band && geom.band.length) ? geom.band[geom.band.length - 1] : null;
      const px = bpt ? bpt.hi : ev.current[act];
      const res = window.addToSlip({ eventId: String(ev.id), name: act, price: px, book: (bpt && bpt.hiBk) || (ev.books && ev.books[act]) || '', updated: bpt ? bpt.t : (ev.lastSeen || 0), match: ev.home + ' vs ' + ev.away });
      toast(res === 'added' ? '🧾 Slip: ' + outLabel(ev, act) + ' @ ' + px.toFixed(2) + ' (best price' + ((bpt && bpt.hiBk) ? ' at ' + bpt.hiBk + ')' : ')') : 'Removed from slip');
      window.scrollTo(0, 0);
    }
    else if (a === 'selout') { selOut = t.getAttribute('data-out'); }
    else if (a === 'tool') { const nt = t.getAttribute('data-tool') || 'ray'; tool = (tool === nt) ? 'cross' : nt; pending = null; }
    else if (a === 'undo') {
      const arr = drawsGet(String(sel));
      if (arr.length) { arr.pop(); drawsSave(String(sel), arr); }
      tool = 'cross';
    }
    else if (a === 'clear') { drawsSave(String(sel), []); tool = 'cross'; }
    else if (a === 'sort') { sortMode = t.getAttribute('data-sort') || 'gap'; }
    else if (a === 'share') { shareChart(); saveUi(); return; }
    else handled = false;
    if (handled) { e.preventDefault(); saveUi(); render(); }
  }, true);
  document.addEventListener('input', function (e) {
    const t = e.target.closest ? e.target.closest('[data-desk-action="rslide"]') : null;
    if (!t || !replay.on) return;
    replay.i = Math.max(0, parseInt(t.value, 10) || 0);
    replayStop();
    drawMain(); drawMom(); setLegend(); setVbar(); updateRbar();
  });
  document.addEventListener('change', function (e) {
    const t = e.target && e.target.id === 'dk-track-out' ? e.target : null;
    if (!t) return;
    const ev = current(); if (!ev || !ev.current) return;
    const inp = document.getElementById('dk-track-odds');
    if (inp && ev.current[t.value] != null) inp.value = Number(ev.current[t.value]).toFixed(2);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (replay.on) { replayStop(); replay.on = false; render(); }
      if (pickerOn) { closePicker(); }
    }
  });
  window.addEventListener('resize', function () {
    if (!isActive()) return;
    if (!rafPend) {
      rafPend = true;
      requestAnimationFrame(() => { rafPend = false; if (view === 'chart') drawMain(); else drawSparks(); });
    }
  });

  window.renderDesk = render;
  window.loadDesk = function () {
    if (sel && feed && !(feed.events || []).some(e => String(e.id) === String(sel))) sel = null;
    loadDesk(false);
    if (!feed) render();
  };
  setInterval(function () { if (isActive() && !loading) loadDesk(true); }, 120 * 1000);
  setInterval(function () { if (isActive() && !loading) checkAlerts(); }, 60 * 1000);
  setInterval(function () {
    try {
      var on = isActive();
      document.body.classList.toggle('dk-full', on);
      if (on) { var nv = document.querySelector('.nav'); if (nv) document.documentElement.style.setProperty('--dk-navh', nv.offsetHeight + 'px'); }
    } catch (e) {}
  }, 400);
})();
