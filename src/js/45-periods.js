/* ================= periods: empires, dynasties and states as spans above the rows ================= */
const PERIODS = /*@periods*/.map(p => ({ ...p, places: p.places.map(placeKey).filter(Boolean) }));
PERIODS.forEach(p => { dual(p, 'label', p.name, p.ro?.name); dual(p, 'tag', p.short, p.ro?.short); p._cont = new Set(p.places.flatMap(c => CONT[c] ? [c] : COUNTRIES[c]?.cont || [])); });
const periodsEl = $('#periods'), PLANE = 18, KIND_RANK = { empire: 0, caliphate: 0, dynasty: 1, kingdom: 2, republic: 2, state: 2, culture: 3 };
// a period matches a place filter by country, or by continent for continent chips
const periodMatches = (p, places) => [...places].some(k => CONT[k] ? p._cont.has(k) : p.places.includes(k));
// periods overlapping an event's date in the same countries (or continent-wide events in that continent)
function periodsOf(e) {
  const lo = e.y, hi = e.y2 ?? e.y;
  return PERIODS.filter(p => p.start <= hi && p.end >= lo && e.places.some(k => CONT[k] ? k !== 'global' && p._cont.has(k) : p.places.includes(k)))
    .sort((a, b) => a.start - b.start);
}
let periodLayout = { list: [], lanes: 0, of: 0 };
// lanes are packed by years, not pixels, so bars keep their lane while you zoom
function layoutPeriods() {
  GEO.ptrack = 0; periodLayout = { list: [], lanes: 0, of: 0 };
  if (!state.periods) return;
  const places = state.f.places, filtered = places.size ? PERIODS.filter(p => periodMatches(p, places)) : PERIODS;
  const maxLanes = GEO.w < 560 ? 2 : places.size ? 4 : 3, laneEnd = [];
  const order = filtered.slice().sort((a, b) => (KIND_RANK[a.kind] ?? 99) - (KIND_RANK[b.kind] ?? 99) || (b.end - b.start) - (a.end - a.start));
  const list = [];
  for (const p of order) {
    let lane = laneEnd.findIndex(end => end < p.start - (p.end - p.start) * .01);
    if (lane < 0 && laneEnd.length < maxLanes) lane = laneEnd.length;
    if (lane < 0) continue;
    laneEnd[lane] = p.end; list.push({ p, lane });
  }
  periodLayout = { list, lanes: laneEnd.length, of: filtered.length };
  if (laneEnd.length) GEO.ptrack = laneEnd.length * PLANE + 6;
}
const periodPool = new Map();
function renderPeriods() {
  const keep = new Set(), y0 = GEO.top0 + 2;
  for (const { p, lane } of periodLayout.list) {
    let x0 = px(p.start), x1 = px(Math.min(p.end, NOW));
    if (x1 < GEO.keyX || x0 > GEO.w) continue;
    if (x1 - x0 < 3) continue;
    // keep the visible part of a long bar (and its label) on screen
    x0 = Math.max(x0, GEO.keyX + 1); x1 = Math.min(x1, GEO.w + 2);
    keep.add(p.id);
    let b = periodPool.get(p.id);
    if (!b) {
      b = document.createElement('button'); b.type = 'button'; b.className = 'period'; b.dataset.period = p.id;
      periodPool.set(p.id, b); periodsEl.appendChild(b);
    }
    const w = x1 - x0, label = w > 46 ? p.tag : '', lk = LANG + '|' + state.cal;
    if (b._l !== label) { b.textContent = label; b._l = label; }
    if (b._lang !== lk) { b.setAttribute('aria-label', `${p.label.includes(p.tag) ? '' : p.tag + ', '}${p.label}, ${fmtYear(p.start)} – ${fmtYear(p.end)}`); b._lang = lk; }
    b.style.transform = `translate(${x0.toFixed(1)}px,${(y0 + lane * PLANE).toFixed(1)}px)`;
    b.style.width = w.toFixed(1) + 'px';
    b.classList.toggle('narrow', w < 14);
  }
  for (const [id, b] of periodPool) if (!keep.has(id)) { b.remove(); periodPool.delete(id); }
  let key = rowLabelEls.get('_periods');
  if (periodLayout.lanes) {
    if (!key) { key = document.createElement('div'); key.className = 'rowlabel periodkey'; rowLabelEls.set('_periods', key); rowLabelsEl.appendChild(key); }
    const txt = `<b>${t('periodsKey')}</b>`;
    if (key._h !== txt + LANG) { key.innerHTML = txt; key._h = txt + LANG; key.title = periodLayout.of > periodLayout.list.length ? t('periodsMore') : ''; }
    key.style.transform = `translateY(${(GEO.top0 + GEO.ptrack / 2 - 12).toFixed(1)}px)`;
  } else if (key) { key.remove(); rowLabelEls.delete('_periods'); }
}

