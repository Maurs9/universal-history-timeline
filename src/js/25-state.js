/* ================= scales ================= */
const SCALES = {
  log: { to: y => -Math.log10(Math.max(NOW + 1 - y, 1)), from: u => NOW + 1 - Math.pow(10, -u), min: -10.2, max: 0, minSpan: 0.004 },
  lin: { to: y => y, from: u => u, min: -14.2e9, max: NOW + 12, minSpan: 2 },
};
const uOf = (y, mode) => SCALES[mode].to(y);
const yOf = (u, mode) => SCALES[mode].from(u);

/* ================= state ================= */
const state = {
  theme: 'auto', layout: 'drawer', lang: null, region: 'world', mapAll: false, periods: true,
  view: { mode: 'log', u0: SCALES.log.min, u1: SCALES.log.max },
  study: { on: false, title: true, date: false, outcome: false },
  f: { domains: new Set(DOMAINS.map(d => d.key)), places: new Set(), scopes: new Set(), topics: new Set(), sapiens: new Set(), nexus: new Set(), big: new Set(), silk: new Set(), status: 'all', q: '' },
  lens: 'sapiens',
  hover: null, active: null, openConts: new Set(),
};
function loadPrefs() {
  const p = store.get('prefs', null); if (!p) return;
  if (p.theme) state.theme = p.theme;
  if (LANGS.includes(p.lang)) state.lang = p.lang;
  if (LENSES[p.lens]) state.lens = p.lens;
  if (['index', 'drawer', 'map'].includes(p.layout)) state.layout = p.layout;
  if (typeof p.region === 'string') state.region = p.region;
  state.mapAll = !!p.mapAll;
  if (typeof p.periods === 'boolean') state.periods = p.periods;
  if (p.view && SCALES[p.view.mode] && isFinite(p.view.u0) && isFinite(p.view.u1)) state.view = p.view;
  if (p.study) Object.assign(state.study, p.study);
  if (p.f) {
    if (Array.isArray(p.f.domains)) state.f.domains = new Set(p.f.domains.filter(d => DOMAIN[d]));
    if (Array.isArray(p.f.places)) state.f.places = new Set(p.f.places);
    if (Array.isArray(p.f.scopes)) state.f.scopes = new Set(p.f.scopes.filter(s => SCOPE[s]));
    if (Array.isArray(p.f.topics)) state.f.topics = new Set(p.f.topics.filter(s => TOPIC[s]));
    for (const k of LENS_KEYS) if (Array.isArray(p.f[k])) state.f[k] = new Set(p.f[k].filter(s => LENSES[k].map[s]));
    if (typeof p.f.status === 'string') state.f.status = p.f.status;
  }
  if (Array.isArray(p.openConts)) state.openConts = new Set(p.openConts);
}
let prefTimer = 0;
function writePrefs() {
  clearTimeout(prefTimer); prefTimer = 0;
  store.set('prefs', {
    theme: state.theme, lang: state.lang, layout: state.layout, region: state.region, mapAll: state.mapAll, periods: state.periods, view: state.view, study: state.study, openConts: [...state.openConts],
    f: { domains: [...state.f.domains], places: [...state.f.places], scopes: [...state.f.scopes], topics: [...state.f.topics], ...Object.fromEntries(LENS_KEYS.map(k => [k, [...state.f[k]]])), status: state.f.status }, lens: state.lens,
  });
}
function savePrefs() { clearTimeout(prefTimer); prefTimer = setTimeout(writePrefs, 250); syncHash(); }
// a change made just before reload or closing the tab must not be lost to the debounce
addEventListener('pagehide', () => { if (prefTimer) writePrefs(); });


