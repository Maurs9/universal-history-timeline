/* ================= data normalisation ================= */
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return 'link'; } };
function normRel(r) {
  const f = fold(r).replace(/[\s-]+/g, '_');
  if (/caused_by|enabled_by|^after$|^cause$|^caused$|because|preceded_by/.test(f)) return 'caused_by';
  if (/led_to|effect|consequence|result|causes|enables|^before$|leads|followed_by/.test(f)) return 'led_to';
  return 'related';
}
const TX_FIELDS = ['title', 'short', 'label', 'summary', 'clue', 'significance'];
function txBundle(src) {
  if (!src || typeof src !== 'object') return null;
  const b = {};
  TX_FIELDS.forEach(k => { if (typeof src[k] === 'string' && src[k].trim()) b[k] = src[k].trim(); });
  if (Array.isArray(src.tags)) b.tags = src.tags.map(String);
  if (src.count && typeof src.count === 'object') b.count = { unit: String(src.count.unit || ''), note: String(src.count.note || ''), rows: arr(src.count.rows).map(r => String(typeof r === 'object' && r ? r.label || '' : r || '')) };
  return Object.keys(b).length ? b : null;
}
function cleanCount(c) {
  if (!c || typeof c !== 'object' || !Array.isArray(c.rows)) return null;
  const text = v => typeof v === 'string' || typeof v === 'number' ? String(v) : '';
  const rows = c.rows.filter(r => r && typeof r === 'object').slice(0, 24).map(r => {
    const o = { label: text(r.label), n: +r.n || 0 }; ['maybe', 'of'].forEach(k => { if (+r[k]) o[k] = +r[k]; }); return o;
  });
  return rows.length ? { symbol: text(c.symbol), unit: text(c.unit), rows, note: text(c.note) } : null;
}
// copy the current language's texts onto the event, falling back to English field by field
function localizeEvent(e) {
  const en = e.tx.en, b = (LANG !== 'en' && e.tx[LANG]) || {};
  TX_FIELDS.forEach(k => e[k] = b[k] || en[k] || '');
  e.tags = b.tags?.length ? b.tags : en.tags;
  e.count = en.count && b.count ? { ...en.count, unit: b.count.unit || en.count.unit, note: b.count.note || en.count.note,
    rows: en.count.rows.map((r, i) => ({ ...r, label: b.count.rows[i] || r.label })) } : en.count;
}
const evHashId = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return 'ev-' + (h >>> 0).toString(36); };
function normalizeEvent(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error(t('errNotObj'));
  const title = String(raw.title ?? raw.name ?? '').trim();
  if (!title) throw new Error(t('errNoTitle'));
  const d = raw.date ?? raw.start ?? raw.year ?? raw.when;
  let y = parseWhen(d);
  if (!Number.isFinite(y)) throw new Error(`"${title}": ${t('errDate')} ${JSON.stringify(d)}`);
  let y2 = parseWhen(raw.end ?? raw.endDate ?? raw.until ?? (d && typeof d === 'object' ? d.end : undefined));
  y = clamp(y, -15e9, NOW);
  if (!Number.isFinite(y2) || y2 <= y) y2 = null; else y2 = Math.min(y2, NOW);
  const domains = [...new Set(arr(raw.domains ?? raw.domain ?? raw.category ?? raw.categories).map(domainKey).filter(Boolean))];
  if (!domains.length) throw new Error(`"${title}": ${t('errDomain')}`);
  let places = [...new Set(arr(raw.places ?? raw.regions ?? raw.region ?? raw.countries ?? raw.country).map(placeKey).filter(Boolean))];
  if (!places.length) places = ['global'];
  const scopeIn = fold(raw.scope ?? raw.scale ?? '');
  const scope = SCOPE[scopeIn] ? scopeIn : y < -4.6e9 ? 'cosmic' : y < -1e5 ? 'planetary' : places.includes('global') ? 'global' : places.length > 2 ? 'continental' : 'national';
  const connections = [];
  arr(raw.connections ?? raw.links).forEach(c => {
    if (typeof c === 'string') connections.push({ id: slug(c), rel: 'related' });
    else if (c && (c.id || c.target)) connections.push({ id: slug(c.id || c.target), rel: normRel(c.rel || c.type || ''), note: String(c.note || ''), note_ro: String(c.note_ro || c.noteRo || '') });
  });
  arr(raw.causes ?? raw.causedBy).forEach(c => connections.push({ id: slug(c), rel: 'caused_by' }));
  arr(raw.effects ?? raw.ledTo).forEach(c => connections.push({ id: slug(c), rel: 'led_to' }));
  const sources = arr(raw.sources ?? raw.references).map(s => typeof s === 'string' ? { url: s } : (s || {}))
    .map(s => ({ url: String(s.url || s.href || ''), title: String(s.title || s.name || host(s.url || s.href)), publisher: String(s.publisher || s.source || host(s.url || s.href)) }))
    .filter(s => /^https?:\/\//i.test(s.url));
  const en = { title, short: String(raw.short || '').trim().slice(0, 40), label: String(raw.label || ''),
    tags: arr(raw.tags).map(String), summary: String(raw.summary ?? raw.description ?? ''), clue: String(raw.clue ?? raw.question ?? ''),
    significance: String(raw.significance ?? raw.why ?? raw.impact ?? ''),
    count: cleanCount(raw.count) };
  const tx = { en };
  LANGS.forEach(l => { if (l !== 'en') { const b = txBundle(raw.i18n?.[l]); if (b) { if (b.short) b.short = b.short.slice(0, 40); tx[l] = b; } } });
  let topics = [...new Set(arr(raw.topics ?? raw.categories_detail ?? raw.subjects).map(x => fold(x).trim()).filter(k => TOPIC[k]))].slice(0, 5);
  if (!topics.length) topics = guessTopics([title, en.tags.join(' '), en.summary].join(' '), domains);
  const e = {
    id: slug(raw.id || title) || slug(title) || evHashId(title + '|' + y), topics, icon: String(raw.icon || DOMAIN[domains[0]].icon).slice(0, 8),
    y, y2, domains, places, scope, era: typeof raw.era === 'string' && ERA[raw.era] ? raw.era : null, connections, sources,
    art: /^[a-z0-9-]{1,40}$/.test(String(raw.art || '')) ? String(raw.art) : '',
    lenses: arr(raw.lenses).map(x => fold(String(x)).trim()).filter(k => k === 'silk'),
    tx, _approx: /^(c\.|ca\.|circa|by c\.|~)/i.test(en.label),
  };
  localizeEvent(e);
  return e;
}
function exportShape(e) {
  const en = e.tx.en, o = { id: e.id, title: en.title, short: en.short || undefined, icon: e.icon, date: { year: Math.round(e.y) } };
  if (e.y2 != null) o.end = { year: Math.round(e.y2) };
  const i18n = {}; LANGS.forEach(l => { if (l !== 'en' && e.tx[l]) i18n[l] = e.tx[l]; });
  Object.assign(o, { label: en.label || undefined, domains: e.domains, places: e.places.map(p => COUNTRIES[p]?.code?.startsWith('x-') ? COUNTRIES[p].name : p),
    scope: e.scope, era: e.era || undefined, tags: en.tags, summary: en.summary, clue: en.clue || undefined, significance: en.significance,
    topics: e.topics, connections: e.connections.map(c => ({ id: c.id, rel: c.rel, note: c.note || undefined, note_ro: c.note_ro || undefined })), sources: e.sources, art: e.art || undefined, lenses: e.lenses?.length ? e.lenses : undefined, count: en.count || undefined, i18n: Object.keys(i18n).length ? i18n : undefined });
  return o;
}

/* ================= the study record =================
   What is stored may come from an older version, a half-written save or a hand-edited backup. */
const RATED = ['difficult', 'review', 'mastered'];
function cleanProgress(v) {
  if (!v || typeof v !== 'object' || !RATED.includes(v.s)) return null;
  const due = num(v.due); if (!Number.isFinite(due) || due < 0) return null;
  const ivlRaw = num(v.ivl), ivl = Number.isFinite(ivlRaw) && ivlRaw >= 0 ? ivlRaw : 0;
  const nRaw = num(v.n), nBase = Number.isFinite(nRaw) && nRaw >= 0 ? Math.floor(nRaw) : 0;
  const h = arr(v.h).filter(x => Array.isArray(x) && Number.isFinite(x[0]) && RATED.includes(x[1])).slice(0, 12);
  const p = { s: v.s, due, ivl, n: Math.max(nBase, h.length), h };
  const fs = v.fs;
  if (fs && typeof fs === 'object' && Number.isFinite(fs.S) && fs.S > 0 && Number.isFinite(fs.D) && fs.D >= 1 && fs.D <= 10 && Number.isFinite(fs.last)) {
    p.fs = { S: fs.S, D: fs.D, last: fs.last };
  }
  return p;
}
const readProgress = v => dict(Object.fromEntries(Object.entries(plain(v)).map(([k, p]) => [k, cleanProgress(p)]).filter(x => x[1])));
const readNotes = v => dict(Object.fromEntries(Object.entries(plain(v)).filter(x => typeof x[1] === 'string')));

/* ================= catalog ================= */
const TOPIC_NAMES = dict(Object.fromEntries(TOPIC_GROUPS.flatMap(g => g.topics.map(x => [x[0], x.slice(1, 3).join(' ')]))));
// everything an event can be found by; built on first search, not for the whole catalogue at boot
const searchText = e => e._s ??= fold([...Object.values(e.tx).flatMap(b => [b.title, b.short, b.summary, b.significance, b.label, (b.tags || []).join(' ')]),
  e.places.map(placeName).join(' '), e.domains.map(d => DOMAIN[d].name).join(' '), ERA[e._era].name,
  e.topics.map(k => fold(TOPIC[k].name) + ' ' + (TOPIC_NAMES[k] || '')).join(' ')].join(' '));
let seedEvents = [], customEvents = [], events = [], byId = new Map(), filtered = [];
let progress = readProgress(store.get('progress', {})), notes = readNotes(store.get('notes', {}));
function buildCatalog() {
  const map = new Map();
  seedEvents.forEach(e => map.set(e.id, e));
  customEvents.forEach(e => map.set(e.id, e));
  byId = map;
  events = [...map.values()];
  events.forEach(localizeEvent);
  events.sort((a, b) => a.y - b.y || a.title.localeCompare(b.title, LOC()));
  for (const e of events) {
    e._era = e.era || eraOf(e.y);
    for (const k of LENS_KEYS) e[LENSES[k].prop] = LENSES[k].of(e);
    e._u = { lin: e.y, log: SCALES.log.to(e.y) };
    e._cont = new Set();
    e.places.forEach(p => { if (CONT[p]) e._cont.add(p); else (COUNTRIES[p]?.cont || []).forEach(c => e._cont.add(c)); });
    e._s = null;
    e._links = [];
  }
  const seen = new Set();
  for (const e of events) for (const c of e.connections) {
    const t = byId.get(c.id); if (!t || t === e) continue;
    const key = [e.id, t.id].sort().join('|'); if (seen.has(key)) continue; seen.add(key);
    const note = { en: c.note || '', ro: c.note_ro || '' };
    e._links.push({ ev: t, rel: c.rel, note });
    t._links.push({ ev: e, rel: c.rel === 'led_to' ? 'caused_by' : c.rel === 'caused_by' ? 'led_to' : 'related', note });
  }
}

