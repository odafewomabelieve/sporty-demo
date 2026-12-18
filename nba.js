/* NBA tab for Sporty Analytics.
   Runs alongside app.js without touching it: it injects the NBA button into
   the nav, takes over the page when that tab is active, and renders the NBA
   board from /nba.json (written by the backend's NBA workers). */
'use strict';
(function () {
  const NBA_TAB = 'nba';
  let feed = null;
  let loading = false;
  let lastLoadedAt = 0;
  let leagueFilter = 'all';
  let dayFilter = 'all';
  try { leagueFilter = localStorage.getItem('basket_league') || 'all'; } catch (e) {}
  try { dayFilter = localStorage.getItem('basket_day') || 'all'; } catch (e) {}
  function lagosDay(ts) {
    return new Date(ts * 1000).toLocaleDateString('en-CA', { timeZone: 'Africa/Lagos' });
  }
  function lagosWeekday(ts) {
    // getUTCDay on the Lagos date at midday: Sun 0, Sat 6, no browser-zone drift.
    return new Date(lagosDay(ts) + 'T12:00:00Z').getUTCDay();
  }
  function dayMatch(ts) {
    if (dayFilter === 'all') return true;
    if (dayFilter === 'weekend') {
      const wd = lagosWeekday(ts);
      return wd === 0 || wd === 6;
    }
    const today = lagosDay(Date.now() / 1000);
    const t = new Date(Date.now() + (dayFilter === 'tomorrow' ? 86400000 : 0));
    const target = t.toLocaleDateString('en-CA', { timeZone: 'Africa/Lagos' });
    return lagosDay(ts) === (dayFilter === 'tomorrow' ? target : today);
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function pct(p) { return p == null ? '—' : (p * 100).toFixed(1) + '%'; }
  function price(o) { return o == null ? '—' : (Number.isInteger(o) ? o.toFixed(2) : o.toFixed(2)); }
  function when(ts) {
    if (!ts) return 'Time unavailable';
    const d = new Date(ts * 1000);
    return d.toLocaleString('en-NG', { weekday: 'short', day: 'numeric', month: 'short',
      hour: 'numeric', minute: '2-digit', hour12: true }) + ' WAT';
  }
  function koNum(g) {
    const v = Number(g && g.commence_time);
    return Number.isFinite(v) ? v : null;
  }
  function famLabel(f) {
    return { ML: 'Moneyline', SPREAD: 'Handicap', TOTALS: 'Total points' }[f] || f;
  }

  function loadNba(force) {
    if (loading) return Promise.resolve();
    if (!force && feed && Date.now() - lastLoadedAt < 60 * 1000) return Promise.resolve();
    loading = true;
    var base = (typeof API_BASE === 'string') ? API_BASE : '';
    return fetch(base + '/nba.json?t=' + Date.now())
      .then(r => { if (!r.ok) throw new Error('Basketball feed not ready'); return r.json(); })
      .then(j => { feed = j; lastLoadedAt = Date.now(); if (isActive()) renderNba(); })
      .catch(e => { feed = { error: e.message || 'NBA feed unavailable' }; if (isActive()) renderNba(); })
      .finally(() => { loading = false; });
  }
  function isActive() {
    try { return window.state && window.state.tab === NBA_TAB; } catch (e) { return false; }
  }

  function pickRow(p, g) {
    if (!p) return '';
    const outcome = p.outcome === 'win' ? '<span class="small" style="color:#38d996">won</span>'
      : p.outcome === 'loss' ? '<span class="small" style="color:#ff8a8a">lost</span>'
      : p.outcome === 'push' ? '<span class="small muted">push</span>' : '';
    const label = famLabel(p.family) + ' · ' + p.selection;
    const canPick = g && g.commence_time && g.commence_time * 1000 > Date.now();
    const priced = Number(p.price) > 0;
    const onSlip = canPick && window.slipHas && window.slipHas(g.id, label);
    return `<div class="prediction-row">
      <div class="prediction-name"><strong>${esc(famLabel(p.family))} · ${esc(p.selection)}</strong>
      <span class="gold">${pct(p.probability)}${p.price ? ' · ' + price(p.price) : ''}</span></div>
      ${outcome ? `<div>${outcome}</div>` : ''}
      <div class="footnote">${esc(p.reason || '')}</div>
      ${canPick ? `<div style="margin-top:8px"><button class="btn secondary" style="padding:8px 14px" data-nba-slip="${esc(g.id)}" data-nba-name="${esc(label)}" data-nba-price="${Number(p.price) || 0}" data-nba-book="${esc(p.bookmaker || '')}" data-nba-match="${esc(g.home_team + ' vs ' + g.away_team)}">${onSlip ? '✓ On slip' : 'Add to slip'}</button></div>` : ''}</div>`;
  }


  function gameCard(g) {
    const ko = g.commence_time;
    const started = ko && ko * 1000 <= Date.now();
    const picks = (g.best_five || []).map(p => pickRow(p, g)).join('') ||
      '<div class="footnote">No eligible pick yet: prices or the model snapshot are still coming in. '
      + 'Nothing is invented to fill the card.</div>';
    return `<article class="card" data-nba-card="${esc(g.id)}">
      <div class="card-top small"><span class="badge mono">${esc(g.league || 'Basketball')}</span>
      <span class="muted mono">${esc(when(ko))}</span></div>
      <div class="teams"><div class="team">${esc(g.home_team)}</div>
      <span class="vs">${started ? 'LIVE/FINAL' : 'VS'}</span>
      <div class="team">${esc(g.away_team)}</div></div>
      <div class="experimental-label">FORECASTS · NOT BETTING PICKS</div>
      ${picks}
      <div class="footnote">${esc(g.model_note || '')}</div>
      <button class="btn secondary" style="margin-top:10px" data-nba-share="${esc(g.id)}">Share image</button>
      </article>`;
  }

  function resultsRows() {
    const rows = (feed.results || []);
    if (!rows.length) return '<div class="footnote">No settled NBA games graded yet. Results land here '
      + 'after each game finishes; nothing stays pending.</div>';
    return rows.map(r => `<div class="season-team"><b>${esc(r.league ? r.league + ' · ' : '')}${esc(r.home)} ${r.home_pts} — ${r.away_pts} ${esc(r.away)}</b>
      <span class="small muted"> · ${esc(r.date)}</span><br>
      ${(r.picks || []).map(p => `<span class="small ${p.outcome === 'win' ? 'gold' : 'muted'}">${esc(famLabel(p.family))}: ${esc(p.selection)} → ${esc(p.outcome || 'graded')}</span>`).join(' · ') || '<span class="small muted">no saved picks</span>'}
      </div>`).join('');
  }

  function dayChips() {
    if (!feed || feed.error) return '';
    const chip = (id, label) => `<button class="chip ${dayFilter === id ? 'active' : ''}" data-day="${esc(id)}">${esc(label)}</button>`;
    return `<div class="chips">${['all', 'today', 'tomorrow', 'weekend'].map(d => chip(d, d === 'all' ? 'All dates' : d[0].toUpperCase() + d.slice(1))).join('')}</div>`;
  }
  function leagueChips() {
    if (!feed || feed.error) return '';
    const names = (feed.leagues || []).slice();
    (feed.games || []).forEach(g => { if (g.league && names.indexOf(g.league) === -1) names.push(g.league); });
    if (!names.length) return '';
    const chip = (id, label) => `<button class="chip ${leagueFilter === id ? 'active' : ''}" data-league="${esc(id)}">${esc(label)}</button>`;
    return `<div class="chips">${chip('all', 'All leagues')}${names.map(n => chip(n, n)).join('')}</div>`;
  }

  function nbaBoard() {
    const all = feed && !feed.error ? (feed.games || []) : [];
    const games = all.filter(g => (leagueFilter === 'all' || (g.league || 'NBA') === leagueFilter)
      && (koNum(g) == null || dayMatch(koNum(g))));
    const head = `<div class="section"><div><h1>Basket <span class="green">Board</span></h1>
      <p class="small muted">Basketball across NBA, EuroLeague, NCAAB and NBL: best five options per game,
      graded when the final buzzer sounds.</p></div>
      <span class="small mono muted">${games.length}${leagueFilter === 'all' ? '' : ' of ' + all.length} games</span></div>`
      + dayChips() + leagueChips();
    if (!feed) {
      return head + '<div class="card notice">Loading the NBA feed…</div>';
    }
    if (feed.error) {
      return head + `<div class="card notice"><strong>Basketball feed unavailable</strong><p class="small muted">${esc(feed.error)}. The collector writes it automatically; check back shortly.</p></div>`;
    }
    const updated = feed.updated_at ? new Date(feed.updated_at * 1000)
      .toLocaleString('en-NG', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true }) : null;
    return head
      + `<div class="banner"><strong>Basketball forecasts</strong> · ${esc(feed.odds && feed.odds.credits_note || '')}
         <br><span class="small">Feed updated: ${esc(updated || '—')} · ${games.length} game(s) inside the 48-hour window; games leave the feed 2.5 hours after tip-off, same rule as football.</span></div>`
      + (games.length ? `<div class="grid">${games.map(gameCard).join('')}</div>`
        : '<div class="card notice">No basketball games in the window right now. The collector fetches the next slate automatically.</div>')
      + `<div class="section"><div><h2 class="small">Settled <span class="green">results</span></h2></div></div>
         <div class="card">${resultsRows()}</div>
         <div class="footer">${esc(feed.model_note || '')}</div>`;
  }

  function renderNba(force) {
    const app = document.querySelector('#app');
    if (!app || !isActive()) return;
    if (!force && app.dataset.nbaView === '1' && app.querySelector('[data-nba-card], [data-nba-empty]')) return;
    app.dataset.nbaView = '1';
    window.scrollTo(0, 0);
    const html = nbaBoard();
    if (!html.includes('data-nba-card')) html.replace('<div class="card notice">', '<div class="card notice" data-nba-empty="1">');
    app.innerHTML = html + (window.shareModal ? window.shareModal() : '');
  }

  // nav: keep the NBA button right after Board, re-injecting whenever app.js re-renders the nav
  function ensureNavButton() {
    const nav = document.querySelector('#nav');
    if (!nav) return;
    if (nav.querySelector('[data-value="' + NBA_TAB + '"]')) return;
    const boardBtn = nav.querySelector('[data-value="board"]');
    const btn = document.createElement('button');
    btn.className = isActive() ? 'active' : '';
    btn.setAttribute('data-action', 'tab');
    btn.setAttribute('data-value', NBA_TAB);
    if (isActive()) btn.setAttribute('aria-current', 'page');
    btn.textContent = 'Basket';
    if (boardBtn && boardBtn.nextSibling) nav.insertBefore(btn, boardBtn.nextSibling);
    else nav.appendChild(btn);
  }

  // app takeover: when app.js re-renders the page while the NBA tab is open, reclaim it
  new MutationObserver(() => {
    ensureNavButton();
    if (isActive()) {
      const app = document.querySelector('#app');
      if (app && app.dataset.nbaView !== '1') renderNba();
    } else {
      const app = document.querySelector('#app');
      if (app) app.dataset.nbaView = '';
    }
  }).observe(document.documentElement, { childList: true, subtree: true });

  // clicks: app.js's own delegation handles data-action="tab"; we load the feed then take over
  document.addEventListener('click', (ev) => {
    const dayEl = ev.target.closest('[data-day]');
    if (dayEl) {
      dayFilter = dayEl.getAttribute('data-day');
      try { localStorage.setItem('basket_day', dayFilter); } catch (e) {}
      if (isActive()) renderNba(true);
      return;
    }
    const chipEl = ev.target.closest('[data-league]');
    if (chipEl) {
      leagueFilter = chipEl.getAttribute('data-league');
      try { localStorage.setItem('basket_league', leagueFilter); } catch (e) {}
      if (isActive()) renderNba(true);
      return;
    }
    const btn = ev.target.closest('[data-action="tab"][data-value="' + NBA_TAB + '"]');
    if (btn) { loadNba(); setTimeout(() => { if (isActive()) renderNba(); }, 0); return; }
    const share = ev.target.closest('[data-nba-share]');
    if (share) { shareNbaGame(share.getAttribute('data-nba-share')); return; }
    const slipBtn = ev.target.closest('[data-nba-slip]');
    if (slipBtn && window.addToSlip) {
      const game = ((feed && feed.games) || []).find(x => String(x.id) === String(slipBtn.getAttribute('data-nba-slip')));
      if (game && game.commence_time && game.commence_time * 1000 > Date.now()) {
        window.addToSlip({ eventId: String(game.id), name: slipBtn.getAttribute('data-nba-name'), price: Number(slipBtn.getAttribute('data-nba-price')) || 0, book: slipBtn.getAttribute('data-nba-book') || '', updated: Math.floor(Date.now() / 1000), match: slipBtn.getAttribute('data-nba-match') || '', kickoffSec: game.commence_time });
      }
      return;
    }
  });

  function shareNbaGame(id) {
    const g = (feed.games || []).find(x => x.id === id);
    if (!g || !g.best_five || !g.best_five.length) return;
    const c = document.createElement('canvas');
    c.width = 1080; c.height = 1080;
    const x = c.getContext('2d');
    x.fillStyle = '#101828'; x.fillRect(0, 0, 1080, 1080);
    x.fillStyle = '#1a2334'; x.fillRect(60, 60, 960, 720);
    x.fillStyle = '#f5c542'; x.font = 'bold 34px system-ui, sans-serif';
    x.fillText('SPORTY ANALYTICS · ' + (g.league || 'Basketball'), 100, 150);
    x.fillStyle = '#ffffff'; x.font = 'bold 44px system-ui, sans-serif';
    x.fillText(g.home_team + ' vs ' + g.away_team, 100, 230, 880);
    x.font = '24px system-ui, sans-serif'; x.fillStyle = '#9fb0d0';
    x.fillText(when(g.commence_time), 100, 280);
    x.fillStyle = '#ffffff'; x.font = 'bold 26px system-ui, sans-serif';
    let y = 340;
    g.best_five.slice(0, 5).forEach(p => {
      x.fillStyle = '#f5c542'; x.fillText(pct(p.probability), 100, y);
      x.fillStyle = '#ffffff';
      x.fillText(famLabel(p.family) + ' · ' + p.selection, 240, y, 700);
      y += 64;
    });
    x.fillStyle = '#9fb0d0'; x.font = '20px system-ui, sans-serif';
    x.fillText('Forecasts, not betting picks. Estimates are not guarantees. 18+ · Bet responsibly.', 100, 740);
    x.fillStyle = '#f5c542'; x.font = 'bold 30px system-ui, sans-serif';
    x.fillText('Sporty Analytics', 100, 900);
    x.fillStyle = '#9fb0d0'; x.font = '20px system-ui, sans-serif';
    x.fillText('we measure, we don\'t guess', 100, 940);
    c.toBlob(b => {
      const file = new File([b], 'sporty-nba-' + id + '.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: 'Sporty Analytics NBA' }).catch(() => download());
      } else download();
      function download() {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(b); a.download = file.name; a.click();
      }
    });
  }

  // refresh with the app's cadence
  setInterval(() => { if (isActive()) loadNba(true); }, 60 * 1000);
  window.addEventListener('load', () => { ensureNavButton(); });
  ensureNavButton();
})();
