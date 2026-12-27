/* ================= domain rows ================= */
const SCOPE_RANK = { cosmic: 0, planetary: 1, global: 2, continental: 3, regional: 4, national: 5, local: 6 };
const rowLabelEls = new Map();
function layoutRows() {
  layoutPeriods();
  GEO.top = GEO.top0 + GEO.ptrack;
  const keys = DOMAINS.filter(d => state.f.domains.has(d.key)).map(d => d.key);
  const n = Math.max(1, keys.length), top = GEO.top, h = (GEO.h - GEO.top - GEO.axis) / n;
  // the bottom 30px of each row is kept free for "+N" overlap badges so they never sit on a pictogram
  const avail = h - 30;
  GEO.rows = keys.map((key, i) => {
    const lanes = clamp(Math.floor((avail - 6) / GEO.laneH), 1, 5);
    const pad = Math.max(4, (avail - lanes * GEO.laneH) / 2 + 4), capB = pad + (lanes - 1) * GEO.laneH + GEO.sym + 16;
    // tallies normally float 17px above the row's foot; when that would sit on the captions, they drop to a compact strip on the floor
    const compact = capB > h - 24 && capB <= h - 15;
    return { key, i, top: top + i * h, h, lanes, pad, compact, tallyCy: compact ? h - 8 : h - 17, capClear: capB <= (compact ? h - 15 : h - 24) };
  });
  const keep = new Set();
  for (const r of GEO.rows) {
    keep.add(r.key);
    let el = rowLabelEls.get(r.key);
    if (!el) {
      const d = DOMAIN[r.key];
      el = document.createElement('div'); el.className = 'rowlabel'; el.style.setProperty('--c', `var(--${d.cv})`);
      el.innerHTML = `${picto(DOMAIN_ART[r.key])}${GEO.w < 560 ? '' : `<b>${esc(d.short)}</b>`}`;
      rowLabelEls.set(r.key, el); rowLabelsEl.appendChild(el);
    }
    el.style.transform = `translateY(${(r.top + r.h / 2 - 16).toFixed(1)}px)`;
  }
  keep.add('_periods');
  for (const [k, el] of rowLabelEls) if (!keep.has(k)) { el.remove(); rowLabelEls.delete(k); }
}

/* ================= event tiles (virtualised DOM) ================= */
const pool = new Map(), stackPool = new Map(), lwCache = new Map();
// tiles still shrinking away, and tiles that have popped in the current entrance: neither plays twice
const leaving = new Map(), popped = new Set();
let placed = [], clusters = [], inView = 0, shown = 0, stacked = 0;
function clearPool() { pool.forEach(el => el.remove()); pool.clear(); leaving.forEach(el => { clearTimeout(el._gone); el.remove(); }); leaving.clear(); popped.clear(); stackPool.forEach(el => el.remove()); stackPool.clear(); }
function leave(id, el) {
  el.classList.remove('pop'); el.classList.add('leaving'); el.tabIndex = -1; el.setAttribute('aria-hidden', 'true'); leaving.set(id, el);
  el._gone = setTimeout(() => { el.remove(); leaving.delete(id); }, 200);
}
function revive(id) {
  const el = leaving.get(id); if (!el) return;
  clearTimeout(el._gone); leaving.delete(id); el.classList.remove('leaving'); el.removeAttribute('tabindex'); el.removeAttribute('aria-hidden');
  return el;
}
const MARK = { mastered: 1, review: 1, difficult: 1, due: 1 };
const statusName = s => t({ mastered: 'gMastered', review: 'gReview', difficult: 'gDifficult', due: 'stDue', new: 'notStudied' }[s]);
const markHTML = s => MARK[s] ? `<span class="mark" data-s="${s}" aria-hidden="true"></span>` : '';
const hidesTitle = () => state.study.on && state.study.title;
const hidesDate = () => state.study.on && state.study.date;
function cardLabel(e, st) {
  const dom = e.domains.map(d => DOMAIN[d].name).join(', '), pl = e.places.map(placeName).join(', ');
  const status = st !== 'new' ? ` ${statusName(st)}.` : '';
  if (hidesTitle()) return t('cardHidden', { dom, pl, date: hidesDate() ? '' : '; ' + fmtSpan(e) }) + status;
  // the name contains the words on the tile, so speaking them selects it
  const short = caption(e), name = e.title.includes(short) ? e.title : `${short}: ${e.title}`;
  return `${name}, ${hidesDate() ? t('dateHiddenLc') : longDate(e)}. ${dom}.${status}`;
}
function capW(e) {
  const k = e.id + '|b'; if (lwCache.has(k)) return lwCache.get(k);
  bgx.font = `600 12px ${FONT}`; const w = Math.ceil(bgx.measureText(caption(e)).width);
  lwCache.set(k, w); return w;
}
function labelW(e) {
  const k = e.id + (hidesTitle() ? '?' : '') + (hidesDate() ? '#' : '');
  if (lwCache.has(k)) return lwCache.get(k);
  bgx.font = `600 14px ${FONT}`;
  const t = hidesTitle() ? 40 : bgx.measureText(caption(e)).width;
  bgx.font = `400 12px ${FONT}`;
  const d = hidesDate() ? 28 : bgx.measureText(fmtSpan(e)).width;
  const w = Math.ceil(Math.min(124, Math.max(t, d))) + 14;
  lwCache.set(k, w); return w;
}
function makeCard(e) {
  const el = document.createElement('button');
  el.type = 'button'; el.className = 'ev'; el.dataset.id = e.id;
  const st = statusOf(e);
  el._full = caption(e) !== e.title;
  el.innerHTML = `<span class="ev-sym">${picto(artOf(e))}</span><span class="ev-txt"><span class="ev-title">${hidesTitle() ? '<span class="qbar" aria-hidden="true"></span>' : esc(caption(e))}</span>` +
    `<span class="ev-date">${hidesDate() ? '· · · ·' : esc(fmtSpan(e))}</span></span>${markHTML(st)}`;
  el.setAttribute('aria-label', cardLabel(e, st));
  return el;
}
function hotLinks() { const id = state.hover || state.active, e = id && byId.get(id); return e ? { id, set: new Set(e._links.map(l => l.ev.id)) } : null; }
function renderCards() {
  const half = GEO.sym / 2, now = performance.now(), byRow = new Map(GEO.rows.map(r => [r.key, []]));
  inView = 0; placed = []; clusters = [];
  for (const e of filtered) {
    const x = pxE(e);
    if (x >= GEO.padL - 2 && x <= GEO.w - GEO.padR + 30) inView++;
    // nothing is placed under the frozen key column: clipped tiles would still sit in the tab order
    if (x < GEO.keyX || x > GEO.w + 40) continue;
    const rk = e.domains.find(d => byRow.has(d)); if (rk) byRow.get(rk).push({ e, x });
  }
  tallyGroups = [];
  for (const row of GEO.rows) {
    const right = new Array(row.lanes).fill(-Infinity), lanes = Array.from({ length: row.lanes }, () => []), rowClusters = [];
    for (const it of byRow.get(row.key)) {
      let lane = -1;
      for (let l = 0; l < row.lanes; l++) if (right[l] + 5 <= it.x - half) { lane = l; break; }
      if (lane < 0) { const c = { e: it.e, x: it.x, row }; clusters.push(c); rowClusters.push(c); continue; }
      right[lane] = it.x + half;
      const p = { e: it.e, x: it.x, row, lane, y: row.top + row.pad + lane * GEO.laneH, label: '' };
      lanes[lane].push(p); placed.push(p);
    }
    const groups = groupTallies(rowClusters); tallyGroups.push(...groups);
    // where a short row leaves no free band above the tallies, a caption may still sit beside a tally, never over it
    const capFits = row.pad + (row.lanes - 1) * GEO.laneH + GEO.sym + 19 <= row.h - 2;
    // in very short rows the tally strip crosses the tiles themselves, so it blocks side labels too
    const sideHits = row.tallyCy - 7 < row.pad + (row.lanes - 1) * GEO.laneH + GEO.sym + 4;
    const tallyIv = row.capClear && !sideHits ? [] : groups.map(g => { const cx = (g.x0 + g.x1) / 2, hw = tallyW(g.items.length) / 2 + 6; return [cx - hw, cx + hw]; });
    for (const list of lanes) {
      const occ = list.map(p => [p.x - half - 3, p.x + half + 3]).concat(sideHits ? tallyIv : []);
      const order = list.slice().sort((a, b) => SCOPE_RANK[a.e.scope] - SCOPE_RANK[b.e.scope] || a.x - b.x);
      const free = iv => iv[0] >= GEO.padL - 6 && iv[1] <= GEO.w - 8 && !occ.some(o => o[0] < iv[1] && o[1] > iv[0]);
      const occB = tallyIv.slice(), under = !hidesTitle() && list.length && list[0].lane === row.lanes - 1 && capFits;
      for (const p of order) {
        const lw = labelW(p.e), r = [p.x + half + 3, p.x + half + 3 + lw], l = [p.x - half - 3 - lw, p.x - half - 3];
        if (free(r)) { p.label = 'r'; occ.push(r); } else if (free(l)) { p.label = 'l'; occ.push(l); }
        else if (under) {
          const bw = capW(p.e), b = [p.x - bw / 2 - 4, p.x + bw / 2 + 4];
          if (b[0] >= GEO.padL - 6 && b[1] <= GEO.w - 8 && !occB.some(o => o[0] < b[1] && o[1] > b[0])) { p.label = 'b'; occB.push(b); }
        }
      }
    }
  }
  const hot = hotLinks(), popping = now < popUntil && motionOK(), settling = now < settleUntil;
  cardsEl.classList.toggle('linking', !!hot);
  if (!popping) popped.clear();
  const keep = new Set(), fresh = []; let created = 0;
  placed.sort((a, b) => a.x - b.x);
  for (const p of placed) {
    keep.add(p.e.id);
    let el = pool.get(p.e.id);
    if (!el) {
      const back = revive(p.e.id);
      el = back || makeCard(p.e); pool.set(p.e.id, el); fresh.push([el, p]);
      if (popping && !back && !popped.has(p.e.id)) { popped.add(p.e.id); el.classList.add('pop'); el.style.setProperty('--dl', Math.min(created++ * 22, 420) + 'ms'); el.addEventListener('animationend', () => el.classList.remove('pop'), { once: true }); }
    }
    const c = `var(--${DOMAIN[p.row.key].cv})`;
    if (el._c !== c) { el.style.setProperty('--c', c); el._c = c; }
    const flip = p.label === 'l', bare = !p.label, under = p.label === 'b';
    if (el._flip !== flip) { el.classList.toggle('flip', flip); el._flip = flip; }
    if (el._bare !== bare) { el.classList.toggle('bare', bare); el._bare = bare; }
    if (el._under !== under) { el.classList.toggle('under', under); el._under = under; }
    el.style.transform = flip ? `translate(calc(${(p.x + half + 2).toFixed(1)}px - 100%),${p.y.toFixed(1)}px)`
      : under ? `translate(calc(${p.x.toFixed(1)}px - 50%),${p.y.toFixed(1)}px)` : `translate(${(p.x - half - 2).toFixed(1)}px,${p.y.toFixed(1)}px)`;
    el.classList.toggle('is-hot', !!hot && hot.id === p.e.id);
    el.classList.toggle('is-linked', !!hot && hot.set.has(p.e.id));
    el.classList.toggle('is-active', state.active === p.e.id);
    el._x = p.x;
  }
  for (const [id, el] of pool) if (!keep.has(id)) {
    pool.delete(id);
    if (settling && motionOK()) leave(id, el); else el.remove();
  }
  // tab order follows time: both scales are monotonic, so tiles already there never swap and only new ones need slotting in
  // (moving every tile would restyle the whole chart on each frame of a pan)
  if (fresh.length) {
    const isNew = new Set(fresh.map(f => f[0]));
    let next = null;
    for (let i = placed.length - 1; i >= 0; i--) {
      const el = pool.get(placed[i].e.id);
      if (isNew.has(el)) cardsEl.insertBefore(el, next);
      next = el;
    }
  }
  shown = placed.filter(p => p.x >= GEO.padL - 2 && p.x <= GEO.w).length;
  renderStacks(); renderPeriods();
  const xn = px(NOW); todayEl.style.transform = `translateX(${xn.toFixed(1)}px)`; todayEl.hidden = xn > GEO.w - 4 || xn < GEO.padL;
  updateNote();
}
const tallyW = n => n >= 100 ? 20 + String(n).length * 7 : 14 + Math.floor(n / 10) * 27 + (n % 10) * 9;
function tallyHTML(n) {
  if (n >= 100) return `<i class="t" style="--j:0">${n}</i>`;
  let h = '', j = 0;
  for (let k = 0; k < Math.floor(n / 10); k++) h += `<i class="t" style="--j:${j++}">10</i>`;
  for (let k = 0; k < n % 10; k++) h += `<i style="--j:${j++}"></i>`;
  return h;
}
let tallyGroups = [];
function groupTallies(list) {
  const groups = [];
  for (const c of list.sort((a, b) => a.x - b.x)) {
    const g = groups[groups.length - 1];
    // merge while the next cluster would land inside this tally, so tallies never overlap
    if (g && g.row === c.row && c.x - (g.x0 + g.x1) / 2 < tallyW(g.items.length + 1) / 2 + 12) { g.items.push(c); g.x1 = c.x; } else groups.push({ row: c.row, x0: c.x, x1: c.x, items: [c] });
  }
  // settle: neighbouring tallies must keep a clear gap, or two counts read as one
  for (let merged = true; merged;) {
    merged = false;
    for (let i = 0; i < groups.length - 1; i++) {
      const a = groups[i], b = groups[i + 1];
      if (a.row !== b.row || (b.x0 + b.x1) / 2 - (a.x0 + a.x1) / 2 >= (tallyW(a.items.length) + tallyW(b.items.length)) / 2 + 14) continue;
      a.items.push(...b.items); a.x1 = b.x1; groups.splice(i + 1, 1); merged = true; i--;
    }
  }
  return groups;
}
function renderStacks() {
  const groups = tallyGroups;
  // not in mid-flight: tallies are renamed on almost every frame of a zoom and their dots would keep popping
  const counting = performance.now() < popUntil && !anim && motionOK();
  stacked = clusters.filter(c => c.x >= GEO.padL - 2 && c.x <= GEO.w).length;
  const keep = new Set();
  for (const g of groups) {
    const key = g.row.key + ':' + g.items[0].e.id, n = g.items.length; keep.add(key);
    let b = stackPool.get(key);
    if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'stack' + (counting ? ' counting' : ''); stacksEl.appendChild(b); stackPool.set(key, b); }
    const availW = GEO.w - GEO.keyX - 14, estW = tallyW(n), forceCompact = estW > availW;
    b.classList.toggle('compact', !!g.row.compact || forceCompact);
    b._ids = g.items.map(i => i.e.id);
    b.style.setProperty('--c', `var(--${DOMAIN[g.row.key].cv})`);
    // the dots pop in only when the tally itself arrives, not again each time its count changes under a zoom
    const html = tallyHTML(n); if (b._h !== html) { if (!counting) b.classList.remove('counting'); b.innerHTML = html; b._h = html; }
    const mid = g.items[Math.floor(n / 2)].e;
    b.setAttribute('aria-label', n === 1 ? (hidesTitle() ? t('openHidden') : t('openX', { x: g.items[0].e.title })) : t('tallyAria', { n, d: DOMAIN[g.row.key].short, y: hidesDate() ? '' : fmtYear(mid.y) }));
    b.title = n === 1 ? (hidesTitle() ? t('hiddenCard') : g.items[0].e.title) : t('tallyTitle', { n });
    if (n > 1) { b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', String(peekFrom === b)); } else { b.removeAttribute('aria-haspopup'); b.removeAttribute('aria-expanded'); }
    // near the chart edges a long tally slides inward to stay whole inside the plate
    const w = forceCompact ? Math.min(availW, estW * 0.85) : estW, mid0 = (g.x0 + g.x1) / 2;
    const cx = g.x1 <= GEO.w + 4 && g.x0 >= GEO.keyX ? clamp(mid0, GEO.keyX + w / 2 + 4, GEO.w - w / 2 - 10) : mid0;
    const y = g.row.top + g.row.tallyCy - 13;
    b.style.transform = `translate(calc(${cx.toFixed(1)}px - 50%),${y.toFixed(1)}px)`;
  }
  for (const [k, b] of stackPool) if (!keep.has(k)) { b.remove(); stackPool.delete(k); }
}
function nearestCard() {
  const v = state.view, c = (v.u0 + v.u1) / 2; let best = null, bd = Infinity;
  for (const e of filtered) { const d = Math.abs(e._u[v.mode] - c); if (d < bd) { bd = d; best = e; } }
  return best;
}
function updateNote() {
  const note = $('#note');
  if (!filtered.length) {
    note.innerHTML = `${picto('telescope')}<h2>${t('nothingH')}</h2><p>${t('nothingP', { q: state.f.q ? esc(state.f.q) : '' })}</p>` +
      `<button class="btn primary sm" data-act="clear-filters">${t('resetFilters')}</button>${state.f.q ? `<button class="btn sm" data-act="clear-search">${t('clearSearch')}</button>` : ''}`;
    note.hidden = false; return;
  }
  if (!inView && !(typeof tourState !== 'undefined' && tourState.playing)) {
    const n = nearestCard(), name = n && (hidesTitle() ? t('aHiddenCard') : n.title);
    const dir = n && n._u[state.view.mode] < (state.view.u0 + state.view.u1) / 2 ? t('earlier') : t('later');
    note.innerHTML = `${picto('footprint')}<h2>${t('quietH')}</h2><p>${t('quietP', { n: filtered.length })}${n ? ' ' + t('nearest', { x: `<b>${esc(name)}</b>`, dir }) : ''}</p>` +
      `<button class="btn primary sm" data-act="fit">${t('showMatching')}</button>`;
    note.hidden = false; return;
  }
  note.hidden = true;
}

/* ================= canvas: rows, eras, axis, spans, threads ================= */
function visibleYears() {
  const v = state.view; let a = yOf(v.u0, v.mode), b = yOf(v.u1, v.mode);
  for (let m = morph?.a; m; m = m.a) { const w = m.t === undefined ? m : m.b; a = Math.min(a, yOf(w.u0, w.mode)); b = Math.max(b, yOf(w.u1, w.mode)); }
  return [a, Math.min(b, NOW)];
}
function tickCandidates(ya, yb) {
  const out = [];
  for (let k = 4; k <= 10; k++) for (let m = 1; m <= 9; m++) {
    const ago = m * 10 ** k, y = NOW - ago; if (ago > 1.4e10 || y < ya || y > yb || y >= -10000) continue;
    out.push({ y, label: fmtAgo(ago), w: k + (m === 1 ? .9 : m === 5 ? .5 : m === 2 ? .3 : 0) });
  }
  const a = Math.max(ya, -10000), b = Math.min(yb, NOW);
  if (b > a) for (const s of [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000]) {
    if ((b - a) / s > 400) continue;
    for (let y = Math.ceil(a / s) * s; y <= b; y += s) out.push({ y, label: y === 0 && !isHE() ? BCE() + ' | ' + CE() : fmtCal(y), w: Math.log10(s) + (y % (s * 10) === 0 ? .2 : 0) });
  }
  return out;
}
function pickTicks() {
  const [ya, yb] = visibleYears();
  const cand = tickCandidates(ya, yb); for (const t of cand) t.x = px(t.y);
  const vis = cand.filter(t => t.x >= GEO.padL - 1 && t.x <= GEO.w + 1).sort((p, q) => q.w - p.w);
  const major = [], minor = [], MB = 96, mb = 9, gM = new Map(), gm = new Map();
  const free = (g, size, x) => { const k = Math.floor(x / size); for (let i = k - 1; i <= k + 1; i++) for (const o of g.get(i) || []) if (Math.abs(o - x) < size) return false; return true; };
  const put = (g, size, x) => { const k = Math.floor(x / size); (g.get(k) || g.set(k, []).get(k)).push(x); };
  for (const t of vis) {
    if (free(gM, MB, t.x)) { major.push(t); put(gM, MB, t.x); put(gm, mb, t.x); }
    else if (minor.length < 500 && free(gm, mb, t.x)) { minor.push(t); put(gm, mb, t.x); }
  }
  return { major, minor };
}
function roundRect(c, x, y, w, h, r) { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); }
function drawCanvas() {
  const c = bgx, w = GEO.w, h = GEO.h, top = GEO.top, ay = h - GEO.axis;
  c.clearRect(0, 0, w, h);
  for (const r of GEO.rows) {
    c.fillStyle = COL.band[r.key]; c.fillRect(0, r.top, w, r.h);
    if (r.i) { c.fillStyle = COL.surface; c.fillRect(0, r.top - 1, w, 2); }
  }
  c.fillStyle = COL.line; c.fillRect(GEO.keyX, top, 1, ay - top);
  c.save(); c.beginPath(); c.rect(GEO.keyX + 1, 0, w, h); c.clip();
  c.textBaseline = 'middle'; c.font = `600 12px ${FONT}`; if ('letterSpacing' in c) c.letterSpacing = '1.4px';
  ERAS.forEach((era, i) => {
    const x0 = px(era.a), x1 = px(Math.min(era.b, NOW)); if (x1 < GEO.padL - 8 || x0 > w) return;
    if (i % 2) { c.fillStyle = COL.era; c.fillRect(x0, top, x1 - x0, ay - top); }
    c.strokeStyle = COL.line; c.lineWidth = 1; c.setLineDash([2, 5]);
    c.beginPath(); c.moveTo(Math.round(x0) + .5, top); c.lineTo(Math.round(x0) + .5, ay); c.stroke(); c.setLineDash([]);
    const nm = era.name.toUpperCase(), tw = c.measureText(nm).width, lo = Math.max(x0, GEO.padL) + 10, hi = Math.min(x1, w - GEO.padR + 40) - 10;
    if (hi - lo > tw) { c.fillStyle = COL['ink-3']; c.fillText(nm, clamp((x0 + x1) / 2 - tw / 2, lo, hi - tw), GEO.top0 / 2 + 1); }
  });
  const xn = px(NOW);
  if (xn <= w) { c.strokeStyle = rgba(COL.ink, .28); c.lineWidth = 1.5; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(xn, 24); c.lineTo(xn, ay); c.stroke(); c.setLineDash([]); }
  const at = new Map(placed.map(p => [p.e.id, p])), mid = GEO.sym / 2 + 2;
  for (const p of placed) {
    if (p.e.y2 == null) continue;
    const x2 = px(p.e.y2); if (x2 - p.x < 6) continue;
    c.fillStyle = rgba(COL[p.row.key], .3); roundRect(c, p.x, p.y + GEO.sym + 3, x2 - p.x, 5, 2.5); c.fill();
  }
  const hot = byId.get(state.hover || state.active), hp = hot && at.get(hot.id);
  if (hp) {
    const y1 = hp.y + mid;
    for (const l of hot._links) {
      const q = at.get(l.ev.id); if (!q) continue;
      const y2 = q.y + mid, lift = Math.min(90, 26 + Math.abs(q.x - hp.x) * .18);
      c.strokeStyle = c.fillStyle = COL[q.row.key]; c.lineWidth = 2.5; c.setLineDash(l.rel === 'related' ? [3, 5] : []);
      c.beginPath(); c.moveTo(hp.x, y1); c.quadraticCurveTo((hp.x + q.x) / 2, Math.min(y1, y2) - lift, q.x, y2); c.stroke(); c.setLineDash([]);
      const tip = l.rel === 'led_to' ? q : l.rel === 'caused_by' ? hp : null;
      if (tip) { c.beginPath(); c.arc(tip.x, tip.y + mid, 5, 0, Math.PI * 2); c.fill(); }
    }
  }
  c.restore(); if ('letterSpacing' in c) c.letterSpacing = '0px';
  c.fillStyle = COL.surface; c.fillRect(0, ay, w, GEO.axis);
  c.fillStyle = COL.line; c.fillRect(GEO.padL - 8, ay, w, 1);
  const { major, minor } = pickTicks();
  c.fillStyle = COL['ink-3'];
  for (const t of minor) c.fillRect(Math.round(t.x), ay, 1, 4);
  c.textAlign = 'center'; c.font = `500 12px ${FONT}`; c.textBaseline = 'alphabetic';
  const hideLabels = hidesDate(), needCE = major.some(t => t.y < 0);
  for (const t of major) {
    c.fillStyle = COL['ink-2']; c.fillRect(Math.round(t.x), ay, 1, 8);
    if (hideLabels) continue;
    const lab = needCE && t.y >= 1000 && /^\d+$/.test(t.label) ? t.label + ' ' + CE() : t.label;
    const tw = c.measureText(lab).width; c.fillText(lab, clamp(t.x, GEO.padL + tw / 2, w - tw / 2 - 4), ay + GEO.axis - 10);
  }
  if (hideLabels) { c.textAlign = 'left'; c.fillStyle = COL['ink-3']; c.fillText(t('datesHidden'), GEO.padL, ay + GEO.axis - 10); }
  c.textAlign = 'left';
}

/* ================= overview: the whole catalogue as a mini Isotype chart (always log) ================= */
const LS = SCALES.log;
const mxOf = y => 14 + (uOf(Math.min(y, NOW), 'log') - LS.min) / (LS.max - LS.min) * (MINI.w - 28);
const yAtMini = x => yOf(LS.min + clamp((x - 14) / (MINI.w - 28), 0, 1) * (LS.max - LS.min), 'log');
// the dots only change with filters, theme, language or size, so they are drawn once to a layer and the window is drawn on top each frame
const miniLayer = document.createElement('canvas'), mlx = miniLayer.getContext('2d');
let miniKey = '';
function drawMini() {
  if (!MINI.w) return; const c = mx, w = MINI.w, h = MINI.h;
  const band = h - 28, rows = GEO.rows.length ? GEO.rows.map(r => r.key) : DOMAINS.map(d => d.key), rh = band / rows.length, idx = new Map(rows.map((k, i) => [k, i]));
  const key = [w, h, rows.join(), filterGen, COL.ink, LANG, state.cal, mini.width].join('|');
  if (key !== miniKey || miniLayer.width !== mini.width) {
    miniKey = key; miniLayer.width = mini.width; miniLayer.height = mini.height;
    const L = mlx; L.setTransform(mini.width / w, 0, 0, mini.height / h, 0, 0); L.clearRect(0, 0, w, h);
    rows.forEach((k, i) => { L.fillStyle = COL.band[k]; L.fillRect(14, 6 + i * rh, w - 28, rh - 1); });
    for (const k of rows) {
      L.fillStyle = COL[k]; L.beginPath();
      for (const e of filtered) { if (e.domains.find(d => idx.has(d)) !== k) continue; const x = mxOf(e.y), y = 6 + idx.get(k) * rh + rh / 2 - .5, r = Math.min(2.6, rh / 2); L.moveTo(x + r, y); L.arc(x, y, r, 0, Math.PI * 2); }
      L.fill();
    }
    L.fillStyle = COL['ink-3']; L.font = `500 12px ${FONT}`; L.textBaseline = 'alphabetic';
    let last = -99;
  [[NOW - 13.8e9, dec('13.8') + ' Ga'], [NOW - 1e9, '1 Ga'], [NOW - 1e8, '100 Ma'], [NOW - 1e7, '10 Ma'], [NOW - 1e6, '1 Ma'], [NOW - 1e5, '100 ka'],
   [NOW - 1e4, '10 ka'], [1000, fmtCal(1000)], [1900, fmtCal(1900)], [NOW, t('today')]].forEach(([y, t], i, all) => {
    const x = mxOf(y), tw = L.measureText(t).width, lx = i === 0 ? x : i === all.length - 1 ? x - tw : x - tw / 2;
    if (lx < last + 10) return; last = lx + tw; L.fillText(t, lx, h - 6);
  });
  }
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, mini.width, mini.height); c.drawImage(miniLayer, 0, 0); c.restore();
  const v = state.view; let a = mxOf(yOf(v.u0, v.mode)), b = mxOf(yOf(v.u1, v.mode));
  if (b - a < 10) { const m = (a + b) / 2; a = m - 5; b = m + 5; }
  MINI.win = [a, b];
  c.fillStyle = rgba(COL.ink, .07); roundRect(c, a, 3, b - a, band + 6, 8); c.fill();
  c.strokeStyle = COL.ink; c.lineWidth = 2; roundRect(c, a, 3, b - a, band + 6, 8); c.stroke();
  const ov = $('#overview');
  ov.setAttribute('aria-valuenow', String(Math.round((a + b) / 2 / w * 100)));
  ov.setAttribute('aria-valuetext', `${fmtYear(yOf(v.u0, v.mode))} – ${fmtYear(Math.min(yOf(v.u1, v.mode), NOW))}`);
}


