/* ================= exercises: rounds of eight retrieval questions; one dialog and one round engine for every kind ================= */
Object.assign(I18N.en, {
  exPlaceN: 'Place it on the timeline', exPlaceD: 'Set an event on a time axis and see how far off you were.',
  exCauseN: 'Cause and effect', exCauseD: 'Pick what led to an event, or what came out of it.',
  exWhereN: 'Where did it happen?', exWhereD: 'Find the country on the dot map, or choose from four.',
  exWhoN: 'Name it from the clue', exWhoD: 'Read a clue and name the event from memory.',
  exOrderN: 'Put them in order', exOrderD: 'Arrange five events from earliest to latest.',
  exCount: 'Question {i} of {n}', exNext: 'Next question', exFinish: 'See results', exCheck: 'Check', exRight: 'Right.',
  exUseAll: 'Use the whole timeline', exFromMissed: 'The ones you missed',
  exShort: v => `${v.why} so this round has ${v.n} question${v.n === 1 ? '' : 's'}. Widen the filters for more.`,
  exFew_place: v => `This selection has only ${v.n} event${v.n === 1 ? '' : 's'},`,
  exFew_who: v => `Only ${v.n} event${v.n === 1 ? ' in this selection has' : 's in this selection have'} a clue,`,
  exFew_cause: v => `Only ${v.n} event${v.n === 1 ? ' in this selection has' : 's in this selection have'} a recorded cause or effect,`,
  exFew_where: v => `Only ${v.n} event${v.n === 1 ? '' : 's'} in this selection can be pinned to one country,`,
  exNone_place: 'This selection has no events.', exNone_who: 'No event in this selection has a clue.',
  exNone_cause: 'No event in this selection has a recorded cause or effect.', exNone_where: 'No event in this selection can be pinned to one country.',
  exPlaceQ: 'When did it happen? Set your date on the axis.', exNotPlaced: 'No date set yet', exSlider: 'Your date for this event', exToday: 'today',
  exDeep: 'Logarithmic scale, years ago: equal widths mean equal ratios, so 1 Ga to 100 Ma is as wide as 10 Ma to 1 Ma. Ga = billion, Ma = million, ka = thousand years ago.',
  exLin: 'Linear scale, {a} to {b}: every year gets the same width.', exType: 'Or type a date',
  exKeys: '← → move · Shift for finer steps · Page Up and Page Down for bigger ones',
  exMuchEarlier: 'Much earlier', exEarlier: 'Earlier', exLater: 'Later', exMuchLater: 'Much later',
  exEarlierBy: v => `${nfmt(v.n)} year${v.n === 1 ? '' : 's'} earlier`, exLaterBy: v => `${nfmt(v.n)} year${v.n === 1 ? '' : 's'} later`,
  exYours: 'Your answer', exActual: 'Actual date', exNear: 'Nearest events', exDate: 'Date: {d}', exBefore: 'Just before it', exAfter: 'Just after it',
  exCauseQ: 'Which of these caused it or made it possible?', exEffectQ: 'Which of these did it lead to?', exNotThat: 'Not that one. The answer is “{x}”.', exWhy: 'How they are linked',
  exWhereQ: 'Pick the country, by today\'s borders.', exModeMap: 'On the map', exModeFour: 'Four choices', exMode: 'How to answer',
  exZoom: 'Zoom to a region', exWorld: 'World', exPicked: 'Your pick: {x}', exTap: 'Click or tap the map to pick a country. With a keyboard, use “Four choices”.',
  exMapAria: 'Dot map of the world. With a keyboard, use the four choices instead.', exWhereRight: 'Right: {x}.', exWhereNear: 'Close: {y} is not far, but the answer is {x}.', exWhereNo: 'Not {y}: the answer is {x}.',
  exWhoQ: 'Which event is this?', exName: 'Name the event, in English or Romanian', exFour: 'Show four choices', exGiveUp: 'I don\'t know',
  exEmpty: 'Type a name first, or choose “I don\'t know”.', exTypedRight: 'Right: {x}.', exTypedWrong: 'You wrote “{g}”. The event is “{x}”.', exItWas: 'The event is “{x}”.',
  exMeant: 'I meant this one', exCounted: 'Counted as right: “{x}”.', exOpen: 'Open the event',
  exScore: v => v.n === v.m ? (v.m === 1 ? 'Right.' : `All ${v.m} right.`) : `You got ${v.n} of ${v.m} right.`,
  exTones: 'Spot on: {a} · close: {b} · off: {c}', exMissed: 'Missed', exAgainMissed: 'Practise the missed ones again', exAddReview: 'Add the missed ones to review', exAnother: 'Another round',
  exAdded: v => v.n === 1 ? '1 event added to review: it comes back tomorrow.' : `${v.n} events added to review: they come back tomorrow.`,
});
Object.assign(I18N.ro, {
  exPlaceN: 'Așază-l pe axa timpului', exPlaceD: 'Pune un eveniment pe axa timpului și vezi cât de aproape ai fost.',
  exCauseN: 'Cauză și efect', exCauseD: 'Alege ce a dus la un eveniment sau ce a urmat din el.',
  exWhereN: 'Unde s-a întâmplat?', exWhereD: 'Găsește țara pe harta din puncte sau alege dintre patru.',
  exWhoN: 'Recunoaște după indiciu', exWhoD: 'Citește indiciul și numește evenimentul din memorie.',
  exOrderN: 'Pune-le în ordine', exOrderD: 'Așază cinci evenimente de la cel mai vechi la cel mai recent.',
  exCount: 'Întrebarea {i} din {n}', exNext: 'Întrebarea următoare', exFinish: 'Vezi rezultatul', exCheck: 'Verifică', exRight: 'Corect.',
  exUseAll: 'Folosește toată cronologia', exFromMissed: 'Cele pe care le-ai ratat',
  exShort: v => `${v.why} așa că runda are ${v.n === 1 ? 'o singură întrebare' : `${v.n} ${deRo(v.n)}întrebări`}. Lărgește filtrele pentru mai multe.`,
  exFew_place: v => v.n === 1 ? 'Selecția conține un singur eveniment,' : `Selecția conține doar ${nEv(v.n, true)},`,
  exFew_who: v => v.n === 1 ? 'Un singur eveniment din selecție are un indiciu,' : `Doar ${nEv(v.n, true)} din selecție au un indiciu,`,
  exFew_cause: v => v.n === 1 ? 'Un singur eveniment din selecție are consemnată o cauză sau un efect,' : `Doar ${nEv(v.n, true)} din selecție au consemnată o cauză sau un efect,`,
  exFew_where: v => v.n === 1 ? 'Un singur eveniment din selecție poate fi legat de o țară anume,' : `Doar ${nEv(v.n, true)} din selecție pot fi legate de o țară anume,`,
  exNone_place: 'Selecția nu conține niciun eveniment.', exNone_who: 'Niciun eveniment din selecție nu are indiciu.',
  exNone_cause: 'Niciun eveniment din selecție nu are consemnată o cauză sau un efect.', exNone_where: 'Niciun eveniment din selecție nu poate fi legat de o țară anume.',
  exPlaceQ: 'Când s-a întâmplat? Pune data pe axă.', exNotPlaced: 'Nicio dată aleasă încă', exSlider: 'Data pe care o propui pentru eveniment', exToday: 'azi',
  exDeep: 'Scară logaritmică, în ani în urmă: aceeași lățime înseamnă același raport, așa că de la 1 Ga la 100 Ma e la fel de lat ca de la 10 Ma la 1 Ma. Ga = miliarde, Ma = milioane, ka = mii de ani în urmă.',
  exLin: 'Scară liniară, de la {a} la {b}: fiecare an ocupă aceeași lățime.', exType: 'Sau scrie o dată',
  exKeys: '← → mută · Shift pentru pași mai mici · Page Up și Page Down pentru pași mai mari',
  exMuchEarlier: 'Mult mai devreme', exEarlier: 'Mai devreme', exLater: 'Mai târziu', exMuchLater: 'Mult mai târziu',
  exEarlierBy: v => v.n === 1 ? 'Cu un an mai devreme' : `Cu ${nfmt(v.n)} ${deRo(v.n)}ani mai devreme`, exLaterBy: v => v.n === 1 ? 'Cu un an mai târziu' : `Cu ${nfmt(v.n)} ${deRo(v.n)}ani mai târziu`,
  exYours: 'Răspunsul tău', exActual: 'Data reală', exNear: 'Evenimentele cele mai apropiate', exDate: 'Data: {d}', exBefore: 'Imediat înainte', exAfter: 'Imediat după',
  exCauseQ: 'Care dintre acestea l-a cauzat sau l-a făcut posibil?', exEffectQ: 'La care dintre acestea a dus?', exNotThat: 'Nu acesta. Răspunsul este „{x}”.', exWhy: 'Care e legătura',
  exWhereQ: 'Alege țara, după granițele de azi.', exModeMap: 'Pe hartă', exModeFour: 'Patru variante', exMode: 'Cum răspunzi',
  exZoom: 'Apropie o regiune', exWorld: 'Lumea', exPicked: 'Ai ales: {x}', exTap: 'Apasă pe hartă ca să alegi o țară. De la tastatură, folosește „Patru variante”.',
  exMapAria: 'Harta lumii din puncte. De la tastatură, folosește cele patru variante.', exWhereRight: 'Corect: {x}.', exWhereNear: 'Aproape: {y} nu e departe, dar răspunsul este {x}.', exWhereNo: 'Nu {y}: răspunsul este {x}.',
  exWhoQ: 'Ce eveniment este?', exName: 'Numește evenimentul, în română sau în engleză', exFour: 'Arată patru variante', exGiveUp: 'Nu știu',
  exEmpty: 'Scrie mai întâi un nume sau alege „Nu știu”.', exTypedRight: 'Corect: {x}.', exTypedWrong: 'Ai scris „{g}”. Evenimentul este „{x}”.', exItWas: 'Evenimentul este „{x}”.',
  exMeant: 'La acesta mă refeream', exCounted: 'Socotit corect: „{x}”.', exOpen: 'Deschide evenimentul',
  exScore: v => v.n === v.m ? (v.m === 1 ? 'Corect.' : `Toate cele ${v.m} ${deRo(v.m)}răspunsuri sunt corecte.`) : `Ai răspuns corect la ${v.n} din ${v.m}.`,
  exTones: 'Exacte: {a} · aproape: {b} · departe: {c}', exMissed: 'Ratate', exAgainMissed: 'Exersează din nou cele ratate', exAddReview: 'Adaugă cele ratate la recapitulare', exAnother: 'Altă rundă',
  exAdded: v => v.n === 1 ? 'Un eveniment adăugat la recapitulare: revine mâine.' : `${nEv(v.n, true)} adăugate la recapitulare: revin mâine.`,
});

const EX_N = 8;
const exEl = document.createElement('dialog');
exEl.className = 'modal ex'; exEl.id = 'exDlg'; exEl.setAttribute('aria-labelledby', 'exTitle');
exEl.innerHTML = '<header><h2 id="exTitle"><span class="ex-name"></span><small class="ex-from"></small></h2><button class="btn sm ex-close" data-close type="button"></button></header>' +
  '<div class="body" tabindex="-1"><div class="ex-top"><span class="ex-count"></span><div class="ex-progress" role="progressbar" aria-valuemin="0"><i></i></div></div>' +
  '<div class="ex-stage"></div><p class="sr-only ex-live" aria-live="polite"></p><div class="ex-foot"></div></div>';
document.body.appendChild(exEl);
const exBody = $('.body', exEl), exStage = $('.ex-stage', exEl), exLive = $('.ex-live', exEl), exFoot = $('.ex-foot', exEl);
const ex = { key: '', pool: [], from: '', fromLang: '', fromKey: '', qs: [], i: 0, phase: 'q', usable: 0, added: 0, last: new Set(), source: null, opener: null, mode: 'map', region: 'world' };

/* ---------- choosing questions ---------- */
// wrong or due first, then met, then new; never the same era or subject twice running when it can be avoided
function exSelect(cands, n, prefer) {
  const now = Date.now(), seen = new Map();
  for (const a of activity) if (a[2]) seen.set(a[2], a);
  const tier = e => {
    if (ex.last.has(e.id) || (prefer && !prefer(e))) return 3;
    const a = seen.get(e.id), p = progress[e.id];
    if (a && a[3] && now - a[0] < DAY / 2) return 3;
    if ((a && !a[3]) || (p && (p.s === 'difficult' || p.due <= now))) return 0;
    return a || p ? 1 : 2;
  };
  const groups = [[], [], [], []], out = [];
  shuffle(cands.slice()).forEach(e => groups[tier(e)].push(e));
  if (prefer) groups[3].sort((a, b) => prefer(b) - prefer(a));
  const take = (g, k) => {
    while (k-- > 0 && out.length < n && g.length) {
      let best = 0, low = Infinity;
      for (let i = 0; i < Math.min(g.length, 16); i++) {
        const e = g[i], s = out.filter(o => o._era === e._era).length + out.filter(o => o.domains[0] === e.domains[0]).length;
        if (s < low) { low = s; best = i; }
      }
      out.push(g.splice(best, 1)[0]);
    }
  };
  take(groups[0], Math.ceil(n / 2)); take(groups[1], Math.floor(n / 4)); take(groups[2], n);
  groups.forEach(g => take(g, n));
  const mixed = [];
  while (out.length) {
    const a = mixed[mixed.length - 1], b = mixed[mixed.length - 2];
    const cost = e => (a ? 2 * (e._era === a._era) + 2 * (e.domains[0] === a.domains[0]) : 0) + (b ? +(e._era === b._era) : 0) + Math.random() * .5;
    const c = out.map(cost);
    mixed.push(out.splice(c.indexOf(Math.min(...c)), 1)[0]);
  }
  return mixed;
}
const exAge = y => Math.log10(NOW - y + 30);
// three of the seven closest matches, so the wrong answers are plausible but not always the same
const exNearest = (list, score) => shuffle(list.map(x => [score(x) + Math.random() * .35, x]).sort((a, b) => a[0] - b[0]).slice(0, 7)).slice(0, 3).map(p => p[1]);

/* ---------- shared pieces ---------- */
const exInk = e => `--c:var(--${DOMAIN[e.domains[0]].cv})`;
const exHead = (e, title, date) => `<div class="ex-ev" style="${exInk(e)}"><span class="ex-sym live">${picto(artOf(e))}</span><div><p class="ex-title">${esc(title)}</p>${date ? `<p class="ex-date">${esc(longDate(e))}</p>` : ''}</div></div>`;
const exChip = (e, extra = '') => `<button type="button" class="link-chip" data-ex-open="${esc(e.id)}" style="${exInk(e)}"><span class="lsym">${picto(artOf(e))}</span><span class="lc-title">${esc(e.title)}</span><span class="lc-date">${esc(fmtSpan(e))}</span>${extra}</button>`;
const exVerdict = (tone, text) => `<p class="guess-result" data-tone="${tone}">${esc(text)}</p>`;
const exOption = (i, value, inner, q, answer, picked) => {
  const state = !q.done ? '' : value === answer ? ' ok' : value === picked ? ' bad' : ' dim';
  return `<li><button type="button" class="ex-opt${state}" data-opt="${esc(value)}" ${q.done ? 'disabled' : ''}><kbd aria-hidden="true">${i + 1}</kbd>${inner}` +
    `<span class="ex-tick-mark">${state === ' ok' ? `<span aria-hidden="true">✓</span><span class="sr-only">${t('ordRight')}</span>` : state === ' bad' ? `<span aria-hidden="true">✗</span><span class="sr-only">${t('ordWrong')}</span>` : ''}</span></button></li>`;
};
const exEventOption = (i, id, q, answer, art = true) => {
  const e = byId.get(id);
  return exOption(i, id, (art ? `<span class="ex-opt-sym" style="${exInk(e)}">${picto(artOf(e))}</span>` : '') + `<span class="ex-opt-t"><b>${esc(e.title)}</b>${q.done ? `<small>${esc(longDate(e))}</small>` : ''}</span>`, q, answer, q.pick);
};

/* ---------- place it on the timeline ---------- */
const exLinear = (a, b, steps, ticks) => ({ a, b, steps, ticks, p: y => clamp((y - a) / (b - a), 0, 1), y: p => a + p * (b - a) });
const EX_AXES = {
  deep: { steps: [.001, .005, .05], ticks: [13.8e9, 1e9, 1e8, 1e7, 1e6, 1e5, 1e4].map(v => NOW - v),
    p: y => clamp(Math.log(13.8e9 / Math.max(NOW - y, 1)) / Math.log(13.8e9 / 8000), 0, 1), y: p => NOW - 13.8e9 * Math.pow(8000 / 13.8e9, p) },
  old: exLinear(-10000, 1000, [10, 100, 1000], [-10000, -8000, -6000, -4000, -2000, 1, 1000]),
  recent: exLinear(500, NOW, [1, 10, 100], [500, 750, 1000, 1250, 1500, 1750, NOW]),
};
const exAxisOf = e => e.y < -10000 ? 'deep' : e.y < 500 ? 'old' : 'recent';
const exWhen = (axis, y) => axis === 'deep' ? agoWords(NOW - y) : fmtCal(y);
const exRound = (axis, y) => axis === 'deep' ? NOW - +(NOW - y).toPrecision(3) : Math.round(y) || 1;
// a year in the title ("the 1907 revolt") would answer the question
const exNoYear = (s, e) => s.replace(/\d{3,4}/g, n => [e.y, e.y2].some(y => y != null && Math.abs(+n - Math.abs(Math.round(y))) <= 1) ? '…' : n);
// the same thresholds and words as guessResult in the detail sheet
function exScore(e, g) {
  const lo = e.y, hi = e.y2 ?? e.y;
  if (g >= lo && g <= hi) return { tone: 'ok', msg: t(e.y2 == null ? 'gsSpot' : 'gsInside', { y: fmtYear(g) }) };
  const tgt = g < lo ? lo : hi; let tone, msg;
  if (e.y < -10000) {
    const r = Math.max(NOW - g, 1) / Math.max(NOW - tgt, 1), f = r >= 1 ? r : 1 / r;
    tone = f <= 1.25 ? 'ok' : f <= 2 ? 'close' : 'off';
    msg = f <= 1.25 ? t('gsSpot', { y: fmtYear(g) }) : t('gsFactor', { f: sig(f), y: fmtYear(g), was: longDate(e) });
  } else {
    const diff = Math.abs(g - tgt); tone = diff <= 10 ? 'ok' : diff <= 75 ? 'close' : 'off';
    msg = diff <= 10 ? t('gsWithin', { n: Math.round(diff) }) : t('gsOff', { n: Math.round(diff), y: fmtYear(g) });
  }
  return { tone, msg: msg.replace(/\.\.$/, '.') };
}
function exAnchors(e) {
  const i = events.indexOf(e);
  let before = null, after = null;
  for (let k = i - 1; k >= 0 && !before; k--) if (events[k].y < e.y) before = events[k];
  for (let k = i + 1; k < events.length && !after; k++) if (events[k].y > e.y) after = events[k];
  return { before, after };
}
function exAxisHTML(q, e) {
  const name = exAxisOf(e), A = EX_AXES[name], pct = y => (A.p(y) * 100).toFixed(2) + '%';
  const ticks = A.ticks.map((y, i) => `<span class="ex-tick${i % 2 ? ' minor' : ''}${i === 0 ? ' first' : i === A.ticks.length - 1 ? ' last' : ''}" style="left:${pct(y)}"><span>${esc(name === 'deep' ? fmtAgo(NOW - y) : y === NOW ? t('exToday') : fmtCal(y))}</span></span>`).join('');
  let truth = '';
  if (q.done) {
    const { before, after } = exAnchors(e);
    const hi = e.y2 ?? e.y, tgt = q.v < e.y ? e.y : q.v > hi ? hi : null;
    truth = [before, after].map(x => x && x.y >= A.y(0) && x.y <= A.y(1) ? `<span class="ex-anchor" style="left:${pct(x.y)}"></span>` : '').join('') +
      (e.y2 != null ? `<span class="ex-span" style="left:${pct(e.y)};width:${((A.p(e.y2) - A.p(e.y)) * 100).toFixed(2)}%"></span>` : '') +
      `<span class="ex-mark truth" style="left:${pct(e.y)}"></span>` +
      (tgt != null ? `<span class="ex-gap" style="transform-origin:${q.v < tgt ? 'left' : 'right'};left:${pct(Math.min(q.v, tgt))};width:${(Math.abs(A.p(q.v) - A.p(tgt)) * 100).toFixed(2)}%"></span>` : '');
  }
  const slider = q.done ? `role="img" aria-label="${esc(`${t('exYours')}: ${exWhen(name, q.v)}. ${t('exActual')}: ${longDate(e)}`)}"`
    : `role="slider" tabindex="0" aria-label="${esc(t('exSlider'))}" aria-valuemin="0" aria-valuemax="1000" aria-valuenow="${q.v == null ? 500 : Math.round(A.p(q.v) * 1000)}" aria-valuetext="${esc(q.v == null ? t('exNotPlaced') : exWhen(name, q.v))}"`;
  return `<div class="ex-axis${q.done ? ' done' : ''}" style="${exInk(e)}" ${slider}><span class="ex-line"></span>${ticks}${truth}<span class="ex-mark guess" ${q.v == null ? 'hidden' : `style="left:${pct(q.v)}"`}></span></div>`;
}
function exNudges(name) {
  const [fine, mid, big] = EX_AXES[name].steps;
  const list = name === 'deep' ? [[-big, '«', t('exMuchEarlier')], [-mid, '‹', t('exEarlier')], [mid, '›', t('exLater')], [big, '»', t('exMuchLater')]]
    : [-big, -mid, -fine, fine, mid, big].map(d => [d, (d < 0 ? '−' : '+') + Math.abs(d), t(d < 0 ? 'exEarlierBy' : 'exLaterBy', { n: Math.abs(d) })]);
  return `<div class="ex-nudge">${list.map(([d, label, aria]) => `<button type="button" class="btn sm" data-nudge="${d}" aria-label="${esc(aria)}">${label}</button>`).join('')}</div>`;
}
// d is in the axis' own step unit: years on the linear axes, a share of the width on the logarithmic one
function exPlaceStep(q, d) {
  const e = byId.get(q.id), name = exAxisOf(e), A = EX_AXES[name];
  const from = q.v ?? exRound(name, A.y(.5));
  let y = name === 'deep' ? exRound(name, A.y(clamp(A.p(from) + d, 0, 1))) : clamp(Math.round(from) + d, A.a, A.b);
  if (name !== 'deep' && y === 0) y = d > 0 ? 1 : -1;
  exPlaceSet(q, y);
}
function exPlaceSet(q, y, typed) {
  const name = exAxisOf(byId.get(q.id)), A = EX_AXES[name], axis = $('.ex-axis', exStage);
  q.v = y;
  const mark = $('.ex-mark.guess', axis);
  mark.hidden = false; mark.style.left = (A.p(y) * 100).toFixed(2) + '%';
  $('.ex-read', exStage).textContent = exWhen(name, y);
  axis.setAttribute('aria-valuenow', Math.round(A.p(y) * 1000)); axis.setAttribute('aria-valuetext', exWhen(name, y));
  $('[data-ex=check]', exFoot).disabled = false;
  if (!typed) { q.typed = ''; const input = $('#exIn'); if (input) input.value = ''; }
}

/* ---------- cause and effect ---------- */
const exCausal = e => e._links.filter(l => (l.rel === 'caused_by' && l.ev.y <= e.y) || (l.rel === 'led_to' && l.ev.y >= e.y));
// everything upstream (or downstream) of an event: any of it would also be a right answer
function exChain(e, rel) {
  const out = new Set(), todo = [e];
  while (todo.length) for (const l of todo.pop()._links) if (l.rel === rel && !out.has(l.ev.id)) { out.add(l.ev.id); todo.push(l.ev); }
  return out;
}
function exDistract(e, ans, cause) {
  // the answer's own neighbours are the likeliest to be arguably right too
  const no = new Set([e.id, ...e._links.map(l => l.ev.id), ...ans._links.map(l => l.ev.id), ...exChain(e, cause ? 'caused_by' : 'led_to')]);
  let list = events.filter(x => !no.has(x.id) && (cause ? x.y < e.y : x.y > e.y));
  if (list.length < 3) list = events.filter(x => !no.has(x.id));
  return exNearest(list, x => Math.abs(exAge(x.y) - exAge(ans.y)) * 3 + (x.domains.some(d => ans.domains.includes(d) || e.domains.includes(d)) ? 0 : .6));
}

/* ---------- where did it happen ---------- */
const exCountries = e => e.places.filter(p => !CONT[p] && MAPDATA.c[p]);
// journeys, empires and slow spreads have no single right country; Apollo 11 and Webb happened off the Earth
const EX_NOWHERE = new Set(('neolithic-revolution animal-domestication indo-european bronze-age-collapse wheel alexander silk-road peopling-americas xuanzang marco-polo ibn-battuta ' +
  'zheng-he vasco-da-gama magellan-elcano atlantic-slave-trade manila-galleon great-game revolutions-1848 apollo-11 jwst').split(' '));
const exCountry = c => { const n = COUNTRIES[c]?.name; if (n && n !== c) return n; try { return new Intl.DisplayNames([LANG], { type: 'region' }).of(c); } catch { return c; } };
// adjectives, cities and older names that give a country away when they appear in a title
const EX_DEMONYM = { RO: 'roman dacia dacian', FR: 'french francez paris', GB: 'british brit english engle london londr', NL: 'dutch olandez', CH: 'swiss elvet', GR: 'greek grec athen aten',
  ES: 'spanish spani', DK: 'dane danish', PL: 'polish polon', SE: 'swedish suedez', TR: 'ottoman otoman turk turc', IR: 'persia persan', CN: 'chin', EG: 'egypt egipt',
  US: 'america', PT: 'portug', DE: 'german berlin', IN: 'india', IT: 'italy italia rome roma', RU: 'russia rus soviet', IQ: 'mesopotam sumer babylon babilon', PE: 'inca', MX: 'aztec maya', JP: 'japan japon', HT: 'haiti', MN: 'mongol' };
function exGives(e) {
  const text = fold(Object.values(e.tx).map(b => `${b.title || ''} ${b.short || ''}`).join(' '));
  return exCountries(e).some(c => {
    const stems = [...(EX_DEMONYM[c] || '').split(' '), ...[COUNTRIES[c]?.name, roRegion(c)].map(n => { const f = fold(n || ''); return f.length > 5 ? f.slice(0, -2) : f; })];
    return stems.some(s => s.length > 2 && new RegExp('\\b' + s.replace(/[^a-z0-9 ]/g, '.')).test(text));
  });
}
const exFar = (a, b) => Math.hypot(MAPDATA.c[a][0] - MAPDATA.c[b][0], MAPDATA.c[a][1] - MAPDATA.c[b][1]);
function exWhereMake(e) {
  const target = exCountries(e)[0];
  // where an event also names a whole continent, any country there could be defended
  const known = [...new Set(events.flatMap(exCountries))].filter(c => c !== 'VA' && !e.places.includes(c) && !COUNTRIES[c]?.cont.some(k => e.places.includes(k)));
  const near = shuffle(known.sort((a, b) => exFar(a, target) - exFar(b, target)).slice(0, 8)).slice(0, 3);
  return { id: e.id, target, opts: shuffle([target, ...near]), pick: null };
}
const exRegionName = r => r === 'world' ? t('exWorld') : CONT[r].name;
// the box that holds some countries, never smaller than a readable neighbourhood
function exBoxOf(codes) {
  const xs = codes.map(c => MAPDATA.c[c][0]), ys = codes.map(c => MAPDATA.c[c][1]);
  const w = Math.max(150, Math.max(...xs) - Math.min(...xs) + 60), h = Math.max(100, Math.max(...ys) - Math.min(...ys) + 50);
  const cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2;
  return [cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2];
}
// push markers apart until none covers another
function exSpread(points, gap) {
  for (let pass = 0; pass < 12; pass++) for (let i = 0; i < points.length; i++) for (let j = i + 1; j < points.length; j++) {
    const a = points[i], b = points[j], dx = b[0] - a[0] || .01, dy = b[1] - a[1], d = Math.hypot(dx, dy);
    if (d >= gap) continue;
    const k = (gap - d) / d / 2;
    a[0] -= dx * k; a[1] -= dy * k; b[0] += dx * k; b[1] += dy * k;
  }
  return points;
}
function exDrawMap() {
  const svg = $('.ex-map', exStage), q = ex.qs[ex.i]; if (!svg || !q) return;
  const e = byId.get(q.id), targets = exCountries(e);
  const box = ex.mode === 'four' ? exBoxOf(q.opts) : q.done ? exBoxOf(q.pick ? [q.pick, q.target] : targets)
    : ex.region === 'world' ? [60, 20, 980, 440] : MAPDATA.r[ex.region];
  const W = svg.clientWidth || 600, bw = box[2] - box[0], bh = box[3] - box[1];
  const H = Math.round(clamp(W * bh / bw, 180, Math.max(180, Math.min(300, innerHeight * .36))));
  svg.style.height = H + 'px';
  const unit = Math.max(bw / W, bh / H), vw = W * unit, vh = H * unit, vb = [box[0] - (vw - bw) / 2, box[1] - (vh - bh) / 2, vw, vh];
  svg.setAttribute('viewBox', vb.map(v => v.toFixed(1)).join(' '));
  const europe = MAPDATA.r.europe, inEurope = box[0] >= europe[0] - 30 && box[2] <= europe[2] + 30 && box[3] <= europe[3] + 60;
  const grid = inEurope && MAPDATA.g[2] ? 2 : unit < .9 ? 1 : 0;
  svg._grid = grid; svg._unit = unit;
  const cls = c => q.done ? targets.includes(c) ? 'ok' : c === q.pick ? 'bad' : '' : c === q.pick ? 'pick' : '';
  const paths = { '': '', pick: '', ok: '', bad: '' };
  for (const [code, d] of Object.entries(landPathsFor(grid))) paths[cls(code)] += d;
  let html = Object.entries(paths).map(([k, d]) => d ? `<path class="land ${k}" d="${d}"/>` : '').join('');
  const width = (MAPDATA.g[grid].step * (grid === 0 ? .66 : .56)).toFixed(2);
  const at = xy => `translate(${xy[0].toFixed(1)} ${xy[1].toFixed(1)}) scale(${unit.toFixed(3)})`;
  if (ex.mode === 'four') html += exSpread(q.opts.map(c => MAPDATA.c[c].slice()), 27 * unit).map((xy, i) => {
    const c = q.opts[i], state = q.done ? targets.includes(c) ? ' ok' : c === q.pick ? ' bad' : '' : '';
    return `<g class="ex-num${state}" data-code="${c}" transform="${at(xy)}"><circle r="12"/><text dy="4.5">${i + 1}</text></g>`;
  }).join('');
  else {
    const named = [];
    for (const c of q.done ? [...new Set([...targets, q.pick].filter(Boolean))] : q.pick ? [q.pick] : []) {
      const state = q.done ? targets.includes(c) ? ' ok' : ' bad' : '', xy = MAPDATA.c[c];
      // a label that would land on an earlier one goes under its dot
      const under = named.some(o => Math.abs(o[0] - xy[0]) < 70 * unit && Math.abs(o[1] - xy[1]) < 18 * unit);
      named.push(xy);
      html += `<g class="ex-pin${state}" transform="${at(xy)}"><circle r="6"/>${q.done ? `<text dy="${under ? 21 : -11}">${esc(exCountry(c))}</text>` : ''}</g>`;
    }
  }
  svg.innerHTML = `<g style="stroke-width:${width}">${html}</g>`;
}
// the country under a click: the nearest dot, or a country too small to have one
function exHit(svg, ev) {
  const m = svg.getScreenCTM(); if (!m) return null;
  const at = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse()), { _grid: grid, _unit: unit } = svg, { step, dots } = MAPDATA.g[grid];
  let best = null, low = Math.max(step * 1.5, 14 * unit);
  for (const [code, s] of Object.entries(dots)) for (let i = 0; i < s.length; i += 4) {
    const d = Math.hypot((parseInt(s.slice(i, i + 2), 36) + .5) * step - at.x, (parseInt(s.slice(i + 2, i + 4), 36) + .5) * step - at.y);
    if (d < low) { low = d; best = code; }
  }
  for (const [code, [x, y]] of Object.entries(MAPDATA.c)) if (!dots[code] && Math.hypot(x - at.x, y - at.y) < Math.min(low, 9 * unit)) { low = Math.hypot(x - at.x, y - at.y); best = code; }
  return best;
}

/* ---------- name it from the clue ---------- */
// articles and prepositions nobody has to type
const EX_STOP = new Set('the a an of in on at to and or is are was its it for with by from de din la pe si sau se un o al ale ai lui cu prin catre unui unei cel cea'.split(' '));
// words too common to give an answer away, so a clue keeps them
const EX_PLAIN = new Set(('that this into after over than their first world new year read three begins begin starts becomes become completed founded invented published discovered written ' +
  'care este sunt pentru despre dupa prima primul lume lumii nou noua incepe devine').split(' ').concat([...EX_STOP]));
function exRedact(text, e) {
  let out = text;
  for (const name of [e.title, e.short]) if (name) out = out.replace(new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '…');
  // short words count only when written in capitals: DNA, but not "war"
  const stems = `${e.title} ${e.short || ''}`.split(/[^\p{L}\p{N}]+/u).filter(w => w.length >= 4 || /^\p{Lu}{2,}$/u.test(w)).map(fold).filter(w => !EX_PLAIN.has(w)).map(w => w.length > 5 ? w.slice(0, Math.max(5, w.length - 2)) : w);
  return out.replace(/[\p{L}\p{M}\p{N}]+/gu, w => stems.some(s => fold(w).startsWith(s)) ? '…' : w).replace(/…([\s-]+…)+/g, '…');
}
// "World War II", "the second world war" and "ww2" are one answer
const EX_NUMBER = { first: '1', primul: '1', prima: '1', i: '1', second: '2', doilea: '2', doua: '2', ii: '2' };
const exWords = s => fold(s).replace(/['’]s\b/g, '').replace(/\bww\s?([12i]{1,2})\b/g, 'world war $1').split(/[^a-z0-9]+/).filter(w => w && !EX_STOP.has(w)).map(w => EX_NUMBER[w] || w);
function exEdits(a, b) {
  const d = [Array.from({ length: b.length + 1 }, (_, j) => j)];
  for (let i = 1; i <= a.length; i++) {
    d[i] = [i];
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}
// numbers and Roman numerals must be exact: World War 1 is not World War 2
const exExact = w => /\d/.test(w) || /^[ivxl]+$/.test(w);
const exSameWord = (a, b) => a === b || (!exExact(a) && !exExact(b) && Math.min(a.length, b.length) >= 4 && exEdits(a, b) <= (Math.max(a.length, b.length) >= 8 ? 2 : 1));
const exNames = e => [...new Set(Object.values(e.tx).flatMap(b => [b.title, b.short, b.title && b.title.split(/[:;,(]/)[0]]).filter(Boolean))];
function exMatch(typed, e) {
  const got = exWords(typed); if (!got.length) return false;
  const joined = got.join(' ');
  const same = x => exNames(x).some(n => exWords(n).join(' ') === joined);
  if (same(e)) return true;
  // exactly the name of a different event is a different answer, however close the spelling
  if (events.some(x => x !== e && same(x))) return false;
  return exNames(e).some(n => {
    const want = exWords(n); if (!want.length) return false;
    const all = want.join(' '), nums = s => s.filter(exExact).join(' ');
    if (nums(got) === nums(want) && exEdits(joined, all) <= (all.length <= 4 ? 0 : all.length <= 8 ? 1 : all.length <= 16 ? 2 : 3)) return true;
    const hit = want.filter(w => got.some(g => exSameWord(g, w)));
    const stray = got.filter(g => !want.some(w => exSameWord(g, w)));
    if (stray.some(exExact)) return false;
    // every word of the name, give or take a few extra; or most of a long title and nothing else
    return (hit.length === want.length && stray.length <= 2) || (!stray.length && got.length >= 3 && hit.length / want.length >= .7 && !want.some(w => exExact(w) && !/^\d{3,}$/.test(w) && !hit.includes(w)));
  });
}
function exSubmit(q) {
  const input = $('#exIn'), v = input.value.trim();
  if (!v) { exLive.textContent = t('exEmpty'); $('.ex-hint', exStage).textContent = t('exEmpty'); input.focus(); return; }
  q.typed = v; exAnswer(exMatch(v, byId.get(q.id)));
}
function exMeant(q) {
  q.ok = q.over = true;
  for (let i = activity.length - 1; i >= 0; i--) if (activity[i][1] === ex.key && activity[i][2] === q.id) { activity[i][3] = 1; store.set('activity', activity); break; }
  exRender();
  exLive.textContent = t('exCounted', { x: byId.get(q.id).title });
  $('[data-ex=next]', exFoot).focus({ preventScroll: true });
}

/* ---------- the four kinds ---------- */
const EXT = {
  place: {
    art: 'sextant', eligible: pool => pool,
    make: e => ({ id: e.id, v: null, typed: '' }),
    html(q, e) {
      const name = exAxisOf(e), A = EX_AXES[name];
      return `<p class="ex-prompt">${t('exPlaceQ')}</p>${exHead(e, q.done ? e.title : exNoYear(e.title, e))}` +
        `<p class="ex-read" aria-hidden="true">${esc(q.v == null ? t('exNotPlaced') : exWhen(name, q.v))}</p>${exAxisHTML(q, e)}` +
        (q.done ? `<p class="ex-legend" style="${exInk(e)}"><span class="you">${t('exYours')}</span><span class="real">${t('exActual')}</span><span class="near">${t('exNear')}</span></p>` : exNudges(name)) +
        `<p class="ex-scale">${esc(name === 'deep' ? t('exDeep') : t('exLin', { a: fmtCal(A.a), b: A.b === NOW ? t('exToday') : `${A.b} ${CE()}` }))}${q.done ? '' : `<span class="ex-keys">${esc(t('exKeys'))}</span>`}</p>` +
        (q.done ? '' : `<div class="guess ex-type"><label for="exIn">${t('exType')}</label><input id="exIn" autocomplete="off" spellcheck="false" placeholder="${esc(t('guessPh'))}" value="${esc(q.typed)}"><span class="ex-hint"></span></div>`);
    },
    foot: q => `<button type="button" class="btn primary" data-ex="check" ${q.v == null ? 'disabled' : ''}>${t('exCheck')}</button>`,
    check(q) { const e = byId.get(q.id); q.tone = exScore(e, q.v).tone; exAnswer(q.tone !== 'off'); },
    feedback(q, e) {
      const { before, after } = exAnchors(e), s = exScore(e, q.v);
      return exVerdict(s.tone, s.msg) + `<p class="ex-truth">${esc(t('exDate', { d: longDate(e) }))}</p>` +
        `<div class="ex-around">${before ? `<div><h4>${t('exBefore')}</h4>${exChip(before)}</div>` : ''}${after ? `<div><h4>${t('exAfter')}</h4>${exChip(after)}</div>` : ''}</div>` +
        `<button type="button" class="link" data-ex-open="${esc(e.id)}">${t('exOpen')}</button>`;
    },
    focus: () => $('.ex-axis', exStage),
  },
  cause: {
    art: 'taxonomy-tree', eligible: pool => pool.filter(e => exCausal(e).length),
    make(e, i) {
      const links = shuffle(exCausal(e)), want = i % 2 ? 'led_to' : 'caused_by', l = links.find(x => x.rel === want) || links[0], cause = l.rel === 'caused_by';
      return { id: e.id, ans: l.ev.id, cause, pick: null, opts: shuffle([l.ev, ...exDistract(e, l.ev, cause)]).map(x => x.id) };
    },
    html(q, e) {
      return exHead(e, e.title, true) + `<p class="ex-prompt" id="exAsk">${t(q.cause ? 'exCauseQ' : 'exEffectQ')}</p>` +
        `<ol class="ex-opts" aria-labelledby="exAsk">${q.opts.map((id, i) => exEventOption(i, id, q, q.ans)).join('')}</ol>`;
    },
    choose(q, id) { q.pick = id; exAnswer(id === q.ans); },
    feedback(q, e) {
      const ans = byId.get(q.ans), l = e._links.find(x => x.ev.id === q.ans), note = l && ((LANG === 'ro' && l.note.ro) || l.note.en);
      return exVerdict(q.ok ? 'ok' : 'off', q.ok ? t('exRight') : t('exNotThat', { x: ans.title })) +
        (note ? `<p class="ex-why"><b>${t('exWhy')}</b>${esc(note)}</p>` : '') + `<div class="ex-chips">${exChip(ans)}${exChip(e)}</div>`;
    },
    focus: () => $('.ex-opt', exStage),
  },
  where: {
    art: 'world-map', eligible: pool => pool.filter(e => exCountries(e).length && !EX_NOWHERE.has(e.id)), prefer: e => !exGives(e),
    make: exWhereMake,
    html(q, e) {
      const seg = (attr, list, on, label) => `<div class="seg" role="group" aria-label="${esc(label)}">${list.map(([k, n]) => `<button type="button" ${attr}="${k}" aria-pressed="${k === on}">${esc(n)}</button>`).join('')}</div>`;
      let under = '';
      if (ex.mode === 'four') under = `<ol class="ex-opts two">${q.opts.map((c, i) => exOption(i, c, `<span class="ex-opt-t"><b>${esc(exCountry(c))}</b></span>`, q, exCountries(e).includes(c) ? c : q.target, q.pick)).join('')}</ol>`;
      else if (!q.done) under = `<p class="ex-picked" aria-live="polite">${q.pick ? esc(t('exPicked', { x: exCountry(q.pick) })) : t('exTap')}</p>`;
      return exHead(e, e.title, true) + `<p class="ex-prompt">${t('exWhereQ')}</p>` +
        (q.done ? '' : `<div class="ex-bar">${seg('data-mode', [['map', t('exModeMap')], ['four', t('exModeFour')]], ex.mode, t('exMode'))}` +
          (ex.mode === 'map' ? `<div class="ex-zoom">${seg('data-zoom', REGIONS.map(r => [r, exRegionName(r)]), ex.region, t('exZoom'))}</div>` : '') + '</div>') +
        `<svg class="ex-map${q.done || ex.mode === 'four' ? ' still' : ''}" role="img" aria-label="${esc(t('exMapAria'))}" preserveAspectRatio="xMidYMid meet"></svg>${under}`;
    },
    mount: exDrawMap,
    foot: q => ex.mode === 'map' ? `<button type="button" class="btn primary" data-ex="check" ${q.pick ? '' : 'disabled'}>${t('exCheck')}</button>` : '',
    check(q) { const e = byId.get(q.id); exAnswer(exCountries(e).includes(q.pick)); },
    choose(q, code) { q.pick = code; this.check(q); },
    feedback(q, e) {
      const targets = exCountries(e), x = targets.map(exCountry).join(', '), near = !q.ok && targets.some(c => exFar(c, q.pick) < 45);
      return exVerdict(q.ok ? 'ok' : near ? 'close' : 'off', q.ok ? t('exWhereRight', { x }) : t(near ? 'exWhereNear' : 'exWhereNo', { x, y: exCountry(q.pick) })) +
        `<p class="ex-why">${esc(e.summary)}</p><div class="ex-chips">${exChip(e)}</div>`;
    },
    focus: () => ex.mode === 'four' ? $('.ex-opt', exStage) : $('[data-mode=four]', exStage),
  },
  who: {
    art: 'scholar', eligible: pool => pool.filter(e => e.clue || e.summary),
    make: e => ({ id: e.id, typed: '', pick: null, four: false, opts: shuffle([e, ...exNearest(events.filter(x => x !== e),
      x => Math.abs(exAge(x.y) - exAge(e.y)) * 2 + (x.domains[0] === e.domains[0] ? 0 : .8))]).map(x => x.id) }),
    html(q, e) {
      const clue = exRedact(e.clue || e.summary, e);
      let form = '';
      // no pictograms until answered: matching one to the clue's would give the answer away
      if (q.four) form = `<ol class="ex-opts">${q.opts.map((id, i) => exEventOption(i, id, q, q.id, !!q.done)).join('')}</ol>`;
      else if (!q.done) form = `<div class="guess ex-type"><label for="exIn">${t('exName')}</label><div class="ex-row"><input id="exIn" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(q.typed)}">` +
        `<button type="button" class="btn primary" data-ex="submit">${t('exCheck')}</button></div><span class="ex-hint"></span></div>` +
        `<div class="ex-alt"><button type="button" class="btn sm" data-ex="four">${t('exFour')}</button><button type="button" class="link" data-ex="giveup">${t('exGiveUp')}</button></div>`;
      return `<p class="ex-prompt">${t('exWhoQ')}</p><div class="ex-ev clue" style="${exInk(e)}"><span class="ex-sym live">${picto(artOf(e))}</span><p class="card-clue"><b>${t('clue')}</b>${esc(clue)}</p></div>${form}`;
    },
    choose(q, id) { q.pick = id; exAnswer(id === q.id); },
    feedback(q, e) {
      const typedMiss = !q.ok && !q.four && q.typed;
      const msg = q.over ? t('exCounted', { x: e.title }) : q.ok ? t('exTypedRight', { x: e.title }) : typedMiss ? t('exTypedWrong', { g: q.typed, x: e.title }) : t('exItWas', { x: e.title });
      return exVerdict(q.ok ? 'ok' : 'off', msg) + (typedMiss ? `<button type="button" class="btn sm" data-ex="meant">${t('exMeant')}</button>` : '') +
        `<p class="ex-truth">${esc(t('exDate', { d: longDate(e) }))}</p><p class="ex-why">${esc(e.summary)}</p><div class="ex-chips">${exChip(e)}</div>`;
    },
    // on touch screens focusing the field would open the keyboard over the clue
    focus: () => matchMedia('(pointer:coarse)').matches ? exBody : $('#exIn') || $('.ex-opt', exStage),
  },
};

/* ---------- the round ---------- */
function exStart(key, pool, from, fromKey = '') {
  const T = EXT[key], cands = T.eligible(pool);
  if (!exEl.open) ex.opener = document.activeElement;
  // "another round" goes back to the selection the learner chose, not to the few just retried
  if (fromKey !== 'exFromMissed') ex.source = [pool.slice(), from, fromKey, LANG];
  Object.assign(ex, { key, pool: pool.slice(), from: from || '', fromLang: LANG, fromKey, usable: cands.length, i: 0, added: 0, phase: cands.length ? 'q' : 'none' });
  const picked = exSelect(cands, EX_N, T.prefer);
  ex.qs = picked.map((e, i) => T.make(e, i));
  if (picked.length) ex.last = new Set(picked.map(e => e.id));
  if (!exEl.open) exEl.showModal();
  exShow();
}
// render a new screen from the top and put the focus on its first control
function exShow() {
  exLive.textContent = '';
  exRender(true);
  exBody.scrollTop = 0;
  const q = ex.qs[ex.i];
  const el = ex.phase === 'q' ? q.done ? $('[data-ex=next]', exFoot) : EXT[ex.key].focus() : $('.btn', exStage);
  (el || exBody).focus({ preventScroll: true });
}
function exRender(fresh) {
  const T = EXT[ex.key], n = ex.qs.length, q = ex.qs[ex.i];
  $('.ex-name', exEl).textContent = t(`ex${ex.key[0].toUpperCase()}${ex.key.slice(1)}N`);
  // the source line arrives already worded, so it is dropped rather than left in the other language
  $('.ex-from', exEl).textContent = ex.fromKey ? t(ex.fromKey) : ex.fromLang === LANG ? ex.from : '';
  $('.ex-close', exEl).textContent = t('close');
  exStage.className = 'ex-stage' + (fresh ? '' : ' calm');
  $('.ex-top', exEl).hidden = ex.phase === 'none';
  if (ex.phase === 'none') {
    exStage.innerHTML = `<div class="ex-empty"><span class="ex-sym">${picto(T.art)}</span><p>${t('exNone_' + ex.key)}</p>` +
      (ex.pool.length < events.length && T.eligible(events).length ? `<button type="button" class="btn primary" data-ex="all">${t('exUseAll')}</button>` : '') + '</div>';
    exFoot.innerHTML = '';
    return;
  }
  const done = ex.phase === 'end' ? n : ex.i + (q.done ? 1 : 0), bar = $('.ex-progress', exEl);
  $('.ex-count', exEl).textContent = t('exCount', { i: Math.min(ex.i + 1, n), n });
  bar.setAttribute('aria-valuemax', n); bar.setAttribute('aria-valuenow', done); bar.setAttribute('aria-label', $('.ex-count', exEl).textContent);
  bar.firstChild.style.transform = `scaleX(${(done / n).toFixed(3)})`;
  if (ex.phase === 'end') { $('.ex-top', exEl).hidden = true; exRenderEnd(); return; }
  const e = byId.get(q.id);
  const short = ex.i === 0 && !q.done && n < EX_N && !ex.fromKey ? `<p class="ex-note">${esc(t('exShort', { why: t('exFew_' + ex.key, { n: ex.usable }), n }))}</p>` : '';
  exStage.innerHTML = short + `<div class="ex-card">${T.html(q, e)}</div>` + (q.done ? `<div class="ex-fb">${T.feedback(q, e)}</div>` : '');
  exFoot.innerHTML = q.done ? `<button type="button" class="btn primary" data-ex="next">${ex.i + 1 < n ? t('exNext') : t('exFinish')}</button>` : T.foot?.(q) || '';
  T.mount?.();
}
function exAnswer(ok) {
  const q = ex.qs[ex.i]; if (q.done) return;
  q.done = true; q.ok = !!ok;
  logActivity(ex.key, q.id, q.ok);
  const top = exBody.scrollTop;
  exRender(true);
  $('.ex-card', exStage).classList.add('answered');
  exBody.scrollTop = top;
  const fb = $('.ex-fb', exStage);
  exLive.textContent = [...fb.querySelectorAll('.guess-result, .ex-truth, .ex-why')].map(x => x.textContent).join(' ');
  $('[data-ex=next]', exFoot).focus({ preventScroll: true });
  fb.scrollIntoView({ block: 'nearest', behavior: motionOK() ? 'smooth' : 'auto' });
}
const exMissedList = () => ex.qs.filter(q => !q.ok).map(q => byId.get(q.id));
function exRenderEnd() {
  const n = ex.qs.length, right = ex.qs.filter(q => q.ok).length, missed = exMissedList(), tone = k => ex.qs.filter(q => q.tone === k).length;
  exStage.innerHTML = `<div class="ex-end"><h3 class="ex-score" tabindex="-1">${esc(t('exScore', { n: right, m: n }))}</h3>` +
    (ex.key === 'place' ? `<p class="ex-tones">${esc(t('exTones', { a: tone('ok'), b: tone('close'), c: tone('off') }))}</p>` : '') +
    (missed.length ? `<h4>${t('exMissed')}</h4><div class="ex-chips">${missed.map(e => exChip(e)).join('')}</div>` : '') +
    `<div class="ex-actions">${missed.length ? `<button type="button" class="btn primary" data-ex="retry">${t('exAgainMissed')}</button>` +
      `<button type="button" class="btn" data-ex="add" ${ex.added ? 'disabled' : ''}>${t('exAddReview')}</button>` : ''}` +
    `<button type="button" class="btn${missed.length ? '' : ' primary'}" data-ex="again">${t('exAnother')}</button></div>` +
    `<p class="ex-added" role="status">${ex.added ? esc(t('exAdded', { n: ex.added })) : ''}</p></div>`;
  exFoot.innerHTML = '';
}
function exNext() {
  if (ex.i + 1 < ex.qs.length) { ex.i++; exShow(); return; }
  ex.phase = 'end'; exShow();
  exLive.textContent = $('.ex-score', exStage).textContent;
  if (ex.qs.every(q => q.ok)) burst($('.ex-score', exStage), 'var(--ok)');
}
// only when asked: schedule missed events for tomorrow without lapsing cards that already have review history
function exAddToReview() {
  const missed = exMissedList(), ts = Date.now(), tomorrow = ts + DAY, prev = [];
  missed.forEach(e => {
    const cur = progress[e.id];
    prev.push([e.id, cur ? { ...cur } : undefined]);
    if (!cur) progress[e.id] = { s: 'difficult', ivl: 1, due: tomorrow, fs: { S: FSRS_W[0], D: fsrsD0(1), last: ts }, n: 0, h: [] };
    else if (cur.due > tomorrow) progress[e.id] = { ...cur, due: tomorrow };
  });
  if (!store.set('progress', progress)) {
    prev.forEach(([id, old]) => { if (old) progress[id] = old; else delete progress[id]; });
    toast(t('saveFail'));
    return;
  }
  ex.added = missed.length;
  invalidate('filter', 'content', 'index');
  $('[data-ex=add]', exStage).disabled = true;
  $('.ex-added', exStage).textContent = t('exAdded', { n: ex.added });
  $('[data-ex=again]', exStage).focus({ preventScroll: true });
}

/* ---------- input ---------- */
let exDragging = false;
function exPointerDate(ev) {
  const q = ex.qs[ex.i], axis = $('.ex-axis', exStage), r = axis.getBoundingClientRect(), name = exAxisOf(byId.get(q.id)), A = EX_AXES[name];
  exPlaceSet(q, exRound(name, A.y(clamp((ev.clientX - r.left) / r.width, 0, 1))));
}
exStage.addEventListener('pointerdown', ev => {
  const axis = ev.target.closest('.ex-axis[role=slider]'); if (!axis || ev.button) return;
  ev.preventDefault(); axis.focus({ preventScroll: true });
  // captured, so a drag that ends outside the dialog is not read as a click on the backdrop
  try { axis.setPointerCapture(ev.pointerId); } catch {}
  exDragging = true; exPointerDate(ev);
});
exStage.addEventListener('pointermove', ev => { if (exDragging) exPointerDate(ev); });
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(k => exStage.addEventListener(k, () => { exDragging = false; }));
exEl.addEventListener('click', ev => {
  const open = ev.target.closest('[data-ex-open]');
  if (open) {
    // a sheet that is already open lies under this dialog, so this one has to close first
    if (pullEl.open) exEl.close();
    openCard(open.dataset.exOpen, { from: open.querySelector('.lsym') });
    // the answer has been shown already, so study mode has nothing left to hide
    if (!pull.revealed) { pull.revealed = true; renderPull(); }
    return;
  }
  const q = ex.qs[ex.i], T = EXT[ex.key];
  const b = ev.target.closest('button, .ex-map, .ex-num'); if (!b) return;
  switch (b.dataset.ex) {
    case 'next': return exNext();
    case 'check': return T.check(q);
    case 'submit': return exSubmit(q);
    case 'four': q.four = true; exRender(); $('.ex-opt', exStage).focus(); return;
    case 'giveup': q.typed = ''; return exAnswer(false);
    case 'meant': return exMeant(q);
    case 'retry': return exStart(ex.key, exMissedList(), '', 'exFromMissed');
    case 'again': { const [list, from, fromKey, lang] = ex.source; exStart(ex.key, list, from, fromKey); if (lang !== LANG) { ex.fromLang = lang; exRender(); } return; }
    case 'add': return exAddToReview();
    case 'all': return exStart(ex.key, events, '', 'ordFromAll');
  }
  if (b.dataset.opt && !q.done) return T.choose(q, b.dataset.opt);
  if (b.dataset.nudge) return exPlaceStep(q, +b.dataset.nudge);
  if (b.dataset.mode || b.dataset.zoom) {
    const sel = b.dataset.mode ? `[data-mode=${b.dataset.mode}]` : `[data-zoom=${b.dataset.zoom}]`;
    if (b.dataset.mode) { ex.mode = b.dataset.mode; q.pick = null; } else ex.region = b.dataset.zoom;
    const top = exBody.scrollTop; exRender(); exBody.scrollTop = top;
    $(sel, exStage)?.focus({ preventScroll: true });
    return;
  }
  if (ex.key !== 'where' || !q || q.done) return;
  if (b.matches('.ex-num')) return T.choose(q, b.dataset.code);
  if (b.matches('.ex-map') && ex.mode === 'map') {
    const code = exHit(b, ev); if (!code) return;
    q.pick = code; exDrawMap();
    $('.ex-picked', exStage).textContent = t('exPicked', { x: exCountry(code) });
    $('[data-ex=check]', exFoot).disabled = false;
  }
});
exStage.addEventListener('input', ev => {
  if (ev.target.id !== 'exIn') return;
  const q = ex.qs[ex.i];
  q.typed = ev.target.value; $('.ex-hint', exStage).textContent = '';
  if (ex.key === 'place') { const y = parseWhen(q.typed); if (Number.isFinite(y)) { const A = EX_AXES[exAxisOf(byId.get(q.id))]; exPlaceSet(q, clamp(y, A.a ?? A.y(0), A.b ?? NOW), true); } }
});
exEl.addEventListener('keydown', ev => {
  // keys used here must not reach the page's shortcuts (a sheet may be open underneath)
  if (ev.key !== 'Escape') ev.stopPropagation();
  if (ev.metaKey || ev.ctrlKey || ev.altKey || ex.phase !== 'q') return;
  const q = ex.qs[ex.i], el = ev.target;
  if (ev.key === 'Enter' && ev.repeat) { ev.preventDefault(); return; }
  if (el.id === 'exIn') {
    if (ev.key !== 'Enter') return;
    ev.preventDefault();
    if (ex.key === 'who') exSubmit(q);
    else if (!Number.isFinite(parseWhen(el.value))) { const msg = el.value.trim() ? t('gsUnread', { g: el.value.trim() }) : ''; $('.ex-hint', exStage).textContent = msg; exLive.textContent = msg; }
    else EXT.place.check(q);
    return;
  }
  if (q.done) return;
  if (el.matches('.ex-axis')) {
    const [fine, mid, big] = EX_AXES[exAxisOf(byId.get(q.id))].steps, step = ev.shiftKey ? fine : mid;
    const d = { ArrowLeft: -step, ArrowDown: -step, ArrowRight: step, ArrowUp: step, PageDown: -big, PageUp: big }[ev.key];
    if (d !== undefined) { ev.preventDefault(); exPlaceStep(q, d); }
    else if (ev.key === 'Home' || ev.key === 'End') { ev.preventDefault(); const name = exAxisOf(byId.get(q.id)); exPlaceSet(q, exRound(name, EX_AXES[name].y(ev.key === 'Home' ? 0 : 1))); }
    else if (ev.key === 'Enter' && q.v != null) { ev.preventDefault(); EXT.place.check(q); }
    return;
  }
  const opts = $$('.ex-opt', exStage);
  if (/^[1-4]$/.test(ev.key) && opts[+ev.key - 1]) { ev.preventDefault(); EXT[ex.key].choose(q, opts[+ev.key - 1].dataset.opt); }
  else if ((ev.key === 'ArrowDown' || ev.key === 'ArrowUp') && opts.includes(el)) {
    ev.preventDefault(); opts[(opts.indexOf(el) + (ev.key === 'ArrowDown' ? 1 : opts.length - 1)) % opts.length].focus();
  }
});
// the hub redraws itself under an open exercise (after a sheet, say), so its button is found again by key
function exReturn(opener) {
  if (pullEl.open) return;
  const key = opener?.dataset.hk, back = opener?.isConnected ? opener : key && $(`[data-hk="${CSS.escape(key)}"]`);
  if (back && back !== document.body && back.getClientRects().length) back.focus();
  else (hubEl.open ? $('[role=tab][aria-selected=true]', hubEl) : $('#learnBtn'))?.focus();
}
exEl.addEventListener('close', () => { exDragging = false; exLive.textContent = ''; exReturn(ex.opener); });
let exOrderFrom = null;
ordEl.addEventListener('close', () => { if (hubEl.open) exReturn(exOrderFrom); });
// filtering from a sheet means "show me the timeline", so whatever exercise lies under it closes too
pullEl.addEventListener('click', ev => { if (ev.target.closest('[data-filter-topic],[data-filter-lens],[data-period]')) { exEl.close(); ordEl.close(); } }, true);
addEventListener('resize', () => { if (exEl.open && ex.key === 'where' && ex.phase === 'q') exDrawMap(); });
// every language switch sets <html lang>; redraw what is open from its state
let exLang = '';
new MutationObserver(() => {
  const next = document.documentElement.lang, changed = exLang && next !== exLang; exLang = next;
  if (!changed) return;
  if (exEl.open) { const top = exBody.scrollTop; exRender(); exBody.scrollTop = top; }
  if (ordEl.open) { ord.from = ''; renderOrder(); }
}).observe(document.documentElement, { attributeFilter: ['lang'] });

for (const key of ['place', 'cause', 'where', 'who']) {
  const K = key[0].toUpperCase() + key.slice(1);
  EXERCISES.push({ key, art: EXT[key].art, name: () => t(`ex${K}N`), desc: () => t(`ex${K}D`), min: 1, start: (pool, from) => exStart(key, pool, from) });
}
EXERCISES.push({ key: 'order', art: 'terraces', name: () => t('exOrderN'), desc: () => t('exOrderD'), min: 3, start: (pool, from) => { exOrderFrom = document.activeElement; openOrder(pool.map(e => e.id), from); } });
