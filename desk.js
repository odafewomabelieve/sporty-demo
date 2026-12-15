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

  function sparkline(ev) {
    const names = Object.keys(ev.series || {}).slice(0, 3);
    if (!names.length) return '';
    const colors = { h: '#00e571', d: '#9aa7b5', a: '#ff6b6b' };
    const cols = ['#00e571', '#9aa7b5', '#ff6b6b'];
    let all = [], t0 = Infinity, t1 = -Infinity;
    names.forEach(n => (ev.series[n] || []).forEach(pt => {
      all.push(pt.p); t0 = Math.min(t0, pt.t); t1 = Math.max(t1, pt.t);
    }));
    if (!all.length) return '';
    const lo = Math.min(...all) - 0.05, hi = Math.max(...all) + 0.05;
    const W = 120, H = 34, span = Math.max(1, t1 - t0), rng = Math.max(0.01, hi - lo);
    let paths = '';
    names.forEach((n, i) => {
      const pts = (ev.series[n] || []).map(pt =>
        ((pt.t - t0) / span * (W - 4) + 2).toFixed(1) + ',' + (H - 2 - (pt.p - lo) / rng * (H - 4)).toFixed(1)).join(' ');
      paths += '<polyline points="' + pts + '" fill="none" stroke="' + cols[i] + '" stroke-width="1.6" opacity=".9"/>';
    });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" style="flex:none">' + paths + '</svg>';
  }

  function valueChips(ev) {
    const names = Object.keys(ev.current || {});
    if (!names.length) return '<span class="muted small">No market price yet</span>';
    return names.map(n => {
      const g = gapPct(ev.current[n], ev.fair && ev.fair[n]);
      const short = n === ev.home ? 'Home' : n === ev.away ? 'Away' : 'Draw';
      const cls = g != null && g >= 8 ? 'gold' : '';
      return '<span class="mono small ' + cls + '" style="margin-right:10px">' + esc(short) + ' ' + price(ev.current[n]) +
        (g != null ? ' <span class="muted">(fair ' + price(ev.fair[n]) + ' · ' + signed(g) + '%)</span>' : '') + '</span>';
    }).join('');
  }

  function bigChart(ev, W0, H0, withMa) {
    const W = W0 || 640, H = H0 || 260, withMA = withMa !== false;
    const names = Object.keys(ev.series || {});
    if (!names.length) return '<div class="muted small">Odds history never started for this match yet.</div>';
    const cols = { 0: '#00e571', 1: '#9aa7b5', 2: '#ff6b6b' };
    let all = [], t0 = Infinity, t1 = -Infinity;
    names.forEach(n => (ev.series[n] || []).forEach(pt => {
      all.push(pt.p); t0 = Math.min(t0, pt.t); t1 = Math.max(t1, pt.t);
    }));
    (Object.keys(ev.fair || {})).forEach(n => all.push(ev.fair[n]));
    const lo = Math.min(...all) - 0.1, hi = Math.max(...all) + 0.1;
    const span = Math.max(1, t1 - t0), rng = Math.max(0.01, hi - lo);
    const padL = 45, padR = 12, padT = 16, padB = 24;
    const tset = new Set();
    names.forEach(n => (ev.series[n] || []).forEach(pt => tset.add(pt.t)));
    const single = tset.size <= 1;
    const X = t => single ? (padL + (W - padL - padR) * 0.4).toFixed(1)
      : ((t - t0) / span * (W - padL - padR) + padL).toFixed(1);
    const Y = p => (H - padB - (p - lo) / rng * (H - padB - padT)).toFixed(1);
    let grid = '', i;
    for (i = 0; i <= 3; i++) {
      const p = lo + rng * i / 3;
      grid += '<line x1="' + padL + '" x2="' + (W - padR) + '" y1="' + Y(p) + '" y2="' + Y(p) + '" stroke="#1d2733" stroke-width="1"/>' +
        '<text x="' + (padL - 5) + '" y="' + (Number(Y(p)) + 3) + '" fill="#8b98a8" font-size="10" text-anchor="end" font-family="monospace">' + p.toFixed(2) + '</text>';
    }
    let body = '';
    names.forEach((n, idx) => {
      const pts = ev.series[n] || [];
      if (!pts.length) return;
      let path = pts.map(pt => X(pt.t) + ',' + Y(pt.p)).join(' ');
      body += '<polyline points="' + path + '" fill="none" stroke="' + (cols[idx] || '#9aa7b5') + '" stroke-width="2"/>';
      const last = pts[pts.length - 1];
      body += '<circle cx="' + X(last.t) + '" cy="' + Y(last.p) + '" r="3.5" fill="' + (cols[idx] || '#9aa7b5') + '"/>';
      const short = n === ev.home ? 'Home' : n === ev.away ? 'Away' : 'Draw';
      if (Number(X(last.t)) < W - padR - 40) {
        body += '<text x="' + (Number(X(last.t)) + 7) + '" y="' + (Number(Y(last.p)) + 4) + '" fill="' + (cols[idx] || '#9aa7b5') + '" font-size="11" font-family="monospace">' + price(last.p) + '</text>';
      }
      if (withMA && pts.length >= 3) {
        const w = Math.min(4, pts.length - 1);
        const ma = pts.map((_, i) => {
          const s = pts.slice(Math.max(0, i - w), i + 1);
          return { t: pts[i].t, p: s.reduce((a, b) => a + b.p, 0) / s.length };
        });
        body += '<polyline points="' + ma.map(m => X(m.t) + ',' + Y(m.p)).join(' ') + '" fill="none" stroke="' + (cols[idx] || '#9aa7b5') + '" stroke-width="1.2" stroke-dasharray="4 4" opacity=".55"/>';
      }
    });
    (Object.keys(ev.fair || {})).forEach(n => {
      const f = ev.fair[n];
      if (f < lo || f > hi) return;
      body += '<line x1="' + padL + '" x2="' + (W - padR) + '" y1="' + Y(f) + '" y2="' + Y(f) + '" stroke="#ffd166" stroke-width="1.3" stroke-dasharray="6 4" opacity=".9"/>';
      const short = n === ev.home ? 'Fair · Home' : n === ev.away ? 'Fair · Away' : 'Fair · Draw';
      body += '<text x="' + (W - padR) + '" y="' + (Number(Y(f)) - 4) + '" fill="#ffd166" font-size="10" text-anchor="end" font-family="monospace">' + esc(short) + ' ' + price(f) + '</text>';
    });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto;display:block">' + grid + body + '</svg>';
  }

  function detail(ev) {
    const bg = bestGap(ev);
    return '<article class="card" style="margin-bottom:16px">' +
      '<div class="card-top small"><span class="badge mono">' + esc(ev.league) + '</span>' +
      '<span class="muted mono">' + esc(when(ev.kickoffTs)) + '</span></div>' +
      '<div class="teams"><div class="team">' + esc(ev.home) + '</div><span class="vs">VS</span>' +
      '<div class="team">' + esc(ev.away) + '</div></div>' +
      '<div style="margin:8px 0 2px"><button class="btn secondary" data-desk-action="ma">' + (maOn ? 'Hide MA overlay' : 'Show MA overlay') + '</button> ' +
      '<button class="btn secondary" data-desk-action="back">All matches</button></div>' +
      '<div style="margin-top:10px">' + bigChart(ev) + '</div>' +
      '<div class="footnote" style="margin-top:8px">Solid line = bookmaker price · dashed gold line = our model fair price. ' +
      'Dashed thin line = moving average. The moment market price dey sit ABOVE fair price, na value signal.</div>' +
      '<div class="odds-box" style="margin-top:12px"><div class="odds-head"><span class="label gold">Market vs fair</span></div>' +
      '<div class="odds-grid" style="display:block">' + valueChips(ev) + '</div></div>' +
      (bg ? '<div class="footnote">Best gap right now: <span class="gold">' + esc(bg.name === ev.home ? 'Home' : bg.name === ev.away ? 'Away' : 'Draw') + ' ' + signed(bg.g) + '%</span> above fair price.</div>' : '') +
      '</article>';
  }

  function ageTxt(ev) {
    const t = ev.lastSeen || 0;
    if (!t) return '';
    const a = Math.max(0, Math.floor(Date.now() / 1000 - t));
    if (a < 7200) return 'fresh';
    if (a < 86400) return Math.round(a / 3600) + 'h old';
    return Math.round(a / 86400) + 'd old';
  }
  function listRow(ev, rank) {
    const bg = bestGap(ev);
    const age = ageTxt(ev);
    return '<article class="card" style="margin-bottom:12px;cursor:pointer" data-desk-action="open" data-event="' + esc(ev.id) + '" role="button" tabindex="0">' +
      '<div class="card-top small"><span class="badge mono">' + esc(ev.league || ev.sport) + '</span>' +
      '<span class="muted mono">' + esc(when(ev.kickoffTs)) + (age ? ' \u00b7 prices ' + esc(age) : '') + '</span></div>' +
      '<div class="small" style="margin-top:8px"><b>' + esc(ev.home) + '</b> vs <b>' + esc(ev.away) + '</b>' +
      (bg ? '<span class="mono gold" style="float:right">' + signed(bg.g) + '%</span>' : '') + '</div>' +
      '<div style="margin-top:6px">' + bigChart(ev, 640, 120, false) + '</div>' +
      '<div style="margin-top:6px">' + valueChips(ev) + '</div>' +
      '<div class="muted small" style="text-align:right;margin-top:2px">full chart \u25b8</div>' +
      '</article>';
  }

  function renderDesk() {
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
      } else if (sel) {
        const ev = evs.find(e => String(e.id) === String(sel));
        body = ev ? detail(ev) : '<article class="card"><div class="muted small">That match don comot from the desk window.</div><button class="btn secondary" data-desk-action="back">All matches</button></article>';
      } else {
        body = '<div class="small muted" style="margin:4px 0 10px">Ranked by value gap: how far the market price dey above our model fair price. <span class="gold">green = bookmaker price</span> · <span style="color:#ffd166">gold dash = our fair price</span>. Tap a match for the full chart.</div>' + evs.map(listRow).join('');
      }
    }
    app.innerHTML = pageHead() +
      '<div class="small mono muted" style="margin:2px 0 12px">SPORTY DESK · odds movement + fair price' + (feed && feed.generatedAt ? ' · updated ' + esc(dateTime(new Date(feed.generatedAt).getTime() / 1000)) : '') + '</div>' + body;
  }

  function select(evId) { sel = evId; renderDesk(); window.scrollTo(0, 0); }

  document.addEventListener('click', function (e) {
    const t = e.target.closest('[data-desk-action]');
    if (!t) return;
    const a = t.getAttribute('data-desk-action');
    if (a === 'open') { select(t.getAttribute('data-event')); e.preventDefault(); }
    else if (a === 'back') { sel = null; renderDesk(); window.scrollTo(0, 0); e.preventDefault(); }
    else if (a === 'ma') { maOn = !maOn; renderDesk(); e.preventDefault(); }
  }, true);

  window.renderDesk = renderDesk;
  window.loadDesk = function () {
    if (sel && feed && !(feed.events || []).some(e => String(e.id) === String(sel))) sel = null;
    loadDesk(false);
    if (!feed) renderDesk();
  };
  setInterval(function () { if (isActive() && !loading) loadDesk(true); }, 120 * 1000);
})();
