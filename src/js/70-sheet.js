/* ================= the detail sheet ================= */
const pullEl = $('#pull'), pullBar = $('#pullBar'), pullBody = $('#pullBody');
const pull = { id: null, trail: [], session: null, path: null, revealed: true, guess: '', fresh: null, lock: false, advT: 0, mode: 'calm' };
const PROMPTS = () => t('prompts');
const hashIdx = s => [...s].reduce((a, c) => a + c.charCodeAt(0), 0);
const studying = () => !!pull.session || (state.study.on && (state.study.title || state.study.date || state.study.outcome));
function hideFlags() {
  if (pull.revealed || !studying()) return { t: false, d: false, o: false };
  let { title: t, date: d, outcome: o } = state.study;
  if (pull.session && !t && !d && !o) t = true;
  return { t, d, o };
}
function redact(text, title) {
  let out = text;
  title.split(/[\s:,'’()–-]+/).filter(w => w.length >= 4).forEach(w => { out = out.replace(new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '…'); });
  return out;
}
function guessResult(e) {
  const g = parseWhen(pull.guess);
  if (!Number.isFinite(g)) return `<p class="guess-result" data-tone="off">${esc(t('gsUnread', { g: pull.guess }))}</p>`;
  const lo = e.y, hi = e.y2 ?? e.y;
  if (g >= lo && g <= hi) return `<p class="guess-result">${esc(t('gsInside', { y: fmtYear(g) }))}</p>`;
  const tgt = g < lo ? lo : hi; let tone, msg;
  if (e.y < -10000) {
    const r = Math.max(NOW - g, 1) / Math.max(NOW - tgt, 1), f = r >= 1 ? r : 1 / r;
    tone = f <= 1.25 ? 'ok' : f <= 2 ? 'close' : 'off';
    msg = f <= 1.25 ? t('gsSpot', { y: fmtYear(g) }) : t('gsFactor', { f: sig(f), y: fmtYear(g), was: longDate(e) });
  } else {
    const diff = Math.abs(g - tgt); tone = diff <= 10 ? 'ok' : diff <= 75 ? 'close' : 'off';
    msg = diff <= 10 ? t('gsWithin', { n: Math.round(diff) }) : t('gsOff', { n: Math.round(diff), y: fmtYear(g) });
  }
  return `<p class="guess-result" data-tone="${tone}">${esc(msg.replace(/\.\.$/, '.'))}</p>`;
}
function openCard(id, { push = true, from = null } = {}) {
  const e = byId.get(id); if (!e) return;
  if (pullEl.open && push && pull.id && pull.id !== id) pull.trail.push(pull.id);
  const fresh = !pullEl.open;
  if (fresh) pull.trail = [];
  pull.id = id; pull.revealed = !studying() || !!pull.session?.learn?.has(id) || !!(pull.path && PATH[pull.path.id]?.steps[pull.path.i]?.id === id); pull.guess = ''; pull.fresh = null; pull.lock = false; pull.mode = 'intro';
  state.active = id; state.hover = null;
  renderPull();
  if (fresh) {
    pullEl.classList.remove('closing');
    pullEl.showModal();
    if (motionOK()) {
      const src = from || pool.get(id)?.querySelector('.ev-sym'), r = pullEl.getBoundingClientRect();
      let ox = r.width / 2, oy = 120, sb = null;
      if (src && src.isConnected) {
        sb = src.getBoundingClientRect();
        ox = clamp(sb.left + sb.width / 2 - r.left, 24, r.width - 24); oy = clamp(sb.top + sb.height / 2 - r.top, 24, r.height - 24);
      }
      if (sb && sb.width) flyArt(e, sb);
      const far = Math.hypot(Math.max(ox, r.width - ox), Math.max(oy, r.height - oy));
      pullEl.style.setProperty('--ox', ox + 'px'); pullEl.style.setProperty('--oy', oy + 'px'); pullEl.style.setProperty('--or', Math.ceil(far + 20) + 'px');
      pullEl.classList.remove('opening'); void pullEl.offsetWidth; pullEl.classList.add('opening');
      pullEl.addEventListener('animationend', () => pullEl.classList.remove('opening'), { once: true });
    }
  }
  pullBody.scrollTop = 0;
  (pull.session?.learn?.has(id) ? pullBody : pullBody.querySelector('[data-act=reveal]') || pullBar.querySelector('.close'))?.focus({ preventScroll: true });
  focusOn(e); invalidate('cards', 'canvas');
  syncHash(true);
}
// the opened pictogram leaves its row and lands as the hero while the panel irises open (a popover rides above the modal)
let flyer = null, flight = null;
function flyArt(e, sb) {
  const art = pullBody.querySelector('.scene-art'); if (!art || !HTMLElement.prototype.showPopover) return;
  const scene = art.parentElement.getBoundingClientRect(), cs = getComputedStyle(art), size = art.offsetWidth || 156;
  // the hero rises 10px into place during the flight, so aim for where it settles
  const tx = scene.left + scene.width / 2 - size / 2, ty = scene.top + scene.height * .52 - size / 2 - 10;
  if (!flyer) { flyer = document.createElement('div'); flyer.className = 'flyer'; flyer.setAttribute('popover', 'manual'); flyer.setAttribute('aria-hidden', 'true'); document.body.appendChild(flyer); }
  flight?.cancel();
  flyer.innerHTML = picto(artOf(e));
  Object.assign(flyer.style, { left: tx + 'px', top: ty + 'px', width: size + 'px', height: size + 'px', color: cs.color });
  flyer.style.setProperty('--surface', cs.getPropertyValue('--surface'));
  try { if (!flyer.matches(':popover-open')) flyer.showPopover(); } catch { return; }
  art.classList.add('landing');
  const s0 = sb.width / size, dx = sb.left - tx, dy = sb.top - ty;
  flight = flyer.animate([
    { transform: `translate(${dx}px,${dy}px) scale(${s0})` },
    { transform: `translate(${dx * .3}px,${dy * .3 - 70}px) scale(${(s0 + 1) / 2}) rotate(-8deg)`, offset: .5 },
    { transform: 'none' }], { duration: 560, easing: 'cubic-bezier(.5,0,.2,1)' });
  // swap to 'landed' rather than dropping the class, or the hero's own grow-in would replay after the flyer arrives
  const land = () => { art.classList.replace('landing', 'landed'); try { flyer.hidePopover(); } catch {} flight = null; };
  flight.onfinish = land; flight.oncancel = land;
}
function closePull() {
  if (!pullEl.open) return;
  flight?.cancel();
  if (!motionOK()) { pullEl.close(); return; }
  if (pullEl.classList.contains('closing')) return;
  const el = pool.get(pull.id)?.querySelector('.ev-sym'), r = pullEl.getBoundingClientRect();
  if (el) { const b = el.getBoundingClientRect(); pullEl.style.setProperty('--ox', (b.left + b.width / 2 - r.left) + 'px'); pullEl.style.setProperty('--oy', (b.top + b.height / 2 - r.top) + 'px'); }
  pullEl.classList.remove('opening'); pullEl.classList.add('closing');
  setTimeout(() => { pullEl.classList.remove('closing'); if (pullEl.open) pullEl.close(); }, 290);
}
function tagsHTML(e) {
  return e.domains.map(k => { const d = DOMAIN[k]; return `<span class="tag" style="--tc:var(--${d.cv})">${picto(DOMAIN_ART[k])}${esc(d.name)}</span>`; }).join('') +
    e.places.map(pl => `<span class="tag plain">${placeIcon(pl) ? `<span aria-hidden="true">${placeIcon(pl)}</span>` : ''}${esc(placeLabel(pl, e))}</span>`).join('') +
    `<span class="tag plain">${esc(t('impactTag', { s: SCOPE[e.scope]?.name || e.scope }))}</span><span class="tag plain">${esc(ERA[e._era].name)}</span>` +
    `<span class="tag-row">${e.topics.map(k => `<button class="tag topic" data-filter-topic="${k}" title="${esc(t('filterBy', { x: TOPIC[k].name }))}">${picto(TOPIC[k].art)}${esc(TOPIC[k].name)}</button>`).join('')}` +
    LENS_KEYS.filter(k => e[LENSES[k].prop]).map(k => { const L = LENSES[k], part = L.map[e[L.prop]];
      return `<button class="tag sapiens ${k}" data-filter-lens="${k}" data-part="${part.key}" title="${esc(t('filterBy', { x: part.name }))}"><span class="sap-dot" aria-hidden="true">${L.list.indexOf(part) + L.base}</span>${esc(t(L.tag, { x: part.name }))}</button>`; }).join('') + '</span>';
}
// the states and dynasties the event happened under; hidden while dates are quizzed, since they give the era away
function duringHTML(e, h) {
  if (h.d) return '';
  const ps = periodsOf(e); if (!ps.length) return '';
  return `<div class="during"><span>${t('during')}</span>${ps.map(p => `<button data-period="${p.id}" title="${esc(t('periodGo'))}">${esc(p.label)}</button>`).join('')}</div>`;
}
function titleBlock(e, h) {
  const title = h.t ? `<h2 class="card-title" id="pullTitle"><span class="sr-only">${t('hiddenCard')}. </span><span class="hidden-bar" style="width:${Math.min(16, Math.max(6, e.title.length * .55)).toFixed(1)}em" aria-hidden="true"></span></h2>`
    : `<h2 class="card-title" id="pullTitle">${esc(e.title)}</h2>`;
  const date = h.d ? `<p class="card-date"><span class="hidden-bar" style="width:7em" aria-hidden="true"></span><span class="sr-only">${t('dateHidden')}</span></p>` : `<p class="card-date">${esc(longDate(e))}</p>`;
  const body = h.t ? `<p class="card-clue"><b>${t('clue')}</b>${esc(e.clue || redact(e.summary, e.title))}</p>` : `<p class="card-summary">${esc(e.summary)}</p>`;
  const guess = h.d ? `<div class="guess"><label for="guessIn">${t('guessLbl')}</label><input id="guessIn" autocomplete="off" placeholder="${t('guessPh')}" value="${esc(pull.guess)}"></div>` : '';
  const result = pull.revealed && pull.guess ? guessResult(e) : '';
  const reveal = (h.t || h.d || h.o) ? `<div class="reveal-row"><button class="btn primary" data-act="reveal">${t('reveal')} <kbd>${t('kSpace')}</kbd></button><span>${t('recallFirst')}</span></div>` : '';
  return `<div class="title-card" id="titleCard">${title}${date}${body}${guess}${result}${reveal}</div>`;
}
function rateHTML(e, hidden, learn) {
  const p = progress[e.id], hist = (p?.h || []).slice(0, 6);
  const next = !p ? t('notStudied') : p.due <= Date.now() ? t('dueNow') : t('nextReview', { w: relDays(p.due) });
  const grades = GRADES.map(([k], i) => `<button data-grade="${k}" ${p?.s === k ? 'aria-current="true"' : ''} ${hidden ? 'disabled' : ''}><span>${gName(k)}</span><small>${hidden ? gSub(k) : t('gBack', { w: relDays(gradePreview(e.id, k)) })}</small><kbd>${i + 1}</kbd></button>`).join('');
  const history = hist.length ? hist.map(([ts, s], i) => `<span class="hdot${i === 0 && pull.fresh === ts ? ' fresh' : ''}" style="--gc:var(--${s === 'mastered' ? 'ok' : s === 'review' ? 'warn' : 'bad'})">${shortDate(ts)} · ${gName(s)}</span>`).join('') : '';
  return `<section class="rate" aria-label="${t('rateAria')}"><div class="rate-top"><h3>${hidden ? t('rateFirst') : learn ? t('hbRateNew') : t('howWell')}</h3><p>${esc(next)}</p></div>` +
    `<div class="grade" role="group" aria-label="${t('rateCard')}">${grades}</div>${history ? `<div class="history"><span>${t('yourReviews')}</span>${history}</div>` : ''}</section>`;
}
function renderPull() {
  const e = byId.get(pull.id); if (!e) return;
  const h = hideFlags(), hidden = h.t || h.d || h.o, s = pull.session, inSession = s && s.queue[s.i] === e.id, d0 = DOMAIN[e.domains[0]];
  // a new event is read before it is rated, so its rating comes after "why it mattered"
  const learn = !!(inSession && s.learn?.has(e.id)), rate = `<div style="--k:1">${rateHTML(e, hidden, learn)}</div>`;
  const PTH = pull.path && PATH[pull.path.id], onPath = PTH && PTH.steps[pull.path.i].id === e.id, pi = pull.path?.i ?? 0;
  pullBar.innerHTML = (pull.trail.length ? `<button class="btn sm" data-act="back" title="${t('backT')}">${t('back')}</button>` : '') +
    (PTH ? onPath ? `<span class="session">${t('pathOf', { i: pi + 1, n: PTH.steps.length })}</span><span class="progress path" aria-hidden="true"><i style="transform:scaleX(${((pi + 1) / PTH.steps.length).toFixed(3)})"></i></span>` +
      `<button class="btn sm" data-act="path-prev" ${pi ? '' : 'disabled'} aria-label="${t('pathPrev')}">←</button><button class="btn sm primary" data-act="path-next">${pi + 1 < PTH.steps.length ? t('pathNext') + ' →' : t('pathFinish')}</button>`
      : `<button class="btn sm" data-act="path-resume">${t('pathResume', { i: pi + 1, n: PTH.steps.length })}</button>` : '') +
    (s ? inSession ? `<span class="session">${t(learn ? 'hbLearnOf' : 'reviewOf', { i: s.i + 1, n: s.queue.length })}</span><span class="progress" aria-hidden="true"><i style="transform:scaleX(${(s.i / s.queue.length).toFixed(3)})"></i></span>` +
      `<button class="btn sm" data-act="skip">${t('skip')}</button>` : `<button class="btn sm" data-act="resume">${t('resume', { i: s.i + 1, n: s.queue.length })}</button>` : '') +
    (s || onPath ? '' : `<button class="btn sm icon" data-act="copy-link" title="${t('copyLinkEv')}" aria-label="${t('copyLinkEv')}"><svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M8.5 11.5a3.5 3.5 0 0 0 5 0l2.6-2.6a3.5 3.5 0 0 0-5-5L9.8 5.2M11.5 8.5a3.5 3.5 0 0 0-5 0l-2.6 2.6a3.5 3.5 0 0 0 5 5l1.3-1.3" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg></button>`) +
    `<button class="btn sm close" data-act="close">${t('close')} <kbd>Esc</kbd></button>`;
  const groups = { caused_by: [], led_to: [], related: [] };
  e._links.forEach(l => groups[l.rel].push(l.ev));
  const chip = x => `<button class="link-chip" data-open="${esc(x.id)}" style="--c:var(--${DOMAIN[x.domains[0]].cv})"><span class="lsym">${picto(artOf(x))}</span>` +
    `<span class="lc-title">${esc(hidesTitle() && pull.session ? t('hiddenCard') : x.title)}</span><span class="lc-date">${esc(fmtSpan(x))}</span></button>`;
  const LBL = { caused_by: t('lCaused'), led_to: t('lLed'), related: t('lRel') };
  const noteOf = new Map(e._links.map(l => [l.ev.id, (LANG === 'ro' && l.note.ro) || l.note.en]));
  const row = x => noteOf.get(x.id) ? `<div class="link-row">${chip(x)}<span class="lnote">${esc(noteOf.get(x.id))}</span></div>` : chip(x);
  const linkHTML = h.t ? `<div class="masked">${t('maskLinks')}</div>` : e._links.length ? `<div class="links">${Object.entries(groups).filter(([, v]) => v.length).map(([k, v]) =>
    `<div><h4>${LBL[k]}</h4>${v.sort((a, b) => a.y - b.y).map(row).join('')}</div>`).join('')}</div>` : `<p class="prompt">${t('noLinks')}</p>`;
  const why = (h.o || h.t) ? `<div class="masked">${t('maskWhy')}</div>` : `<p>${esc(e.significance || t('noWhy'))}</p>`;
  const numbers = e.count && !h.t ? `<section class="sect" style="--k:2;--c:var(--${d0.cv})"><h3>${t('inNumbers')} <span>${t('oneSymbol')}</span></h3>${countChart(e)}</section>` : '';
  const sources = h.t ? `<div class="masked">${t('maskSources')}</div>`
    : (e.sources.length ? `<ol class="sources">${e.sources.map(x => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title)}</a> <span>· ${esc(x.publisher)}</span></li>`).join('')}</ol>`
      : `<p class="prompt">${t('noSources')}</p>`) + `<p class="more-data">${t('wantMore', { btn: `<button class="link" data-act="import">${t('loadJson')}</button>` })}</p>`;
  const kws = h.t ? '' : `<div class="kw" aria-label="${t('keywords')}">${e.tags.filter(Boolean).map(tg => `<span>${esc(tg)}</span>`).join('')}</div>`;
  const enter = !motionOK() ? '' : pull.mode === 'intro' ? 'reveal-in' : pull.mode === 'calm' ? 'calm' : '';
  pullBody.innerHTML = `<div class="${enter}">` +
    (onPath ? pathNoteHTML(PTH, pi) : '') +
    `<article class="hero" style="--c:var(--${d0.cv});--k:0">${heroScene(e)}<div class="hero-body"><div class="tags">${tagsHTML(e)}</div>${duringHTML(e, h)}${titleBlock(e, h)}</div></article>` +
    `${learn ? '' : rate}${numbers}` +
    `<section class="sect" style="--k:3"><h3>${t('whyMattered')} <span>${t('trajectory')}</span></h3>${why}</section>${learn ? rate : ''}` +
    `<section class="sect" style="--k:4"><h3>${t('explain')}</h3><p class="prompt">${esc(PROMPTS()[hashIdx(e.id) % PROMPTS().length])}</p>` +
    `<textarea class="note-in" id="noteIn" placeholder="${t('notePh')}" aria-label="${t('noteAria')}">${esc(notes[e.id] || '')}</textarea><span class="note-saved" id="noteSaved" aria-live="polite"></span></section>` +
    `<section class="sect" style="--k:5"><h3>${t('connected')}</h3>${linkHTML}</section>` +
    `<section class="sect" style="--k:6"><h3>${t('sourcesH')}</h3>${sources}</section>${kws}</div>`;
  pull.mode = 'calm';
}
function doReveal() {
  if (pull.revealed) return;
  const g = $('#guessIn'); if (g) pull.guess = g.value.trim();
  const e = byId.get(pull.id), card = $('#titleCard');
  const finish = () => { pull.revealed = true; pull.mode = 'reveal'; const top = pullBody.scrollTop; renderPull(); pullBody.scrollTop = top;
    const tc = $('#titleCard'); if (motionOK() && tc) tc.classList.add('flip-in');
    pullBody.querySelector('.grade button')?.focus({ preventScroll: true }); };
  if (motionOK() && card && e) { card.classList.add('flip-out'); setTimeout(finish, 160); } else finish();
}
function burst(target, color) {
  if (!motionOK() || !target) return;
  const r = target.getBoundingClientRect(), host = document.createElement('div');
  host.className = 'burst'; host.style.left = (r.left + r.width / 2) + 'px'; host.style.top = (r.top + r.height / 2) + 'px';
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + Math.random() * .4, d = 62 + Math.random() * 46, b = document.createElement('i');
    b.style.setProperty('--tx', (Math.cos(a) * d).toFixed(1) + 'px'); b.style.setProperty('--ty', (Math.sin(a) * d).toFixed(1) + 'px');
    b.style.setProperty('--rot', Math.round(Math.random() * 360) + 'deg'); b.style.setProperty('--bc', i % 3 ? color : `var(--${DOMAINS[i % 6].cv})`);
    host.appendChild(b);
  }
  (document.querySelector('dialog[open]') || document.body).appendChild(host);
  setTimeout(() => host.remove(), 720);
}
function onGrade(s) {
  const e = byId.get(pull.id); if (!e || pull.lock || (!pull.revealed && studying())) return;
  const btn = pullBody.querySelector(`[data-grade=${s}]`);
  if (s === 'mastered') burst(btn, 'var(--ok)');
  const p = grade(e.id, s); pull.fresh = p.h[0][0];
  invalidate('filter', 'content', 'index');
  const sess = pull.session, top = pullBody.scrollTop;
  if (sess && sess.queue[sess.i] === e.id) {
    sess.tally[s]++; pull.lock = true; renderPull(); pullBody.scrollTop = top;
    pullBar.querySelector('.close')?.focus({ preventScroll: true });
    clearTimeout(pull.advT);
    pull.advT = setTimeout(() => {
      if (pull.session !== sess) return;
      sess.i++;
      if (sess.i < sess.queue.length) openCard(sess.queue[sess.i], { push: false }); else renderSummary();
    }, motionOK() ? 650 : 80);
  } else {
    renderPull(); pullBody.scrollTop = top;
    pullBody.querySelector(`[data-grade=${s}]`)?.focus({ preventScroll: true });
    toast(t('ratedToast', { g: gName(s), w: relDays(p.due) }));
  }
}
// with a list, reviews exactly those events in that order; those in "learn" are shown open, to be read and then rated
function startReview(list, learn) {
  const now = Date.now(), given = Array.isArray(list); let note = ''; // the header button passes its click event
  let q = given ? list : filtered.filter(e => progress[e.id] && progress[e.id].due <= now);
  if (!given && !q.length) { q = filtered.filter(e => !progress[e.id]); if (q.length) note = t('rvNew'); }
  if (!given && !q.length) { q = filtered.slice(); if (q.length) note = t('rvFree'); }
  if (!q.length) { toast(t('rvNone')); return; }
  if (!given) q = shuffle(q).slice(0, 20);
  pull.path = null; pull.session = { queue: q.map(e => e.id), i: 0, tally: { difficult: 0, review: 0, mastered: 0 }, learn };
  openCard(q[0].id, { push: false });
  if (note) toast(note);
}
