/* ================= filter rail ================= */
const railEl = $('#rail');
// the rail is patched in place, not replaced: the nodes survive a click, so switches, chevrons and chips
// can move to their new state and an open country list doesn't replay its entrance
function patchKids(a, b) {
  const old = [...a.childNodes], next = [...b.childNodes];
  next.forEach((n, i) => {
    const o = old[i];
    if (!o) return a.appendChild(n);
    if (o.nodeName !== n.nodeName || o.dataset?.fk !== n.dataset?.fk) return o.replaceWith(n);
    if (o.isEqualNode(n)) return;
    if (o.nodeType !== 1) { o.nodeValue = n.nodeValue; return; }
    for (const { name } of [...o.attributes]) if (!n.hasAttribute(name)) o.removeAttribute(name);
    for (const { name, value } of [...n.attributes]) if (o.getAttribute(name) !== value) o.setAttribute(name, value);
    patchKids(o, n);
  });
  old.slice(next.length).forEach(o => o.remove());
}
function renderRail() {
  const now = Date.now(), f = state.f;
  const fk = railEl.contains(document.activeElement) ? document.activeElement.dataset.fk : null, top = railEl.scrollTop;
  const dc = {}, pc = {}, sc = {}, tc = {}, sapc = {}, stc = { all: 0, due: 0, new: 0, difficult: 0, review: 0, mastered: 0 };
  const byCont = {}, others = new Set();
  for (const e of events) {
    e.places.forEach(p => { if (CONT[p]) return; const cs = COUNTRIES[p]?.cont || []; if (!cs.length) others.add(p); cs.forEach(c => (byCont[c] ||= new Set()).add(p)); });
    const miss = soleMiss(e, now); if (miss === null) continue;
    const counts = facet => !miss || miss === facet;
    if (counts('domains')) e.domains.forEach(d => dc[d] = (dc[d] || 0) + 1);
    if (counts('places')) { e._cont.forEach(c => pc[c] = (pc[c] || 0) + 1); e.places.forEach(p => { if (!CONT[p]) pc[p] = (pc[p] || 0) + 1; }); }
    if (counts('scopes')) sc[e.scope] = (sc[e.scope] || 0) + 1;
    if (counts('topics')) e.topics.forEach(k => tc[k] = (tc[k] || 0) + 1);
    const L = LENSES[state.lens]; if (e[L.prop] && counts(L.f)) sapc[e[L.prop]] = (sapc[e[L.prop]] || 0) + 1;
    if (counts('status')) { stc.all++; const s = statusOf(e, now); if (s === 'due' || s === 'new') stc[s]++; if (progress[e.id]) stc[progress[e.id].s]++; }
  }
  const byName = (a, b) => COUNTRIES[a].name.localeCompare(COUNTRIES[b].name, LOC());
  const chip = (key, label, n, icon = '') => `<button class="chip" data-fk="pl-${esc(key)}" data-place="${esc(key)}" aria-pressed="${f.places.has(key)}"${n ? '' : ' data-empty'}>` +
    `${icon ? `<span class="flag" aria-hidden="true">${icon}</span>` : ''}${esc(label)} <span class="n">${n || 0}</span></button>`;
  const doms = DOMAINS.map(d => `<li><button class="dom" data-fk="dom-${d.key}" data-dom="${d.key}" aria-pressed="${f.domains.has(d.key)}" style="--c:var(--${d.cv})">` +
    `<span class="dsym">${picto(DOMAIN_ART[d.key])}</span><span class="dname">${esc(d.name)}</span><span class="n">${dc[d.key] || 0}</span><span class="switch" aria-hidden="true"></span></button>` +
    `<button class="only" data-fk="only-${d.key}" data-only="${d.key}" aria-label="${esc(t('onlyAria', { d: d.name }))}">${t('only')}</button></li>`).join('');
  const conts = CONTINENTS.filter(c => c.key !== 'global').map(c => {
    const list = [...(byCont[c.key] || [])].sort(byName); if (!list.length) return '';
    const open = state.openConts.has(c.key);
    return `<li><div class="cont-row">${chip(c.key, c.name, pc[c.key])}<button class="disclose" data-fk="dc-${c.key}" data-cont="${c.key}" aria-expanded="${open}" ` +
      `aria-controls="ct-${c.key}">${t('nCountries', { n: list.length })}</button></div>` +
      `<div class="countries chips" id="ct-${c.key}" ${open ? '' : 'hidden'}>${list.map(p => chip(p, COUNTRIES[p].name, pc[p], flag(p))).join('')}</div></li>`;
  }).join('') + (others.size ? `<li><div class="chips">${[...others].sort(byName).map(p => chip(p, COUNTRIES[p].name, pc[p])).join('')}</div></li>` : '');
  const scopes = SCOPES.map(s => `<button class="chip" data-fk="sc-${s.key}" data-scope="${s.key}" aria-pressed="${f.scopes.has(s.key)}"${sc[s.key] ? '' : ' data-empty'}>${s.name} <span class="n">${sc[s.key] || 0}</span></button>`).join('');
  const topics = TOPIC_GROUPS.map(g => `<div class="tgroup"><h4>${esc(g.name)}</h4><div class="chips">` + g.topics.map(([k]) => TOPIC[k]).filter(x => x.key !== 'culture' || tc.culture || f.topics.has('culture')).map(x =>
    `<button class="chip tchip" data-fk="tp-${x.key}" data-topic="${x.key}" aria-pressed="${f.topics.has(x.key)}"${tc[x.key] ? '' : ' data-empty'}><span class="tsym" aria-hidden="true">${picto(x.art)}</span>${esc(x.name)} <span class="n">${tc[x.key] || 0}</span></button>`).join('') + '</div></div>').join('');
  const lens = LENSES[state.lens], lensSet = f[lens.f];
  const lensTabs = `<div class="seg lens-tabs" role="group" aria-label="${t('fLens')}">${LENS_KEYS.map(k => `<button data-lens="${k}" aria-pressed="${state.lens === k}">${t(LENSES[k].tab)}${f[k].size ? '<i class="lens-on" aria-hidden="true"></i>' : ''}</button>`).join('')}</div>`;
  const saps = lens.list.map((s, i) => `<li><button class="sap" data-fk="sp-${s.key}" data-sap="${s.key}" data-lens-of="${state.lens}" aria-pressed="${lensSet.has(s.key)}"${sapc[s.key] ? '' : ' data-empty'}>` +
    `<span class="sap-i" aria-hidden="true">${i + LENSES[state.lens].base}</span><span class="sap-t"><b>${esc(s.name)}</b><small>${esc(s.sub)}</small></span><span class="n">${sapc[s.key] || 0}</span></button></li>`).join('');
  const paths = PATHS.map(p => `<button class="path-card" data-path="${p.id}"><span class="path-sym" aria-hidden="true">${picto(p.art)}</span><span class="path-t"><b>${esc(LANG === 'ro' ? p.title_ro : p.title)}</b>` +
    `<small>${t('pathSteps', { n: p.steps.length })}</small></span></button>`).join('');
  const STAT = [['all', t('stAll'), ''], ['due', t('stDue'), 'var(--bad)'], ['new', t('stNew'), ''], ['difficult', t('gDifficult'), 'var(--bad)'], ['review', t('gReview'), 'var(--warn)'], ['mastered', t('gMastered'), 'var(--ok)']];
  const stats = STAT.map(([k, l, c]) => `<button class="chip" role="radio" data-fk="st-${k}" data-status="${k}" aria-checked="${f.status === k}"${stc[k] ? '' : ' data-empty'}>${c ? `<span class="dot" style="--dc:${c}"></span>` : ''}${l} <span class="n">${stc[k]}</span></button>`).join('');
  const fresh = document.createElement('div');
  fresh.innerHTML = `<div class="rail-head"><h2>${t('filtersBtn')}</h2><button class="link" data-act="clear-filters" data-fk="clear">${t('reset')}</button>` +
    `<button class="btn sm" data-act="close-rail" aria-label="${t('closeFilters')}">${t('done')}</button></div>` +
    `<section class="facet"><h3>${t('fDomains')} <span>${t('fDomainsSub')}</span></h3><ul class="dom-list">${doms}</ul></section>` +
    (PATHS.length ? `<section class="facet"><h3>${t('fPaths')} <span>${t('fPathsSub')}</span></h3><div class="path-list">${paths}</div></section>` : '') +
    `<section class="facet"><h3>${t('fTopics')} <span>${t('fTopicsSub')}</span>${f.topics.size ? `<button class="link" data-act="clear-topics">${t('clearSel')}</button>` : ''}</h3>${topics}</section>` +
    `<section class="facet"><h3>${t('fLens')} <span>${t(lens.sub)}</span>${LENS_KEYS.some(k => f[k].size) ? `<button class="link" data-act="clear-lens">${t('clearSel')}</button>` : ''}</h3>${lensTabs}<ol class="sap-list">${saps}</ol></section>` +
    `<section class="facet"><h3>${t('fReview')} <span>${t('fReviewSub')}</span></h3><div class="chips" role="radiogroup" aria-label="${t('fReviewAria')}">${stats}</div></section>` +
    `<section class="facet"><h3>${t('fPlaces')}</h3><div class="chips"><button class="chip" data-fk="pl-all" data-place="" aria-pressed="${!f.places.size}">${t('everywhere')}</button>` +
    `${chip('global', CONT.global.name, pc.global, '🌐')}</div><ul class="cont-list">${conts}</ul></section>` +
    `<section class="facet"><h3>${t('fImpact')} <span>${t('fImpactSub')}</span></h3><div class="chips">${scopes}</div></section>` +
    `<section class="facet legend"><h3>${t('legend')}</h3><dl>` +
    `<dt><span class="mark" data-s="mastered"></span></dt><dd>${t('gMastered')}</dd>` +
    `<dt><span class="mark" data-s="review"></span></dt><dd>${t('gReview')}</dd>` +
    `<dt><span class="mark" data-s="difficult"></span></dt><dd>${t('legendBad')}</dd>` +
    `<dt><span class="stack" style="position:static;--c:var(--science)"><i></i><i></i><i></i></span></dt><dd>${t('legendTally')}</dd>` +
    `</dl></section>`;
  patchKids(railEl, fresh);
  railEl.scrollTop = top;
  if (fk) railEl.querySelector(`[data-fk="${CSS.escape(fk)}"]`)?.focus();
}

/* ================= list view ================= */
// ids listed at the last render (null when the list is being entered), and those that have just joined it
let ixSeen = null, ixFresh = new Set(), ixFreshN = 0;
function renderIndex() {
  const el = $('#index'), was = ixSeen, keep = new Set(filtered.map(e => e.id));
  ixSeen = keep; ixFresh = new Set(was ? [...keep].filter(id => !was.has(id)) : []); ixFreshN = 0;
  // the first row in view that stays listed holds its place through the rebuild
  let anchor = null; const prevN = {};
  if (was && el.scrollTop > 40) {
    const top = el.getBoundingClientRect().top, row = $$('.ix-row', el).find(r => keep.has(r.dataset.open) && r.getBoundingClientRect().bottom > top + 50);
    if (row) { anchor = { e: byId.get(row.dataset.open), y: row.getBoundingClientRect().top - top }; $$('.ix-list', el).forEach(o => prevN[o.dataset.era] = +o.dataset.n); }
  }
  if (!filtered.length) { el.innerHTML = `<div class="index-empty">${picto('telescope')}<p>${t('noMatchList')}</p><button class="btn primary" data-act="clear-filters">${t('resetFilters')}</button></div>`; return; }
  const groups = new Map();
  for (const e of filtered) { if (!groups.has(e._era)) groups.set(e._era, []); groups.get(e._era).push(e); }
  ixGroups = groups; ixObserver?.disconnect();
  // every era gets its heading at once (so era jumps work); rows arrive in pages as they scroll near, so thousands of imports stay instant
  el.innerHTML = ERAS.filter(er => groups.has(er.key)).map(er =>
    `<section class="ix-group" id="ix-${er.key}"><h2 class="ix-head">${esc(er.name)} <span>${t('nEvents', { n: groups.get(er.key).length })}</span></h2>` +
    `<ol class="ix-list" data-era="${er.key}" data-n="0"></ol><div class="ix-more" data-era="${er.key}" aria-hidden="true"></div></section>`).join('');
  ixObserver = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) ixPage(en.target.dataset.era); }), { root: el, rootMargin: '900px 0px' });
  $$('.ix-more', el).forEach(m => ixObserver.observe(m));
  let k = 0;
  for (const er of ERAS) {
    if (!groups.has(er.key)) continue;
    const want = Math.max(40 - k, prevN[er.key] || 0, anchor?.e._era === er.key ? groups.get(er.key).indexOf(anchor.e) + 12 : 0);
    if (want > 0) k += ixPage(er.key, want);
  }
  ixFresh.clear();
  const row = anchor && el.querySelector(`[data-open="${CSS.escape(anchor.e.id)}"]`);
  if (row) el.scrollTop += row.getBoundingClientRect().top - el.getBoundingClientRect().top - anchor.y;
}
let ixGroups = new Map(), ixObserver = null;
function ixRow(e, now) {
  const st = statusOf(e, now), d0 = DOMAIN[e.domains[0]];
  const pl = e.places.slice(0, 3).map(p => (placeIcon(p) ? placeIcon(p) + ' ' : '') + placeLabel(p, e)).join(', ') + (e.places.length > 3 ? ' …' : '');
  return `<li${ixFresh.has(e.id) ? ` class="in" style="--k:${Math.min(ixFreshN++, 12)}"` : ''}><button class="ix-row" data-open="${esc(e.id)}" aria-label="${esc(cardLabel(e, st))}" style="--c:var(--${d0.cv})">` +
    `<span class="ix-sym">${picto(artOf(e))}</span><span class="ix-date">${hidesDate() ? '· · · ·' : esc(fmtSpan(e))}</span>` +
    `<span class="ix-title">${hidesTitle() ? t('hiddenCard') : esc(e.title)}</span><span class="ix-places">${esc(pl)}</span>${markHTML(st) || '<span></span>'}</button></li>`;
}
// append the next page of an era's rows; returns how many were added
function ixPage(era, size = 150) {
  const ol = $(`#ix-${era} .ix-list`), items = ixGroups.get(era); if (!ol || !items) return 0;
  const from = +ol.dataset.n, to = Math.min(items.length, from + size), now = Date.now();
  if (from >= to) return 0;
  ol.insertAdjacentHTML('beforeend', items.slice(from, to).map(e => ixRow(e, now)).join(''));
  ol.dataset.n = to;
  if (to >= items.length) { const m = $(`#ix-${era} .ix-more`); ixObserver?.unobserve(m); m.remove(); }
  return to - from;
}

// paper can't scroll for more: every row goes in before printing
addEventListener('beforeprint', () => { if (state.layout === 'index') for (const er of ixGroups.keys()) ixPage(er, Infinity); });

/* ================= chrome + status ================= */
function scaleText() {
  const v = state.view;
  return v.mode === 'log' ? t('scaleLog', { px: Math.round(innerW() / (v.u1 - v.u0)) }) : `1 px ≈ ${humanYears((v.u1 - v.u0) / innerW())}`;
}
function listEra() {
  const ix = $('#index'), top = ix.getBoundingClientRect().top + 60; let cur = null;
  for (const g of ix.querySelectorAll('.ix-group')) { if (g.getBoundingClientRect().top <= top) cur = g.id.slice(3); else break; }
  return cur || ix.querySelector('.ix-group')?.id.slice(3) || null;
}
function renderChrome() {
  const v = state.view, pre = activePreset();
  $$('[data-preset]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.preset === pre)));
  $$('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === v.mode)));
  $$('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === state.layout)));
  $('#readout').textContent = state.layout === 'drawer' && GEO.w ? scaleText() : '';
  $('[data-mode]').parentElement.hidden = state.layout === 'map';
  $('#periodsBtn').hidden = state.layout !== 'drawer'; $('#periodsBtn').setAttribute('aria-pressed', String(!!state.periods));
  $('#readout').title = v.mode === 'log' ? t('scaleLogT', { px: Math.round(innerW() / (v.u1 - v.u0)) }) : t('scaleLinT');
  const cur = state.layout === 'index' ? listEra() : pre === 'cosmic' ? null : eraOf(yOf((v.u0 + v.u1) / 2, v.mode));
  $$('.era-chip').forEach(b => b.setAttribute('aria-current', String(b.dataset.era === cur)));
  $('#studyBtn').setAttribute('aria-pressed', String(state.study.on));
  $('#studybar').hidden = !state.study.on;
  $$('[data-hide]').forEach(i => { i.checked = !!state.study[i.dataset.hide]; });
  const due = dueCount(), b = $('#dueBadge'); b.textContent = due; due ? b.removeAttribute('data-zero') : b.setAttribute('data-zero', '');
  $('#reviewBtn').title = due ? t('reviewDueT', { n: due }) : t('reviewNoneT');
  const n = activeFilterCount(), pip = $('#filterPip'); pip.hidden = !n; pip.textContent = n;
  showLayout();
  $('[data-act=study]').setAttribute('aria-checked', String(state.study.on));
  $$('[data-theme-set]').forEach(x => x.setAttribute('aria-checked', String(x.dataset.themeSet === state.theme)));
  $$('[data-cal-set]').forEach(x => x.setAttribute('aria-checked', String(x.dataset.calSet === state.cal)));
  $$('[data-lang-set]').forEach(x => x.setAttribute(x.getAttribute('role') === 'menuitemradio' ? 'aria-checked' : 'aria-pressed', String(x.dataset.langSet === LANG)));
  if (typeof updateTourUI === 'function') updateTourUI();
}
// the status line changes with every pan, so screen readers hear only what filtering and searching change
let saidMatch = null, sayT = 0;
function announceMatches() {
  clearTimeout(sayT);
  sayT = setTimeout(() => {
    const s = t('stMatch', { n: filtered.length, m: events.length }).replace(/<[^>]*>/g, '');
    if (saidMatch !== null && s !== saidMatch) $('#liveMatch').textContent = s;
    saidMatch = s;
  }, 700);
}
function renderStatus() {
  const due = dueCount(), drawer = state.layout === 'drawer';
  const map = state.layout === 'map', mc = MAPG.counts || { pins: 0, tray: 0 };
  const el = $('#status'), html = (drawer ? `<span class="st-shown">${t('stShown', { n: shown })}${stacked ? ` · ${t('stDots', { n: stacked })} <span class="key" aria-hidden="true"><i></i>${t('stKey')}</span>` : ''}</span>`
      : map ? `<span class="st-shown">${t('stMap', { n: mc.pins })}${mc.tray ? ' · ' + t('stTray', { n: mc.tray }) : ''}</span>`
      : `<span class="st-shown">${t('stListed', { n: filtered.length })}</span>`) +
    `<span class="st-match">${t('stMatch', { n: filtered.length, m: events.length })}</span>` +
    `<span class="st-due">${t('stDueN', { n: due })}</span>` +
    `<span class="hints">${t(map ? 'mapHints' : 'hints')}</span>`;
  if (el._h !== html) el.innerHTML = el._h = html;
}

