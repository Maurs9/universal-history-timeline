/* ================= shareable links =================
   The hash mirrors what you are looking at (open event, time window, layout, filters, search, language, map region),
   so the address bar is always a link back to this exact view. */
const LAYOUT_NAME = { drawer: 'timeline', index: 'list', map: 'map' }, LAYOUT_KEY = dict({ timeline: 'drawer', list: 'index', map: 'map' });
const rnd = (u, mode) => mode === 'log' ? +u.toFixed(4) : Math.round(u * 10) / 10;
function stateToHash() {
  const f = state.f, h = new URLSearchParams(), v = state.view;
  if (pullEl.open && pull.path) { h.set('path', pull.path.id); h.set('step', pull.path.i + 1); }
  else if (pullEl.open && pull.id && !pull.session) h.set('event', pull.id);
  h.set('view', LAYOUT_NAME[state.layout]);
  h.set('t', [v.mode, rnd(v.u0, v.mode), rnd(v.u1, v.mode)].join('_'));
  if (f.domains.size !== DOMAINS.length) h.set('d', [...f.domains].join('.'));
  if (f.places.size) h.set('p', [...f.places].join('.'));
  if (f.scopes.size) h.set('s', [...f.scopes].join('.'));
  if (f.topics.size) h.set('c', [...f.topics].join('.'));
  for (const k of LENS_KEYS) if (f[k].size) h.set(LENSES[k].hash, [...f[k]].join('.'));
  if (f.status !== 'all') h.set('st', f.status);
  if (f.q.trim()) h.set('q', f.q.trim());
  if (state.layout === 'map' && state.region !== 'world') h.set('m', state.region);
  if (state.layout === 'map' && state.mapAll) h.set('all', '1');
  if (state.cal === 'he') h.set('cal', 'he');
  h.set('lang', LANG);
  return '#' + h.toString();
}
let hashT = 0, linkedPath = null;
function syncHash(now = false) {
  clearTimeout(hashT);
  const write = () => { try { const nh = stateToHash(); if (nh !== location.hash) history.replaceState(null, '', nh); } catch {} };
  if (now) write(); else hashT = setTimeout(write, 300);
}
// returns the event to open, if any; legacy "#card=id" and "#event=id" links still work
function applyHash(hash) {
  const raw = String(hash || '').replace(/^#/, ''); if (!raw) return null;
  const h = new URLSearchParams(raw), f = state.f, list = k => (h.get(k) || '').split('.').filter(Boolean);
  if (h.has('lang') && LANGS.includes(h.get('lang'))) state.lang = h.get('lang');
  if (h.has('cal')) state.cal = h.get('cal') === 'he' ? 'he' : 'ce';
  if (LAYOUT_KEY[h.get('view')]) state.layout = LAYOUT_KEY[h.get('view')];
  const t = (h.get('t') || '').split('_');
  if (SCALES[t[0]] && t.length === 3 && t.slice(1).every(x => x !== '' && isFinite(x))) state.view = clampView({ mode: t[0], u0: +t[1], u1: +t[2] });
  if (h.has('d')) { const rawD = h.get('d').trim(); if (!rawD) f.domains = new Set(); else { const d = list('d').filter(k => DOMAIN[k]); if (d.length) f.domains = new Set(d); } }
  if (h.has('p') || h.has('t')) f.places = new Set(list('p').map(placeKey).filter(Boolean));
  if (h.has('s') || h.has('t')) f.scopes = new Set(list('s').filter(k => SCOPE[k]));
  if (h.has('c') || h.has('t')) f.topics = new Set(list('c').filter(k => TOPIC[k]));
  for (const k of LENS_KEYS) { const L = LENSES[k]; if (h.has(L.hash) || h.has('t')) f[k] = new Set(list(L.hash).filter(x => L.map[x])); }
  { const on = LENS_KEYS.find(k => h.has(LENSES[k].hash)); if (on) state.lens = on; }
  if (h.has('t') && !h.has('d')) f.domains = new Set(DOMAINS.map(d => d.key));
  f.status = ['all', 'due', 'new', 'difficult', 'review', 'mastered'].includes(h.get('st')) ? h.get('st') : h.has('t') ? 'all' : f.status;
  if (h.has('q')) f.q = h.get('q').slice(0, 200);
  if (h.has('m')) state.region = REGIONS.includes(h.get('m')) ? h.get('m') : 'world'; else if (h.get('view') === 'map') state.region = 'world';
  if (h.get('view') === 'map') state.mapAll = h.get('all') === '1';
  linkedPath = PATH[h.get('path')] ? { id: h.get('path'), i: Math.max(0, (+h.get('step') || 1) - 1) } : null;
  return h.get('event') || h.get('card');
}
function copyText(text) {
  const fallback = () => {
    const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0';
    (document.querySelector('dialog[open]') || document.body).appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch {} ta.remove(); return ok;
  };
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text).then(() => true, fallback);
  return Promise.resolve(fallback());
}
function copyLink() {
  syncHash(true);
  copyText(location.href).then(ok => toast(ok ? t(location.protocol === 'file:' ? 'linkCopiedLocal' : 'linkCopied') : t('linkFail')));
}

/* ================= boot ================= */
function init() {
  loadPrefs();
  const linked = applyHash(location.hash);
  qEl.value = state.f.q;
  LANG = state.lang || ((navigator.languages || [navigator.language]).some(l => /^ro\b/i.test(l || '')) ? 'ro' : 'en');
  applyStatic(); renderEras();
  try {
    JSON.parse($('#seed').textContent).events.forEach((r, i) => { try { seedEvents.push(normalizeEvent(r)); } catch (err) { console.warn('Seed event', i, err.message); } });
  } catch (err) { console.error('Seed catalog could not be read', err); }
  arr(store.get('custom', [])).forEach(r => { try { customEvents.push(normalizeEvent(r)); } catch {} });
  buildCatalog();
  $('#bm1').innerHTML = picto('bang'); $('#bm2').innerHTML = picto('pyramid'); $('#bm3').innerHTML = picto('book');
  mqDark.addEventListener('change', () => { if (state.theme === 'auto') applyTheme(); });
  showLayout();
  applyTheme();
  const ro = new ResizeObserver(() => invalidate('measure')); ro.observe(drawerEl); ro.observe(ovEl); ro.observe(mapStage);
  if (document.fonts) document.fonts.ready.then(() => invalidate('measure'));
  if (motionOK()) popUntil = performance.now() + 1400;
  invalidate('filter', 'measure');
  if (linkedPath) setTimeout(() => startPath(linkedPath.id, linkedPath.i), 120); else if (linked) setTimeout(() => openCard(linked), 120); else syncHash();
  // a link pasted into this same tab only changes the hash
  addEventListener('hashchange', () => {
    if (location.hash === stateToHash()) return;
    const prevLang = LANG, prevCal = state.cal, id = applyHash(location.hash);
    qEl.value = state.f.q;
    if (state.lang && state.lang !== prevLang) setLang(state.lang);
    else if (state.cal !== prevCal) setCal(state.cal, false, true);
    else invalidate('filter', 'measure', 'chrome', 'index', 'rail');
    showLayout(); invalidate('map');
    if (linkedPath) startPath(linkedPath.id, linkedPath.i); else if (id && byId.has(id)) openCard(id); else if (pullEl.open && !pull.session) closePull();
  });
}
init();
})();
