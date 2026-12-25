/* ================= learning paths: a guided walk through linked events ================= */
const PATHS = /*@paths*/.map(p => ({ ...p, art: { sapiens: 'lion-man', science: 'flask', 'homo-deus': 'ai-brain', 'big-history': 'bang', 'silk-roads': 'silk-bale', romania: 'union-three', rights: 'scales' }[p.id] || 'footprint' }));
const PATH = dict(Object.fromEntries(PATHS.map(p => [p.id, p])));
// the furthest step reached on each path, so the hub can offer to continue
let pathAt = dict(Object.fromEntries(Object.entries(plain(store.get('paths', {}))).filter(([, v]) => Number.isFinite(v?.i))));
function pathSeen(id, i, done) {
  const p = pathAt[id];
  pathAt[id] = { i: Math.max(p?.i || 0, i), done: !!(p?.done || done) };
  store.set('paths', pathAt);
}
const BIG_SIX = { significance: '★', evidence: '⌕', continuity: '⇄', cause: '→', perspective: '◐', ethics: '⚖' };
// the last step of a chapter of three or more steps gets an ordering quiz
const chapterEnd = (pt, i) => { if (i + 1 < pt.steps.length && !pt.steps[i + 1].chapter) return false; let a = i; while (a > 0 && !pt.steps[a].chapter) a--; return i - a >= 2; };
function pathNoteHTML(pt, i) {
  const st = pt.steps[i], ro = LANG === 'ro';
  let chap = null; for (let j = i; j >= 0 && !chap; j--) chap = ro ? pt.steps[j].chapter_ro || pt.steps[j].chapter : pt.steps[j].chapter;
  const intro = i === 0 ? `<p class="pn-intro">${esc(ro ? pt.intro_ro : pt.intro)}${pt.source ? ` <a href="${esc(pt.source.url)}" target="_blank" rel="noopener noreferrer">${esc(pt.source.title)}</a>` : ''}</p>` : '';
  return `<aside class="path-note" style="--k:0"><div class="pn-head"><span class="pn-sym" aria-hidden="true">${picto(pt.art)}</span><span><b>${esc(ro ? pt.title_ro : pt.title)}</b>` +
    `${chap ? `<small>${esc(chap)}</small>` : ''}</span></div>${intro}<p class="pn-note">${esc(ro ? st.note_ro || st.note : st.note)}</p>` +
    (st.think && BIG_SIX[st.think.c] ? `<div class="pn-think"><span class="pn-c"><i aria-hidden="true">${BIG_SIX[st.think.c]}</i>${t('thinkH')} · ${esc(t('bs_' + st.think.c))}</span>` +
      `<p>${esc(ro ? st.think.q_ro || st.think.q : st.think.q)}</p><button class="link" data-act="think-write">${t('thinkWrite')}</button></div>` : '') +
    (chapterEnd(pt, i) ? `<div class="pn-quiz"><span>${t('chapEnd')}</span><button class="btn sm" data-act="order-chapter">${t('orderChapter')}</button></div>` : '') + '</aside>';
}
function startPath(id, i = 0) {
  const pt = PATH[id]; if (!pt) return;
  i = clamp(i | 0, 0, pt.steps.length - 1);
  pull.session = null; pull.path = { id, i };
  pathSeen(id, i);
  if (railEl.classList.contains('open')) setRail(false);
  openCard(pt.steps[i].id, { push: false }); pull.trail = [];
}
function pathStep(d) {
  const pt = pull.path && PATH[pull.path.id]; if (!pt) return;
  const i = pull.path.i + d;
  if (i >= pt.steps.length) { pathSeen(pt.id, pt.steps.length - 1, true); const title = LANG === 'ro' ? pt.title_ro : pt.title; closePull(); toast(t('pathDone', { x: title })); return; }
  if (i < 0) return;
  const n = pt.steps.length, was = pull.path.i;
  pull.path.i = i; pull.trail = [];
  pathSeen(pt.id, i);
  openCard(pt.steps[i].id, { push: false, dir: d });
  pullBody.scrollTop = 0;
  if (!motionOK()) return;
  // the next step comes in from ahead and the line grows from where it was (the bar is redrawn, so a transition can't)
  const timing = { duration: 250, easing: 'cubic-bezier(.2,0,0,1)' };
  // one directional move in place of the section-by-section rise, which would hide it
  pullBody.firstElementChild?.classList.remove('reveal-in');
  pullBody.firstElementChild?.animate([{ opacity: 0, translate: `${d * 24}px 0` }, { opacity: 1, translate: '0 0' }], timing);
  $('.progress.path i', pullBar)?.animate([{ transform: `scaleX(${(was + 1) / n})` }, { transform: `scaleX(${(i + 1) / n})` }], { ...timing, duration: 400 });
}
function renderSummary() {
  const s = pull.session; if (!s) return;
  const n = s.tally.difficult + s.tally.review + s.tally.mastered;
  pullBar.innerHTML = `<span class="session">${t('rvComplete')}</span><button class="btn sm close" data-act="close">${t('close')} <kbd>Esc</kbd></button>`;
  pullBody.innerHTML = `<div class="summary-card"><div class="live">${picto('ring-people')}</div><h2>${t('rvRound')}</h2><p>${t('rvRated', { n })}</p>` +
    `<div class="tally">${GRADES.map(([k]) => `<span class="hdot" style="--gc:var(--${k === 'mastered' ? 'ok' : k === 'review' ? 'warn' : 'bad'})">${s.tally[k]} · ${gName(k)}</span>`).join('')}</div>` +
    `<div class="sum-acts">${hubEl.open ? `<button class="btn primary" data-act="close">${t(hub.tab === 'today' ? 'hbBack' : 'back')}</button>` : `<button class="btn primary" data-act="review-again">${t('rvAgain')}</button>`}${s.queue.length >= 3 ? `<button class="btn" data-act="order-session">${t('rvOrder')}</button>` : ''}</div></div>`;
  pull.lastQueue = s.queue.slice();
  burst(pullBody.querySelector('.summary-card .pg'), 'var(--ok)');
  pull.session = null; pull.id = null; state.active = null; invalidate('cards', 'canvas');
  pullBody.querySelector('.sum-acts .primary')?.focus();
}


