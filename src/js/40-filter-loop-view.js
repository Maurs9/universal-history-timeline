/* ================= filtering ================= */
let query = null, filterGen = 0;
function statusOf(e, now = Date.now()) { const p = progress[e.id]; if (!p) return 'new'; if (p.due <= now) return 'due'; return p.s; }
// one test per facet; the rail counts each facet as if it alone were unset
const FACETS = [
  ['domains', (e, f) => e.domains.some(d => f.domains.has(d))],
  ['places', (e, f) => { if (!f.places.size) return true; for (const p of f.places) if (CONT[p] ? e._cont.has(p) : e.places.includes(p)) return true; return false; }],
  ['scopes', (e, f) => !f.scopes.size || f.scopes.has(e.scope)],
  ['topics', (e, f) => !f.topics.size || e.topics.some(k => f.topics.has(k))],
  ...LENS_KEYS.map(k => [k, (e, f) => !f[k].size || f[k].has(e[LENSES[k].prop])]),
  ['status', (e, f, now) => { if (f.status === 'all') return true; return f.status === 'due' || f.status === 'new' ? statusOf(e, now) === f.status : progress[e.id]?.s === f.status; }],
  ['q', e => !query || query.test(e)],
];
function passes(e, skip, now) {
  for (const [k, ok] of FACETS) if (k !== skip && !ok(e, state.f, now)) return false;
  return true;
}
// '' when the event passes every filter, the facet's name when only that one stops it, null when several do
function soleMiss(e, now) {
  let miss = '';
  for (const [k, ok] of FACETS) if (!ok(e, state.f, now)) { if (miss) return null; miss = k; }
  return miss;
}
function computeFiltered() {
  query = parseQuery(state.f.q);
  const now = Date.now(); filtered = events.filter(e => passes(e, null, now)); filterGen++;
}
const dueCount = () => { const now = Date.now(); let n = 0; for (const id in progress) if (byId.has(id) && progress[id].due <= now) n++; return n; };
const activeFilterCount = () => (DOMAINS.length - state.f.domains.size) + state.f.places.size + state.f.scopes.size + state.f.topics.size + LENS_KEYS.reduce((n, k) => n + state.f[k].size, 0) + (state.f.status !== 'all' ? 1 : 0);

/* ================= render loop ================= */
const DIRTY = {}; let raf = 0, inFrame = false, chromeAt = 0;
function invalidate(...keys) { keys.forEach(k => DIRTY[k] = true); if (!raf && !inFrame) raf = requestAnimationFrame(frame); }
function frame(now) {
  raf = 0; inFrame = true;
  // opt-in profiling: set window.__uhltPerf = [] to collect per-frame render times
  const t0 = performance.now();
  try { frameBody(now); } finally { inFrame = false; if (window.__uhltPerf) window.__uhltPerf.push(performance.now() - t0); }
  if (!raf && (anim || Object.values(DIRTY).some(Boolean))) raf = requestAnimationFrame(frame);
}
function frameBody(now) {
  if (anim) stepAnim(now);
  // 'filtered': the list was just recomputed (typing), only the drawing is left
  if (DIRTY.filter || DIRTY.filtered) { closePeek(); if (DIRTY.filter) computeFiltered(); DIRTY.filter = DIRTY.filtered = false; Object.assign(DIRTY, { rows: 1, cards: 1, canvas: 1, mini: 1, rail: 1, index: 1, status: 1, chrome: 1, map: 1 }); announceMatches(); }
  if (DIRTY.measure) { measure(); DIRTY.measure = false; Object.assign(DIRTY, { rows: 1, cards: 1, canvas: 1, mini: 1, map: 1 }); }
  if (DIRTY.content) { clearPool(); DIRTY.content = false; DIRTY.cards = 1; }
  if (state.layout === 'drawer' && GEO.w > 0) {
    if (DIRTY.rows) { layoutRows(); DIRTY.rows = false; DIRTY.cards = 1; }
    if (DIRTY.cards) renderCards();
    if (DIRTY.canvas || DIRTY.cards) drawCanvas();
  }
  DIRTY.cards = DIRTY.canvas = false;
  if (DIRTY.mini) { drawMini(); DIRTY.mini = false; }
  if (DIRTY.rail) { renderRail(); DIRTY.rail = false; }
  if (DIRTY.index) { if (state.layout === 'index') renderIndex(); DIRTY.index = false; }
  if (DIRTY.map) { if (state.layout === 'map') { renderMap(); DIRTY.status = 1; } DIRTY.map = false; }
  // the toolbar and status line cost a layout each, so while the chart is moving they follow ten times a second
  if ((!anim && !drag?.moved) || now - chromeAt >= 100) {
    if (DIRTY.chrome) { renderChrome(); DIRTY.chrome = false; chromeAt = now; }
    if (DIRTY.status) { renderStatus(); DIRTY.status = false; chromeAt = now; }
  }
}

/* ================= view ================= */
const GEO = { w: 0, h: 0, padL: 140, padR: 64, sym: 40, laneH: 48, top: 34, axis: 34, rows: [] };
const MINI = { w: 0, h: 0, win: [0, 0] };
let anim = null, morph = null, popUntil = 0, settleUntil = 0;
const innerW = () => Math.max(1, GEO.w - GEO.padL - GEO.padR);
function clampView(v) {
  const S = SCALES[v.mode]; const span = clamp(v.u1 - v.u0, S.minSpan, S.max - S.min); const c = (v.u0 + v.u1) / 2;
  let u0 = c - span / 2, u1 = c + span / 2;
  if (u0 < S.min) { u0 = S.min; u1 = u0 + span; }
  if (u1 > S.max) { u1 = S.max; u0 = u1 - span; }
  return { mode: v.mode, u0, u1 };
}
const xOfU = (u, v) => GEO.padL + (u - v.u0) / (v.u1 - v.u0) * innerW();
const uOfX = (x, v = state.view) => v.u0 + (x - GEO.padL) / innerW() * (v.u1 - v.u0);
// a morph runs from a view, or from an earlier morph that was interrupted, so switching back mid-way never jumps
const mixX = (m, at) => m.t === undefined ? xOfU(at(m.mode), m) : lerp(mixX(m.a, at), mixX(m.b, at), m.t);
function px(y) {
  if (morph) return mixX(morph, mode => uOf(y, mode));
  return xOfU(uOf(y, state.view.mode), state.view);
}
function pxE(e) {
  if (morph) return mixX(morph, mode => e._u[mode]);
  return xOfU(e._u[state.view.mode], state.view);
}
function setView(v, animate = true, pop = false, dur = 0) {
  v = clampView(v);
  if (!animate || !motionOK() || !GEO.w || state.layout !== 'drawer') { anim = null; morph = null; state.view = v; if (pop) popUntil = performance.now() + 700; viewChanged(true); return; }
  anim = { a: morph || { ...state.view }, b: v, t0: performance.now(), dur: dur || (morph || v.mode !== state.view.mode ? 760 : 560), pop };
  if (pop) popUntil = anim.t0 + anim.dur + 500;
  invalidate('cards');
}
// a released drag coasts on and slows down; anything that sets the view stops it
const GLIDE = 200;
function glide(vx) {
  if (!motionOK() || Math.abs(vx) < .25) return;
  anim = { glide: true, vx: clamp(vx, -3, 3), a: { ...state.view }, t0: performance.now() };
  invalidate('cards');
}
function stepGlide(now) {
  const { a, vx } = anim, dt = Math.max(0, now - anim.t0), decay = Math.exp(-dt / GLIDE);
  const du = -vx * GLIDE * (1 - decay) / innerW() * (a.u1 - a.u0), v = clampView({ mode: a.mode, u0: a.u0 + du, u1: a.u1 + du });
  state.view = v; morph = null;
  // over when it has all but stopped, or has run into the end of time
  const done = Math.abs(vx) * decay < .03 || Math.abs(v.u0 - a.u0 - du) > (a.u1 - a.u0) * 1e-6;
  if (done) anim = null;
  viewChanged(done);
}
function stepAnim(now) {
  if (anim.glide) return stepGlide(now);
  const { a, b } = anim; const p = clamp((now - anim.t0) / anim.dur, 0, 1);
  if (a.mode === b.mode) {
    // zoom about the fixed point both views share, so the destination never slides out of sight mid-flight
    const e = easeOut(p), sa = a.u1 - a.u0, sb = b.u1 - b.u0;
    const span = Math.exp(lerp(Math.log(sa), Math.log(sb), e));
    let u0;
    if (Math.abs(sb - sa) / Math.max(sa, sb) > 1e-3) { const f = (a.u0 * sb - b.u0 * sa) / (sb - sa); u0 = f - (f - a.u0) * span / sa; }
    else u0 = lerp(a.u0, b.u0, e);
    state.view = { mode: b.mode, u0, u1: u0 + span }; morph = null;
  } else { morph = { a, b, t: easeInOut(p) }; state.view = b; }
  const done = p >= 1;
  if (done) { if (anim.pop) popUntil = performance.now() + 700; anim = null; morph = null; state.view = b; }
  viewChanged(done);
}
function viewChanged(final) {
  closePeek(); tipEl.hidden = true;
  // tiles must keep up with the canvas, so a filter's settle ends as soon as the chart moves
  if (settleUntil) { settleUntil = 0; cardsEl.classList.remove('settle'); }
  invalidate('cards', 'canvas', 'mini', 'chrome', 'status'); if (final) { savePrefs(); invalidate('map'); }
}
// animate may be a duration in ms
function zoomAt(x, factor, animate = false) {
  // a second step taken while the first is still running adds to where that one is heading
  const v = animate && anim?.b?.mode === state.view.mode ? anim.b : state.view, S = SCALES[v.mode];
  const span = clamp((v.u1 - v.u0) * factor, S.minSpan, S.max - S.min);
  const u = uOfX(x, v), r = (x - GEO.padL) / innerW();
  setView({ mode: v.mode, u0: u - r * span, u1: u - r * span + span }, !!animate, false, +animate > 1 ? animate : 0);
}
function panPx(dx) { const v = state.view, du = -dx / innerW() * (v.u1 - v.u0); setView({ mode: v.mode, u0: v.u0 + du, u1: v.u1 + du }, false); }
const PRESETS = {
  cosmic: () => ({ mode: 'log', u0: SCALES.log.min, u1: SCALES.log.max }),
  ancient: () => ({ mode: 'lin', u0: -12500, u1: 700 }),
  modern: () => ({ mode: 'lin', u0: 1380, u1: NOW + 10 }),
};
function activePreset() {
  const v = state.view;
  for (const [k, fn] of Object.entries(PRESETS)) {
    const p = clampView(fn()), s = p.u1 - p.u0;
    if (p.mode === v.mode && Math.abs(p.u0 - v.u0) < s * .02 && Math.abs(p.u1 - v.u1) < s * .02) return k;
  }
  return null;
}
function setMode(m) {
  const v = state.view; if (v.mode === m) return;
  const ya = Math.max(yOf(v.u0, v.mode), -14e9), yb = Math.min(yOf(v.u1, v.mode), NOW);
  setView({ mode: m, u0: uOf(ya, m), u1: uOf(yb, m) });
}
function rangeView(ya, yb, mode = state.view.mode) {
  const S = SCALES[mode]; let a = uOf(ya, mode), b = uOf(yb, mode);
  if (b - a < S.minSpan * 10) { const c = (a + b) / 2; a = c - S.minSpan * 5; b = c + S.minSpan * 5; }
  const labelFrac = Math.min(.4, 170 / innerW());
  const total = (b - a) / (1 - .03 - labelFrac);
  return { mode, u0: a - total * .03, u1: a - total * .03 + total };
}
function fitTo(list) {
  if (!list.length) return;
  let a = Infinity, b = -Infinity; list.forEach(e => { a = Math.min(a, e.y); b = Math.max(b, e.y); });
  if (a === b) return focusOn(list[0], true);
  // events spanning orders of magnitude (40 ka … 1991) only spread out on the log scale
  const mode = (NOW - a) / Math.max(NOW - b, 1) > 60 ? 'log' : 'lin';
  setView(rangeView(a, b, mode), true, true);
}
function focusOn(e, force = false) {
  if (state.layout !== 'drawer' || !GEO.w) return;
  const v = state.view, x = pxE(e), shown = pool.has(e.id);
  if (!force && shown && x > GEO.padL + 20 && x < GEO.w * .7) return;
  let span = v.u1 - v.u0;
  if (v.mode === 'lin' && span > 40 * Math.max(NOW - e.y, 60)) span = 12 * Math.max(NOW - e.y, 60);
  if (v.mode === 'log' && !shown && span > 4) span = 3;
  const u = e._u[v.mode];
  setView({ mode: v.mode, u0: u - span * .35, u1: u + span * .65 });
}

/* ================= measuring ================= */
const drawerEl = $('#drawer'), cardsEl = $('#cards'), stacksEl = $('#stacks'), rowLabelsEl = $('#rowLabels'), todayEl = $('#today');
const bg = $('#bg'), bgx = bg.getContext('2d'), mini = $('#mini'), mx = mini.getContext('2d');
const COL = { band: {} };
const FONT = getComputedStyle(document.documentElement).getPropertyValue('--font');
function rgba(hex, a) {
  const h = hex.replace('#', ''), n = parseInt(h.length === 3 ? h.replace(/./g, c => c + c) : h, 16);
  return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`;
}
function readColors() {
  const cs = getComputedStyle(document.documentElement);
  ['surface', 'surface-2', 'ink', 'ink-2', 'ink-3', 'line', 'line-2', 'focus'].forEach(k => COL[k] = cs.getPropertyValue('--' + k).trim());
  const band = parseFloat(cs.getPropertyValue('--band')) / 100 || .09;
  DOMAINS.forEach(d => { COL[d.key] = cs.getPropertyValue('--' + d.cv).trim(); COL.band[d.key] = rgba(COL[d.key], band); });
  COL.era = rgba(COL.ink, document.documentElement.dataset.theme === 'dark' ? .035 : .028);
}
function sizeCanvas(cv, ctx, w, h) {
  const d = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = Math.max(1, Math.round(w * d)); cv.height = Math.max(1, Math.round(h * d)); ctx.setTransform(d, 0, 0, d, 0, 0);
}
function measure() {
  const narrow0 = GEO.w < 560, sym0 = GEO.sym;
  GEO.w = drawerEl.clientWidth; GEO.h = drawerEl.clientHeight;
  GEO.sym = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sym')) || 40;
  GEO.laneH = GEO.sym + 8;
  GEO.top0 = GEO.top = GEO.w < 560 ? 24 : 34; GEO.axis = GEO.w < 560 ? 28 : 34;
  GEO.padL = GEO.w < 560 ? 76 : 170; GEO.padR = GEO.w < 560 ? 40 : 56; GEO.keyX = GEO.padL - 24;
  cardsEl.style.clipPath = stacksEl.style.clipPath = periodsEl.style.clipPath = `inset(0 0 0 ${GEO.keyX}px)`;
  if (GEO.w) sizeCanvas(bg, bgx, GEO.w, GEO.h);
  const o = $('#overview'); MINI.w = o.clientWidth; MINI.h = o.clientHeight; if (MINI.w) sizeCanvas(mini, mx, MINI.w, MINI.h);
  readColors(); lwCache.clear();
  // only rebuild tiles and row labels when their markup depends on what changed, so resizes and font loads don't replay the entrance
  if (GEO.sym !== sym0 || (GEO.w < 560) !== narrow0) { clearPool(); rowLabelEls.forEach(el => el.remove()); rowLabelEls.clear(); }
}

