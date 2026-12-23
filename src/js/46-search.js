/* ================= search: forgiving matching and ranking, Romanian with or without diacritics ================= */
Object.assign(I18N.en, { sugFixed: 'Showing results for “{x}”', sugTry: '1848|Romania|19th century|printing press',
  sugHidden: v => v.n === 1 ? '1 match is hidden by your filters.' : `${v.n} matches are hidden by your filters.` });
Object.assign(I18N.ro, { sugFixed: 'Rezultate pentru „{x}”', sugTry: '1848|România|secolul XIX|tipar',
  sugHidden: v => v.n === 1 ? 'Un rezultat este ascuns de filtre.' : `${v.n} ${PL(v.n, 'rezultat', 'rezultate', 'de rezultate')} sunt ascunse de filtre.` });
const STOP = new Set('a al ale ai an and at cu de din in la le lui o of on pe si the to un'.split(' '));
const wordsIn = s => ' ' + fold(s).split(/[^a-z0-9]+/).filter(Boolean).join(' ') + ' ';
// strips the commonest Romanian and English endings, so "revoluția" also finds "revoluțiile"
const stemOf = w => { const m = w.match(/^(.{4,}?)(iilor|ilor|elor|ului|iile|ile|ele|lor|ul|ii|ia|ie|ea|ei|es|le|a|e|i|u|s)$/); return m ? m[1] : w; };
const wordCache = new WeakMap();
function searchWords(e) {
  let c = wordCache.get(e); const src = searchText(e);
  if (!c || c.src !== src) {
    const tx = Object.values(e.tx);
    wordCache.set(e, c = { src, all: wordsIn(src), title: wordsIn(tx.map(b => (b.title || '') + ' ' + (b.short || '')).join(' ')), tags: wordsIn(tx.flatMap(b => b.tags || []).join(' ')) });
  }
  return c;
}
// index a large catalogue in idle moments once the search box is in use, so the first letter typed doesn't pay for all of it
let warming = false;
function warmSearch() {
  if (warming) return; warming = true;
  let i = 0;
  const later = window.requestIdleCallback || (fn => setTimeout(fn, 16));
  const step = () => {
    const until = performance.now() + 8;
    while (i < events.length && performance.now() < until) searchWords(events[i++]);
    if (i < events.length) later(step); else warming = false;
  };
  later(step);
}
let placeNames = null;
// country and continent names in both languages: "romania" means the country, not every word starting with "roman"
function placeCode(w) {
  if (!placeNames) {
    placeNames = new Map(Object.entries(NAME_TO_CODE));
    for (const code of Object.keys(COUNTRIES)) if (/^[A-Z]{2}$/.test(code)) { const ro = roRegion(code); if (ro) placeNames.set(fold(ro), code); }
    for (const c of CONTINENTS) if (c.key !== 'global') { placeNames.set(c.key, c.key); placeNames.set(fold(RO.cont[c.key]), c.key); }
  }
  return placeNames.get(w);
}
// edit distance with swapped neighbours, abandoned once it passes max
function editWithin(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return false;
  let two = null, one = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]; let best = i;
    for (let j = 1; j <= b.length; j++) {
      let d = Math.min(one[j] + 1, cur[j - 1] + 1, one[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d = Math.min(d, two[j - 2] + 1);
      cur[j] = d; best = Math.min(best, d);
    }
    if (best > max) return false;
    two = one; one = cur;
  }
  return one[b.length] <= max;
}
let vocab = { of: null, list: [] };
function nearWords(w) {
  if (vocab.of !== events) {
    const n = new Map();
    for (const e of events) for (const x of new Set(searchWords(e).all.split(' '))) if (x.length > 3 && !/^\d+$/.test(x)) n.set(x, (n.get(x) || 0) + 1);
    vocab = { of: events, list: [...n].sort((a, b) => b[1] - a[1]).map(x => x[0]) };
  }
  const max = w.length >= 8 ? 2 : 1;
  const hits = vocab.list.filter(x => editWithin(w, x, max));
  return (max > 1 && hits.some(x => editWithin(w, x, 1)) ? hits.filter(x => editWithin(w, x, 1)) : hits).slice(0, 4);
}
const ROMAN = { i: 1, v: 5, x: 10 };
const romanNum = s => [...s].reduce((n, c, i, a) => n + (ROMAN[c] < ROMAN[a[i + 1]] ? -ROMAN[c] : ROMAN[c]), 0);
function parseQuery(raw) {
  let q = fold(raw).trim(); if (!q) return null;
  const terms = [], years = [];
  let century = null, corrected = false;
  const cm = q.match(/\bsec(?:olul|\.)?\s*(?:al[\s-]+)?([ivx]+|\d{1,2})(?:[\s-]*lea)?(?:\s*(i\.\s?hr\.?|i\.?hr\.?|bce|bc)(?=\s|$))?(?![a-z0-9])/)
    || q.match(/\b(\d{1,2})(?:st|nd|rd|th)?[\s-]+century\b(?:\s*(i\.\s?hr\.?|i\.?hr\.?|bce|bc)(?=\s|$))?/);
  if (cm) {
    const n = /\d/.test(cm[1]) ? +cm[1] : romanNum(cm[1]);
    if (n) { century = cm[2] ? [-100 * n, -100 * (n - 1) - 1] : [100 * (n - 1) + 1, 100 * n]; q = q.replace(cm[0], ' '); }
  }
  q = q.replace(/\b(\d+)\s*(?:i\.\s?hr\.?|i\.?hr\.?|bce|bc)(?=\s|$)/g, (_, y) => { years.push(-y); return ' '; });
  q = q.replace(/(^|\s)(?:i\.\s?hr\.?|i\.?hr\.?|bce|bc)(?=\s|$)/g, '$1');
  let words = q.split(/[^a-z0-9]+/).filter(Boolean);
  if (words.length > 1) words = words.filter(w => !STOP.has(w));
  for (const w of words) {
    if (/^\d{3,4}$/.test(w)) { years.push(+w); continue; }
    const place = placeCode(w), stem = stemOf(w);
    let alts = place || stem === w ? [' ' + w] : [' ' + w, ' ' + stem];
    const inPlace = e => place && (CONT[place] ? e._cont.has(place) : e.places.includes(place));
    if (w.length >= 4 && !/\d/.test(w) && !events.some(e => inPlace(e) || alts.some(a => searchWords(e).all.includes(a)))) {
      const near = nearWords(w);
      if (near.length) { alts = near.map(x => ' ' + x + ' '); corrected = near[0]; }
    }
    terms.push({ w, place, alts, inPlace });
  }
  const phrase = wordsIn(raw).trimEnd();
  const yearHit = (e, y) => Math.round(e.y) === y ? 2 : e.y2 != null && e.y <= y && e.y2 >= y ? 1 : y > 0 && searchWords(e).all.includes(` ${y} `) ? .5 : 0;
  const inCentury = e => e.y <= century[1] && (e.y2 ?? e.y) >= century[0];
  return {
    corrected,
    test: e => (!century || inCentury(e)) && years.every(y => yearHit(e, y)) &&
      terms.every(x => x.inPlace(e) || x.alts.some(a => searchWords(e).all.includes(a))),
    score(e) {
      const s = searchWords(e);
      let n = 6 - SCOPE_RANK[e.scope];
      for (const x of terms) n += s.title.includes(` ${x.w} `) ? 100 : s.title.includes(' ' + x.w) ? 75 : x.alts.some(a => s.title.includes(a)) ? 60
        : s.tags.includes(' ' + x.w) ? 40 : x.inPlace(e) ? 30 : 10;
      for (const y of years) n += yearHit(e, y) * 60;
      if (century && e.y >= century[0]) n += 20;
      if (terms.length && s.title.includes(phrase)) n += s.title.startsWith(phrase) ? 90 : 60;
      return n;
    },
  };
}
