/* Sporty Desk tab for Sporty Analytics.
   Runs alongside app.js without touching it: adds the Desk button, takes over
   the page when the tab is active, and renders odds movement + fair price
   from /desk.json (built by the backend from odds_history). */
'use strict';
(function () {
  const DESK_TAB = 'desk';
  let feed = null;
  let loading = false;
  let lastLoadedAt = 0;
  let sel = null;      // selected event id (detail view)
  let maOn = true;     // moving-average overlay

  function esc(s) {
    return String(s == null ? '' : s).replace(/[\u0026<>"']/g, c => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function price(o) { return o == null ? '—' : Number(o).toFixed(2); }
  function signed(g) { return g == null ? '' : (g >= 0 ? '+' : '') + g; }
  function when(ts) {
    if (!ts) return 'Time unavailable';
    const d = new Date(ts * 1000);
    return d.toLocaleString('en-NG', { weekday: 'short', day: 'numeric', month: 'short',
      hour: 'numeric', minute: '2-digit', hour12: true }) + ' WAT';
  }
  function isActive() {
    try { return window.state && window.state.tab === DESK_TAB; } catch (e) { return false; }
  }
  function pageHead() {
    try { if (typeof header === 'function') return header(); } catch (e) {}
    return '';
  }

  function loadDesk(force) {
    if (loading) return;
    if (!force && feed && !feed.error && Date.now() - lastLoadedAt < 120 * 1000) return;
    loading = true;
    var base = (typeof API_BASE === 'string') ? API_BASE : '';
    fetch(base + '/desk.json?t=' + Date.now())
      .then(r => { if (!r.ok) throw new Error('Desk feed is not ready yet.'); return r.json(); })
      .then(j => { feed = j; lastLoadedAt = Date.now(); if (isActive()) renderDesk(); })
      .catch(e => { feed = { error: (e && e.message) || 'Desk feed unavailable' }; if (isActive()) renderDesk(); })
      .finally(() => { loading = false; });
  }

  function gapPct(market, fair) {
    if (!market || !fair || market <= 0 || fair <= 0) return null;
    return Math.round((market - fair) / fair * 1000) / 10; // % the market pays ABOVE fair
  }
  function bestGap(ev) {
    let best = null;
    for (const name of Object.keys(ev.current || {})) {
      const g = gapPct(ev.current[name], ev.fair && ev.fair[name]);
      if (g != null && (best == null || g > best.g)) best = { name, g };
    }
    return best;
  }

  let chartUid = 0;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

  function injectCss() {
    if (document.getElementById('desk-v4-css')) return;
    const s = document.createElement('style');
    s.id = 'desk-v4-css';
    s.textContent =
      '.desk-hero{display:flex;align-items:center;gap:9px;margin:2px 0 14px}' +
      '.desk-hero .live-dot{width:8px;height:8px;border-radius:50%;background:#00e571;box-shadow:0 0 10px #00e571;animation:deskPulse 1.7s ease-in-out infinite;flex:none}' +
      '@keyframes deskPulse{0%,100%{opacity:1}50%{opacity:.3}}' +
      '.desk-hero b{font-size:13px;font-weight:800;letter-spacing:.16em;color:#00e571;text-shadow:0 0 14px rgba(0,229,113,.45);text-transform:uppercase}' +
      '.desk-card{position:relative;background:linear-gradient(180deg,#0c1218,#0a0e13);border:1px solid #1d2530;border-radius:20px;padding:16px 15px 12px;margin-bottom:14px;overflow:hidden;transition:border-color .2s,box-shadow .2s;cursor:default}' +
      'article.desk-card[data-desk-action="open"]{cursor:pointer}' +
      '.desk-card:hover{border-color:rgba(0,229,113,.55);box-shadow:0 0 26px rgba(0,229,113,.14)}' +
      '.desk-card.top{border-color:rgba(0,229,113,.5);box-shadow:0 0 30px rgba(0,229,113,.13)}' +
      '.desk-rank{font-size:30px;font-weight:800;color:#f0a92e;line-height:1;text-shadow:0 0 16px rgba(240,169,46,.45);min-width:34px;text-align:center;flex:none}' +
      '.desk-gap{display:inline-flex;align-items:center;gap:5px;border:1px solid rgba(0,229,113,.55);background:rgba(0,229,113,.12);color:#00e571;border-radius:999px;padding:5px 12px;font-weight:800;font-size:13px;box-shadow:0 0 16px rgba(0,229,113,.28);white-space:nowrap}' +
      '.desk-gap.hot{color:#f0a92e;border-color:rgba(240,169,46,.6);background:rgba(240,169,46,.1);box-shadow:0 0 16px rgba(240,169,46,.3)}' +
      '.desk-label{font-size:9.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#8b99a6}' +
      '.desk-chart{background:radial-gradient(900px 260px at 50% -40%,rgba(0,229,113,.08),transparent 65%),#090e14;border:1px solid #1d2530;border-radius:14px;padding:10px 6px 4px;margin-top:8px}' +
      '.desk-chip{display:inline-flex;align-items:baseline;gap:6px;background:#10161f;border:1px solid #243140;border-radius:10px;padding:6px 10px;font-size:12px;margin:0 8px 6px 0}' +
      '.desk-chip b{font-size:15px;font-weight:800;color:#fff;font-family:ui-monospace,SFMono-Regular,Consolas,monospace}' +
      '.desk-chip .fair{color:#8b99a6;font-size:10.5px;font-family:ui-monospace,Consolas,monospace}' +
      '.desk-chip .gapv{font-weight:800;font-size:11px}' +
      '.gap-up{color:#00e571}.gap-dn{color:#ff6b6b}.gap-hot{color:#f0a92e}' +
      '.desk-open{font-size:11px;color:#00e571;font-weight:800;letter-spacing:.08em;text-align:right;margin-top:4px;text-shadow:0 0 10px rgba(0,229,113,.35)}';
    document.head.appendChild(s);
  }

  const DESK_COLS = ['#00e571', '#7db8e8', '#ff6b6b'];

  function sparkline(ev) {
    const names = Object.keys(ev.series || {}).slice(0, 3);
    if (!names.length) return '';
    let all = [], t0 = Infinity, t1 = -Infinity;
    names.forEach(n => (ev.series[n] || []).forEach(pt => {
      all.push(pt.p); t0 = Math.min(t0, pt.t); t1 = Math.max(t1, pt.t);
    }));
    if (!all.length) return '';
    const lo = Math.min(...all) - 0.05, hi = Math.max(...all) + 0.05;
    const W = 150, H = 40, span = Math.max(1, t1 - t0), rng = Math.max(0.01, hi - lo);
    const uid = 'dsk' + (++chartUid);
    let paths = '', defs = '<defs>';
    names.forEach((n, i) => {
      const c = DESK_COLS[i] || '#9aa7b5';
      defs += '<linearGradient id="' + uid + i + '" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="' + c + '" stop-opacity=".33"/>' +
        '<stop offset="1" stop-color="' + c + '" stop-opacity="0"/></linearGradient>';
      const pts = (ev.series[n] || []).map(pt =>
        ((pt.t - t0) / span * (W - 4) + 2).toFixed(1) + ',' + (H - 3 - (pt.p - lo) / rng * (H - 6)).toFixed(1));
      if (pts.length) {
        paths += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="' + c + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 0 3px ' + c + ')"/>';
      }
    });
    defs += '</defs>';
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" style="flex:none">' + defs + paths + '</svg>';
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
  function gapPill(g) {
    if (g == null) return '';
    const hot = g >= 8;
    return '<span class="desk-gap' + (hot ? ' hot' : '') + '">' + (hot ? '\u26a1 ' : '') + signed(g) + '%</span>';
  }


  function normName(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
  function labelFor(ev, n) {
    const nn = normName(n);
    if (/draw/.test(nn)) return 'DRAW';
    const h = normName(ev.home), a = normName(ev.away);
    const fits = (long, short) => long && short && short.length >= 4 && (long.indexOf(short) >= 0 || short.indexOf(long) >= 0);
    if (fits(h, nn)) return 'HOME';
    if (fits(a, nn)) return 'AWAY';
    return null;
  }
  function labelsMap(ev) {
    const keys = Object.keys((ev && ev.series) || {});
    const out = {};
    keys.forEach((k, i) => {
      out[k] = labelFor(ev, k) || (keys.length === 3 ? ['HOME', 'DRAW', 'AWAY'][i] : keys.length === 2 ? (i ? 'AWAY' : 'HOME') : 'S' + (i + 1));
    });
    return out;
  }
  function shortTeam(s) {
    const skip = new Set(['&', 'FC', 'CF', 'AFC', 'CFC', 'SC', 'ACF', 'US', 'CA', 'RC', 'CD', 'UD', 'SS', 'CALCIO', 'DE']);
    const toks = String(s || '').split(/\s+/).filter(t => t && !skip.has(t.toUpperCase()));
    let out = toks.slice(0, 2).join(' ');
    if (out.length > 14) out = out.slice(0, 14).trimEnd();
    return out || s;
  }
  function matchStrip(ev) {
    const evs = (feed && feed.events) || [];
    if (!evs.length) return '';
    return '<div style="display:flex;gap:8px;overflow-x:auto;-webkit-overflow-scrolling:touch;padding:4px 2px 6px;margin-bottom:6px;scrollbar-width:none">' +
      evs.map(x => {
        const on = String(x.id) === String(ev.id);
        const bg = bestGap(x);
        const gv = bg && bg.g != null ? ' <span style="color:#f0a92e">' + (bg.g > 0 ? '+' : '') + bg.g.toFixed(1) + '%</span>' : '';
        return '<a href="#" data-desk-action="open" data-event="' + esc(x.id) + '" style="flex:none;display:inline-block;padding:8px 12px;border-radius:10px;border:1px solid ' + (on ? 'rgba(0,229,113,.8)' : '#1d2530') + ';background:' + (on ? 'rgba(0,229,113,.13)' : '#0d1218') + ';color:' + (on ? '#00e571' : '#c7d2dd') + ';text-decoration:none;font-size:11.5px;font-weight:700;white-space:nowrap;box-shadow:' + (on ? '0 0 14px rgba(0,229,113,.25)' : 'none') + '">' +
          esc(shortTeam(x.home)) + ' v ' + esc(shortTeam(x.away)) + gv + '</a>';
      }).join('') + '</div>';
  }
  function valueChips(ev) {
    const names = Object.keys(ev.current || {});
    if (!names.length) return '<span class="muted small">No market price yet</span>';
    return names.map(n => {
      const g = gapPct(ev.current[n], ev.fair && ev.fair[n]);
      const short = ({ HOME: 'Home', AWAY: 'Away', DRAW: 'Draw' })[labelsMap(ev)[n]] || n;
      const gv = g == null ? '' : '<span class="gapv ' + (g >= 8 ? 'gap-hot' : g >= 0 ? 'gap-up' : 'gap-dn') + '">' + signed(g) + '%</span>';
      const fv = ev.fair && ev.fair[n] ? '<span class="fair">fair ' + price(ev.fair[n]) + '</span>' : '';
      return '<span class="desk-chip"><span class="desk-label" style="letter-spacing:.06em">' + esc(short) + '</span><b>' + price(ev.current[n]) + '</b>' + fv + gv + '</span>';
    }).join('');
  }

  let tvZoom = '1D';
  let tvSel = null;    // outcome the main chart line follows (user pick)
  let pickerOn = false; // match picker list open (chart hidden while picking)
  let tool = 'cross';   // active drawing tool on the left rail
  let watchOnly = false;
  let views = {}; // evId -> { lo, hi } manual price scale (user zoom/pan)
  const gest = { pointers: new Map(), pan: null, pinch: null }; // drag/pinch state lives here so a re-render mid-gesture no kill am
  let deskRange = {}; // evId -> last rendered { lo, hi }, so the zoom buttons know the current scale
  if (!document.getElementById('fo-desk-fs-style')) {
    const st = document.createElement('style');
    st.id = 'fo-desk-fs-style';
    st.textContent = 'article:fullscreen{background:#0b0f14;padding:6px;overflow:auto}article.fs-fake{position:fixed;top:0;left:0;right:0;bottom:0;z-index:9999;background:#0b0f14;padding:6px;overflow:auto}';
    document.head.appendChild(st);
  }

  // ---- watchlist + drawings: saved on this device, per match ----
  function loadJson(key, fallback) {
    try { const v = JSON.parse(localStorage.getItem(key) || 'null'); return v == null ? fallback : v; } catch (err) { return fallback; }
  }
  function saveJson(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (err) {} }
  const watchGet = () => loadJson('fo:desk:watch', []);
  const watchHas = id => watchGet().indexOf(String(id)) !== -1;
  function watchToggle(id) {
    const w = watchGet(); const s = String(id); const i = w.indexOf(s);
    if (i === -1) w.push(s); else w.splice(i, 1);
    saveJson('fo:desk:watch', w);
  }
  const drawingsGet = id => loadJson('fo:desk:draw:' + id, []);
  const drawingsSave = (id, arr) => saveJson('fo:desk:draw:' + id, arr);

  // Chart height that fills the visible screen below the bars, TradingView-style.
  function chartH() {
    try {
      const vw = window.innerWidth || 390, vh = window.innerHeight || 760;
      return Math.max(430, Math.round((vh - 300) * 720 / vw));
    } catch (err) { return 430; }
  }

  // The MAIN series is the one the price axis fits tight around, TradingView-style:
  // the user's pick if they tapped a chip, else the outcome that actually moved most
  // (relative range), else the one with the biggest gap to fair.
  function mainSeries(ev) {
    const names = Object.keys(ev.series || {});
    if (tvSel && names.indexOf(tvSel) !== -1) return tvSel;
    let bestV = -1, main = null;
    names.forEach(n => {
      const pts = ev.series[n] || [];
      if (pts.length < 2) return;
      let mn = Infinity, mx = -Infinity, sum = 0;
      pts.forEach(pt => { mn = Math.min(mn, pt.p); mx = Math.max(mx, pt.p); sum += pt.p; });
      const v = (mx - mn) / Math.max(sum / pts.length, 0.01);
      if (v > bestV) { bestV = v; main = n; }
    });
    if (!main) {
      let bestG = -1;
      names.forEach(n => {
        const pts = ev.series[n] || [];
        if (!pts.length) return;
        const f = ev.fair && ev.fair[n];
        const g = f ? Math.abs(pts[pts.length - 1].p - f) / Math.max(f, 0.01) : 0;
        if (g > bestG) { bestG = g; main = n; }
      });
    }
    return main || names[0] || null;
  }
  const TV_ZOOMS = { '20M': 1200, '1H': 3600, '4H': 14400, '1D': 86400, '3D': 259200, 'ALL': 0 };
  function sym3(s) {
    const w = String(s || '').replace(/[^A-Za-z ]/g, ' ').trim().split(/\s+/);
    const a = (w[0] || '').slice(0, 3), b = w[1] ? w[1].slice(0, 3) : '';
    return ((a + (b ? '/' + b : '')) || 'SYM').toUpperCase();
  }
  function monoPath(xy) {
    // Monotone cubic (Fritsch-Carlson) smoothing: the line flows like a normal
    // chart line and never overshoots the real data points.
    const n = xy.length;
    if (n < 2) return '';
    if (n === 2) return 'M' + xy[0][0] + ' ' + xy[0][1] + 'L' + xy[1][0] + ' ' + xy[1][1];
    const dx = [], m = [], tan = [];
    for (let i = 0; i < n - 1; i++) {
      const d = Number(xy[i + 1][0]) - Number(xy[i][0]);
      dx.push(d);
      m.push(d ? (Number(xy[i + 1][1]) - Number(xy[i][1])) / d : 0);
    }
    tan.push(m[0]);
    for (let i = 1; i < n - 1; i++) {
      if (m[i - 1] * m[i] <= 0) tan.push(0);
      else {
        const w1 = 2 * dx[i] + dx[i - 1], w2 = dx[i] + 2 * dx[i - 1];
        tan.push((w1 + w2) / (w1 / m[i - 1] + w2 / m[i]));
      }
    }
    tan.push(m[n - 2]);
    let d = 'M' + xy[0][0] + ' ' + xy[0][1];
    for (let i = 0; i < n - 1; i++) {
      const x1 = Number(xy[i][0]) + dx[i] / 3, y1 = Number(xy[i][1]) + tan[i] * dx[i] / 3;
      const x2 = Number(xy[i + 1][0]) - dx[i] / 3, y2 = Number(xy[i + 1][1]) - tan[i + 1] * dx[i] / 3;
      d += 'C' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' ' + xy[i + 1][0] + ' ' + xy[i + 1][1];
    }
    return d;
  }
  function bigChart(ev, W0, H0, withMa) {
    const W = W0 || 640, H = H0 || 300, withMA = withMa !== false;
    const names = Object.keys(ev.series || {}).slice();
    if (!names.length) return '<div class="muted small">Odds history never started for this match yet.</div>';
    let tMax = -Infinity;
    names.forEach(n => (ev.series[n] || []).forEach(pt => { tMax = Math.max(tMax, pt.t); }));
    const zs = TV_ZOOMS[tvZoom] || 0;
    if (zs && isFinite(tMax)) names.forEach(n => { ev.series[n] = (ev.series[n] || []).filter(pt => pt.t >= tMax - zs); });
    let all = [], t0 = Infinity, t1 = -Infinity;
    names.forEach(n => (ev.series[n] || []).forEach(pt => { all.push(pt.p); t0 = Math.min(t0, pt.t); t1 = Math.max(t1, pt.t); }));
    if (!all.length) return '<div class="muted small">No price points inside this window yet — tap ALL.</div>';
    // Axis fits the MAIN outcome's own market movement tight, like one asset on TradingView.
    // The fair price no longer stretches the scale: when it sits close by it gets a little
    // breathing room, and when it sits far its tag clamps to the axis edge with an arrow,
    // so the real movement keeps the whole chart.
    const main = mainSeries(ev) || names[0];
    const mainPts = ev.series[main] || [];
    const mainFair = ev.fair && ev.fair[main];
    let mVals = mainPts.map(pt => pt.p);
    if (!mVals.length) mVals = all;
    let vlo = Math.min.apply(null, mVals), vhi = Math.max.apply(null, mVals);
    if (vhi - vlo < 0.004) { const mid = (vhi + vlo) / 2; vlo = mid - 0.002; vhi = mid + 0.002; }
    const vpad = Math.max(0.002, (vhi - vlo) * 0.12);
    let lo = vlo - vpad, hi = vhi + vpad;
    if (mainFair != null && mainFair < lo && lo - mainFair < (hi - lo) * 0.5) lo = mainFair - vpad;
    else if (mainFair != null && mainFair > hi && mainFair - hi < (hi - lo) * 0.5) hi = mainFair + vpad;
    const view = views[ev.id];
    if (view && isFinite(view.lo) && isFinite(view.hi) && view.hi - view.lo >= 0.002) { lo = view.lo; hi = view.hi; }
    deskRange[ev.id] = { lo: lo, hi: hi };
    const span = Math.max(1, t1 - t0), rng = Math.max(0.004, hi - lo);
    const padL = 14, padR = 72, padT = 26, padB = 28;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const drawPane = mainPts.length >= 2;
    const paneGap = 8, paneH = 58;
    const priceH = drawPane ? plotH - paneH - paneGap : plotH;
    const tset = new Set();
    names.forEach(n => (ev.series[n] || []).forEach(pt => tset.add(pt.t)));
    const single = tset.size <= 1;
    const X = t => single ? padL + plotW * 0.35 : padL + (t - t0) / span * plotW;
    const Y = p => padT + priceH - (p - lo) / rng * priceH;
    const YC = p => Math.max(padT + 3, Math.min(padT + priceH - 3, Y(p)));  // fair lines clamp to the edge, never off-chart
    const fx = v => Number(v).toFixed(1);
    const uid = 'tv' + (++chartUid);
    let defs = '<defs>';
    names.forEach((n, i) => {
      const c = DESK_COLS[i] || '#9aa7b5';
      defs += '<filter id="' + uid + 'f' + i + '" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="0" stdDeviation="2.6" flood-color="' + c + '" flood-opacity=".8"/></filter>';
    });
    defs += '<filter id="' + uid + 'fg" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="0" stdDeviation="2.2" flood-color="#ffd166" flood-opacity=".8"/></filter></defs>';
    let grid = '';
    const ticks = 12;
    const labelStep = (priceH / ticks) * 2 < 30 ? 2 : 1; // thin crowded axis labels, gridlines stay
    for (let i = 0; i <= ticks; i++) {
      const p = lo + rng * i / ticks, y = Y(p);
      grid += '<line x1="' + padL + '" x2="' + (padL + plotW) + '" y1="' + fx(y) + '" y2="' + fx(y) + '" stroke="#1a222e" stroke-width="1"/>';
      grid += '<line x1="' + (padL + plotW) + '" x2="' + (padL + plotW + 5) + '" y1="' + fx(y) + '" y2="' + fx(y) + '" stroke="#3a4654" stroke-width="1"/>';
      if (i % labelStep === 0) grid += '<text x="' + (padL + plotW + 9) + '" y="' + fx(y + 3.5) + '" fill="#aeb7c2" font-size="10.5" font-weight="700" font-family="ui-monospace,Consolas,monospace">' + p.toFixed(3) + '</text>';
    }
    let vgrid = '';
    if (!single) {
      const vt = 6;
      for (let i = 0; i <= vt; i++) {
        const t = t0 + span * i / vt, x = X(t);
        vgrid += '<line x1="' + fx(x) + '" x2="' + fx(x) + '" y1="' + padT + '" y2="' + (padT + priceH) + '" stroke="#141c26" stroke-width="1"/>';
        const d = new Date(t * 1000);
        const lbl = span > 20 * 3600 ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()] + ' ' + d.getDate() : ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
        vgrid += '<text x="' + fx(x) + '" y="' + (H - 9) + '" fill="#8b93a1" font-size="10" font-weight="700" text-anchor="middle" font-family="ui-monospace,Consolas,monospace">' + lbl + '</text>';
      }
    }
    let body = '', tags = '', maLegendDone = false, zoneDrawn = false;
    const mainFlat = mainPts.length > 1 && mainPts.every(pt => pt.p === mainPts[0].p);
    names.forEach((n, idx) => {
      const pts = ev.series[n] || [];
      if (!pts.length) return;
      const c = DESK_COLS[idx] || '#9aa7b5';
      const f = ev.fair && ev.fair[n];
      const last = pts[pts.length - 1];
      const isMain = n === main;
      if (!zoneDrawn && isMain && f && Math.abs(last.p - f) / Math.max(f, 0.01) > 0.02) {
        zoneDrawn = true;
        const hot = last.p > f;
        let y1 = Math.min(YC(f), Y(last.p)), y2 = Math.max(YC(f), Y(last.p));
        const zoneMax = priceH * 0.2;
        if (y2 - y1 > zoneMax) y2 = y1 + zoneMax;
        body += '<rect x="' + padL + '" y="' + fx(y1) + '" width="' + fx(plotW) + '" height="' + fx(Math.max(2, y2 - y1)) + '" fill="' + (hot ? 'rgba(0,229,113,.09)' : 'rgba(248,113,113,.09)') + '" stroke="' + (hot ? 'rgba(0,229,113,.45)' : 'rgba(248,113,113,.45)') + '" stroke-width="1" stroke-dasharray="5 4"/>';
        body += '<text x="' + fx(padL + plotW - 8) + '" y="' + fx(Number(y1) + 13) + '" fill="' + (hot ? '#7de3a8' : '#f8a5a5') + '" font-size="9.5" font-weight="700" text-anchor="end">' + (hot ? 'FVG' : 'NO VALUE') + '</text>';
      }
      if (isMain) {
        const xy = pts.map(pt => [fx(X(pt.t)), fx(Y(pt.p))]);
        if (xy.length > 1) {
          const d = monoPath(xy);
          const area = d + 'L' + xy[xy.length - 1][0] + ' ' + fx(padT + priceH) + 'L' + xy[0][0] + ' ' + fx(padT + priceH) + 'Z';
          body += '<path d="' + area + '" fill="' + c + '" opacity=".06"/>';
          body += '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" filter="url(#' + uid + 'f' + idx + ')"/>';
          if (pts.length <= 40) pts.forEach(pt => { body += '<circle cx="' + fx(X(pt.t)) + '" cy="' + fx(Y(pt.p)) + '" r="2.6" fill="#04121c" stroke="' + c + '" stroke-width="1.4"/>'; });
        } else {
          body += '<circle cx="' + fx(X(pts[0].t)) + '" cy="' + fx(Y(pts[0].p)) + '" r="3.2" fill="' + c + '" filter="url(#' + uid + 'f' + idx + ')"/>';
        }
      } else {
        let seg = [], segs = [];
        pts.forEach(pt => { if (pt.p >= lo && pt.p <= hi) seg.push(fx(X(pt.t)) + ',' + fx(Y(pt.p))); else if (seg.length) { segs.push(seg); seg = []; } });
        if (seg.length) segs.push(seg);
        segs.forEach(sg => { if (sg.length > 1) body += '<polyline points="' + sg.join(' ') + '" fill="none" stroke="' + c + '" stroke-width="1.1" opacity=".22"/>'; });
      }
      if (withMA && isMain && pts.length >= 3 && !mainFlat) {
        const ema = spanN => {
          const k = 2 / (spanN + 1); let e = pts[0].p; const out = [];
          pts.forEach(pt => { e = pt.p * k + e * (1 - k); out.push({ t: pt.t, p: e }); });
          return out;
        };
        const fast = ema(2), slow = ema(5);
        body += '<polyline points="' + fast.map(m => fx(X(m.t)) + ',' + fx(Y(m.p))).join(' ') + '" fill="none" stroke="#ef5350" stroke-width="1.4" opacity=".92"/>';
        body += '<polyline points="' + slow.map(m => fx(X(m.t)) + ',' + fx(Y(m.p))).join(' ') + '" fill="none" stroke="#f6c344" stroke-width="1.4" opacity=".92"/>';
        if (!maLegendDone) maLegendDone = true;
      }
      const ty = Y(last.p);
      if (isMain) {
        body += '<line x1="' + padL + '" x2="' + (padL + plotW) + '" y1="' + fx(ty) + '" y2="' + fx(ty) + '" stroke="' + c + '" stroke-width="1" stroke-dasharray="2 4" opacity=".55"/>';
        tags += '<rect x="' + (padL + plotW + 5) + '" y="' + fx(ty - 9) + '" width="' + (padR - 10) + '" height="18" rx="3" fill="' + c + '"/><text x="' + (padL + plotW + 10) + '" y="' + fx(ty + 3.5) + '" fill="#04121c" font-size="10.5" font-weight="800" font-family="ui-monospace,Consolas,monospace">' + Number(last.p).toFixed(3) + '</text>';
      }
      if (single) {
        body += '<line x1="' + padL + '" x2="' + (padL + plotW) + '" y1="' + fx(ty) + '" y2="' + fx(ty) + '" stroke="' + c + '" stroke-width="1.2" stroke-dasharray="3 4" opacity=".45"/>';
      }
    });
    const fairUsed = [];
    (Object.keys(ev.fair || {})).forEach(n => {
      const f = ev.fair[n];
      const off = f < lo || f > hi;
      let yf = YC(f);
      while (fairUsed.some(y => Math.abs(y - yf) < 17)) yf += 17;
      fairUsed.push(yf);
      if (!off) {
        body += '<line x1="' + padL + '" x2="' + (padL + plotW) + '" y1="' + fx(yf) + '" y2="' + fx(yf) + '" stroke="#ffd166" stroke-width="1.4" stroke-dasharray="7 5" opacity=".95" filter="url(#' + uid + 'fg)"/>';
      } else {
        const up = f > hi;
        body += '<path d="M' + (padL + plotW - 15) + ' ' + fx(up ? yf + 5 : yf - 5) + 'L' + (padL + plotW - 9) + ' ' + fx(yf) + 'L' + (padL + plotW - 15) + ' ' + fx(up ? yf - 5 : yf + 5) + '" fill="none" stroke="#ffd166" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity=".95"/>';
      }
      const flabel = 'F ' + Number(f).toFixed(3) + (off ? (f > hi ? ' \u25b4' : ' \u25be') : '');
      tags += '<rect x="' + (padL + plotW + 5) + '" y="' + fx(yf - 9) + '" width="' + (padR - 10) + '" height="18" rx="3" fill="#241a06" stroke="#ffd166" stroke-width="1"/><text x="' + (padL + plotW + 10) + '" y="' + fx(yf + 3.5) + '" fill="#ffd166" font-size="10" font-weight="800" font-family="ui-monospace,Consolas,monospace">' + flabel + '</text>';
    });
    if (single) {
      body += '<text x="' + (padL + plotW) + '" y="' + (H - 9) + '" fill="#6f7d8d" font-size="9.5" font-weight="700" text-anchor="end" font-family="ui-monospace,Consolas,monospace">line dey build · new point every 20 min</text>';    }
    else if (mainFlat) {
      body += '<text x="' + (padL + plotW) + '" y="' + (H - 9) + '" fill="#6f7d8d" font-size="9.5" font-weight="700" text-anchor="end" font-family="ui-monospace,Consolas,monospace">odds never move yet · new point every 15-30 min</text>';
    }
    if (drawPane) {
      const py0 = padT + priceH + paneGap;
      const deltas = [];
      for (let i = 1; i < mainPts.length; i++) deltas.push({ t: mainPts[i].t, d: mainPts[i].p - mainPts[i - 1].p });
      const maxAbs = Math.max.apply(null, [0.002].concat(deltas.map(x => Math.abs(x.d))));
      const baseY = py0 + paneH - 14;
      body += '<line x1="' + padL + '" x2="' + (padL + plotW) + '" y1="' + fx(py0 - paneGap / 2) + '" y2="' + fx(py0 - paneGap / 2) + '" stroke="#1a222e" stroke-width="1"/>';
      body += '<line x1="' + padL + '" x2="' + (padL + plotW) + '" y1="' + fx(baseY) + '" y2="' + fx(baseY) + '" stroke="#2a3542" stroke-width="1"/>';
      deltas.forEach((x, i) => {
        const cx = single ? padL + plotW * 0.5 : X(x.t);
        const pxc = single ? cx : X(i === 0 ? mainPts[0].t : deltas[i - 1].t);
        const bw = Math.max(3, Math.abs(cx - pxc) * 0.6);
        const bh = Math.max(1, Math.abs(x.d) / maxAbs * (paneH - 18));
        body += '<rect x="' + fx(cx - bw / 2) + '" y="' + fx(baseY - bh) + '" width="' + fx(bw) + '" height="' + fx(bh) + '" fill="' + (x.d < 0 ? 'rgba(0,229,113,.6)' : 'rgba(248,113,113,.6)') + '" rx="2"/>';
      });
      body += '<text x="' + (padL + 2) + '" y="' + fx(py0 + 10) + '" fill="#8b93a1" font-size="9" font-weight="800" letter-spacing=".12em" font-family="ui-monospace,Consolas,monospace">MARKET PRESSURE</text>';
      body += '<text x="' + (padL + plotW - 2) + '" y="' + fx(py0 + 10) + '" fill="#5a6472" font-size="9" font-weight="700" text-anchor="end" font-family="ui-monospace,Consolas,monospace">\u00b1' + maxAbs.toFixed(3) + '</text>';
    }
    const tvData = JSON.stringify({ W: W, H: H, padL: padL, padT: padT, plotW: plotW, plotH: plotH, priceH: priceH, lo: lo, hi: hi, t0: isFinite(t0) ? t0 : 0, t1: isFinite(t1) ? t1 : 0, single: single });
    return '<svg data-tv=\'' + tvData + '\' data-event="' + esc(ev.id) + '" viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;display:block;touch-action:' + 'none' + '">' + defs + grid + vgrid + body + tags + '</svg>';
  }

  function wireCross() {
    const NS = 'http://www.w3.org/2000/svg';
    document.querySelectorAll('svg[data-tv]').forEach(function (svg) {
      if (svg.getAttribute('data-wired')) return;
      svg.setAttribute('data-wired', '1');
      let d = null;
      try { d = JSON.parse(svg.getAttribute('data-tv')); } catch (err) { d = null; }
      if (!d) return;
      const evId = svg.getAttribute('data-event') || '';
      const priceH = d.priceH || d.plotH;
      const plotBottom = d.padT + priceH;
      const px2t = x => d.single ? 0 : d.t0 + (x - d.padL) / d.plotW * (d.t1 - d.t0);
      const px2p = y => d.lo + (plotBottom - y) / priceH * (d.hi - d.lo);
      const t2px = t => d.single ? d.padL + d.plotW * 0.5 : d.padL + (t - d.t0) / Math.max(1, d.t1 - d.t0) * d.plotW;
      const p2px = p => plotBottom - (p - d.lo) / (d.hi - d.lo) * priceH;
      const toSvg = e => {
        const r = svg.getBoundingClientRect();
        return { x: (e.clientX - r.left) / r.width * d.W, y: (e.clientY - r.top) / r.height * d.H };
      };
      const inside = pt0 => pt0.x >= d.padL - 4 && pt0.x <= d.padL + d.plotW + 4 && pt0.y >= d.padT - 4 && pt0.y <= d.padT + d.plotH + 4;
      const clampSpan = s => Math.min(Math.max(s, 0.002), 0.6);
      let rafPend = false;
      function reqRender() { if (rafPend) return; rafPend = true; requestAnimationFrame(function () { rafPend = false; renderDesk(); }); }
      function setView(lo2, hi2) { views[evId] = { lo: lo2, hi: hi2 }; reqRender(); }
      // crosshair layer
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('style', 'display:none;pointer-events:none');
      const vl = document.createElementNS(NS, 'line');
      vl.setAttribute('stroke', '#6b7480'); vl.setAttribute('stroke-dasharray', '3 3'); vl.setAttribute('stroke-width', '1');
      const hl = vl.cloneNode(false);
      const bx = document.createElementNS(NS, 'rect');
      bx.setAttribute('width', '54'); bx.setAttribute('height', '16'); bx.setAttribute('rx', '2');
      bx.setAttribute('fill', '#131722'); bx.setAttribute('stroke', '#4a5568'); bx.setAttribute('stroke-width', '1');
      const bt = document.createElementNS(NS, 'text');
      bt.setAttribute('fill', '#e8eaed'); bt.setAttribute('font-size', '10'); bt.setAttribute('font-weight', '700');
      bt.setAttribute('text-anchor', 'middle'); bt.setAttribute('font-family', 'ui-monospace,Consolas,monospace');
      [vl, hl, bx, bt].forEach(el => g.appendChild(el));
      svg.appendChild(g);
      function crossMove(e) {
        const pt0 = toSvg(e);
        if (pt0.x < d.padL || pt0.x > d.padL + d.plotW || pt0.y < d.padT || pt0.y > d.padT + d.plotH) { g.setAttribute('style', 'display:none;pointer-events:none'); return; }
        g.setAttribute('style', 'pointer-events:none');
        vl.setAttribute('x1', pt0.x); vl.setAttribute('x2', pt0.x); vl.setAttribute('y1', d.padT); vl.setAttribute('y2', d.padT + d.plotH);
        hl.setAttribute('x1', d.padL); hl.setAttribute('x2', d.padL + d.plotW); hl.setAttribute('y1', pt0.y); hl.setAttribute('y2', pt0.y);
        const p = d.lo + (plotBottom - pt0.y) / priceH * (d.hi - d.lo);
        const py = Math.min(Math.max(pt0.y, d.padT + 8), plotBottom - 8);
        bx.setAttribute('x', d.padL + d.plotW + 4); bx.setAttribute('y', py - 8);
        bt.setAttribute('x', d.padL + d.plotW + 31); bt.setAttribute('y', py + 3.5);
        bt.textContent = p.toFixed(3);
      }
      svg.addEventListener('mousemove', function (e) { if (tool === 'cross' && !gest.pan && !gest.pinch) crossMove(e); });
      svg.addEventListener('mouseleave', function () { g.setAttribute('style', 'display:none;pointer-events:none'); });
      // drawings layer: saved on this device, per match; each one is draggable and tappable
      const arr = drawingsGet(evId);
      const g2 = document.createElementNS(NS, 'g');
      svg.appendChild(g2);
      const g3 = document.createElementNS(NS, 'g');
      svg.appendChild(g3);
      function clearToolbar() { while (g3.firstChild) g3.removeChild(g3.firstChild); }
      function showToolbar(idx, x, y) {
        clearToolbar();
        const mkBtn = (bx0, fill, txt, act) => {
          const gb = document.createElementNS(NS, 'g');
          const r = document.createElementNS(NS, 'rect');
          r.setAttribute('x', bx0); r.setAttribute('y', y - 20); r.setAttribute('width', '26'); r.setAttribute('height', '18');
          r.setAttribute('rx', '3'); r.setAttribute('fill', fill); r.setAttribute('stroke', '#0b0f14'); r.setAttribute('stroke-width', '1');
          const t = document.createElementNS(NS, 'text');
          t.setAttribute('x', bx0 + 13); t.setAttribute('y', y - 7); t.setAttribute('text-anchor', 'middle');
          t.setAttribute('font-size', '11'); t.setAttribute('font-weight', '700'); t.setAttribute('fill', '#0b0f14');
          t.textContent = txt;
          gb.appendChild(r); gb.appendChild(t);
          gb.style.cursor = 'pointer';
          gb.addEventListener('pointerdown', function (e2) {
            e2.stopPropagation(); e2.preventDefault();
            if (act === 'del') { arr.splice(idx, 1); }
            else if (act === 'dup') {
              const c = JSON.parse(JSON.stringify(arr[idx]));
              const shift = (d.hi - d.lo) * 0.03;
              c.pts.forEach(pt => { pt.p += shift; if (!d.single) pt.t += (d.t1 - d.t0) * 0.02; });
              if (c.text) c.text = c.text + ' 2';
              arr.push(c);
            }
            drawingsSave(evId, arr);
            clearToolbar();
            renderDrawings();
          });
          g3.appendChild(gb);
        };
        mkBtn(x - 14, '#ff6b6b', '\u2715', 'del');
        mkBtn(x + 16, '#58a6ff', '\u29c9', 'dup');
      }
      let dragDraw = null;
      function mkShape(dr) {
        if (dr.type === 'trend' && dr.pts.length === 2) {
          const l = document.createElementNS(NS, 'line');
          l.setAttribute('x1', t2px(dr.pts[0].t)); l.setAttribute('y1', p2px(dr.pts[0].p));
          l.setAttribute('x2', t2px(dr.pts[1].t)); l.setAttribute('y2', p2px(dr.pts[1].p));
          l.setAttribute('stroke', '#58a6ff'); l.setAttribute('stroke-width', '2'); l.setAttribute('stroke-linecap', 'round');
          return l;
        }
        if (dr.type === 'ray') {
          const l = document.createElementNS(NS, 'line');
          l.setAttribute('x1', d.padL); l.setAttribute('x2', d.padL + d.plotW);
          l.setAttribute('y1', p2px(dr.pts[0].p)); l.setAttribute('y2', p2px(dr.pts[0].p));
          l.setAttribute('stroke', '#f6c344'); l.setAttribute('stroke-width', '2'); l.setAttribute('stroke-linecap', 'round');
          return l;
        }
        if (dr.type === 'free' && dr.pts.length > 1) {
          const pl = document.createElementNS(NS, 'polyline');
          pl.setAttribute('points', dr.pts.map(pt => t2px(pt.t).toFixed(1) + ',' + p2px(pt.p).toFixed(1)).join(' '));
          pl.setAttribute('fill', 'none'); pl.setAttribute('stroke', '#b48cff'); pl.setAttribute('stroke-width', '2');
          pl.setAttribute('stroke-linecap', 'round'); pl.setAttribute('stroke-linejoin', 'round');
          return pl;
        }
        if (dr.type === 'box' && dr.pts.length === 2) {
          const r2 = document.createElementNS(NS, 'rect');
          r2.setAttribute('x', Math.min(t2px(dr.pts[0].t), t2px(dr.pts[1].t)));
          r2.setAttribute('y', Math.min(p2px(dr.pts[0].p), p2px(dr.pts[1].p)));
          r2.setAttribute('width', Math.abs(t2px(dr.pts[1].t) - t2px(dr.pts[0].t)));
          r2.setAttribute('height', Math.abs(p2px(dr.pts[1].p) - p2px(dr.pts[0].p)));
          r2.setAttribute('fill', 'rgba(88,166,255,.10)'); r2.setAttribute('stroke', '#58a6ff'); r2.setAttribute('stroke-width', '1.4');
          return r2;
        }
        if (dr.type === 'text' && dr.text) {
          const tx = document.createElementNS(NS, 'text');
          tx.setAttribute('x', t2px(dr.pts[0].t) + 4); tx.setAttribute('y', p2px(dr.pts[0].p) - 4);
          tx.setAttribute('fill', '#ffd166'); tx.setAttribute('font-size', '11'); tx.setAttribute('font-weight', '700');
          tx.textContent = dr.text;
          return tx;
        }
        return null;
      }
      function mkHit(dr, shape) {
        let h = null;
        if (dr.type === 'trend' && dr.pts.length === 2) {
          h = document.createElementNS(NS, 'line');
          h.setAttribute('x1', t2px(dr.pts[0].t)); h.setAttribute('y1', p2px(dr.pts[0].p));
          h.setAttribute('x2', t2px(dr.pts[1].t)); h.setAttribute('y2', p2px(dr.pts[1].p));
          h.setAttribute('stroke', 'rgba(0,0,0,0)'); h.setAttribute('stroke-width', '14'); h.style.pointerEvents = 'stroke';
        } else if (dr.type === 'ray') {
          h = document.createElementNS(NS, 'line');
          h.setAttribute('x1', d.padL); h.setAttribute('x2', d.padL + d.plotW);
          h.setAttribute('y1', p2px(dr.pts[0].p)); h.setAttribute('y2', p2px(dr.pts[0].p));
          h.setAttribute('stroke', 'rgba(0,0,0,0)'); h.setAttribute('stroke-width', '14'); h.style.pointerEvents = 'stroke';
        } else if (dr.type === 'free' && dr.pts.length > 1) {
          h = document.createElementNS(NS, 'polyline');
          h.setAttribute('points', dr.pts.map(pt => t2px(pt.t).toFixed(1) + ',' + p2px(pt.p).toFixed(1)).join(' '));
          h.setAttribute('fill', 'none'); h.setAttribute('stroke', 'rgba(0,0,0,0)'); h.setAttribute('stroke-width', '12'); h.style.pointerEvents = 'stroke';
        } else if (dr.type === 'box' && dr.pts.length === 2) {
          h = document.createElementNS(NS, 'rect');
          h.setAttribute('x', Math.min(t2px(dr.pts[0].t), t2px(dr.pts[1].t)));
          h.setAttribute('y', Math.min(p2px(dr.pts[0].p), p2px(dr.pts[1].p)));
          h.setAttribute('width', Math.max(6, Math.abs(t2px(dr.pts[1].t) - t2px(dr.pts[0].t))));
          h.setAttribute('height', Math.max(6, Math.abs(p2px(dr.pts[1].p) - p2px(dr.pts[0].p))));
          h.setAttribute('fill', 'rgba(0,0,0,0)'); h.setAttribute('stroke', 'rgba(0,0,0,0)'); h.style.pointerEvents = 'all';
        } else if (dr.type === 'text' && dr.text) {
          h = document.createElementNS(NS, 'rect');
          const hx = t2px(dr.pts[0].t), hy = p2px(dr.pts[0].p);
          h.setAttribute('x', hx); h.setAttribute('y', hy - 16);
          h.setAttribute('width', Math.max(30, String(dr.text).length * 7 + 12)); h.setAttribute('height', '20');
          h.setAttribute('fill', 'rgba(0,0,0,0)'); h.style.pointerEvents = 'all';
        }
        return h;
      }
      function renderDrawings() {
        while (g2.firstChild) g2.removeChild(g2.firstChild);
        arr.forEach((dr, idx) => {
          const shape = mkShape(dr);
          if (!shape) return;
          const gg = document.createElementNS(NS, 'g');
          gg.style.cursor = 'move';
          gg.appendChild(shape);
          const h = mkHit(dr, shape);
          if (h) gg.appendChild(h);
          gg.addEventListener('pointerdown', function (e) {
            e.stopPropagation(); e.preventDefault();
            const pt0 = toSvg(e);
            clearToolbar();
            dragDraw = { idx: idx, x0: pt0.x, y0: pt0.y, moved: false };
          });
          g2.appendChild(gg);
        });
      }
      renderDrawings();
      let draft = null, preview = null;
      const pointers = gest.pointers;
      function mkPreview(type) {
        if (type === 'box') {
          const r2 = document.createElementNS(NS, 'rect');
          r2.setAttribute('fill', 'rgba(88,166,255,.10)'); r2.setAttribute('stroke', '#58a6ff');
          r2.setAttribute('stroke-width', '1.4'); r2.setAttribute('stroke-dasharray', '5 4');
          return r2;
        }
        const pl = document.createElementNS(NS, 'polyline');
        pl.setAttribute('fill', 'none');
        pl.setAttribute('stroke', type === 'free' ? '#b48cff' : '#58a6ff');
        pl.setAttribute('stroke-width', '2'); pl.setAttribute('stroke-linecap', 'round');
        return pl;
      }
      function updatePreview(pv, dr) {
        if (dr.type === 'box' && dr.pts.length === 2) {
          pv.setAttribute('x', Math.min(t2px(dr.pts[0].t), t2px(dr.pts[1].t)));
          pv.setAttribute('y', Math.min(p2px(dr.pts[0].p), p2px(dr.pts[1].p)));
          pv.setAttribute('width', Math.abs(t2px(dr.pts[1].t) - t2px(dr.pts[0].t)));
          pv.setAttribute('height', Math.abs(p2px(dr.pts[1].p) - p2px(dr.pts[0].p)));
        } else {
          pv.setAttribute('points', dr.pts.map(pt => t2px(pt.t).toFixed(1) + ',' + p2px(pt.p).toFixed(1)).join(' '));
        }
      }
      function commit(dr) { arr.push(dr); drawingsSave(evId, arr); renderDrawings(); }
      function makeText(pt0) {
        const holder = svg.parentNode;
        if (!holder) return;
        const r = svg.getBoundingClientRect();
        const inp = document.createElement('input');
        inp.setAttribute('placeholder', 'type note, press Enter');
        inp.style.cssText = 'position:absolute;background:#0d1218;color:#ffd166;border:1px solid #ffd166;border-radius:6px;font-size:12px;padding:3px 8px;z-index:9;max-width:70%';
        inp.style.left = (pt0.x / d.W * r.width) + 'px';
        inp.style.top = (pt0.y / d.H * r.height - 26) + 'px';
        holder.appendChild(inp);
        inp.focus();
        let done = false;
        function close2() {
          if (done) return; done = true;
          const v = inp.value.trim();
          if (v) commit({ type: 'text', pts: [{ t: px2t(pt0.x), p: px2p(pt0.y) }], text: v });
          if (inp.parentNode) inp.parentNode.removeChild(inp);
        }
        inp.addEventListener('keydown', ev2 => { if (ev2.key === 'Enter') { ev2.preventDefault(); close2(); } });
        inp.addEventListener('blur', close2);
      }
      svg.addEventListener('pointerdown', function (e) {
        const pt0 = toSvg(e);
        pointers.set(e.pointerId, pt0);
        try { svg.setPointerCapture(e.pointerId); } catch (err) {}
        if (pointers.size === 2 && tool === 'cross') {
          gest.pan = null; draft = null;
          const ps = Array.from(pointers.values());
          const dist0 = Math.max(8, Math.hypot(ps[0].x - ps[1].x, ps[0].y - ps[1].y));
          const midY = (ps[0].y + ps[1].y) / 2;
          const midP = d.lo + (plotBottom - midY) / priceH * (d.hi - d.lo);
          gest.pinch = { d0: dist0, span0: d.hi - d.lo, midP0: midP };
          e.preventDefault();
          return;
        }
        if (tool === 'cross' || tool === 'undo') {
          if (inside(pt0)) gest.pan = { y0: pt0.y, lo0: d.lo, hi0: d.hi, span0: d.hi - d.lo };
          return;
        }
        if (!inside(pt0)) return;
        if (tool === 'text') { e.preventDefault(); makeText(pt0); return; }
        if (tool === 'ray') { e.preventDefault(); commit({ type: 'ray', pts: [{ t: px2t(pt0.x), p: px2p(pt0.y) }] }); return; }
        e.preventDefault();
        draft = { type: tool, pts: [{ t: px2t(pt0.x), p: px2p(pt0.y) }] };
        preview = mkPreview(tool);
        svg.appendChild(preview);
        updatePreview(preview, draft);
      });
      svg.addEventListener('pointermove', function (e) {
        const pt0 = toSvg(e);
        if (pointers.has(e.pointerId)) { try { svg.setPointerCapture(e.pointerId); } catch (err) {} pointers.set(e.pointerId, pt0); }
        if (gest.pinch && pointers.size >= 2) {
          const ps = Array.from(pointers.values());
          const dist2 = Math.max(8, Math.hypot(ps[0].x - ps[1].x, ps[0].y - ps[1].y));
          const span2 = clampSpan(gest.pinch.span0 * gest.pinch.d0 / dist2);
          const rel = 0.5;
          const base = gest.pinch.midP0 - rel * span2;
          setView(base, base + span2);
          e.preventDefault();
          return;
        }
        if (dragDraw) {
          if (Math.abs(pt0.x - dragDraw.x0) + Math.abs(pt0.y - dragDraw.y0) > 6) dragDraw.moved = true;
          if (dragDraw.moved) {
            const dr = arr[dragDraw.idx];
            if (dr) {
              const dt = px2t(pt0.x) - px2t(dragDraw.x0);
              const dp = px2p(pt0.y) - px2p(dragDraw.y0);
              dragDraw.x0 = pt0.x; dragDraw.y0 = pt0.y;
              dr.pts.forEach(pt => { if (dr.type !== 'ray') pt.t += dt; pt.p += dp; });
              renderDrawings();
            }
          }
          e.preventDefault();
          return;
        }
        if (gest.pan) {
          const dp = (pt0.y - gest.pan.y0) / priceH * gest.pan.span0;
          setView(gest.pan.lo0 + dp, gest.pan.hi0 + dp);
          e.preventDefault();
          return;
        }
        if (tool === 'cross') crossMove(e);
        if (!draft || !preview) return;
        if (!inside(pt0)) return;
        e.preventDefault();
        const p2 = { t: px2t(pt0.x), p: px2p(pt0.y) };
        if (draft.type === 'free') draft.pts.push(p2); else draft.pts[1] = p2;
        updatePreview(preview, draft);
      });
      svg.addEventListener('pointerup', function (e) {
        pointers.delete(e.pointerId);
        if (pointers.size < 2) gest.pinch = null;
        if (dragDraw) {
          if (dragDraw.moved) drawingsSave(evId, arr);
          else { const pt0 = toSvg(e); showToolbar(dragDraw.idx, pt0.x, pt0.y); }
          dragDraw = null;
          e.preventDefault();
          return;
        }
        if (gest.pan) { gest.pan = null; return; }
        if (!draft) return;
        e.preventDefault();
        if ((draft.type === 'trend' || draft.type === 'box') && draft.pts.length === 2) commit(draft);
        else if (draft.type === 'free' && draft.pts.length > 1) commit(draft);
        if (preview && preview.parentNode) preview.parentNode.removeChild(preview);
        preview = null; draft = null;
      });
      svg.addEventListener('pointercancel', function (e) {
        pointers.delete(e.pointerId);
        if (pointers.size < 2) gest.pinch = null;
        gest.pan = null; dragDraw = null;
        if (preview && preview.parentNode) preview.parentNode.removeChild(preview);
        preview = null; draft = null;
      });
      svg.addEventListener('wheel', function (e) {
        e.preventDefault();
        const pt0 = toSvg(e);
        if (pt0.x < d.padL || pt0.x > d.padL + d.plotW) return;
        const p0 = d.lo + (plotBottom - pt0.y) / priceH * (d.hi - d.lo);
        const f = e.deltaY > 0 ? 1.12 : 1 / 1.12;
        const span2 = clampSpan((d.hi - d.lo) * f);
        const rel = (p0 - d.lo) / (d.hi - d.lo);
        const lo2 = p0 - rel * span2;
        setView(lo2, lo2 + span2);
      }, { passive: false });
    });
  }

  function tvEmas(ev) {
    const keys = Object.keys(ev.series || {});
    for (const k of keys) {
      const pts = ev.series[k] || [];
      if (pts.length >= 2) {
        const kF = 2 / 3, kS = 2 / 6;
        let eF = pts[0].p, eS = pts[0].p;
        pts.forEach(pt => { eF = pt.p * kF + eF * (1 - kF); eS = pt.p * kS + eS * (1 - kS); });
        return { f: eF, s: eS };
      }
    }
    return null;
  }

  function detail(ev) {
    const bg = bestGap(ev);
    const syms = sym3(ev.home) + '/' + sym3(ev.away);
    let pFirst = null, pLast = null;
    const skeys = Object.keys(ev.series || {});
    for (const k of skeys) {
      const pts = ev.series[k] || [];
      if (pts.length) { pFirst = pts[0].p; pLast = pts[pts.length - 1].p; break; }
    }
    const ch = (pFirst != null && pLast != null) ? pLast - pFirst : null;
    const chPct = (ch != null && pFirst) ? ch / pFirst * 100 : null;
    const chTxt = ch == null ? '' : '<span style="color:' + (ch >= 0 ? '#00e571' : '#ff6b6b') + ';font-weight:800;font-family:ui-monospace,Consolas,monospace">' + (ch >= 0 ? '+' : '') + Number(ch).toFixed(3) + ' (' + (ch >= 0 ? '+' : '') + (chPct == null ? '0.0' : chPct.toFixed(1)) + '%)</span>';
    const tfs = ['20M', '1H', '4H', '1D', '3D', 'ALL'];
    const tfBtns = z => tfs.map(t => '<button data-desk-action="zoom" data-zoom="' + t + '" style="flex:none;border:1px solid ' + (tvZoom === t ? 'rgba(0,229,113,.45)' : '#1d2530') + ';background:' + (tvZoom === t ? 'rgba(0,229,113,.14)' : 'rgba(255,255,255,.03)') + ';color:' + (tvZoom === t ? '#00e571' : '#c7d2dd') + ';font-size:11px;font-weight:700;padding:5px 8px;border-radius:7px;cursor:pointer;font-family:ui-monospace,Consolas,monospace">' + t + '</button>').join('');
    const railTools = [
      { id: 'cross', g: '\u273b', t: 'Crosshair (default)' },
      { id: 'trend', g: '\u2301', t: 'Trend line: tap two points' },
      { id: 'ray', g: '\u2500', t: 'Horizontal price line: tap one point' },
      { id: 'free', g: '\u270e', t: 'Freehand draw' },
      { id: 'box', g: '\u25c7', t: 'Rectangle zone: tap two corners' },
      { id: 'text', g: 'T', t: 'Text note: tap, type, Enter' },
      { id: 'undo', g: '\u232b', t: 'Undo last drawing' }
    ];
    const rail = railTools.map(tl => '<button data-desk-action="tool" data-tool="' + tl.id + '" title="' + tl.t + '" style="width:34px;height:34px;display:flex;align-items:center;justify-content:center;color:' + (tool === tl.id ? '#00e571' : '#8b93a1') + ';background:' + (tool === tl.id ? 'rgba(0,229,113,.14)' : 'transparent') + ';font-size:14px;border:0;border-bottom:1px solid #151c26;cursor:pointer">' + tl.g + '</button>').join('');
    const em = tvEmas(ev);
    const mainK = mainSeries(ev);
    const outChips = () => skeys.map(k => {
      const pts2 = ev.series[k] || [];
      if (!pts2.length) return '';
      const lp = pts2[pts2.length - 1].p;
      const on = k === mainK;
      let lbl = k; try { lbl = normName(k) || k; } catch (err2) {}
      return '<button data-desk-action="selout" data-out="' + esc(k) + '" style="flex:none;border:1px solid ' + (on ? 'rgba(0,229,113,.7)' : '#1d2530') + ';background:' + (on ? 'rgba(0,229,113,.12)' : '#0d1218') + ';color:' + (on ? '#00e571' : '#9aa7b5') + ';font-size:10px;font-weight:700;padding:3px 7px;border-radius:6px;cursor:pointer;white-space:nowrap;font-family:ui-monospace,Consolas,monospace">' + esc(lbl) + ' ' + Number(lp).toFixed(2) + '</button>';
    }).join('');
    const indRow = maOn
      ? '<div><span style="color:#c7d2dd;font-weight:700">EMA fast close</span> ' + (em ? '<span style="color:#ef5350;font-weight:700">' + Number(em.f).toFixed(3) + '</span> <span style="color:#f6c344;font-weight:700">' + Number(em.s).toFixed(3) + '</span>' : '') + '</div>' +
        '<div><span style="color:#b48cff;font-weight:700">VALUE ZONES (FVG)</span></div>'
      : '<div><span style="color:#787d8b">EMA overlay hidden — tap Show MA overlay</span></div>';
    return '<article class="desk-card top" style="cursor:default;margin-bottom:16px;padding:0;overflow:hidden">' +
      '<div style="background:#0b1016;border:1px solid #232d3a;border-radius:14px;margin:0 10px 10px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.35)">' +
      '<div style="display:flex;align-items:center;gap:6px;padding:8px 10px;border-bottom:1px solid #1a222e;background:linear-gradient(180deg,#0d141c,#0b1016)">' +
      '<span style="font-weight:800;font-size:15px;color:#e8eaed;font-family:ui-monospace,Consolas,monospace">' + esc(syms) + '</span>' +
      '<div style="display:flex;gap:2px;margin-left:8px;overflow-x:auto;scrollbar-width:none">' + tfBtns() + '</div>' +
      '<button data-desk-action="zoomout" data-event="' + esc(ev.id) + '" title="Shrink the odds scale" style="border:1px solid #1d2530;background:rgba(255,255,255,.03);color:#9aa7b5;font-size:13px;font-weight:800;cursor:pointer;padding:3px 9px;border-radius:7px;line-height:1.3">−</button>' +
      '<button data-desk-action="zoomin" data-event="' + esc(ev.id) + '" title="Grow the odds scale" style="border:1px solid #1d2530;background:rgba(255,255,255,.03);color:#9aa7b5;font-size:13px;font-weight:800;cursor:pointer;padding:3px 9px;border-radius:7px;line-height:1.3">+</button>' +
      '<button data-desk-action="fit" data-event="' + esc(ev.id) + '" title="Reset zoom: back to auto-fit" style="margin-left:auto;border:1px solid ' + (views[ev.id] ? 'rgba(0,229,113,.5)' : '#1d2530') + ';background:' + (views[ev.id] ? 'rgba(0,229,113,.1)' : 'rgba(255,255,255,.03)') + ';color:' + (views[ev.id] ? '#00e571' : '#9aa7b5') + ';font-size:11.5px;font-weight:800;cursor:pointer;padding:3px 9px;border-radius:7px">⧢ fit</button>' +
      '<button data-desk-action="fs" data-event="' + esc(ev.id) + '" title="Full screen chart" style="border:1px solid #1d2530;background:rgba(255,255,255,.03);color:#9aa7b5;font-size:12px;font-weight:700;cursor:pointer;padding:3px 8px;border-radius:7px">⛶</button>' +

      '</div>' +
      '<div data-desk-action="picker" style="display:flex;align-items:center;gap:8px;padding:6px 10px;border-bottom:1px solid #1a222e;flex-wrap:wrap;cursor:pointer">' +
      '<button data-desk-action="star" data-event="' + esc(ev.id) + '" title="Watchlist" style="border:0;background:transparent;color:' + (watchHas(ev.id) ? '#f0a92e' : '#4a5568') + ';font-size:16px;cursor:pointer;padding:0 2px;line-height:1">' + (watchHas(ev.id) ? '\u2605' : '\u2606') + '</button>' +
      '<span style="font-size:11.5px;color:#c7d2dd;font-weight:700">' + esc(shortTeam(ev.home) + ' / ' + shortTeam(ev.away)) + '</span>' +
      '<span style="color:#5a6472;font-size:10px">▾ switch match</span>' +
      '<span style="font-size:10px;color:#787d8b">· 1X2 odds ·</span>' +
      '<span style="font-size:10px;background:rgba(0,229,113,.12);color:#00e571;border-radius:4px;padding:2px 6px;font-weight:700">odds feed</span>' +
      '<span style="display:flex;gap:3px;margin-left:6px;overflow-x:auto;scrollbar-width:none">' + outChips() + '</span>' +
      '<span style="margin-left:auto;font-size:12px;font-weight:800;font-family:ui-monospace,Consolas,monospace">' + (pLast != null ? Number(pLast).toFixed(3) + ' ' : '') + chTxt + '</span>' +
      '</div>' +
      '<div style="padding:4px 10px 5px;border-bottom:1px solid #1a222e;font-size:10.5px;font-family:ui-monospace,Consolas,monospace;line-height:1.5">' + indRow + '</div>' +
      '<div style="display:flex;align-items:stretch">' +
      '<div style="flex:none;background:#0b1016">' + rail + '</div>' +
      '<div class="desk-chart" style="flex:1;min-width:0">' + bigChart(ev, 720, chartH()) + '</div>' +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:8px;padding:6px 10px;border-top:1px solid #1a222e;flex-wrap:wrap">' +
      '<span style="font-weight:800;font-size:11px;color:#00e571;letter-spacing:.04em">▰▰ SPORTY DESK</span>' +
      '<span style="flex:1"></span>' +
      '<span class="muted mono" style="font-size:10px">' + esc(ev.league || '') + ' · ' + esc(when(ev.kickoffTs)) + '</span>' +
      '</div>' +
      '</div>' +
      '<div style="padding:0 12px 12px">' +
      '<div style="margin:10px 0 0"><button class="btn secondary" data-desk-action="ma">' + (maOn ? 'Hide MA overlay' : 'Show MA overlay') + '</button> ' +
      '<button class="btn secondary" data-desk-action="back">All matches</button></div>' +
      '<div class="footnote" style="margin-top:8px">Solid lines = bookmaker price per outcome · dashed gold = our model fair price · thin red/yellow = EMA fast/slow · dashed box = FVG-style value zone. Timeframe chips zoom the window. Left rail tools dey work: trend line, horizontal price line, freehand, box zone, text note (tap two points; drawings dey save on your device per match; ⌫ undo). Bottom pane = market pressure: green bar = price dey fall (money dey enter that outcome), red bar = e dey drift. ☆ star any match put am for your watchlist.</div>' +
      '<div class="odds-box" style="margin-top:10px"><div class="odds-head"><span class="label gold">Market vs fair</span></div>' +
      '<div class="odds-grid" style="display:block">' + valueChips(ev) + '</div></div>' +
      '<div style="margin-top:14px;border:1px solid rgba(0,229,113,.45);border-radius:14px;padding:14px;background:rgba(0,229,113,.05)">' +
      '<div style="font-size:11px;font-weight:800;letter-spacing:.12em;color:#00e571;margin-bottom:10px">SHARE THE CHART \ud83d\udc47</div>' +
      '<button class="btn" data-desk-action="share" style="padding:11px 18px;font-weight:800;font-size:13px">Share this chart</button>' +
      '<span class="muted small" style="margin-left:10px">e go turn the chart to image you fit share anywhere</span>' +
      '</div>' +
      '</div>' +
      '</article>';
  }

  function shareChart() {
    const evs = (feed && feed.events) || [];
    const ev = evs.find(e => String(e.id) === String(sel));
    const svg = document.querySelector('.desk-chart svg[data-tv]');
    if (!ev || !svg) return;
    const xml = new XMLSerializer().serializeToString(svg);
    const svgBlob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = function () {
      const W = 1080;
      const scale = W / 720;
      const chartH = svg.viewBox.baseVal.height || 380;
      const head = 150, foot = 90;
      const cv = document.createElement('canvas');
      cv.width = W; cv.height = Math.round(chartH * scale) + head + foot;
      const cx = cv.getContext('2d');
      cx.fillStyle = '#090e14'; cx.fillRect(0, 0, cv.width, cv.height);
      cx.fillStyle = '#00e571'; cx.font = '800 34px ui-monospace,Consolas,monospace';
      cx.fillText((shortTeam(ev.home) + ' / ' + shortTeam(ev.away)).toUpperCase(), 30, 52);
      cx.fillStyle = '#9aa7b5'; cx.font = '600 24px ui-monospace,Consolas,monospace';
      cx.fillText((ev.league || '') + ' \u00b7 ' + when(ev.kickoffTs), 30, 88);
      cx.fillText('1X2 odds movement \u00b7 fair price \u00b7 market pressure', 30, 122);
      cx.drawImage(img, 30, head, Math.round(720 * scale), Math.round(chartH * scale));
      cx.fillStyle = '#00e571'; cx.font = '800 26px ui-monospace,Consolas,monospace';
      cx.fillText('SPORTY DESK \u00b7 sporty analytics', 30, cv.height - 44);
      cx.fillStyle = '#4a5568'; cx.font = '600 22px ui-monospace,Consolas,monospace';
      cx.fillText('odafewomabelieve.github.io/sporty-demo', 30, cv.height - 14);
      URL.revokeObjectURL(url);
      cv.toBlob(function (blob) {
        if (!blob) return;
        const file = new File([blob], 'sporty-desk-chart.png', { type: 'image/png' });
        const text = shortTeam(ev.home) + ' / ' + shortTeam(ev.away) + ' \u2014 Sporty Desk chart';
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: 'Sporty Desk', text: text }).catch(function () {});
        } else {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'sporty-desk-' + String(ev.id).replace(/[^a-z0-9]/gi, '').slice(0, 14) + '.png';
          document.body.appendChild(a); a.click(); a.remove();
        }
      }, 'image/png');
    };
    img.onerror = function () { URL.revokeObjectURL(url); };
    img.src = url;
  }

  function ageTxt(ev) {
    const t = ev.lastSeen || 0;
    if (!t) return '';
    const a = Math.max(0, Math.floor(Date.now() / 1000 - t));
    if (a < 7200) return 'fresh';
    if (a < 86400) return Math.round(a / 3600) + 'h old';
    return Math.round(a / 86400) + 'd old';
  }
  function listRow(ev, rank, isCur) {
    const bg = bestGap(ev);
    const age = ageTxt(ev);
    const cur = ev.current || {};
    const px = bg && cur[bg.name] != null ? cur[bg.name] : (Object.keys(cur).length ? cur[Object.keys(cur)[0]] : null);
    return '<article class="desk-card" data-desk-action="open" data-event="' + esc(ev.id) + '" role="button" tabindex="0" style="display:flex;align-items:center;gap:10px' + (isCur ? ';border:1px solid rgba(0,229,113,.6);box-shadow:0 0 12px rgba(0,229,113,.15)' : '') + '">' +
      '<span class="desk-rank" style="flex:none">' + rank + '</span>' +
      '<button data-desk-action="star" data-event="' + esc(ev.id) + '" style="flex:none;border:0;background:transparent;color:' + (watchHas(ev.id) ? '#f0a92e' : '#4a5568') + ';font-size:18px;cursor:pointer;padding:0 2px;line-height:1">' + (watchHas(ev.id) ? '\u2605' : '\u2606') + '</button>' +
      '<div style="flex:1;min-width:0"><div style="font-weight:800;font-size:14px;font-family:ui-monospace,Consolas,monospace;letter-spacing:.02em">' + esc(sym3(ev.home) + '/' + sym3(ev.away)) + '</div>' +
      '<div class="muted small" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px">' + esc(ev.home + ' / ' + ev.away) + ' · ' + esc(ev.league || ev.sport) + (age ? ' · ' + esc(age) : '') + '</div></div>' +
      '<div style="text-align:right;flex:none"><div style="font-weight:800;font-size:14px;font-family:ui-monospace,Consolas,monospace">' + (px != null ? price(px) : '—') + '</div><div style="margin-top:3px">' + gapPill(bg ? bg.g : null) + '</div></div>' +
      '</article>';
  }

  function renderDesk() {
    injectCss();
    const app = document.querySelector('#app');
    if (!app) return;
    let body;
    if (!feed) body = '<article class="card"><div class="muted small">Loading the desk…</div></article>';
    else if (feed.error) body = '<article class="card"><div class="small">Desk feed problem: ' + esc(feed.error) + '</div><div class="footnote">Refresh in a moment — the desk service dey come up.</div></article>';
    else {
      const evs = (feed.events || []).slice();
      evs.sort((a, b) => { const ga = bestGap(a), gb = bestGap(b); return (gb ? gb.g : -1) - (ga ? ga.g : -1); });
      if (!evs.length) {
        body = '<article class="card"><div class="small">No price history collected yet.</div>' +
          '<div class="footnote">History collection start when this build land — price snapshots dey enter every ~20 minutes. Matches go show here as their first snapshots land, with the movement line growing from there. Check back small small.</div></article>';
      } else if (pickerOn) {
        const cur = sel ? evs.find(e => String(e.id) === String(sel)) : null;
        const starred = evs.filter(e2 => watchHas(e2.id));
        const shown = watchOnly ? starred : evs.slice().sort((a, b) => (watchHas(b.id) ? 1 : 0) - (watchHas(a.id) ? 1 : 0));
        const chips = '<div style="display:flex;gap:6px;margin:0 0 8px;flex-wrap:wrap">' +
          '<button data-desk-action="watchOnly" data-on="0" style="border:1px solid ' + (!watchOnly ? 'rgba(0,229,113,.7)' : '#1d2530') + ';background:' + (!watchOnly ? 'rgba(0,229,113,.13)' : '#0d1218') + ';color:' + (!watchOnly ? '#00e571' : '#9aa7b5') + ';font-size:11px;font-weight:700;padding:6px 10px;border-radius:8px;cursor:pointer">All matches (' + evs.length + ')</button>' +
          '<button data-desk-action="watchOnly" data-on="1" style="border:1px solid ' + (watchOnly ? 'rgba(240,169,46,.7)' : '#1d2530') + ';background:' + (watchOnly ? 'rgba(240,169,46,.13)' : '#0d1218') + ';color:' + (watchOnly ? '#f0a92e' : '#9aa7b5') + ';font-size:11px;font-weight:700;padding:6px 10px;border-radius:8px;cursor:pointer">★ Watchlist (' + starred.length + ')</button>' +
          '</div>';
        body = '<div class="small muted" style="margin:4px 0 10px">Tap any match to load e chart full screen. <span class="gold">Ranked by value gap.</span> Star a match (☆) make e enter your watchlist — e go stay there even as next week matches enter.</div>' +
          '<button class="btn secondary" data-desk-action="closePicker" style="margin-bottom:8px">◀ Back to chart</button>' + chips +
          (shown.length ? shown.map((e, i) => listRow(e, i, cur && String(e.id) === String(sel))).join('') : '<article class="card"><div class="muted small">Watchlist still empty — tap ☆ on any match to add am.</div></article>');
      } else {
        const ev = sel ? evs.find(e => String(e.id) === String(sel)) : evs[0];
        body = ev ? detail(ev) : '<article class="card"><div class="muted small">That match don comot from the desk window.</div><button class="btn secondary" data-desk-action="back">All matches</button></article>';
      }
    }
    app.innerHTML = pageHead() +
      '<div class="desk-hero"><span class="live-dot"></span><b>Sporty Desk</b>' +
      '<span class="small muted" style="margin-left:auto">' + (feed && feed.generatedAt ? 'updated ' + esc(dateTime(new Date(feed.generatedAt).getTime() / 1000)) : '') + '</span></div>' + body;
    wireCross();
  }

  function select(evId) { sel = evId; pickerOn = false; renderDesk(); window.scrollTo(0, 0); }

  document.addEventListener('click', function (e) {
    const t = e.target.closest('[data-desk-action]');
    if (!t) return;
    const a = t.getAttribute('data-desk-action');
    if (a === 'open') { select(t.getAttribute('data-event')); e.preventDefault(); }
    else if (a === 'back') { pickerOn = true; renderDesk(); window.scrollTo(0, 0); e.preventDefault(); }
    else if (a === 'picker') { pickerOn = true; renderDesk(); window.scrollTo(0, 0); e.preventDefault(); }
    else if (a === 'closePicker') { pickerOn = false; renderDesk(); window.scrollTo(0, 0); e.preventDefault(); }
    else if (a === 'ma') { maOn = !maOn; renderDesk(); e.preventDefault(); }
    else if (a === 'zoom') { tvZoom = t.getAttribute('data-zoom') || 'ALL'; if (sel) delete views[sel]; renderDesk(); e.preventDefault(); }
    else if (a === 'selout') { tvSel = t.getAttribute('data-out') || null; renderDesk(); e.preventDefault(); }
    else if (a === 'tool') {
      tool = t.getAttribute('data-tool') || 'cross';
      if (tool === 'undo') { const arr2 = drawingsGet(sel); if (arr2.length) { arr2.pop(); drawingsSave(sel, arr2); } tool = 'cross'; }
      renderDesk(); e.preventDefault();
    }
    else if (a === 'star') { watchToggle(t.getAttribute('data-event')); renderDesk(); e.preventDefault(); }
    else if (a === 'watchOnly') { watchOnly = t.getAttribute('data-on') === '1'; renderDesk(); e.preventDefault(); }
    else if (a === 'fit') { delete views[t.getAttribute('data-event')]; renderDesk(); e.preventDefault(); }
    else if (a === 'zoomin' || a === 'zoomout') {
      const eid = t.getAttribute('data-event');
      const r = deskRange[eid] || { lo: 2.4, hi: 2.6 };
      const f = a === 'zoomin' ? 0.8 : 1.25;
      const mid = (r.lo + r.hi) / 2;
      const span2 = Math.min(Math.max((r.hi - r.lo) * f, 0.002), 0.6);
      views[eid] = { lo: mid - span2 / 2, hi: mid + span2 / 2 };
      renderDesk(); e.preventDefault();
    }
    else if (a === 'fs') {
      const eid = t.getAttribute('data-event');
      const svg0 = document.querySelector('svg[data-event="' + eid + '"]');
      const box = svg0 ? (svg0.closest('article') || svg0.parentNode) : null;
      if (box) {
        if (document.fullscreenElement || box.classList.contains('fs-fake')) {
          if (document.fullscreenElement) document.exitFullscreen();
          box.classList.remove('fs-fake');
        } else if (box.requestFullscreen) { box.requestFullscreen(); }
        else if (box.webkitRequestFullscreen) { box.webkitRequestFullscreen(); }
        else { box.classList.add('fs-fake'); }
      }
      e.preventDefault();
    }
    else if (a === 'share') { shareChart(); e.preventDefault(); }
  }, true);

  window.renderDesk = renderDesk;
  window.loadDesk = function () {
    if (sel && feed && !(feed.events || []).some(e => String(e.id) === String(sel))) sel = null;
    loadDesk(false);
    if (!feed) renderDesk();
  };
  setInterval(function () { if (isActive() && !loading) loadDesk(true); }, 120 * 1000);
})();
