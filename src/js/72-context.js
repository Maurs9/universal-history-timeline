/* ================= an event in context: cause and effect, its contemporaries, its neighbours in time, the scale of deep time ================= */
Object.assign(I18N.en, {
  ctxEmptyIn: 'No cause recorded here yet.', ctxEmptyOut: 'No consequence recorded here yet.', ctxThis: 'This event',
  ctxElse: 'Meanwhile, elsewhere', ctxSame: 'Around the same time', ctxSameSub: 'other places and subjects',
  ctxSameYear: 'same year', ctxBefore: v => `${v.a} before`, ctxAfter: v => `${v.a} after`, ctxYears: v => `${nfmt(v.n)} year${v.n === 1 ? '' : 's'}`,
  ctxNav: 'Before and after in time', ctxNavF: 'within your filters', ctxPrev: '← Earlier', ctxNext: 'Later →',
  ctxScale: 'On this scale', ctxScaleSub: 'all of history as one day',
  ctxDay: 'If all of history, from the Big Bang to today, were a single day, this would happen at', ctxDayNote: 'The midnight that ends the day is now. One second stands for about 160,000 years.',
  ctxHours: 'Each square = 1 hour, about 575 million years. Filled: the day up to this moment.',
});
Object.assign(I18N.ro, {
  ctxEmptyIn: 'Nicio cauză consemnată aici încă.', ctxEmptyOut: 'Nicio consecință consemnată aici încă.', ctxThis: 'Acest eveniment',
  ctxElse: 'În același timp, în alte părți', ctxSame: 'Cam în aceeași perioadă', ctxSameSub: 'alte locuri și domenii',
  ctxSameYear: 'în același an', ctxBefore: v => `cu ${v.a} mai devreme`, ctxAfter: v => `cu ${v.a} mai târziu`, ctxYears: v => v.n === 1 ? 'un an' : `${nfmt(v.n)} ${PL(v.n, 'an', 'ani', 'de ani')}`,
  ctxNav: 'Înainte și după, în timp', ctxNavF: 'în filtrele tale', ctxPrev: '← Mai devreme', ctxNext: 'Mai târziu →',
  ctxScale: 'La scara aceasta', ctxScaleSub: 'toată istoria într-o zi',
  ctxDay: 'Dacă toată istoria, de la Big Bang până azi, ar încăpea într-o singură zi, acest moment ar fi la ora', ctxDayNote: 'Miezul nopții de la capătul zilei este prezentul. O secundă ține locul a aproximativ 160 000 de ani.',
  ctxHours: 'Fiecare pătrat = o oră, cam 575 de milioane de ani. Colorat: partea din zi scursă până la acest moment.',
});

const inkOf = x => `var(--${DOMAIN[x.domains[0]].cv})`;
const ctxTitle = x => hidesTitle() ? t('hiddenCard') : x.title;
const ctxDate = x => hidesDate() ? '· · · ·' : fmtSpan(x);
const ctxCard = (x, extra = '', cls = '') => `<button class="ctx-card ${cls}" data-open="${esc(x.id)}" style="--c:${inkOf(x)}"><span class="ctx-sym">${picto(artOf(x))}</span>` +
  `<span class="ctx-t"><b>${esc(ctxTitle(x))}</b><small>${esc(ctxDate(x))}${extra ? ' · ' + esc(extra) : ''}</small></span></button>`;

// causes stand on one side of the event and consequences on the other, so the chain reads as something to follow
function chainHTML(e, h) {
  const groups = { caused_by: [], led_to: [], related: [] };
  e._links.forEach(l => groups[l.rel].push(l));
  Object.values(groups).forEach(g => g.sort((a, b) => a.ev.y - b.ev.y));
  const item = ({ ev: x, note }) => {
    const title = hidesTitle() && pull.session ? t('hiddenCard') : x.title, txt = h.d ? '' : (LANG === 'ro' && note.ro) || note.en;
    return `<li><button class="link-chip ctx-card" data-open="${esc(x.id)}" style="--c:${inkOf(x)}"><span class="lsym ctx-sym">${picto(artOf(x))}</span>` +
      `<span class="ctx-t"><b class="lc-title">${esc(title)}</b><small class="lc-date">${esc(h.d ? '· · · ·' : ctxDate(x))}</small></span></button>${txt ? `<p class="lnote">${esc(txt)}</p>` : ''}</li>`;
  };
  const side = (k, label, empty) => `<div class="ch-side ch-${k === 'caused_by' ? 'in' : 'out'}${groups[k].length ? '' : ' none'}"><h4>${label}</h4>` +
    (groups[k].length ? `<ol>${groups[k].map(item).join('')}</ol>` : `<p class="ch-empty">${empty}</p>`) + '</div>';
  const chain = groups.caused_by.length || groups.led_to.length ? `<div class="chain" style="--c:${inkOf(e)}">${side('caused_by', t('lCaused'), t('ctxEmptyIn'))}` +
    `<div class="ch-mid"><span aria-hidden="true">${picto(artOf(e))}</span><i class="sr-only">${t('ctxThis')}</i></div>${side('led_to', t('lLed'), t('ctxEmptyOut'))}</div>` : '';
  return chain + (groups.related.length ? `<div class="ch-rel"><h4>${t('lRel')}</h4><ol>${groups.related.map(item).join('')}</ol></div>` : '');
}

// up to four events close in time on other continents (for worldwide events: in other subjects), not already linked
function meanwhileOf(e) {
  const ago = NOW - e.y; if (ago > 60000) return { list: [], far: false };
  const w = Math.max(10, ago * .1), home = [...e._cont].filter(c => c !== 'global'), taken = new Set(e._links.map(l => l.ev.id));
  const where = x => [...x._cont].filter(c => c !== 'global');
  const within = k => events.filter(x => x !== e && !taken.has(x.id) && Math.abs(x.y - e.y) <= w * k);
  const elsewhere = x => home.length ? where(x).length > 0 && !where(x).some(c => home.includes(c)) : x.domains[0] !== e.domains[0];
  const list = [], usedC = new Set(), usedD = new Set([e.domains[0]]);
  const take = (from, max) => {
    const rest = from.filter(x => !list.includes(x));
    while (list.length < max && rest.length) {
      const cost = x => Math.abs(x.y - e.y) / w + (where(x).some(c => usedC.has(c)) ? .8 : 0) + (usedD.has(x.domains[0]) ? .5 : 0);
      const best = rest.reduce((a, b) => cost(b) < cost(a) ? b : a);
      rest.splice(rest.indexOf(best), 1); list.push(best); where(best).forEach(c => usedC.add(c)); usedD.add(best.domains[0]);
    }
  };
  take(within(1).filter(elsewhere), 4);
  if (list.length < 2) take(within(1.6).filter(elsewhere), 3);
  const far = list.length >= 2;
  if (!far) take(within(1).filter(x => x.domains[0] !== e.domains[0]), 3);
  return { list: list.sort((a, b) => a.y - b.y), far };
}
function offsetText(x, e) {
  if (hidesDate()) return '';
  let n = Math.round(x.y - e.y); if (!n) return t('ctxSameYear');
  const size = Math.abs(n), approx = e.y < 0 || x.y < 0;
  if (size >= 100) n = Math.sign(n) * +size.toPrecision(2);
  const a = (approx ? 'c. ' : '') + t('ctxYears', { n: Math.abs(n) });
  return t(n < 0 ? 'ctxBefore' : 'ctxAfter', { a });
}
function meanwhileHTML(e) {
  const { list, far } = meanwhileOf(e); if (!list.length) return '';
  const place = x => x.places[0] === 'global' ? '' : (placeIcon(x.places[0]) ? placeIcon(x.places[0]) + ' ' : '') + placeName(x.places[0]);
  return `<section class="sect mw" style="--k:4"><h3>${t(far ? 'ctxElse' : 'ctxSame')} <span>${far ? '' : t('ctxSameSub')}</span></h3><ul class="ctx-grid">` +
    list.map(x => `<li>${ctxCard(x, [offsetText(x, e), place(x)].filter(Boolean).join(' · '))}</li>`).join('') + '</ul></section>';
}

// the events either side in time; with filters on, the neighbours inside them, so a filtered story can be stepped through
function timeNeighbours(e) {
  const inF = filtered.includes(e), list = inF ? filtered : events, i = list.indexOf(e);
  return { prev: list[i - 1], next: list[i + 1], filtered: inF && filtered.length < events.length };
}
function neighboursHTML(e) {
  const n = timeNeighbours(e); if (!n.prev && !n.next) return '';
  const side = (x, k, label) => x ? `<div class="tn-${k}"><span class="tn-k">${label}</span>${ctxCard(x)}</div>` : '';
  return `<nav class="sect timenav" style="--k:6" aria-label="${t('ctxNav')}"><h3>${t('ctxNav')} <span>${n.filtered ? t('ctxNavF') : ''}</span></h3>` +
    `<div class="tn-row">${side(n.prev, 'prev', t('ctxPrev'))}${side(n.next, 'next', t('ctxNext'))}</div></nav>`;
}

// prehistory on a 24-hour day: 13.8 billion years ago is 00:00, now is the midnight that ends it
const UNIVERSE = 13.8e9;
function dayClock(y) {
  const left = Math.max(0, NOW - y) / UNIVERSE * 86400, s = clamp(86400 - left, 0, 86400);
  const digits = left >= 1 ? 0 : left >= .01 ? 2 : 4, f = 10 ** digits, v = Math.floor(s * f + 1e-6) / f;
  const p = n => String(n).padStart(2, '0'), sec = (v % 60).toFixed(digits);
  return { s: v, text: `${p(Math.floor(v / 3600))}:${p(Math.floor(v / 60) % 60)}:${(v % 60 < 10 ? '0' : '') + (LANG === 'ro' ? sec.replace('.', ',') : sec)}` };
}
function scaleHTML(e) {
  if (e.y >= -3000) return '';
  const c = dayClock(e.y), hour = c.s / 3600;
  const hours = hour > .1 && hour < 23 ? `<div class="day-hours" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => `<i style="--f:${(clamp(hour - i, 0, 1) * 100).toFixed(0)}%"></i>`).join('')}</div><p class="day-note">${t('ctxHours')}</p>` : '';
  return `<section class="sect day" style="--k:2;--c:${inkOf(e)}"><h3>${t('ctxScale')} <span>${t('ctxScaleSub')}</span></h3>` +
    `<p class="day-line">${t('ctxDay')} <strong>${c.text}</strong>.</p>${hours}<p class="day-note">${t('ctxDayNote')}</p></section>`;
}

// ← and → in the sheet walk through time; path steps and review rounds keep their own order
pullEl.addEventListener('keydown', ev => {
  if ((ev.key !== 'ArrowLeft' && ev.key !== 'ArrowRight') || ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey || pull.session || !pull.id) return;
  if (ev.target.closest('textarea, input') || (pull.path && PATH[pull.path.id].steps[pull.path.i].id === pull.id)) return;
  const h = hideFlags(); if (h.t || h.d || h.o) return;
  const n = timeNeighbours(byId.get(pull.id)), x = ev.key === 'ArrowLeft' ? n.prev : n.next;
  if (x) { ev.preventDefault(); openCard(x.id); }
});
