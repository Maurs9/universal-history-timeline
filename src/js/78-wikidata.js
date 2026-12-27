/* ================= import from Wikidata =================
   Live SPARQL search on query.wikidata.org (CC0 data). The learner picks an event type, an optional country and years,
   reviews the results (most-linked first, already-present ones marked) and imports only what they tick. */
const WD_PRESETS = [
  ['battle', 'Q178561', ['wars'], ['states'], 'Battles', 'Bătălii'],
  ['siege', 'Q188055', ['wars'], ['states'], 'Sieges', 'Asedii'],
  ['treaty', 'Q131569', ['philosophy', 'wars'], ['states', 'rights'], 'Treaties', 'Tratate'],
  ['revolution', 'Q10931', ['wars'], ['rights', 'states'], 'Revolutions', 'Revoluții'],
  ['rebellion', 'Q124734', ['wars'], ['rights'], 'Rebellions and uprisings', 'Răscoale și rebeliuni'],
  ['expedition', 'Q2401485', ['geography'], ['exploration'], 'Expeditions', 'Expediții'],
  ['earthquake', 'Q7944', ['geography'], ['earth'], 'Earthquakes', 'Cutremure'],
  ['eruption', 'Q7692360', ['geography'], ['earth'], 'Volcanic eruptions', 'Erupții vulcanice'],
  ['epidemic', 'Q44512', ['geography', 'science'], ['medicine'], 'Epidemics', 'Epidemii'],
].map(([key, q, domains, topics, en, ro]) => { const o = { key, q, domains, topics }; dual(o, 'name', en, ro); return o; });
const wdEl = $('#wd'), wdResults = $('#wdResults'), wdStatus = $('#wdStatus');
let wdRows = [], wdBusy = null;
const toAstroYear = y => y < 0 ? y + 1 : y;
const safeDecode = (s, fallback = '') => { try { return decodeURIComponent(s); } catch { return fallback; } };
function wdQuery({ q, cc, from, to, limit }) {
  const country = /^[A-Z]{2}$/.test(cc) ? `?item (wdt:P17|wdt:P276/wdt:P17) ?ctry . ?ctry wdt:P297 "${cc}" .` : '';
  return `SELECT ?item ?links (SAMPLE(?en) AS ?enL) (SAMPLE(?ro) AS ?roL) (SAMPLE(?enD) AS ?enDesc) (SAMPLE(?roD) AS ?roDesc)
  (MIN(?date) AS ?start) (MAX(?end) AS ?stop) (SAMPLE(?cc) AS ?code) (SAMPLE(?enWiki) AS ?enW) (SAMPLE(?roWiki) AS ?roW) WHERE {
  { SELECT DISTINCT ?item ?links WHERE {
      ?item wdt:P31/wdt:P279? wd:${q} ; wikibase:sitelinks ?links ; (wdt:P585|wdt:P580) ?d .
      FILTER(YEAR(?d) >= ${toAstroYear(from)} && YEAR(?d) <= ${toAstroYear(to)})
      ${country}
    } ORDER BY DESC(?links) LIMIT ${limit} }
  ?item (wdt:P585|wdt:P580) ?date .
  OPTIONAL { ?item wdt:P582 ?end }
  OPTIONAL { ?item wdt:P17 ?c2 . ?c2 wdt:P297 ?cc }
  OPTIONAL { ?enWiki schema:about ?item ; schema:isPartOf <https://en.wikipedia.org/> . }
  OPTIONAL { ?roWiki schema:about ?item ; schema:isPartOf <https://ro.wikipedia.org/> . }
  OPTIONAL { ?item rdfs:label ?en FILTER(LANG(?en) = "en") }
  OPTIONAL { ?item rdfs:label ?ro FILTER(LANG(?ro) = "ro") }
  OPTIONAL { ?item schema:description ?enD FILTER(LANG(?enD) = "en") }
  OPTIONAL { ?item schema:description ?roD FILTER(LANG(?roD) = "ro") }
} GROUP BY ?item ?links ORDER BY DESC(?links)`;
}
// RDF dates use astronomical years: 0000 is 1 BCE, -0490 is 491 BCE
function wdYear(v) {
  const m = String(v || '').match(/^(-?)(\d+)-/); if (!m) return NaN;
  const y = +m[2] * (m[1] ? -1 : 1);
  return y <= 0 ? y - 1 : y;
}
const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
function wdToEvent(r, preset) {
  const v = k => r[k]?.value || '';
  const itemUrl = v('item').replace(/^http:\/\/www\.wikidata\.org\//, 'https://www.wikidata.org/');
  const qid = itemUrl.split('/').pop(), en = v('enL') || v('roL') || qid, y = wdYear(v('start')), y2 = wdYear(v('stop'));
  const cc = v('code'), sources = [];
  if (v('enW')) sources.push({ title: safeDecode(v('enW').split('/wiki/')[1] || '', en).replace(/_/g, ' ') || en, publisher: 'Wikipedia', url: v('enW') });
  if (v('roW')) sources.push({ title: safeDecode(v('roW').split('/wiki/')[1] || '', en).replace(/_/g, ' ') || en, publisher: 'Wikipedia (ro)', url: v('roW') });
  sources.push({ title: `${en} (${qid})`, publisher: 'Wikidata', url: itemUrl });
  const ev = { id: 'wd-' + qid.toLowerCase(), title: cap(en), date: { year: y }, domains: preset.domains, topics: preset.topics,
    places: cc && COUNTRIES[cc] ? [cc] : [], summary: cap(v('enDesc')), tags: ['wikidata', preset.key], sources };
  if (Number.isFinite(y2) && y2 > y) ev.end = { year: y2 };
  if (v('roL') || v('roDesc')) ev.i18n = { ro: { title: cap(v('roL') || en), summary: cap(v('roDesc')) } };
  return ev;
}
function wdKnown(ev) {
  const urls = new Set(ev.sources.map(s => s.url));
  return byId.has(ev.id) || events.some(e => e.sources.some(s => urls.has(s.url)));
}
let wdStatusState = null;
function setWdStatus(key, vars = {}, tone = '') {
  wdStatusState = key ? { key, vars, tone } : null;
  wdStatus.textContent = key ? t(key, vars) : '';
  wdStatus.dataset.tone = tone;
}
function fillWdSelects() {
  const typeVal = $('#wdType').value, ctryVal = $('#wdCountry').value;
  $('#wdType').innerHTML = WD_PRESETS.map(p => `<option value="${p.key}" ${p.key === typeVal ? 'selected' : ''}>${esc(p.name)}</option>`).join('');
  const codes = Object.values(COUNTRIES).filter(c => /^[A-Z]{2}$/.test(c.code)).sort((a, b) => a.name.localeCompare(b.name, LOC()));
  $('#wdCountry').innerHTML = `<option value="">${esc(t('wdAnyCountry'))}</option>` + codes.map(c => `<option value="${c.code}" ${c.code === ctryVal ? 'selected' : ''}>${flag(c.code)} ${esc(c.name)}</option>`).join('');
}
function renderWdResults() {
  if (!wdRows.length) { wdResults.innerHTML = ''; updateWdCount(); return; }
  wdResults.innerHTML = wdRows.map((r, i) => {
    const e = r.ev, known = r.known, title = LANG === 'ro' && e.i18n?.ro?.title || e.title, sum = LANG === 'ro' && e.i18n?.ro?.summary || e.summary;
    return `<li><label class="wd-row${known ? ' known' : ''}"><input type="checkbox" data-wd="${i}" ${r.on ? 'checked' : ''} ${known ? 'disabled' : ''}>` +
      `<span class="wd-date">${esc(fmtYear(e.date.year))}</span><span class="wd-main"><b>${esc(title)}</b>${sum ? `<small>${esc(sum)}</small>` : ''}</span>` +
      `<span class="wd-meta">${e.places[0] ? `${flag(e.places[0])} ${esc(placeName(e.places[0]))}` : ''}${known ? `<em>${t('wdKnown')}</em>` : ''}</span></label></li>`;
  }).join('');
  updateWdCount();
}
function updateWdCount() {
  const n = wdRows.filter(r => r.on && !r.known).length;
  $('#wdImport').disabled = !n; $('#wdImport').textContent = t('wdImportN', { n });
}
async function wdSearch() {
  const preset = WD_PRESETS.find(p => p.key === $('#wdType').value) || WD_PRESETS[0];
  const from = parseInt($('#wdFrom').value, 10), to = parseInt($('#wdTo').value, 10);
  const opts = { q: preset.q, cc: $('#wdCountry').value, from: Number.isFinite(from) ? from : -3000, to: Number.isFinite(to) ? to : NOW, limit: +$('#wdLimit').value || 50 };
  wdBusy?.abort(); wdBusy = new AbortController();
  setWdStatus('wdSearching'); wdRows = []; renderWdResults(); $('#wdGo').disabled = true;
  try {
    const url = 'https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(wdQuery(opts));
    const res = await fetch(url, { headers: { Accept: 'application/sparql-results+json' }, signal: wdBusy.signal });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json(), seen = new Set();
    wdRows = data.results.bindings.map(r => wdToEvent(r, preset)).filter(e => Number.isFinite(e.date.year) && !seen.has(e.id) && seen.add(e.id))
      .sort((a, b) => a.date.year - b.date.year).map(ev => { const known = wdKnown(ev); return { ev, known, on: !known }; });
    if (wdRows.length) setWdStatus('wdFound', { n: wdRows.length, k: wdRows.filter(r => r.known).length });
    else setWdStatus('wdNone');
    renderWdResults();
  } catch (err) {
    if (err.name === 'AbortError') return;
    setWdStatus('wdError', { m: err.message }, 'off');
  } finally { $('#wdGo').disabled = false; }
}
function openWikidata() {
  fillWdSelects();
  renderWdResults();
  wdEl.showModal();
}
function refreshWikidata() {
  if (!wdEl.open) return;
  fillWdSelects();
  if (wdStatusState) setWdStatus(wdStatusState.key, wdStatusState.vars, wdStatusState.tone);
  renderWdResults();
}
wdEl.addEventListener('close', () => { wdBusy?.abort(); wdBusy = null; if (wdStatusState?.key === 'wdSearching') setWdStatus(''); });
new MutationObserver(() => { if (wdEl.open) refreshWikidata(); }).observe(document.documentElement, { attributeFilter: ['lang'] });
$('#wdForm').addEventListener('submit', ev => { ev.preventDefault(); wdSearch(); });
wdResults.addEventListener('change', ev => { const i = ev.target.dataset.wd; if (i != null) { wdRows[+i].on = ev.target.checked; updateWdCount(); } });
$('#wdAll').addEventListener('click', () => { const on = wdRows.some(r => !r.on && !r.known); wdRows.forEach(r => { if (!r.known) r.on = on; }); renderWdResults(); });
$('#wdImport').addEventListener('click', async () => {
  const list = wdRows.filter(r => r.on && !r.known).map(r => r.ev); if (!list.length) return;
  const res = await importFiles([new File([JSON.stringify({ schema: 'uhlt/1', events: list })], 'wikidata.json', { type: 'application/json' })]);
  const imported = res?.importedIds || new Set();
  let count = 0;
  wdRows.forEach(r => { if (r.on && imported.has(r.ev.id)) { r.known = true; r.on = false; count++; } });
  renderWdResults();
  if (!res?.saved) setWdStatus('saveFail', {}, 'off');
  else if (count) setWdStatus('wdImported', { n: count }, 'ok');
  else setWdStatus('impNothing', {}, 'off');
});

