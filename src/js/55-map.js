/* ================= map view: where things happened, as an Isotype dot map =================
   Land is a halftone of dots (two grids: coarse for the world, fine for regions), countries with matching
   events darken, and each place gets a pin carrying its most far-reaching event's pictogram plus a count.
   Events tied to the whole world or a continent sit in a tray below instead of a misleading pin. */
const MAPDATA = /*@map*/;
const mapEl = $('#map'), mapStage = $('#mapStage'), mapSvg = $('#mapSvg'), mapLand = $('#mapLand'), pinsEl = $('#pins'), trayEl = $('#mapTray'), mapTip = $('#mapTip');
const REGIONS = ['world', 'europe', 'africa', 'asia', 'americas', 'oceania'];
const MAPG = { vb: null, region: null, anim: 0, flight: null, grid: -1, landKey: '' };
// decode "xxyy" base-36 pairs once per grid, when first drawn, into one path per country
const landPaths = [];
const landPathsFor = i => landPaths[i] ||= (g => Object.fromEntries(Object.entries(g.dots).map(([code, s]) => {
  let d = '';
  for (let i = 0; i < s.length; i += 4) {
    const x = (parseInt(s.slice(i, i + 2), 36) + .5) * g.step, y = (parseInt(s.slice(i + 2, i + 4), 36) + .5) * g.step;
    d += `M${x} ${y}h0`;
  }
  return [code, d];
})))(MAPDATA.g[i]);
function regionBox(r) {
  const b = MAPDATA.r[r] || MAPDATA.r.world, pad = r === 'world' ? 0 : 14;
  // on a tall phone the world is cropped to the inhabited band so it fills the width
  if (r === 'world' && mapStage.clientWidth < 560) return [b[0] + 60, b[1] + 20, b[2] + 50, b[3] - 40];
  return [b[0] - pad, b[1] - pad, b[2] + pad, b[3] + pad];
}
// the viewBox that fits a region box inside the stage, centred
function fitBox(box) {
  const W = mapStage.clientWidth || 1, H = mapStage.clientHeight || 1, bw = box[2] - box[0], bh = box[3] - box[1];
  const s = Math.min(W / bw, H / bh), vw = W / s, vh = H / s;
  return [box[0] - (vw - bw) / 2, box[1] - (vh - bh) / 2, vw, vh];
}
const mapScale = vb => (mapStage.clientWidth || 1) / vb[2];
function toScreen(x, y, vb = MAPG.vb) { const s = mapScale(vb); return [(x - vb[0]) * s, (y - vb[1]) * s]; }
function inWindow(e) {
  if (state.mapAll) return true;
  const v = state.view, a = yOf(v.u0, v.mode), b = Math.min(yOf(v.u1, v.mode), NOW);
  return (e.y2 ?? e.y) >= a && e.y <= b;
}
function mapBuckets() {
  const pins = new Map(), tray = new Map();
  for (const e of filtered) {
    if (!inWindow(e)) continue;
    for (const p of e.places) {
      const at = MAPDATA.c[p];
      if (at) { if (!pins.has(p)) pins.set(p, { places: [p], x: at[0], y: at[1], ev: new Set() }); pins.get(p).ev.add(e); }
      else { const k = CONT[p] ? p : 'elsewhere'; if (!tray.has(k)) tray.set(k, new Set()); tray.get(k).add(e); }
    }
  }
  return { pins, tray };
}
const topEvent = list => list.slice().sort((a, b) => SCOPE_RANK[a.scope] - SCOPE_RANK[b.scope] || b.y - a.y)[0];
const placeOf = codes => codes.length <= 3 ? codes.map(placeName).join(', ') : codes.slice(0, 2).map(placeName).join(', ') + ' ' + t('morePlaces', { n: codes.length - 2 });
function setViewBox(vb) {
  MAPG.vb = vb;
  mapSvg.setAttribute('viewBox', vb.map(v => v.toFixed(2)).join(' '));
  // three halftones: the coarse world grid, a finer one for regions, and a fine Europe-only grid for its small states
  const s = mapScale(vb), grid = s >= 3.6 && MAPDATA.g[2] && MAPG.region === "europe" ? 2 : s >= 2.2 ? 1 : 0;
  // keep each dot about the same share of its grid cell at any zoom
  mapLand.style.strokeWidth = (MAPDATA.g[grid].step * (grid === 0 ? .62 : .5)).toFixed(2);
  if (grid !== MAPG.grid) { MAPG.grid = grid; MAPG.landKey = ''; }
}
function drawLand(active) {
  const key = MAPG.grid + '|' + [...active].sort().join(',');
  if (key === MAPG.landKey) return;
  MAPG.landKey = key;
  const paths = landPathsFor(MAPG.grid);
  let off = '', on = '';
  for (const [code, d] of Object.entries(paths)) { if (active.has(code)) on += d; else off += d; }
  mapLand.innerHTML = `<path class="land" d="${off}"/><path class="land on" d="${on}"/>`;
}
function renderPins(pop) {
  const { pins, tray } = mapBuckets(), W = mapStage.clientWidth, H = mapStage.clientHeight, size = matchMedia('(max-width:560px)').matches ? 44 : 40; // the .pin width in 10-app.css
  drawLand(new Set(pins.keys()));
  // biggest places first; a pin that would overlap a placed one joins it as a cluster
  const list = [...pins.values()].sort((a, b) => b.ev.size - a.ev.size || a.x - b.x), placed = [];
  for (const p of list) {
    const [sx, sy] = toScreen(p.x, p.y);
    if (sx < -size || sy < -size || sx > W + size || sy > H + size) continue;
    // count badges stick out to the upper right, so pins need a little more than their own width apart
    const hit = placed.find(q => Math.hypot(q.sx - sx, q.sy - sy) < size * 1.08);
    if (hit) { hit.places.push(...p.places); p.ev.forEach(e => hit.ev.add(e)); continue; }
    placed.push({ ...p, places: [...p.places], ev: new Set(p.ev), sx, sy });
  }
  placed.sort((a, b) => a.sx - b.sx);
  // after a flight every pin pops in; otherwise only the places that were not pinned before
  const had = new Set($$('.pin', pinsEl).flatMap(b => b.dataset.places.split('.')));
  let k = 0;
  pinsEl.innerHTML = placed.map(p => {
    const evs = [...p.ev], top = topEvent(evs), n = evs.length, d0 = DOMAIN[top.domains[0]];
    const label = `${placeOf(p.places)}: ${t('nEvents', { n })}`;
    const isNew = pop || !p.places.some(c => had.has(c));
    return `<button class="pin${isNew ? ' pop' : ''}" style="left:${p.sx.toFixed(1)}px;top:${p.sy.toFixed(1)}px;--c:var(--${d0.cv});--k:${isNew ? k++ : 0}" data-places="${esc(p.places.join('.'))}" ` +
      `data-ids="${esc(evs.map(e => e.id).join(' '))}" aria-label="${esc(label)}"><span class="ps">${picto(artOf(top))}</span>${n > 1 ? `<span class="pn">${n}</span>` : ''}</button>`;
  }).join('');
  const order = ['global', 'europe', 'asia', 'africa', 'americas', 'oceania', 'elsewhere'];
  trayEl.innerHTML = `<span class="tray-head">${t('trayHead')}</span>` + order.filter(k => tray.has(k)).map(k => {
    const n = tray.get(k).size, name = k === 'global' ? t('plWorld') : k === 'elsewhere' ? t('elsewhere') : CONT[k].name;
    return `<button class="chip tray-chip" data-tray="${k}" data-name="${esc(name)}" data-ids="${esc([...tray.get(k)].map(e => e.id).join(' '))}">${k === 'global' ? '<span class="flag" aria-hidden="true">🌐</span>' : ''}${esc(name)} <span class="n">${n}</span></button>`;
  }).join('') + (tray.size ? '' : `<span class="tray-none">${t('trayNone')}</span>`);
  const shownN = new Set(placed.flatMap(p => [...p.ev].map(e => e.id))).size;
  MAPG.counts = { pins: shownN, tray: new Set([...tray.values()].flatMap(s => [...s].map(e => e.id))).size };
  $('#mapEmpty').hidden = !!(placed.length || tray.size);
}
function renderMap() {
  if (state.layout !== 'map' || !mapStage.clientWidth) return;
  const region = REGIONS.includes(state.region) ? state.region : 'world', target = fitBox(regionBox(region));
  $$('[data-region]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.region === region)));
  $('#mapAll').checked = !!state.mapAll;
  const v = state.view;
  const ya = Math.max(yOf(v.u0, v.mode), NOW - 13.8e9), yb = yOf(v.u1, v.mode);
  $('#mapRange').textContent = state.mapAll || ya <= NOW - 13.7e9 && yb >= NOW - 1 ? t('mapAllTime') : t('mapRange', { a: fmtYear(ya), b: yb >= NOW - 1 ? t('todayLc') : fmtYear(yb) });
  // a redraw for the same destination (a filter, the status line) leaves a running flight to finish
  const goal = target.join();
  if (MAPG.flight === goal) return;
  const from = MAPG.vb, moving = from && MAPG.region !== region && motionOK();
  MAPG.region = region;
  cancelAnimationFrame(MAPG.anim); MAPG.flight = null;
  if (!moving) { pinsEl.classList.remove('moving'); setViewBox(target); renderPins(!from); return; }
  // fly between regions: pins step aside, the land zooms, then pins pop back in
  MAPG.flight = goal; mapTip.hidden = true;
  pinsEl.classList.add('moving');
  const t0 = performance.now(), dur = 620, active = new Set(mapBuckets().pins.keys());
  const step = now => {
    const p = clamp((now - t0) / dur, 0, 1), e = easeInOut(p);
    // interpolate in log-scale for width so zooming feels even
    const w = Math.exp(lerp(Math.log(from[2]), Math.log(target[2]), e)), h = w * target[3] / target[2];
    const cx = lerp(from[0] + from[2] / 2, target[0] + target[2] / 2, e), cy = lerp(from[1] + from[3] / 2, target[1] + target[3] / 2, e);
    setViewBox([cx - w / 2, cy - h / 2, w, h]); drawLand(active);
    if (p < 1) MAPG.anim = requestAnimationFrame(step);
    else { MAPG.flight = null; pinsEl.classList.remove('moving'); renderPins(true); invalidate('status'); }
  };
  MAPG.anim = requestAnimationFrame(step);
}
function setRegion(r) { if (!REGIONS.includes(r) || r === state.region) return; state.region = r; closePeek(); savePrefs(); invalidate('map', 'status'); }
function showMapTip(pin) {
  const s = mapStage.getBoundingClientRect(), r = pin.getBoundingClientRect(), ids = pin.dataset.ids.split(' '), e = byId.get(ids[0]);
  mapTip.innerHTML = esc(placeOf(pin.dataset.places.split('.'))) + `<span>${ids.length === 1 && e ? esc(hidesTitle() ? t('hiddenCard') : e.title) : t('nEvents', { n: ids.length })}</span>`;
  mapTip.hidden = false;
  const below = r.top - s.top < mapTip.offsetHeight + 12;
  mapTip.classList.toggle('below', below);
  mapTip.style.left = clamp(r.left + r.width / 2 - s.left, 120, s.width - 120) + 'px';
  mapTip.style.top = (below ? r.bottom - s.top + 8 : r.top - s.top - 8) + 'px';
}


