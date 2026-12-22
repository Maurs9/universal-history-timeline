// Data checks: node test/validate.mjs
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const src = join(dirname(fileURLToPath(import.meta.url)), '..', 'src');
const json = p => JSON.parse(readFileSync(join(src, p), 'utf8'));
const list = p => readdirSync(join(src, p)).filter(f => f.endsWith('.json')).sort().map(f => join(p, f));
const errs = [], bad = (w, m) => errs.push(`${w}: ${m}`);
const pg = readdirSync(join(src, 'js')).filter(f => /pictogram/.test(f)).map(f => readFileSync(join(src, 'js', f), 'utf8')).join('\n');
const hasArt = k => new RegExp(`(^|[\\s,{])(['"]?)${k}\\2\\s*(:|\\()`, 'm').test(pg);
const DOM = ['science', 'languages', 'geography', 'wars', 'art', 'philosophy'], REL = ['led_to', 'caused_by', 'related'];
const SCOPE = ['cosmic', 'planetary', 'global', 'continental', 'regional', 'national', 'local'];
const events = list('data/events').flatMap(p => json(p).map(e => ({ ...e, _f: p }))), ids = new Map(), arts = new Map();
const year = d => 'year' in d ? d.year : 'ka' in d ? -d.ka * 1e3 : 'ma' in d ? -d.ma * 1e6 : 'ga' in d ? -d.ga * 1e9 : NaN;
for (const e of events) { if (ids.has(e.id)) bad(e.id, 'duplicate id'); ids.set(e.id, e); if (arts.has(e.art)) bad(e.id, `pictogram "${e.art}" already used by ${arts.get(e.art)}`); arts.set(e.art, e.id); }
for (const e of events) {
  for (const k of ['title', 'short', 'label', 'summary', 'clue', 'significance']) { if (!e[k]?.trim()) bad(e.id, `missing ${k}`); if (!e.i18n?.ro?.[k]?.trim()) bad(e.id, `missing ro.${k}`); }
  if (!Number.isFinite(year(e.date))) bad(e.id, 'bad date'); else if (e.end && year(e.end) <= year(e.date)) bad(e.id, 'end is not after start');
  if (!e.domains?.length || e.domains.some(d => !DOM.includes(d))) bad(e.id, 'bad domains');
  if (!e.places?.length) bad(e.id, 'no places'); if (!SCOPE.includes(e.scope)) bad(e.id, 'bad scope');
  if (!(e.topics?.length >= 1 && e.topics.length <= 4)) bad(e.id, 'needs 1-4 topics');
  if ((e.tags?.length || 0) !== (e.i18n?.ro?.tags?.length || 0)) bad(e.id, 'tags and ro.tags differ in length');
  if (!(e.sources?.length >= 2)) bad(e.id, 'needs two sources');
  for (const s of e.sources || []) if (!/^https:\/\//.test(s.url) || !s.title || !s.publisher) bad(e.id, `bad source ${s.url}`);
  if (!e.connections?.length && !events.some(o => o.connections?.some(c => c.id === e.id))) bad(e.id, 'no connections');
  for (const c of e.connections || []) { if (!ids.has(c.id) || c.id === e.id) bad(e.id, `link to unknown "${c.id}"`); if (!REL.includes(c.rel)) bad(e.id, `bad rel ${c.rel}`); if (!c.note || !c.note_ro) bad(e.id, `link to ${c.id} lacks a note`); }
  if (!hasArt(e.art)) bad(e.id, `pictogram "${e.art}" is not drawn`);
  if (/[şţŞŢ]/.test(JSON.stringify(e))) bad(e.id, 'cedilla ş/ţ instead of comma-below ș/ț');
}
const pids = new Set();
for (const p of json('data/periods.json')) { if (pids.has(p.id)) bad(p.id, 'duplicate period'); pids.add(p.id); if (!(p.end > p.start)) bad(p.id, 'bad span'); if (!p.ro?.name) bad(p.id, 'no Romanian name'); }
for (const f of list('data/paths')) { const p = json(f); p.steps.forEach((s, i) => { if (!ids.has(s.id)) bad(f, `step ${i + 1} unknown event "${s.id}"`); if (!s.note || !s.note_ro || !s.think?.q || !s.think?.q_ro) bad(f, `step ${i + 1} incomplete`); }); }
if (errs.length) { console.error(errs.join('\n')); console.error(`${errs.length} problem(s)`); process.exit(1); }
console.log(`${events.length} events, ${pids.size} periods, ${list('data/paths').length} paths: OK`);
