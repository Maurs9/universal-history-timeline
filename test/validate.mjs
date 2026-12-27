// Data & i18n checks: node test/validate.mjs
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const src = join(dirname(fileURLToPath(import.meta.url)), '..', 'src');
const read = p => readFileSync(join(src, p), 'utf8');
const json = p => JSON.parse(read(p));
const list = p => readdirSync(join(src, p)).filter(f => f.endsWith('.json')).sort().map(f => join(p, f));
const walk = dir => readdirSync(dir).flatMap(name => {
  const full = join(dir, name);
  return statSync(full).isDirectory() ? walk(full) : [full];
});
const errs = [], bad = (w, m) => errs.push(`${w}: ${m}`);

// Helper to extract balanced Object.assign(I18N.en|ro, { ... }) calls without executing DOM code
function extractI18nAssigns(code) {
  const out = [];
  const re = /Object\.assign\(I18N\.(en|ro),\s*\{/g;
  let m;
  while ((m = re.exec(code))) {
    let i = m.index + m[0].length - 1, depth = 0, str = null, esc = false, tmplStack = [];
    for (; i < code.length; i++) {
      const ch = code[i];
      if (esc) { esc = false; continue; }
      if (str) {
        if (ch === '\\') { esc = true; continue; }
        if (str === '`' && ch === '$' && code[i + 1] === '{') { tmplStack.push(depth); str = null; i++; continue; }
        if (ch === str) str = null;
        continue;
      }
      if (ch === '"' || ch === "'" || ch === '`') { str = ch; continue; }
      if (ch === '/' && code[i + 1] === '/') { while (i < code.length && code[i] !== '\n') i++; continue; }
      if (ch === '/' && code[i + 1] === '*') { i += 2; while (i < code.length && !(code[i] === '*' && code[i + 1] === '/')) i++; i++; continue; }
      if (ch === '{') depth++;
      else if (ch === '}') {
        if (tmplStack.length && depth === tmplStack[tmplStack.length - 1]) { tmplStack.pop(); str = '`'; continue; }
        depth--;
        if (depth === 0) { i++; break; }
      }
    }
    if (code[i] === ')') i++;
    out.push(code.slice(m.index, i) + ';');
  }
  return out;
}

// 1. Evaluate real vocabularies (DOMAIN, CONT, COUNTRIES, SCOPE, TOPIC) from src/js/10-vocabulary.js
const vocabCtx = vm.createContext({
  NOW: 2026,
  LANG: 'en',
  dict: (o = {}) => Object.assign(Object.create(null), o),
  fold: s => String(s ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase(),
  slug: s => String(s ?? '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  dual: (obj, prop, en, ro) => Object.defineProperty(obj, prop, { get: () => en || ro, enumerable: true, configurable: true }),
  roRegion: () => null,
});
vm.runInContext(
  read('js/05-language.js').replace(/\bconst RO\b/, 'var RO') + '\n' +
  read('js/10-vocabulary.js')
    .replace(/\bconst (DOMAINS|DOMAIN|CONTINENTS|CONT|COUNTRIES|SCOPES|SCOPE|TOPICS|TOPIC)\b/g, 'var $1'),
  vocabCtx
);
const DOM = Object.keys(vocabCtx.DOMAIN);
const CONT_KEYS = new Set(Object.keys(vocabCtx.CONT));
const COUNTRY_KEYS = new Set(Object.keys(vocabCtx.COUNTRIES));
const PLACE_KEYS = new Set([...CONT_KEYS, ...COUNTRY_KEYS]);
const SCOPE = Object.keys(vocabCtx.SCOPE);
const TOPIC_KEYS = new Set(Object.keys(vocabCtx.TOPIC));

// 2. Evaluate real PG and CS keys from src/js/*pictogram*.js
const pictoCtx = vm.createContext({
  DOMAINS: [],
  hashIdx: s => [...s].reduce((a, c) => a + c.charCodeAt(0), 0),
});
const pictoJs = readdirSync(join(src, 'js'))
  .filter(f => /pictogram/.test(f) && f.endsWith('.js'))
  .sort()
  .map(f => read(join('js', f))
    .replace(/\bconst (PG|CS)\b/g, 'var $1'))
  .join('\n');
vm.runInContext(pictoJs, pictoCtx);
const PG = pictoCtx.PG || {};
const CS = pictoCtx.CS || {};

// 3. Extract BIG_SIX keys from src/js/75-paths.js
const bigSixMatch = read('js/75-paths.js').match(/const BIG_SIX\s*=\s*(\{[^}]+\})/);
if (!bigSixMatch) throw new Error('validate: could not find BIG_SIX in src/js/75-paths.js');
const BIG_SIX_KEYS = new Set(Object.keys(vm.runInNewContext(`(${bigSixMatch[1]})`)));

// 4. Validate events
const REL = ['led_to', 'caused_by', 'related'];
const INV_REL = { led_to: 'caused_by', caused_by: 'led_to', related: 'related' };
const events = list('data/events').flatMap(p => json(p).map(e => ({ ...e, _f: p })));
const ids = new Map(), arts = new Map(), usedCountries = new Set();
const year = d => d && typeof d === 'object' ? ('year' in d ? d.year : 'ka' in d ? -d.ka * 1e3 : 'ma' in d ? -d.ma * 1e6 : 'ga' in d ? -d.ga * 1e9 : NaN) : NaN;
const edgeRel = new Map();
const incoming = new Set();

for (const e of events) {
  if (ids.has(e.id)) bad(e.id, 'duplicate id');
  ids.set(e.id, e);
  if (arts.has(e.art)) bad(e.id, `pictogram "${e.art}" already used by ${arts.get(e.art)}`);
  arts.set(e.art, e.id);
  for (const c of e.connections || []) incoming.add(c.id);
}

for (const e of events) {
  for (const k of ['title', 'short', 'label', 'summary', 'clue', 'significance']) {
    if (!e[k]?.trim()) bad(e.id, `missing ${k}`);
    if (!e.i18n?.ro?.[k]?.trim()) bad(e.id, `missing ro.${k}`);
  }
  const y0 = year(e.date);
  if (!Number.isFinite(y0)) bad(e.id, 'bad date');
  else if (e.end) {
    const y1 = year(e.end);
    if (!Number.isFinite(y1)) bad(e.id, 'bad end date');
    else if (y1 <= y0) bad(e.id, 'end is not after start');
  }
  if (!e.domains?.length || e.domains.some(d => !DOM.includes(d))) bad(e.id, 'bad domains');
  if (!e.places?.length) bad(e.id, 'no places');
  else for (const pl of e.places) {
    if (!PLACE_KEYS.has(pl)) bad(e.id, `unknown place "${pl}"`);
    else if (!CONT_KEYS.has(pl)) usedCountries.add(pl);
  }
  if (!SCOPE.includes(e.scope)) bad(e.id, 'bad scope');
  if (!(e.topics?.length >= 1 && e.topics.length <= 4)) bad(e.id, 'needs 1-4 topics');
  else for (const tp of e.topics) if (!TOPIC_KEYS.has(tp)) bad(e.id, `unknown topic "${tp}"`);
  if ((e.tags?.length || 0) !== (e.i18n?.ro?.tags?.length || 0)) bad(e.id, 'tags and ro.tags differ in length');
  if (e.count) {
    if (!Object.hasOwn(CS, e.count.symbol)) bad(e.id, `unknown count.symbol "${e.count.symbol}"`);
    if (!e.count.unit?.trim() || !Array.isArray(e.count.rows) || !e.count.rows.length) bad(e.id, 'incomplete count');
    const rc = e.i18n?.ro?.count;
    if (!rc || !rc.unit?.trim() || !Array.isArray(rc.rows) || rc.rows.length !== e.count.rows?.length) bad(e.id, 'incomplete or mismatched ro.count');
  }
  if (!(e.sources?.length >= 2)) bad(e.id, 'needs two sources');
  for (const s of e.sources || []) if (!/^https:\/\//.test(s.url) || !s.title?.trim() || !s.publisher?.trim()) bad(e.id, `bad source ${s.url}`);
  if (!e.connections?.length && !incoming.has(e.id)) bad(e.id, 'no connections');
  const seenTargets = new Set();
  for (const c of e.connections || []) {
    if (!ids.has(c.id) || c.id === e.id) bad(e.id, `link to unknown "${c.id}"`);
    if (!REL.includes(c.rel)) bad(e.id, `bad rel ${c.rel}`);
    if (!c.note?.trim() || !c.note_ro?.trim()) bad(e.id, `link to ${c.id} lacks a note`);
    if (seenTargets.has(c.id)) bad(e.id, `duplicate link to "${c.id}"`);
    seenTargets.add(c.id);
    const revKey = `${c.id}\0${e.id}`;
    if (edgeRel.has(revKey) && REL.includes(c.rel) && edgeRel.get(revKey) !== INV_REL[c.rel]) {
      bad(e.id, `contradictory bidirectional link with "${c.id}": ${e.id}->${c.id} is "${c.rel}" but ${c.id}->${e.id} is "${edgeRel.get(revKey)}"`);
    }
    edgeRel.set(`${e.id}\0${c.id}`, c.rel);
  }
  if (!Object.hasOwn(PG, e.art)) bad(e.id, `pictogram "${e.art}" is not drawn`);
}

// 5. Validate cedillas / combining cedillas across ALL of src/
const cedillaRe = /[şţŞŢ]|[st]\u0327|\\u015[ef]|\\u016[23]/i;
for (const file of walk(src)) {
  if (!/\.(json|js|css|html)$/i.test(file)) continue;
  const text = readFileSync(file, 'utf8');
  if (cedillaRe.test(text)) bad(relative(src, file), 'cedilla ş/ţ instead of comma-below ș/ț');
}

// 6. Validate periods.json
const pids = new Set();
for (const p of json('data/periods.json')) {
  if (pids.has(p.id)) bad(p.id, 'duplicate period');
  pids.add(p.id);
  if (!Number.isFinite(p.start) || !Number.isFinite(p.end) || !(p.end > p.start)) bad(p.id, 'bad span');
  if (!p.places?.length || p.places.some(pl => !PLACE_KEYS.has(pl))) bad(p.id, 'bad places');
  if (!p.kind?.trim()) bad(p.id, 'missing kind');
  if (!/^https:\/\//.test(p.url || '')) bad(p.id, `bad period url ${p.url}`);
  if (!p.ro?.name?.trim()) bad(p.id, 'no Romanian name');
  if (!p.ro?.short?.trim()) bad(p.id, 'no Romanian short name');
}

// 7. Validate paths/*.json
const pathIds = new Set();
for (const f of list('data/paths')) {
  const p = json(f);
  if (!p.id?.trim() || pathIds.has(p.id)) bad(f, `missing or duplicate path id "${p.id}"`);
  pathIds.add(p.id);
  for (const k of ['title', 'title_ro', 'intro', 'intro_ro']) if (!p[k]?.trim()) bad(f, `missing ${k}`);
  const stepIds = new Set();
  (p.steps || []).forEach((s, i) => {
    if (!ids.has(s.id)) bad(f, `step ${i + 1} unknown event "${s.id}"`);
    if (stepIds.has(s.id)) bad(f, `step ${i + 1} duplicate event "${s.id}"`);
    stepIds.add(s.id);
    if (!s.note?.trim() || !s.note_ro?.trim() || !s.think?.q?.trim() || !s.think?.q_ro?.trim()) bad(f, `step ${i + 1} incomplete`);
    if (!BIG_SIX_KEYS.has(s.think?.c)) bad(f, `step ${i + 1} bad think.c "${s.think?.c}"`);
  });
}

// 8. Validate map.json centroid coverage
const mapData = json('data/map.json');
const checkCentroid = (code, label) => {
  const pt = mapData.c?.[code];
  if (!Array.isArray(pt) || pt.length !== 2 || !Number.isFinite(pt[0]) || !Number.isFinite(pt[1])) bad('map.json', `missing centroid for ${label} "${code}"`);
  else if (pt[0] < 0 || pt[0] > mapData.w || pt[1] < 0 || pt[1] > mapData.h) bad('map.json', `out-of-bounds centroid for ${label} "${code}": [${pt}]`);
};
for (const code of COUNTRY_KEYS) if (/^[A-Z]{2}$/.test(code)) checkCentroid(code, 'vocabulary country');
for (const code of usedCountries) checkCentroid(code, 'event place');

// 9. Validate I18N parity across I18N.en, I18N.ro, shell.html data-i/data-ia, and literal t('key') calls
const i18nCtx = vm.createContext({
  PL: () => '',
  nEv: () => '',
  nfmt: () => '',
  dec: x => x,
  deRo: () => '',
  LANG: 'en',
  DOMAINS: [],
  CONTINENTS: [],
  SCOPES: [],
});
const jsFiles = readdirSync(join(src, 'js')).filter(f => f.endsWith('.js')).sort();
vm.runInContext(read('js/30-strings.js').replace(/\bconst I18N\b/, 'var I18N'), i18nCtx);
for (const f of jsFiles) {
  const code = read(join('js', f));
  for (const stmt of extractI18nAssigns(code)) vm.runInContext(stmt, i18nCtx);
}
const I18N = i18nCtx.I18N;
for (const k of Object.keys(I18N.en)) if (!(k in I18N.ro)) bad('i18n', `I18N.en.${k} missing from I18N.ro`);
const shell = read('shell.html');
const shellKeys = new Set();
for (const m of shell.matchAll(/\bdata-i="([^"]+)"/g)) shellKeys.add(m[1]);
for (const m of shell.matchAll(/\bdata-ia="([^"]+)"/g)) for (const part of m[1].split(';')) {
  const [, k] = part.split(':');
  if (k?.trim()) shellKeys.add(k.trim());
}
for (const k of shellKeys) if (!(k in I18N.ro)) bad('i18n', `shell.html key "${k}" missing from I18N.ro`);
const tCalls = new Set();
for (const f of jsFiles) {
  const code = read(join('js', f));
  for (const m of code.matchAll(/\bt\(\s*(['"])([A-Za-z0-9_]+)\1\s*[,)]/g)) tCalls.add(m[2]);
}
for (const k of tCalls) {
  if (!(k in I18N.en)) bad('i18n', `t('${k}') missing from I18N.en`);
  if (!(k in I18N.ro)) bad('i18n', `t('${k}') missing from I18N.ro`);
}

if (errs.length) { console.error(errs.join('\n')); console.error(`${errs.length} problem(s)`); process.exit(1); }
console.log(`${events.length} events, ${pids.size} periods, ${pathIds.size} paths, ${Object.keys(PG).length} pictograms, ${Object.keys(I18N.en).length}/${Object.keys(I18N.ro).length} i18n keys: OK`);
