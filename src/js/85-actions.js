/* ================= peek: the events hidden behind a "+N" badge ================= */
const peekEl = document.createElement('div');
peekEl.className = 'peek'; peekEl.id = 'peek'; peekEl.hidden = true; peekEl.setAttribute('role', 'dialog'); peekEl.setAttribute('aria-label', t('peekAria'));
$('#drawer').appendChild(peekEl);
let peekFrom = null, peekList = [];
function openPeek(btn) {
  const host = btn.closest('.mapview') ? mapEl : drawerEl, onMap = host === mapEl;
  if (peekEl.parentElement !== host) host.appendChild(peekEl);
  closePeek();
  peekList = (btn._ids || btn.dataset.ids.split(' ')).map(id => byId.get(id)).filter(Boolean).sort((a, b) => a.y - b.y);
  if (!peekList.length) return;
  const spread = !onMap && peekList[peekList.length - 1].y - peekList[0].y > 0;
  const head = btn.dataset.places ? `${esc(placeOf(btn.dataset.places.split('.')))} · ${t('nEvents', { n: peekList.length })}`
    : btn.dataset.name ? `${esc(btn.dataset.name)} · ${t('nEvents', { n: peekList.length })}` : t('peekHead', { n: peekList.length });
  peekEl.innerHTML = `<div class="peek-head"><b>${head}</b>${spread ? `<button class="link" data-peek-zoom>${t('zIn')}</button>` : ''}</div><ul>` +
    peekList.map((e, k) => `<li style="--k:${k}"><button class="peek-item" data-open="${esc(e.id)}" style="--c:var(--${DOMAIN[e.domains[0]].cv})"><span class="ps">${picto(artOf(e))}</span>` +
      `<span class="pt">${hidesTitle() ? t('hiddenCard') : esc(e.title)}</span><span class="pd">${hidesDate() ? '· · · ·' : esc(fmtSpan(e))}</span></button></li>`).join('') + '</ul>';
  peekFrom = btn; btn.setAttribute('aria-expanded', 'true');
  peekEl.hidden = false;
  const r = btn.getBoundingClientRect(), d = host.getBoundingClientRect(), pw = peekEl.offsetWidth, ph = peekEl.offsetHeight, cx = r.left + r.width / 2 - d.left;
  const HW = host.clientWidth, HH = host.clientHeight;
  const left = clamp(cx - pw / 2, 8, Math.max(8, HW - pw - 8));
  let top = r.top - d.top - ph - 8, below = false;
  if (top < 8) { top = r.bottom - d.top + 8; below = true; }
  top = clamp(top, 8, Math.max(8, HH - ph - 8));
  peekEl.style.left = left + 'px'; peekEl.style.top = top + 'px';
  peekEl.style.setProperty('--po', `${Math.round(cx - left)}px ${below ? 0 : ph}px`);
  peekEl.querySelector('.peek-item')?.focus({ preventScroll: true });
}
// the closed panel is gone at once; an inert copy of it fades where it stood
function fadePeek() {
  if (!motionOK()) return;
  const ghost = peekEl.cloneNode(true), top = peekEl.querySelector('ul')?.scrollTop;
  ghost.removeAttribute('id'); ghost.removeAttribute('role'); ghost.inert = true; ghost.setAttribute('aria-hidden', 'true'); ghost.classList.add('out');
  peekEl.after(ghost); if (top) ghost.querySelector('ul').scrollTop = top;
  setTimeout(() => ghost.remove(), 160);
}
function closePeek(refocus = false) {
  if (peekEl.hidden) return;
  fadePeek();
  peekEl.hidden = true; peekEl.innerHTML = '';
  const from = peekFrom; peekFrom = null;
  if (from) { from.setAttribute('aria-expanded', 'false'); if (refocus && from.isConnected) from.focus({ preventScroll: true }); }
}
peekEl.addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return;
  if (b.dataset.open) { const from = b.querySelector('.ps'); openCard(b.dataset.open, { from }); closePeek(); }
  else if ('peekZoom' in b.dataset) { const list = peekList; closePeek(); fitTo(list); }
});
peekEl.addEventListener('keydown', ev => {
  const items = $$('.peek-item', peekEl), i = items.indexOf(document.activeElement);
  if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); items[(i + (ev.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length]?.focus(); }
  else if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); closePeek(true); }
  else if (ev.key === 'Tab' && !ev.shiftKey && i === items.length - 1) closePeek();
  ev.stopPropagation();
});
document.addEventListener('pointerdown', ev => { if (!peekEl.hidden && !ev.target.closest('.peek, .stack, .pin, .tray-chip')) closePeek(); }, true);

/* ================= small helpers ================= */
let toastT = 0;
function toast(msg) {
  const host = $('#toastHost'), parent = toastHome();
  if (host.parentElement !== parent) { parent.appendChild(host); host.innerHTML = ''; }
  // a toast already on screen changes its words and nods, rather than blinking out to slide in again
  const up = host.firstElementChild;
  if (up && !up.classList.contains('out')) { up.textContent = msg; if (motionOK()) up.animate([{ scale: .96 }, { scale: 1 }], { duration: 200, easing: 'ease-out' }); }
  else host.innerHTML = `<div class="toast" role="status">${esc(msg)}</div>`;
  clearTimeout(toastT);
  toastT = setTimeout(() => {
    const t = host.firstElementChild; if (!t) return;
    if (!motionOK()) { host.innerHTML = ''; return; }
    t.classList.add('out'); toastT = setTimeout(() => { host.innerHTML = ''; }, 210);
  }, 4200);
}
// the last open dialog is the one on top
const toastHome = () => $$('dialog[open]').pop() || document.body;
// a dialog that closes must not take a live message with it
document.addEventListener('close', ev => {
  const host = $('#toastHost');
  if (!ev.target.contains(host)) return;
  host.firstElementChild?.classList.add('still'); toastHome().appendChild(host);
}, true);
function download(name, obj) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' }));
  a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
const TEMPLATE = {
  schema: 'uhlt/1',
  $fields: {
    id: 'Unique, stable id (letters, numbers, dashes). Importing the same id again updates that event.',
    title: 'Required. English title (the default language).',
    short: 'Optional caption for the timeline chart, about 20 characters. Derived from the title if omitted.',
    date: 'Required. A year (1789 or -500), a string ("500 BCE", "66 Ma", "13.8 Ga", "300 ka") or an object: {"year":1789} {"ma":66} {"ga":13.8} {"ka":300} {"ago":12000}.',
    end: 'Optional end of a span, same formats as date.',
    label: 'Optional human-readable date for the card, e.g. "c. 1200–1150 BCE".',
    domains: 'Required, one or more: science, languages, geography, wars, art, philosophy ("Science & Tech" style names also work).',
    places: 'ISO 3166 country codes ("RO", "FR"), continents ("europe", "asia", "africa", "americas", "oceania") or "global". Country names work too.',
    topics: 'Optional categories, 1–4 of: ' + TOPICS.map(x => x.key).join(', ') + '. Guessed from the title and tags if omitted.',
    scope: 'cosmic | planetary | global | continental | regional | national | local (derived if omitted).',
    art: 'Optional pictogram key, e.g. "crown", "dove", "handshake", "flag", "swords", "telescope", "book", "raised-fist", "ballot-box", "web". If omitted, one is chosen from the title and tags.',
    summary: 'What happened, 1–3 sentences.',
    clue: 'Optional recall prompt for study mode. Must not contain the answer.',
    significance: 'Why it mattered: the historical trajectory.',
    connections: '[{"id":"other-event-id","rel":"led_to" | "caused_by" | "related","note":"why they are linked","note_ro":"de ce sunt legate"}]. Reverse links are added automatically.',
    sources: '[{"title":"…","publisher":"…","url":"https://…"}]',
    tags: '["keyword", …] used by search and to pick a pictogram.',
    i18n: 'Optional translations: {"ro": {"title", "short", "label", "summary", "clue", "significance", "tags", "count": {"unit", "note", "rows": ["row label", …]}}}. Any field left out falls back to English. Use Romanian dates like "c. 1200 î.Hr." in "label".',
    count: 'Optional Isotype chart, one symbol per unit: {"unit":"1 symbol = 1 million people","symbol":"person","rows":[{"label":"Before","n":4},{"label":"After","n":2.5,"maybe":0.5}]}. Symbols: person, fish, helmet, book, scroll, tile, square, cloud, mask, page, dino, law. "of" sets a fixed row length; "maybe" draws uncertain units faintly.',
  },
  events: [
    { id: 'union-of-principalities', title: 'Union of Moldavia and Wallachia', short: 'Union of 1859', art: 'handshake', date: { year: 1859 }, label: '24 January 1859',
      domains: ['wars'], places: ['RO'], scope: 'national', tags: ['nation-building', 'Cuza'],
      summary: 'Both principalities elect the same prince, Alexandru Ioan Cuza, creating a personal union that becomes the core of modern Romania.',
      clue: 'Two principalities elect the same prince and so unite without a war.',
      significance: 'Created the Romanian national state that would expand in 1918.',
      connections: [{ id: 'revolutions-1848', rel: 'caused_by' }, { id: 'great-union', rel: 'led_to' }],
      sources: [{ title: 'United Principalities', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/United_Principalities' }],
      i18n: { ro: { title: 'Unirea Principatelor Române', short: 'Mica Unire', label: '24 ianuarie 1859', tags: ['construcție națională', 'Cuza'],
        summary: 'Moldova și Țara Românească îl aleg pe același domnitor, Alexandru Ioan Cuza, iar uniunea personală devine nucleul României moderne.',
        clue: 'Două principate își aleg același domn și se unesc fără război.',
        significance: 'A creat statul național român, care avea să se întregească în 1918.' } } },
    { id: 'transistor', title: 'The transistor is invented', date: '1947', domains: ['science'], places: ['US'], scope: 'global', tags: ['electronics', 'Bell Labs'],
      summary: 'At Bell Labs, Bardeen, Brattain and Shockley demonstrate the point-contact transistor.',
      significance: 'The building block of every modern computer chip.', connections: [{ id: 'www', rel: 'led_to' }],
      i18n: { ro: { title: 'Este inventat tranzistorul', summary: 'La Bell Labs, Bardeen, Brattain și Shockley prezintă tranzistorul cu contact punctiform.' } },
      sources: [{ title: 'Transistor', publisher: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Transistor' }] },
  ],
};

/* ================= actions ================= */
const qEl = $('#q'), sugEl = $('#suggest'), moreBtn = $('#moreBtn'), menuEl = $('#moreMenu'), ovEl = $('#overview');
const mqDark = matchMedia('(prefers-color-scheme: dark)');
let settleT = 0;
function filterMotion() {
  if (!motionOK()) return;
  const t = performance.now(); popUntil = t + 700; settleUntil = t + 420;
  cardsEl.classList.add('settle'); clearTimeout(settleT); settleT = setTimeout(() => cardsEl.classList.remove('settle'), 440);
}
function applyTheme() {
  const root = document.documentElement.classList;
  root.add('theme-swap'); requestAnimationFrame(() => requestAnimationFrame(() => root.remove('theme-swap')));
  document.documentElement.dataset.theme = state.theme === 'auto' ? (mqDark.matches ? 'dark' : 'light') : state.theme;
  readColors(); invalidate('canvas', 'mini', 'chrome', 'rail');
}
function clearFilters() {
  Object.assign(state.f, { domains: new Set(DOMAINS.map(d => d.key)), places: new Set(), scopes: new Set(), topics: new Set(), ...Object.fromEntries(LENS_KEYS.map(k => [k, new Set()])), status: 'all' });
  filterMotion(); savePrefs(); invalidate('filter');
}
function toggleStudy(on = !state.study.on) {
  state.study.on = on;
  if (on && !state.study.title && !state.study.date && !state.study.outcome) state.study.title = true;
  savePrefs(); invalidate('content', 'canvas', 'chrome', 'index');
  if (motionOK()) popUntil = performance.now() + 600;
  toast(t(on ? 'studyOn' : 'studyOff'));
}
const VIEW_ORDER = ['drawer', 'index', 'map'];
function showLayout() {
  const l = state.layout;
  $('#drawer').hidden = l !== 'drawer'; $('#index').hidden = l !== 'index'; mapEl.hidden = l !== 'map'; $('#zoomSeg').hidden = l !== 'drawer';
}
function setLayout(l) {
  if (state.layout === l) return;
  const side = Math.sign(VIEW_ORDER.indexOf(l) - VIEW_ORDER.indexOf(state.layout));
  if (l !== 'drawer' && typeof stopTour === 'function') stopTour();
  closePeek(); state.layout = l; showLayout();
  // the new view slides in from the side its segment sits on; it takes input from the first frame
  if (motionOK()) (l === 'drawer' ? drawerEl : l === 'index' ? $('#index') : mapEl)
    .animate([{ opacity: 0, translate: `${side * 16}px 0` }, { opacity: 1, translate: '0 0' }], { duration: 220, easing: 'cubic-bezier(.2,0,0,1)' });
  if (l === 'index') ixSeen = null;
  if (l === 'map') invalidate('map');
  if (l === 'drawer' && motionOK()) popUntil = performance.now() + 900;
  savePrefs(); invalidate('measure', 'chrome', 'index', 'status');
}
function setRail(open) {
  railEl.classList.toggle('open', open); $('#scrim').hidden = !open; $('#filtersBtn').setAttribute('aria-expanded', String(open));
  // while the drawer covers a narrow screen, Tab stays inside it
  $('#main').inert = $('.top').inert = $('.skip').inert = open && matchMedia('(max-width:900px)').matches;
  if (open) railEl.querySelector('button')?.focus(); else if (matchMedia('(max-width:900px)').matches) $('#filtersBtn').focus();
}
function setMenu(open) { menuEl.hidden = !open; menuEl.inert = !open; moreBtn.setAttribute('aria-expanded', String(open)); if (open) menuEl.querySelector('button')?.focus(); }
function doAct(act) {
  switch (act) {
    case 'import': $('#file').click(); break;
    case 'hub': openHub(); break;
    case 'wikidata': openWikidata(); break;
    case 'order-quiz': orderFiltered(); break;
    case 'tour': if (typeof toggleTour === 'function') toggleTour(); break;
    case 'export':
      download(`history-timeline-${new Date().toISOString().slice(0, 10)}.json`, { schema: 'uhlt/1', exported: new Date().toISOString(), custom: customEvents.map(e => e.id), events: events.map(exportShape), progress, notes, activity, paths: pathAt });
      toast(t('exported')); break;
    case 'template': download('history-events-template.json', TEMPLATE); break;
    case 'help': $('#help').showModal(); break;
    case 'welcome': openWelcome(moreBtn); break;
    case 'study': toggleStudy(); break;
    case 'clear-custom':
      if (!customEvents.length) { toast(t('noImported')); break; }
      if (confirm(t('confirmClear', { n: customEvents.length }))) {
        customEvents = []; store.del('custom'); buildCatalog(); invalidate('filter', 'content', 'index'); toast(t('cleared'));
      } break;
    case 'reset-progress':
      if (confirm(t('confirmReset'))) {
        clearTimeout(noteT);
        progress = dict(); notes = dict(); activity = []; pathAt = dict(); ['progress', 'notes', 'activity', 'paths', 'hubDay'].forEach(store.del); invalidate('filter', 'content', 'index'); toast(t('progressReset'));
      } break;
    case 'review': case 'review-again': startReview(); break;
    case 'clear-filters': clearFilters(); break;
    case 'clear-search': qEl.value = ''; state.f.q = ''; invalidate('filter'); syncHash(); break;
    case 'fit': if (state.layout === 'index') setLayout('drawer'); fitTo(filtered); break;
    case 'close-rail': setRail(false); break;
    case 'clear-lens': LENS_KEYS.forEach(k => state.f[k].clear()); filterMotion(); savePrefs(); invalidate('filter'); break;
    case 'clear-topics': state.f.topics.clear(); filterMotion(); savePrefs(); invalidate('filter'); break;
    case 'copy-link': copyLink(); break;
  }
}

matchMedia('(max-width:900px)').addEventListener('change', () => { if (railEl.classList.contains('open')) setRail(false); });
// the skip link goes to whichever view is showing, and leaves the address bar alone
$('.skip').addEventListener('click', ev => { ev.preventDefault(); (state.layout === 'index' ? $('#index') : state.layout === 'map' ? mapEl : $('#drawer')).focus(); });

/* ================= import ================= */
async function importFiles(files) {
  let added = 0, updated = 0, same = 0, prog = 0, recTotal = 0, recSaved = true; const issues = [];
  const customMap = new Map(customEvents.map(e => [e.id, e])), seedMap = new Map(seedEvents.map(e => [e.id, e]));
  const importedIds = new Set(), countedAdded = new Set(), countedUpdated = new Set();
  for (const file of files) {
    let data;
    try { data = JSON.parse(await file.text()); } catch (err) { issues.push(`${file.name}: ${t('impBadJson')} (${err.message})`); continue; }
    const hasProgress = data && typeof data === 'object' && !Array.isArray(data) && (data.progress || data.notes || data.activity || data.paths);
    if (hasProgress) {
      const m = mergeRecord(data, file.name);
      if (typeof m === 'number') { prog += m; recTotal += m; }
      else { prog += m.prog; recTotal += m.total; recSaved = m.saved && recSaved; }
    }
    let list = Array.isArray(data) ? data : Array.isArray(data?.events) ? data.events : null;
    // a backup holds the whole catalogue: take back only what was imported, so built-in events keep their later corrections
    if (list && hasProgress && data.exported) {
      const own = Array.isArray(data.custom) && new Set(data.custom);
      list = list.filter(r => own ? own.has(slug(r?.id)) : !seedMap.has(slug(r?.id)));
    }
    if (!list) { if (!hasProgress) issues.push(`${file.name}: ${t('impNoList')}`); continue; }
    list.forEach((raw, i) => {
      try {
        const ev = normalizeEvent(raw), s = seedMap.get(ev.id);
        if (s && !customMap.has(ev.id) && JSON.stringify(exportShape(s)) === JSON.stringify(exportShape(ev))) { same++; return; }
        if (!countedAdded.has(ev.id) && !countedUpdated.has(ev.id)) {
          if (customMap.has(ev.id) || byId.has(ev.id)) { updated++; countedUpdated.add(ev.id); }
          else { added++; countedAdded.add(ev.id); }
        }
        customMap.set(ev.id, ev);
        importedIds.add(ev.id);
      } catch (err) { issues.push(`${file.name} · ${t('impItem', { n: i + 1 })}: ${err.message}`); }
    });
  }
  customEvents = [...customMap.values()];
  const savedCustom = store.set('custom', customEvents.map(exportShape));
  const savedProg = store.set('progress', progress);
  const savedNotes = store.set('notes', notes);
  const saved = savedCustom && savedProg && savedNotes && recSaved;
  buildCatalog(); if (motionOK()) popUntil = performance.now() + 900;
  invalidate('filter', 'content', 'index');
  if (hubEl.open) renderHub();
  const parts = [];
  if (added) parts.push(t('impAdded', { n: added })); if (updated) parts.push(t('impUpdated', { n: updated }));
  if (same) parts.push(t('impSame', { n: same }));
  if (prog) parts.push(t('impProg', { n: prog }));
  else if (recTotal) parts.push(t('impRec'));
  toast((parts.length ? parts.join(', ') : t('impNothing')) + (issues.length ? ' · ' + t('impSkipped', { n: issues.length }) : '') +
    (saved ? '' : ' · ' + t('impSession')));
  if (issues.length) {
    console.warn('Import issues', issues);
    $('#noticeBody').innerHTML = `<p>${t('impIssues', { n: issues.length })}</p>` +
      `<ol class="issues">${issues.slice(0, 60).map(i => `<li>${esc(i)}</li>`).join('')}</ol>${issues.length > 60 ? `<p>${t('impMore', { n: issues.length - 60 })}</p>` : ''}`;
    if (!$('#notice').open) $('#notice').showModal();
  }
  return { added, updated, same, skipped: issues.length, saved, merged: recTotal, importedIds };
}

/* ================= search ================= */
let sugIdx = -1, sugList = [];
function renderSuggest() {
  const q = state.f.q.trim();
  if (!q || document.activeElement !== qEl) { sugEl.hidden = true; qEl.setAttribute('aria-expanded', 'false'); qEl.removeAttribute('aria-activedescendant'); return; }
  sugList = filtered.map(e => ({ e, s: query ? query.score(e) : 0 })).sort((a, b) => b.s - a.s || a.e.y - b.e.y).slice(0, 8).map(x => x.e);
  sugIdx = sugList.length ? 0 : -1;
  const note = txt => `<li class="s-empty" role="presentation">${txt}</li>`;
  const hiddenN = sugList.length ? 0 : events.filter(e => query?.test(e)).length;
  sugEl.innerHTML = sugList.length ? (query?.corrected ? note(esc(t('sugFixed', { x: query.corrected }))) : '') +
    sugList.map((e, i) => `<li role="option" id="sg-${i}" data-open="${esc(e.id)}" aria-selected="${i === sugIdx}" style="--c:var(--${DOMAIN[e.domains[0]].cv})">` +
    `<span class="s-sym">${picto(artOf(e))}</span><span class="s-title">${hidesTitle() ? t('hiddenCard') : esc(e.title)}</span><span class="s-date">${hidesDate() ? '· · · ·' : esc(fmtSpan(e))}</span></li>`).join('')
    : hiddenN ? note(esc(t('sugHidden', { n: hiddenN }))) + `<li role="option" id="sg-reset" class="s-act" aria-selected="false" data-reset>${t('resetFilters')}</li>`
    : note(t('sugEmpty')) + t('sugTry').split('|').map((x, i) => `<li role="option" id="sg-eg${i}" class="chip s-eg" aria-selected="false" data-q="${esc(x)}">${esc(x)}</li>`).join('');
  sugEl.hidden = false; qEl.setAttribute('aria-expanded', 'true');
  if (sugIdx >= 0) qEl.setAttribute('aria-activedescendant', 'sg-0'); else qEl.removeAttribute('aria-activedescendant');
}
const sugOptions = () => $$('[role=option]', sugEl);
function moveSuggest(d) {
  const opts = sugEl.hidden ? [] : sugOptions(); if (!opts.length) return;
  sugIdx = sugIdx < 0 ? (d > 0 ? 0 : opts.length - 1) : (sugIdx + d + opts.length) % opts.length;
  opts.forEach((li, i) => li.setAttribute('aria-selected', String(i === sugIdx)));
  qEl.setAttribute('aria-activedescendant', opts[sugIdx].id); opts[sugIdx].scrollIntoView({ block: 'nearest' });
}
qEl.addEventListener('input', () => runSearch(qEl.value));
qEl.addEventListener('focus', () => { warmSearch(); renderSuggest(); });
function closeSuggest() { sugEl.hidden = true; qEl.setAttribute('aria-expanded', 'false'); qEl.removeAttribute('aria-activedescendant'); }
// focus that comes straight back keeps the list
qEl.addEventListener('blur', () => setTimeout(() => { if (document.activeElement !== qEl) closeSuggest(); }, 120));
qEl.addEventListener('keydown', ev => {
  if (ev.key === 'ArrowDown') { ev.preventDefault(); moveSuggest(1); }
  else if (ev.key === 'ArrowUp') { ev.preventDefault(); moveSuggest(-1); }
  else if (ev.key === 'Enter') {
    ev.preventDefault();
    const eg = !sugEl.hidden && sugOptions()[sugIdx]?.dataset.q;
    if (eg) runSearch(eg);
    else if (sugList[sugIdx]) { closeSuggest(); openCard(sugList[sugIdx].id); }
    else if (filtered.length) fitTo(filtered); else if (sugEl.querySelector('[data-reset]')) clearFilters();
  }
  else if (ev.key === 'Escape') { if (!sugEl.hidden) closeSuggest(); else if (qEl.value) { qEl.value = ''; state.f.q = ''; invalidate('filter'); syncHash(); } else qEl.blur(); }
});
function runSearch(q) { qEl.value = state.f.q = q; computeFiltered(); invalidate('filtered'); renderSuggest(); syncHash(); }
sugEl.addEventListener('mousedown', ev => {
  ev.preventDefault();
  const eg = ev.target.closest('[data-q]'); if (eg) return runSearch(eg.dataset.q);
  if (ev.target.closest('[data-reset]')) { clearFilters(); computeFiltered(); return renderSuggest(); }
  const li = ev.target.closest('[data-open]'); if (!li) return;
  openCard(li.dataset.open, { from: li.querySelector('.s-sym') }); closeSuggest();
});

