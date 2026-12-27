/* ================= first visit: a short, skippable way in (also in the ⋯ menu) ================= */
Object.assign(I18N.en, {
  optsAria: 'Zoom, scale and eras', searchClose: 'Close search',
  mWelcome: 'Where to begin…', wcTitle: 'Where to begin', wcClose: 'Close',
  wcText: 'Each row is a subject. Each pictogram is an event, at its moment in time. Pick a way in:',
  wcPath: 'Follow a guided path', wcPathSub: 'Linked events, one step at a time',
  wcDay: 'Around this date', wcDaySub: 'What happened near {d}',
  wcRo: 'Romanian history', wcRoSub: 'Only the events tied to Romania',
  wcSkip: 'Explore on my own', wcToday: 'today', wcIn: v => v.n === 1 ? 'tomorrow' : `in ${v.n} days`, wcAgo: v => v.n === 1 ? 'yesterday' : `${v.n} days ago`,
  wcYears: v => `${nfmt(v.n)} years ago`,
});
Object.assign(I18N.ro, {
  optsAria: 'Zoom, scară și epoci', searchClose: 'Închide căutarea',
  mWelcome: 'De unde să începi…', wcTitle: 'De unde să începi', wcClose: 'Închide',
  wcText: 'Fiecare rând este un domeniu. Fiecare pictogramă este un eveniment, așezat la momentul lui în timp. Alege cum începi:',
  wcPath: 'Urmează un traseu ghidat', wcPathSub: 'Evenimente legate, pas cu pas',
  wcDay: 'În preajma acestei zile', wcDaySub: 'Ce s-a întâmplat în jur de {d}',
  wcRo: 'Istoria României', wcRoSub: 'Doar evenimentele legate de România',
  wcSkip: 'Explorez pe cont propriu', wcToday: 'azi', wcIn: v => v.n === 1 ? 'mâine' : `peste ${v.n} ${PL(v.n, 'zi', 'zile', 'de zile')}`, wcAgo: v => v.n === 1 ? 'ieri' : `acum ${v.n} ${PL(v.n, 'zi', 'zile', 'de zile')}`,
  wcYears: v => `acum ${nfmt(v.n)} ${PL(v.n, 'an', 'ani', 'de ani')}`,
});

// read before boot writes anything: a newcomer has no saved preferences, progress or imports, and arrived without a shared link
const NEWCOMER = !location.hash && !store.get('welcome') && !store.get('prefs') && !store.get('progress') && !store.get('custom');
// on a phone the period bars are too small to read at first sight; the Periods button brings them back
if (!store.get('prefs') && matchMedia('(max-width:560px)').matches) state.periods = false;

const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
const dayOfYear = (m, d) => Math.round((Date.UTC(2000, m, d) - Date.UTC(2000, 0, 1)) / DAY);
// events whose date label names a day, nearest to today's in the calendar
function aroundToday(n = 3) {
  const now = new Date(), today = dayOfYear(now.getMonth(), now.getDate()), out = [];
  const re = new RegExp(`\\b(\\d{1,2})(?:\\s*[–-]\\s*(\\d{1,2}))?\\s+(${MONTHS.join('|')})\\b`, 'i');
  for (const e of events) {
    const m = e.tx.en.label.match(re); if (!m) continue;
    const month = MONTHS.indexOf(m[3].toLowerCase()), a = dayOfYear(month, +m[1]), b = m[2] ? dayOfYear(month, +m[2]) : a;
    let off = today >= a && today <= b ? 0 : null;
    if (off === null) for (const d of [a, b]) { const x = ((d - today + 549) % 366) - 183; if (off === null || Math.abs(x) < Math.abs(off)) off = x; }
    out.push({ e, off });
  }
  return out.sort((a, b) => Math.abs(a.off) - Math.abs(b.off) || b.off - a.off).slice(0, n);
}

let welcomeEl = null, welcomeFrom = null, welcomeOut = 0;
const welcomeShown = () => !!welcomeEl && !welcomeEl.hidden && !welcomeOut;
function welcomeHTML(open) {
  const row = (k, art, title, sub, panel) => `<li><button class="wc-row" data-wc="${k}"${panel !== null ? ` aria-expanded="${open === k}" aria-controls="wc-${k}"` : ''}>` +
    `<span class="wc-sym" aria-hidden="true">${picto(art)}</span><span class="wc-t"><b>${title}</b><small>${sub}</small></span></button>` +
    (panel !== null ? `<div class="wc-panel" id="wc-${k}" ${open === k ? '' : 'hidden'}>${panel}</div>` : '') + '</li>';
  const paths = PATHS.map(p => `<button class="chip" data-wc-path="${p.id}">${esc((LANG === 'ro' ? p.title_ro : p.title).split(':')[0])}</button>`).join('');
  const days = aroundToday().map(({ e, off }) => {
    const when = hidesDate() ? '' : `${off ? t(off > 0 ? 'wcIn' : 'wcAgo', { n: Math.abs(off) }) : t('wcToday')} · ${e.y > 0 ? t('wcYears', { n: NOW - Math.floor(e.y) }) : fmtSpan(e)}`;
    return `<button class="wc-ev" data-wc-open="${esc(e.id)}" style="--c:var(--${DOMAIN[e.domains[0]].cv})"><span class="ctx-sym">${picto(artOf(e))}</span>` +
      `<span class="ctx-t"><b>${esc(hidesTitle() ? t('hiddenCard') : e.title)}</b><small>${esc(when)}</small></span></button>`;
  }).join('');
  const d = new Date().toLocaleDateString(LOC(), { day: 'numeric', month: 'long' });
  return `<div class="wc-head"><h2 id="wcTitle">${t('wcTitle')}</h2><button class="btn sm icon" data-wc="close" aria-label="${t('wcClose')}">×</button></div>` +
    `<p>${t('wcText')}</p><ul>` +
    (PATHS.length ? row('path', 'footprint', t('wcPath'), t('wcPathSub'), paths) : '') +
    (days ? row('day', 'astrolabe', t('wcDay'), t('wcDaySub', { d }), days) : '') +
    row('ro', 'dacian-falx', t('wcRo'), t('wcRoSub'), null) +
    `</ul><button class="link" data-wc="close">${t('wcSkip')}</button>`;
}
function openWelcome(from = null) {
  welcomeFrom = from;
  if (!welcomeEl) {
    welcomeEl = document.createElement('aside'); welcomeEl.className = 'welcome'; welcomeEl.setAttribute('aria-labelledby', 'wcTitle');
    $('#main').appendChild(welcomeEl);
    welcomeEl.addEventListener('click', onWelcome);
    welcomeEl.addEventListener('keydown', ev => { if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); closeWelcome(); } });
  }
  clearTimeout(welcomeOut); welcomeOut = 0; welcomeEl.inert = false; welcomeEl.classList.remove('out');
  welcomeEl._lang = LANG; welcomeEl.innerHTML = welcomeHTML(''); welcomeEl.hidden = false;
  if (from) welcomeEl.querySelector('.wc-row')?.focus();
}
function closeWelcome(refocus = true) {
  if (!welcomeShown()) return;
  const had = welcomeEl.contains(document.activeElement);
  store.set('welcome', 'done');
  if (refocus && had) (welcomeFrom || drawerEl).focus({ preventScroll: true });
  if (!motionOK()) { welcomeEl.hidden = true; return; }
  // it leaves the way it came; inert meanwhile, so a second tap goes to the chart
  welcomeEl.inert = true; welcomeEl.classList.add('out');
  welcomeOut = setTimeout(() => { welcomeOut = 0; welcomeEl.hidden = true; }, 180);
}
function onWelcome(ev) {
  const b = ev.target.closest('button'); if (!b) return;
  ev.stopPropagation();
  if (b.dataset.wcPath) { closeWelcome(false); startPath(b.dataset.wcPath); }
  else if (b.dataset.wcOpen) { closeWelcome(false); openCard(b.dataset.wcOpen); }
  else if (b.dataset.wc === 'close') closeWelcome();
  else if (b.dataset.wc === 'ro') {
    closeWelcome();
    state.f.places = new Set(['RO']); computeFiltered(); filterMotion(); fitTo(filtered); savePrefs(); invalidate('filter');
    toast(t('nowShowing', { x: placeName('RO') }));
  } else {
    const open = b.getAttribute('aria-expanded') !== 'true' ? b.dataset.wc : '';
    welcomeEl.innerHTML = welcomeHTML(open); welcomeEl.querySelector(`[data-wc="${b.dataset.wc}"]`).focus();
  }
}
// opening any event means the visitor has found a way in; a language switch re-letters the card
document.addEventListener('click', ev => {
  if (!welcomeShown()) return;
  if (ev.target.closest('.ev, .stack, .pin, .path-card, #reviewBtn, #learnBtn, #studyBtn, [data-act=study]')) closeWelcome(false);
  else if (ev.target.closest('[data-lang-set]') && welcomeEl._lang !== LANG) openWelcome(welcomeFrom);
});
document.addEventListener('keydown', ev => { if (ev.metaKey || ev.ctrlKey || ev.altKey) return; if ((ev.key === 's' || ev.key === 'r') && !ev.target.closest('input, textarea, select, [contenteditable]')) closeWelcome(false); });
if (NEWCOMER) setTimeout(() => { if (!document.querySelector('dialog[open]')) openWelcome(); }, 500);
