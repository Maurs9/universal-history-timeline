/* ================= scales ================= */
const SCALES = dict({
  log: { to: y => -Math.log10(Math.max(NOW + 1 - y, 1)), from: u => NOW + 1 - Math.pow(10, -u), min: -10.2, max: 0, minSpan: 0.004 },
  lin: { to: y => y, from: u => u, min: -14.2e9, max: NOW + 12, minSpan: 2 },
});
const uOf = (y, mode) => SCALES[mode].to(y);
const yOf = (u, mode) => SCALES[mode].from(u);

/* ================= state ================= */
const state = {
  theme: 'auto', cal: 'ce', layout: 'drawer', lang: null, region: 'world', mapAll: false, periods: true,
  view: { mode: 'log', u0: SCALES.log.min, u1: SCALES.log.max },
  study: { on: false, title: true, date: false, outcome: false },
  f: { domains: new Set(DOMAINS.map(d => d.key)), places: new Set(), scopes: new Set(), topics: new Set(), sapiens: new Set(), nexus: new Set(), big: new Set(), silk: new Set(), status: 'all', q: '' },
  lens: 'sapiens',
  hover: null, active: null, openConts: new Set(),
};
function loadPrefs() {
  const p = plain(store.get('prefs', null)), texts = v => arr(v).filter(x => typeof x === 'string');
  if (['auto', 'light', 'dark'].includes(p.theme)) state.theme = p.theme;
  if (['ce', 'he'].includes(p.cal)) state.cal = p.cal;
  if (LANGS.includes(p.lang)) state.lang = p.lang;
  if (LENSES[p.lens]) state.lens = p.lens;
  if (['index', 'drawer', 'map'].includes(p.layout)) state.layout = p.layout;
  if (typeof p.region === 'string' && REGIONS.includes(p.region)) state.region = p.region;
  state.mapAll = !!p.mapAll;
  if (typeof p.periods === 'boolean') state.periods = p.periods;
  if (SCALES[p.view?.mode] && Number.isFinite(p.view.u0) && Number.isFinite(p.view.u1)) state.view = clampView(p.view);
  for (const k of Object.keys(state.study)) if (typeof p.study?.[k] === 'boolean') state.study[k] = p.study[k];
  if (p.f) {
    // no row switched on is a choice; rows that no longer exist are not
    const doms = Array.isArray(p.f.domains) && p.f.domains.filter(d => DOMAIN[d]);
    if (doms && (doms.length || !p.f.domains.length)) state.f.domains = new Set(doms);
    if (Array.isArray(p.f.places)) state.f.places = new Set(texts(p.f.places));
    if (Array.isArray(p.f.scopes)) state.f.scopes = new Set(p.f.scopes.filter(s => SCOPE[s]));
    if (Array.isArray(p.f.topics)) state.f.topics = new Set(p.f.topics.filter(s => TOPIC[s]));
    for (const k of LENS_KEYS) if (Array.isArray(p.f[k])) state.f[k] = new Set(p.f[k].filter(s => LENSES[k].map[s]));
    if (['all', 'due', 'new', ...RATED].includes(p.f.status)) state.f.status = p.f.status;
  }
  if (Array.isArray(p.openConts)) state.openConts = new Set(texts(p.openConts));
}
let prefTimer = 0;
function writePrefs() {
  clearTimeout(prefTimer); prefTimer = 0;
  store.set('prefs', {
    theme: state.theme, cal: state.cal, lang: state.lang, layout: state.layout, region: state.region, mapAll: state.mapAll, periods: state.periods, view: state.view, study: state.study, openConts: [...state.openConts],
    f: { domains: [...state.f.domains], places: [...state.f.places], scopes: [...state.f.scopes], topics: [...state.f.topics], ...Object.fromEntries(LENS_KEYS.map(k => [k, [...state.f[k]]])), status: state.f.status }, lens: state.lens,
  });
}
function savePrefs() { clearTimeout(prefTimer); prefTimer = setTimeout(writePrefs, 250); syncHash(); }
// a change made just before reload or closing the tab must not be lost to the debounce
addEventListener('pagehide', () => { if (prefTimer) writePrefs(); });


