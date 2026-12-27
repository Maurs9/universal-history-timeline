/* ================= learning hub: today's plan, practice, progress, paths ================= */
Object.assign(I18N.en, {
  hbTabs: 'Sections', hbToday: 'Today', hbPractise: 'Practise', hbProgress: 'Progress', hbPaths: 'Paths',
  hbSession: 'Today’s session', hbAbout: v => `about ${v.n} minute${v.n === 1 ? '' : 's'}`,
  hbFirst: 'Start with a few events. You read each one, say how hard it felt, and it comes back shortly before you would forget it.',
  hbDoneH: 'Today’s plan is done', hbDoneP: 'You can stop here: what you studied comes back when it is due.',
  hbRev: 'Due reviews', hbRevDue: v => `${nEv(v.n)} to recall now`, hbRevOf: v => `${v.n} today, out of ${v.m} due; the rest can wait.`,
  hbRevNone: 'All reviews are done.', hbRevNever: 'Nothing to review yet. Reviews begin once you have met your first events.',
  hbRevBatch: v => `Today’s reviews are done. ${v.n} more ${v.n === 1 ? 'is' : 'are'} due if you want ${v.n === 1 ? 'it' : 'them'}.`, hbNextRev: 'The next review comes {w}.',
  hbNew: 'New events', hbNewN: v => v.n === 1 ? 'One new event: read it, then rate it' : `${v.n} new events: read each one, then rate it`,
  hbNewDone: v => `Done: ${v.n} new event${v.n === 1 ? '' : 's'} today.`, hbNewNone: 'You have met every event in the timeline.', hbPer: 'New per day', hbPerSet: '{n} new events a day',
  hbEx: 'One exercise', hbExDone: 'Done for today.',
  hbStart: 'Start today’s session', hbCont: 'Continue today’s session', hbStartEx: 'Start the exercise',
  hbMoreNew: v => `Learn ${v.n} more`, hbMoreRev: v => `Review ${v.n} more`, hbChoose: 'Choose an exercise', hbBack: 'Back to today’s plan',
  hbRateNew: 'Read it first. When should it come back?', hbLearnOf: 'New {i} of {n}', hbFromStudied: 'From the events you have studied',
  hbPool: 'What to practise', hbAll: 'Everything', hbFiltered: 'Current filters', hbEra: 'One era', hbEraSel: 'Era', hbWrong: 'Wrong recently',
  hbWrongNote: 'Events you missed in the last 30 days, or rated Difficult in that time.', hbNoFilter: 'No filters are set, so this is the same as everything.',
  hbNeed: v => `Needs at least ${nEv(v.min)}; this choice has ${v.n}.`, hbFromEra: 'From one era: {x}', hbFromWrong: 'From what you got wrong recently', hbNoEx: 'There are no exercises here yet.',
  hbKnow: 'What you know', hbKnowSub: 'by era and subject', hbKnowP: v => `Mastered: ${v.m}. Learning: ${v.l}. Not started: ${v.u}.`,
  hbM: 'Mastered', hbL: 'Learning', hbU: 'Not started', hbMark: v => v.n === 1 ? 'One mark = one event' : `One mark = up to ${v.n} events`,
  hbKnowHow: 'Mastered means you last rated it Mastered, or your memory of it now holds for three weeks or more. Choose a subject or an era to see it on the timeline. An event with several subjects is counted under the first.',
  hbCell: v => `${v.d}, ${v.e}: ${v.m} mastered, ${v.l} learning, ${v.u} not started`, hbShowX: 'Show on the timeline: {x}', hbZoomed: 'Showing: {x}.',
  hbNoData: 'Nothing studied yet. The chart fills in as you go.',
  hbMem: 'Memory now', hbMemSub: 'an estimate', hbMemRow: 'Likely to recall', hbMemUnit: 'Each page = a tenth of the events you have studied',
  hbMemP: v => `If you were asked now about the ${v.n === 1 ? 'one event' : `${v.n} events`} you have studied, you would probably recall about ${v.p}%. The FSRS memory model works this out from your ratings and the time since; it is not a test result.`,
  hbAnswers: v => `Answers in the last 30 days: ${v.n}. Correct, or not rated Difficult: ${v.k}.`,
  hbWeek: 'Next 7 days', hbWeekSub: 'reviews falling due', hbTomorrow: 'Tomorrow', hbNoDue: 'none', hbWeekFoot: 'Overdue reviews are counted under today.',
  hbDays: 'Days studied', hbDaysSub: 'last 5 weeks', hbDaysP: 'Days you studied in these 5 weeks: {n}.',
  hbHard: 'Hardest events', hbHardNone: 'Nothing stands out yet. Events you rate Difficult or miss in an exercise show up here.', hbHardGo: v => v.n === 1 ? 'Review it' : `Review these ${v.n}`,
  hbBackup: 'Backup', hbBackupP: 'Your progress is stored only in this browser. Save a file now and then, and before changing browser or device; loading it there brings back your ratings, notes and history.',
  hbSave: 'Save a backup', hbLoad: 'Load a backup',
  hbPathNew: 'Not started', hbPathAt: 'Furthest: step {i} of {n}', hbPathDone: 'Finished', hbPStart: 'Start', hbPCont: 'Continue', hbPAgain: 'Walk it again',
  hbMerge: v => `“${v.f}” holds a study record (rated events: ${v.r}; notes: ${v.n}; answers: ${v.a}). Merge it with what is on this device? Where both have the same event, the more recent rating wins.`,
});
Object.assign(I18N.ro, {
  hbTabs: 'Secțiuni', hbToday: 'Azi', hbPractise: 'Exersează', hbProgress: 'Progres', hbPaths: 'Trasee',
  hbSession: 'Sesiunea de azi', hbAbout: v => `cam ${v.n} ${PL(v.n, 'minut', 'minute', 'de minute')}`,
  hbFirst: 'Începe cu câteva evenimente. Citești fiecare eveniment, spui cât de greu ți s-a părut, iar el revine cu puțin înainte să-l uiți.',
  hbDoneH: 'Planul de azi e încheiat', hbDoneP: 'Te poți opri aici: ce ai studiat revine la momentul potrivit.',
  hbRev: 'De recapitulat', hbRevDue: v => `${nEv(v.n, true)} de reamintit acum`, hbRevOf: v => `Azi ${v.n} din ${v.m}; restul pot aștepta.`,
  hbRevNone: 'Ai terminat toate recapitulările.', hbRevNever: 'Încă nu ai ce recapitula. Recapitulările încep după ce cunoști primele evenimente.',
  hbRevBatch: v => `Recapitulările de azi sunt gata. Dacă vrei, mai ai ${nEv(v.n, true)}.`, hbNextRev: 'Următoarea recapitulare: {w}.',
  hbNew: 'Evenimente noi', hbNewN: v => v.n === 1 ? 'Un eveniment nou de citit și evaluat' : `${nEv(v.n, true)} noi de citit și evaluat`,
  hbNewDone: v => v.n === 1 ? 'Gata: un eveniment nou azi.' : `Gata: ${nEv(v.n, true)} noi azi.`, hbNewNone: 'Cunoști deja toate evenimentele din cronologie.', hbPer: 'Noi pe zi', hbPerSet: '{n} evenimente noi pe zi',
  hbEx: 'Un exercițiu', hbExDone: 'Gata pentru azi.',
  hbStart: 'Începe sesiunea de azi', hbCont: 'Continuă sesiunea de azi', hbStartEx: 'Începe exercițiul',
  hbMoreNew: v => `Învață încă ${v.n}`, hbMoreRev: v => `Recapitulează încă ${v.n}`, hbChoose: 'Alege un exercițiu', hbBack: 'Înapoi la planul de azi',
  hbRateNew: 'Citește mai întâi. Când să revină?', hbLearnOf: 'Nou {i} din {n}', hbFromStudied: 'Din evenimentele pe care le-ai studiat',
  hbPool: 'Ce exersezi', hbAll: 'Tot', hbFiltered: 'Filtrele actuale', hbEra: 'O epocă', hbEraSel: 'Epoca', hbWrong: 'Greșite recent',
  hbWrongNote: 'Evenimentele pe care le-ai greșit în ultimele 30 de zile sau le-ai evaluat „Dificil” în acest răstimp.', hbNoFilter: 'Nu e setat niciun filtru, deci e același lucru cu „Tot”.',
  hbNeed: v => `E nevoie de cel puțin ${nEv(v.min, true)}; în alegerea aceasta ${v.n === 1 ? 'este unul singur' : `sunt ${v.n}`}.`, hbFromEra: 'Dintr-o epocă: {x}', hbFromWrong: 'Din ce ai greșit recent', hbNoEx: 'Aici nu există încă exerciții.',
  hbKnow: 'Ce știi', hbKnowSub: 'pe epoci și domenii', hbKnowP: v => `Stăpânite: ${v.m}. În curs: ${v.l}. Neîncepute: ${v.u}.`,
  hbM: 'Stăpânit', hbL: 'În curs', hbU: 'Neînceput', hbMark: v => v.n === 1 ? 'Un semn = un eveniment' : `Un semn = cel mult ${nEv(v.n, true)}`,
  hbKnowHow: '„Stăpânit” înseamnă că ultima evaluare a fost „Stăpânit” sau că amintirea ține acum trei săptămâni ori mai mult. Alege un domeniu sau o epocă pentru a le vedea pe cronologie. Un eveniment din mai multe domenii e numărat la primul.',
  hbCell: v => `${v.d}, ${v.e}: stăpânite ${v.m}, în curs ${v.l}, neîncepute ${v.u}`, hbShowX: 'Arată pe cronologie: {x}', hbZoomed: 'Se afișează: {x}.',
  hbNoData: 'Încă nu ai studiat nimic. Graficul se umple pe măsură ce înveți.',
  hbMem: 'Memoria acum', hbMemSub: 'o estimare', hbMemRow: 'Șanse să-ți amintești', hbMemUnit: 'Fiecare foaie = o zecime din evenimentele studiate',
  hbMemP: v => `Dacă ai fi întrebat acum despre ${v.n === 1 ? 'evenimentul studiat' : `cele ${nEv(v.n, true)} studiate`}, probabil ți-ai aminti cam ${v.p}%. Modelul de memorie FSRS calculează asta din evaluările tale și din timpul trecut de atunci; nu e rezultatul unui test.`,
  hbAnswers: v => `Răspunsuri în ultimele 30 de zile: ${v.n}. Corecte sau neevaluate „Dificil”: ${v.k}.`,
  hbWeek: 'Următoarele 7 zile', hbWeekSub: 'recapitulări care vin la rând', hbTomorrow: 'Mâine', hbNoDue: 'nimic', hbWeekFoot: 'Recapitulările întârziate sunt numărate la azi.',
  hbDays: 'Zile de studiu', hbDaysSub: 'ultimele 5 săptămâni', hbDaysP: 'Zile în care ai studiat în aceste 5 săptămâni: {n}.',
  hbHard: 'Cele mai grele', hbHardNone: 'Încă nu iese nimic în evidență. Aici apar evenimentele pe care le evaluezi „Dificil” sau le greșești la exerciții.', hbHardGo: v => v.n === 1 ? 'Recapitulează-l' : `Recapitulează-le (${v.n})`,
  hbBackup: 'Copie de rezervă', hbBackupP: 'Progresul se păstrează doar în acest browser. Salvează un fișier din când în când și înainte să schimbi browserul sau dispozitivul; când îl încarci acolo, evaluările, notițele și istoricul revin.',
  hbSave: 'Salvează o copie', hbLoad: 'Încarcă o copie',
  hbPathNew: 'Neînceput', hbPathAt: 'Cel mai departe: pasul {i} din {n}', hbPathDone: 'Parcurs', hbPStart: 'Începe', hbPCont: 'Continuă', hbPAgain: 'Parcurge din nou',
  hbMerge: v => `Fișierul „${v.f}” conține un istoric de studiu (evenimente evaluate: ${v.r}; notițe: ${v.n}; răspunsuri: ${v.a}). Îl îmbini cu ce e pe acest dispozitiv? La evenimentele prezente în ambele rămâne evaluarea mai recentă.`,
});

const HUB_BATCH = 15, NEW_CHOICES = [3, 5, 10], HUB_TABS = [['today', 'hbToday'], ['practise', 'hbPractise'], ['progress', 'hbProgress'], ['paths', 'hbPaths']];
const HUB_SCOPE = { cosmic: 6, planetary: 5, global: 4, continental: 3, regional: 2, national: 1.5, local: 0 };
const hub = { tab: 'today', pool: 'all', era: '' };
const hubEl = document.createElement('dialog');
hubEl.className = 'modal hub'; hubEl.id = 'hub'; hubEl.setAttribute('aria-labelledby', 'hubTitle');
hubEl.innerHTML = '<header><h2 id="hubTitle"></h2><button class="btn sm" data-close></button></header><div class="hub-tabs"><div class="seg" role="tablist"></div></div>' +
  '<div class="body" id="hubBody" role="tabpanel" tabindex="-1"></div><p class="sr-only" id="hubLive" aria-live="polite"></p>';
document.body.appendChild(hubEl);
const hubBody = $('#hubBody', hubEl);
pullBody.tabIndex = -1; // a new card is for reading, so it takes focus itself and the keys scroll it

const dayStart = ts => new Date(ts).setHours(0, 0, 0, 0);
const addDays = (ts, n) => { const d = new Date(ts); d.setDate(d.getDate() + n); return d.getTime(); };
const lastSeen = p => p.fs?.last || p.h?.[0]?.[0] || p.due - (p.ivl || 0) * DAY;
const newPerDay = () => { const n = store.get('hubNew', 5); return NEW_CHOICES.includes(n) ? n : 5; };
const domInk = e => `var(--${DOMAIN[e.domains[0]].cv})`;
const hashStr = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0) / 4294967296; };
// Isotype tally: one dot per event; long rows trade every ten dots for a "10" token
const hubDots = list => {
  const dot = e => `<i style="--c:${domInk(e)}"></i>`;
  return list.length > 30 ? '<i class="ten">10</i>'.repeat(Math.floor(list.length / 10)) + list.slice(0, list.length % 10).map(dot).join('') : list.map(dot).join('');
};
const hubHead = (h, sub) => `<div class="hub-head"><h3>${h}</h3>${sub ? `<span>${sub}</span>` : ''}</div>`;
const sect = (h, sub, body) => `<section class="hub-sect">${hubHead(h, sub)}${body}</section>`;

/* ---------- today ---------- */
function hubDay() {
  const day = dayStart(Date.now()), s = store.get('hubDay', null);
  return s && s.day === day ? { day, ids: arr(s.ids), extra: +s.extra || 0, seen: arr(s.seen).filter(id => typeof id === 'string') } : { day, ids: [], extra: 0, seen: [] };
}
// an event counts as introduced today if seen in today's hubDay or every rating it has ever had is from today
const introducedSince = (ts, seenIds = []) => {
  const seen = new Set(seenIds);
  return events.filter(e => {
    const p = progress[e.id]; if (!p) return false;
    return seen.has(e.id) || (p.h?.length && p.n === p.h.length && p.h[p.h.length - 1][0] >= ts);
  });
};
const recall = (e, now) => { const fs = fsrsState(progress[e.id]); return fsrsR(Math.max(0, now - fs.last) / DAY, fs.S); };
const dueList = now => events.filter(e => progress[e.id] && progress[e.id].due <= now).sort((a, b) => recall(a, now) - recall(b, now));
// wide-scope events first, then neighbours of what is already known, never crowding one era or subject
function chooseNew(n, taken, day) {
  const eraN = {}, domN = {}, out = [];
  const count = e => { eraN[e._era] = (eraN[e._era] || 0) + 1; domN[e.domains[0]] = (domN[e.domains[0]] || 0) + 1; };
  taken.forEach(id => count(byId.get(id)));
  const base = new Map(events.filter(e => !progress[e.id] && !taken.has(e.id))
    .map(e => [e, (HUB_SCOPE[e.scope] ?? 1) + 2.5 * Math.min(3, e._links.filter(l => progress[l.ev.id]).length) + hashStr(day + e.id)]));
  const score = e => base.get(e) - 4 * (eraN[e._era] || 0) - 1.5 * (domN[e.domains[0]] || 0);
  while (out.length < n && base.size) {
    let best = null, top = -Infinity;
    for (const e of base.keys()) { const s = score(e); if (s > top) { best = e; top = s; } }
    out.push(best); base.delete(best); count(best);
  }
  return out;
}
function todayPlan() {
  const now = Date.now(), s = hubDay(), intro = introducedSince(s.day, s.seen), introIds = new Set(intro.map(e => e.id));
  const due = dueList(now);
  const reviewed = new Set(activity.filter(a => a[0] >= s.day && a[1] === 'review' && !introIds.has(a[2])).map(a => a[2])).size;
  const batch = due.slice(0, Math.max(0, HUB_BATCH - reviewed));
  // today's picks are kept, so leaving and coming back continues the same session
  const left = Math.max(0, newPerDay() + s.extra - intro.length);
  let ids = s.ids.filter(id => byId.has(id) && !progress[id]).slice(0, left);
  if (ids.length < left) ids = ids.concat(chooseNew(left - ids.length, new Set(ids), s.day).map(e => e.id));
  const nextSeen = [...introIds];
  if (ids.join() !== s.ids.join() || nextSeen.join() !== s.seen.join()) store.set('hubDay', { day: s.day, ids, extra: s.extra, seen: nextSeen });
  const fresh = ids.map(id => byId.get(id)).sort((a, b) => a.y - b.y);
  const studied = events.filter(e => progress[e.id]);
  // exercises that fit what will have been studied by the end of today, so the pick holds still through the session
  const seen = studied.length + fresh.length, fits = EXERCISES.filter(x => x.min <= seen);
  const ready = (fits.length ? fits : EXERCISES.filter(x => x.min <= events.length)).map(x => ({ x, pool: studied.length >= x.min ? studied : events }));
  // an exercise counts once a real part of a round is answered (the shortest, ordering, has five)
  const exDone = activity.filter(a => a[0] >= s.day && a[1] !== 'review').length >= 5;
  const ex = ready.length ? ready[Math.round(s.day / DAY) % ready.length] : null;
  return { now, due, batch, fresh, intro, reviewed, studied, ex, exDone };
}
function todayHTML() {
  const p = todayPlan(), first = !p.studied.length, per = newPerDay();
  const session = p.batch.length || p.fresh.length, exLeft = p.ex && !p.exDone, done = !session && !exLeft;
  const mins = Math.max(1, Math.round((p.batch.length * 20 + p.fresh.length * 60 + (exLeft ? 120 : 0)) / 60));
  const step = (n, ok, title, body) => `<li${ok ? ' class="done"' : ''}><span class="hub-n" aria-hidden="true">${ok ? '✓' : n}</span><div><h4>${title}</h4>${body}</div></li>`;

  const next = p.studied.reduce((m, e) => progress[e.id].due > p.now ? Math.min(m, progress[e.id].due) : m, Infinity);
  const rev = p.batch.length ? `<p>${esc(p.due.length > p.batch.length ? t('hbRevOf', { n: p.batch.length, m: p.due.length }) : t('hbRevDue', { n: p.batch.length }))}</p>` +
      `<div class="hub-iso" aria-hidden="true">${hubDots(p.batch)}</div>`
    : p.due.length ? `<p>${esc(t('hbRevBatch', { n: p.due.length }))}</p>`
    : first ? `<p>${esc(t('hbRevNever'))}</p>` : `<p>${esc(t('hbRevNone') + (next < Infinity ? ' ' + t('hbNextRev', { w: relDays(next) }) : ''))}</p>`;

  const tiles = p.fresh.map(e => `<li style="--c:${domInk(e)}"><span class="hub-sym" aria-hidden="true">${picto(artOf(e))}</span><span><b>${esc(e.title)}</b><small>${esc(fmtSpan(e))}</small></span></li>`).join('');
  const neu = (p.fresh.length ? `<p>${esc(t('hbNewN', { n: p.fresh.length }))}</p><ul class="hub-new">${tiles}</ul>`
    : `<p>${esc(p.intro.length ? t('hbNewDone', { n: p.intro.length }) : t('hbNewNone'))}</p>`) +
    `<div class="hub-per" role="group" aria-label="${t('hbPer')}"><span>${t('hbPer')}</span>${NEW_CHOICES.map(n => `<button class="chip" data-hk="per-${n}" data-hub="per" data-n="${n}" aria-pressed="${n === per}">${n}</button>`).join('')}</div>`;

  const exBody = p.ex && `<p><b>${esc(p.ex.x.name())}.</b> ${esc(p.exDone ? t('hbExDone') : p.ex.x.desc())}</p>`;

  const go = session ? `<button class="btn primary" data-hk="go" data-hub="go">${t(p.intro.length || p.reviewed ? 'hbCont' : 'hbStart')}</button>`
    : exLeft ? `<button class="btn primary" data-hk="go" data-hub="go-ex">${t('hbStartEx')}</button>` : '';
  const extra = (!p.batch.length && p.due.length ? `<button class="btn" data-hk="more-rev" data-hub="more-rev">${t('hbMoreRev', { n: Math.min(HUB_BATCH, p.due.length) })}</button>` : '') +
    (!p.fresh.length && events.length > p.studied.length ? `<button class="btn" data-hk="more-new" data-hub="more-new">${t('hbMoreNew', { n: per })}</button>` : '') +
    (done && EXERCISES.length ? `<button class="btn" data-hk="choose" data-hub="tab" data-tab="practise">${t('hbChoose')}</button>` : '');

  return hubHead(done ? t('hbDoneH') : t('hbSession'), done ? '' : esc(t('hbAbout', { n: mins }))) +
    (done ? `<p class="hub-lead">${t('hbDoneP')}</p>` : first ? `<p class="hub-lead">${t('hbFirst')}</p>` : '') +
    (go ? `<div class="hub-go">${go}</div>` : '') +
    `<ol class="hub-steps">${step(1, !p.batch.length && !first, t('hbRev'), rev)}${step(2, !p.fresh.length, t('hbNew'), neu)}${p.ex ? step(3, p.exDone, t('hbEx'), exBody) : ''}</ol>` +
    (extra ? `<div class="hub-go">${extra}</div>` : '');
}
function startToday() {
  const p = todayPlan();
  startReview(shuffle(p.batch.slice()).concat(p.fresh), new Set(p.fresh.map(e => e.id)));
}

/* ---------- practise ---------- */
function wrongRecently() {
  const cut = Date.now() - 30 * DAY, last = new Map();
  activity.forEach(a => { if (a[0] >= cut && a[2]) last.set(a[2], a[3]); });
  return events.filter(e => last.get(e.id) === 0 || (progress[e.id]?.s === 'difficult' && lastSeen(progress[e.id]) >= cut));
}
function hubPool() {
  if (hub.pool === 'filters') return [filtered, activeFilterCount() || state.f.q ? t('ordFromFilters') : t('ordFromAll')];
  if (hub.pool === 'era') return [events.filter(e => e._era === hub.era), t('hbFromEra', { x: ERA[hub.era].name })];
  if (hub.pool === 'wrong') return [wrongRecently(), t('hbFromWrong')];
  return [events, t('ordFromAll')];
}
function practiseHTML() {
  if (!hub.era) hub.era = events.find(e => progress[e.id])?._era || 'antiquity';
  const counts = { all: events.length, filters: filtered.length, era: events.filter(e => e._era === hub.era).length, wrong: wrongRecently().length };
  const chips = [['all', 'hbAll'], ['filters', 'hbFiltered'], ['era', 'hbEra'], ['wrong', 'hbWrong']].map(([k, l]) =>
    `<button class="chip" data-hk="pool-${k}" data-hub="pool" data-pool="${k}" aria-pressed="${hub.pool === k}">${t(l)} <span class="n">${counts[k]}</span></button>`).join('');
  const [pool] = hubPool();
  const note = hub.pool === 'wrong' ? `<p class="hub-note">${t('hbWrongNote')}</p>`
    : hub.pool === 'filters' && !activeFilterCount() && !state.f.q ? `<p class="hub-note">${t('hbNoFilter')}</p>`
    : hub.pool === 'era' ? `<label class="hub-era">${t('hbEraSel')} <select data-hk="era">${ERAS.map(er => `<option value="${er.key}"${er.key === hub.era ? ' selected' : ''}>${esc(er.name)}</option>`).join('')}</select></label>` : '';
  const cards = EXERCISES.map((x, i) => {
    const ok = pool.length >= x.min;
    return `<li><button class="hub-card" data-hk="ex-${i}" data-hub="ex" data-idx="${i}"${ok ? '' : ' aria-disabled="true"'}><span class="hub-art" aria-hidden="true">${picto(x.art)}</span>` +
      `<span><b>${esc(x.name())}</b><small>${esc(x.desc())}</small>${ok ? '' : `<em>${esc(t('hbNeed', { min: x.min, n: pool.length }))}</em>`}</span></button></li>`;
  }).join('');
  return hubHead(t('hbPool')) + `<div class="chips" role="group" aria-label="${t('hbPool')}">${chips}</div>${note}` +
    (cards ? `<ul class="hub-cards">${cards}</ul>` : `<p class="hub-lead">${t('hbNoEx')}</p><button class="btn" data-hk="order" data-hub="order">${t('mOrder')}</button>`);
}

/* ---------- progress ---------- */
const knownAs = e => { const p = progress[e.id]; return !p ? 'u' : p.s !== 'difficult' && (p.s === 'mastered' || fsrsState(p).S >= 21) ? 'm' : 'l'; };
// domains are rows and eras columns, as on the timeline; narrow screens turn the chart on its side (25-hub.css)
function chartHTML() {
  const cells = {}, total = { m: 0, l: 0, u: 0 };
  events.forEach(e => { const k = e.domains[0] + ' ' + e._era, c = cells[k] ||= { m: 0, l: 0, u: 0 }, s = knownAs(e); c[s]++; total[s]++; });
  const unit = Math.ceil(Math.max(1, ...Object.values(cells).map(c => c.m + c.l + c.u)) / 50);
  const head = ERAS.map((er, c) => `<button class="hc-era" style="--x:${c + 2}" data-hk="era-${er.key}" data-hub="show-era" data-era="${er.key}" title="${esc(t('hbShowX', { x: er.name }))}">${esc(er.name)}</button>`).join('');
  const rows = DOMAINS.map((d, r) => `<button class="hc-dom" style="--y:${r + 2};--c:var(--${d.cv})" data-hk="dom-${d.key}" data-hub="show-dom" data-dom="${d.key}" title="${esc(t('hbShowX', { x: d.name }))}" aria-label="${esc(t('hbShowX', { x: d.name }))}"><span aria-hidden="true">${picto(DOMAIN_ART[d.key])}</span><b>${esc(d.short)}</b></button>`).join('');
  const body = DOMAINS.map((d, r) => ERAS.map((er, c) => {
    const n = cells[d.key + ' ' + er.key], label = n && esc(t('hbCell', { d: d.name, e: er.name, m: n.m, l: n.l, u: n.u }));
    return `<div class="hc-cell" style="--y:${r + 2};--x:${c + 2};--c:var(--${d.cv})"${n ? ` role="img" aria-label="${label}" title="${label}"` : ''}>` +
      (n ? ['m', 'l', 'u'].map(s => `<i class="${s}"></i>`.repeat(Math.ceil(n[s] / unit))).join('') : '') + '</div>';
  }).join('')).join('');
  const key = [['m', 'hbM'], ['l', 'hbL'], ['u', 'hbU']].map(([s, l]) => `<span><i class="${s}" aria-hidden="true"></i>${t(l)}</span>`).join('');
  return sect(t('hbKnow'), t('hbKnowSub'), `<p>${esc(total.m + total.l ? t('hbKnowP', total) : t('hbNoData'))}</p><div class="hub-key">${key}<span>${esc(t('hbMark', { n: unit }))}</span></div>` +
    `<div class="hub-chart">${head}${rows}${body}</div><p class="hub-note">${t('hbKnowHow')}</p>`);
}
function memoryHTML(studied, now) {
  const r = studied.reduce((sum, e) => sum + recall(e, now), 0) / studied.length;
  const recent = activity.filter(a => a[0] >= now - 30 * DAY);
  return sect(t('hbMem'), t('hbMemSub'), `<div class="hub-mem">${countChart({ count: { symbol: 'page', unit: t('hbMemUnit'), rows: [{ label: t('hbMemRow'), n: Math.round(r * 100) / 10, of: 10 }] } })}</div>` +
    `<p>${esc(t('hbMemP', { n: studied.length, p: Math.round(r * 100) }))}</p>` + (recent.length ? `<p>${esc(t('hbAnswers', { n: recent.length, k: recent.filter(a => a[3]).length }))}</p>` : ''));
}
function weekHTML(studied) {
  const today = dayStart(Date.now());
  const rows = Array.from({ length: 7 }, (_, i) => {
    const a = i ? addDays(today, i) : -Infinity, b = addDays(today, i + 1);
    const list = studied.filter(e => progress[e.id].due >= a && progress[e.id].due < b);
    const name = i === 0 ? t('today') : i === 1 ? t('hbTomorrow') : new Date(addDays(today, i)).toLocaleDateString(LOC(), { weekday: 'long' });
    return `<li><span class="hw-day">${esc(name)}</span><span class="hub-iso" aria-hidden="true">${hubDots(list)}</span><b>${list.length || t('hbNoDue')}</b></li>`;
  }).join('');
  return sect(t('hbWeek'), t('hbWeekSub'), `<ol class="hub-week">${rows}</ol><p class="hub-note">${t('hbWeekFoot')}</p>`);
}
function daysHTML() {
  const days = new Set(activity.map(a => dayStart(a[0])));
  Object.values(progress).forEach(p => (p.h || []).forEach(x => days.add(dayStart(x[0]))));
  const today = dayStart(Date.now()), first = addDays(today, -((new Date(today).getDay() + 6) % 7) - 28);
  let n = 0;
  const cells = Array.from({ length: 35 }, (_, i) => {
    const d = addDays(first, i); if (d > today) return '<i class="later"></i>';
    const on = days.has(d); if (on) n++;
    return `<i class="${on ? 'on' : ''}${d === today ? ' now' : ''}" title="${esc(shortDate(d))}"></i>`;
  }).join('');
  const names = Array.from({ length: 7 }, (_, i) => `<b>${esc(new Date(addDays(first, i)).toLocaleDateString(LOC(), { weekday: 'narrow' }))}</b>`).join('');
  const text = t('hbDaysP', { n });
  return sect(t('hbDays'), t('hbDaysSub'), `<div class="hub-cal" role="img" aria-label="${esc(text)}">${names}${cells}</div><p>${esc(text)}</p>`);
}
function hardest() {
  const wrong = dict();
  activity.forEach(a => { if (!a[3] && a[1] !== 'review') wrong[a[2]] = (wrong[a[2]] || 0) + 1; });
  return events.filter(e => progress[e.id] || wrong[e.id]).map(e => {
    const p = progress[e.id], hard = (p?.h || []).filter(x => x[1] === 'difficult').length, w = wrong[e.id] || 0;
    return { e, hit: hard || w || p?.s === 'difficult', score: 2 * hard + 1.5 * w + (p ? fsrsState(p).D : 5) };
  }).filter(x => x.hit).sort((a, b) => b.score - a.score).slice(0, 8).map(x => x.e);
}
function hardHTML() {
  const list = hardest();
  return sect(t('hbHard'), '', list.length ? `<div class="hub-hard">${list.map(e => `<button class="link-chip" data-hk="hard-${esc(e.id)}" data-hub="open" data-id="${esc(e.id)}" style="--c:${domInk(e)}"><span class="lsym">${picto(artOf(e))}</span><span class="lc-title">${esc(e.title)}</span><span class="lc-date">${esc(fmtSpan(e))}</span></button>`).join('')}</div>` +
    `<button class="btn" data-hk="hard-go" data-hub="hard">${t('hbHardGo', { n: list.length })}</button>` : `<p>${t('hbHardNone')}</p>`);
}
function progressHTML() {
  const studied = events.filter(e => progress[e.id]);
  return chartHTML() + (studied.length ? memoryHTML(studied, Date.now()) + weekHTML(studied) : '') + (studied.length || activity.length ? daysHTML() + hardHTML() : '') +
    sect(t('hbBackup'), '', `<p>${t('hbBackupP')}</p><div class="hub-go"><button class="btn" data-hk="save" data-hub="save">${t('hbSave')}</button><button class="btn" data-hk="load" data-hub="load">${t('hbLoad')}</button></div>`);
}

/* ---------- paths ---------- */
function pathsHTML() {
  const ro = LANG === 'ro';
  return `<ul class="hub-paths">${PATHS.map(pt => {
    const at = pathAt[pt.id], n = pt.steps.length, i = at ? clamp(Math.floor(at.i), 0, n - 1) : 0, done = !!at?.done, title = ro ? pt.title_ro : pt.title;
    let chap = ''; for (let j = i; at && !done && j >= 0 && !chap; j--) chap = (ro && pt.steps[j].chapter_ro) || pt.steps[j].chapter || '';
    const where = done ? t('hbPathDone') : at ? t('hbPathAt', { i: i + 1, n }) + (chap ? ' · ' + chap : '') : t('hbPathNew') + ' · ' + t('pathSteps', { n });
    const marks = pt.steps.map((_, k) => `<i class="${done || (at && k <= i) ? 'on' : ''}"></i>`).join('');
    const act = done ? t('hbPAgain') : at ? t('hbPCont') : t('hbPStart');
    return `<li><span class="hub-art" aria-hidden="true">${picto(pt.art)}</span><div><h3>${esc(title)}</h3><p>${esc(where)}</p><div class="hp-steps" aria-hidden="true">${marks}</div></div>` +
      `<button class="btn sm" data-hk="path-${pt.id}" data-hub="path" data-id="${pt.id}" data-idx="${done ? 0 : i}" aria-label="${esc(act + ': ' + title)}">${act}</button></li>`;
  }).join('')}</ul>`;
}

/* ---------- the dialog ---------- */
// enter: the dialog opened or the tab changed; other redraws (a sheet closed over it, a choice) stay still
function renderHub(enter) {
  hubBody.classList.toggle('enter', enter === true);
  const had = hubEl.contains(document.activeElement), key = had ? document.activeElement.dataset.hk : null, top = hubBody.scrollTop;
  $('#hubTitle', hubEl).textContent = t('learnBtn');
  $('[data-close]', hubEl).textContent = t('close');
  const list = $('[role=tablist]', hubEl);
  list.setAttribute('aria-label', t('hbTabs'));
  list.innerHTML = HUB_TABS.map(([k, l]) => `<button role="tab" id="hub-tab-${k}" data-hk="tab-${k}" data-hub="tab" data-tab="${k}" aria-controls="hubBody" aria-selected="${hub.tab === k}" tabindex="${hub.tab === k ? 0 : -1}">${t(l)}</button>`).join('');
  hubBody.setAttribute('aria-labelledby', 'hub-tab-' + hub.tab);
  hubBody.innerHTML = { today: todayHTML, practise: practiseHTML, progress: progressHTML, paths: pathsHTML }[hub.tab]();
  hubBody.scrollTop = top;
  if (had) (key && $(`[data-hk="${CSS.escape(key)}"]`, hubEl) || $('[data-hk=go]', hubEl) || $('[aria-selected=true]', hubEl))?.focus({ preventScroll: true });
}
function hubTab(tab) { const enter = tab !== hub.tab; hub.tab = tab; hubBody.scrollTop = 0; renderHub(enter); $(`[data-hk="tab-${tab}"]`, hubEl).focus(); }
function openHub() {
  if (hubEl.open) return;
  hub.tab = 'today';
  document.body.appendChild(hubEl); // last among the dialogs, so toasts and bursts go to whatever is open above it
  renderHub(true);
  hubEl.showModal();
  hubBody.scrollTop = 0;
  ($('[data-hk=go]', hubEl) || $('[aria-selected=true]', hubEl)).focus({ preventScroll: true });
}
function showOnTimeline(dom, era) {
  hubEl.close();
  qEl.value = ''; state.f.q = '';
  clearFilters();
  if (dom) state.f.domains = new Set([dom]);
  setLayout('drawer');
  if (era) setView(rangeView(ERA[era].a, Math.min(ERA[era].b, NOW)), true, true);
  savePrefs(); invalidate('filter');
  toast(dom ? t('nowShowing', { x: DOMAIN[dom].name }) : t('hbZoomed', { x: ERA[era].name }));
}
hubEl.addEventListener('click', ev => {
  const b = ev.target.closest('[data-hub]'); if (!b || b.getAttribute('aria-disabled') === 'true') return;
  const d = b.dataset;
  switch (d.hub) {
    case 'tab': hubTab(d.tab); break;
    case 'go': startToday(); break;
    case 'go-ex': { const { ex } = todayPlan(); if (ex) ex.x.start(ex.pool.slice(), ex.pool.length === events.length ? t('ordFromAll') : t('hbFromStudied')); break; }
    case 'per': if (!store.set('hubNew', +d.n)) toast(t('saveFail')); renderHub(); $('#hubLive', hubEl).textContent = t('hbPerSet', { n: d.n }); break;
    case 'more-new': { const s = hubDay(), per = newPerDay(); s.extra = Math.max(s.extra, introducedSince(s.day, s.seen).length - per) + per; if (!store.set('hubDay', s)) toast(t('saveFail')); renderHub(); $('[data-hk=go]', hubEl)?.focus(); break; }
    case 'more-rev': startReview(shuffle(dueList(Date.now()).slice(0, HUB_BATCH))); break;
    case 'pool': hub.pool = d.pool; renderHub(); break;
    case 'ex': { const [pool, from] = hubPool(); EXERCISES[+d.idx].start(pool.slice(), from); break; }
    case 'order': { const [pool, from] = hubPool(); openOrder(pool.map(e => e.id), from); break; }
    case 'show-dom': showOnTimeline(d.dom); break;
    case 'show-era': showOnTimeline(null, d.era); break;
    case 'open': openCard(d.id, { from: b.querySelector('.lsym') }); break;
    case 'hard': startReview(shuffle(hardest())); break;
    case 'save': doAct('export'); break;
    case 'load': doAct('import'); break;
    case 'path': startPath(d.id, +d.idx); break;
  }
});
hubEl.addEventListener('change', ev => { if (ev.target.matches('select')) { hub.era = ev.target.value; renderHub(); } });
$('[role=tablist]', hubEl).addEventListener('keydown', ev => {
  const i = HUB_TABS.findIndex(x => x[0] === hub.tab), n = HUB_TABS.length;
  const j = { ArrowRight: i + 1, ArrowLeft: i - 1 + n, Home: 0, End: n - 1 }[ev.key];
  if (j === undefined) return;
  ev.preventDefault(); hubTab(HUB_TABS[j % n][0]);
});
// whatever opened above the hub (an event, an exercise) may have changed the record
document.addEventListener('close', ev => { if (ev.target !== hubEl && hubEl.open) renderHub(); }, true);
// filtering from an event's sheet means "show me the timeline", so the hub gets out of the way
pullEl.addEventListener('click', ev => { if (hubEl.open && ev.target.closest('[data-filter-topic],[data-filter-lens],[data-period]')) hubEl.close(); }, true);
new MutationObserver(() => { if (hubEl.open) renderHub(); }).observe(document.documentElement, { attributeFilter: ['lang'] });

/* ---------- moving the study record between browsers ---------- */
// asks first; returns counts of merged items and whether storage writes succeeded. Merging the same file twice changes nothing.
function mergeRecord(data, file) {
  const prog = Object.entries(plain(data.progress)).map(([k, v]) => [k, cleanProgress(v)]).filter(x => x[1]);
  const nts = Object.entries(plain(data.notes)).filter(([, v]) => typeof v === 'string' && v.trim());
  const acts = arr(data.activity).filter(a => Array.isArray(a) && Number.isFinite(a[0]) && typeof a[1] === 'string' && typeof a[2] === 'string');
  const paths = Object.entries(plain(data.paths)).filter(([k, v]) => PATH[k] && v && Number.isFinite(v.i));
  const empty = { prog: 0, notes: 0, acts: 0, paths: 0, total: 0, saved: true };
  if (!prog.length && !nts.length && !acts.length && !paths.length) return empty;
  if (!confirm(t('hbMerge', { f: file, r: prog.length, n: nts.length, a: acts.length }))) return empty;
  for (const [id, theirs] of prog) {
    const mine = progress[id];
    if (!mine) { progress[id] = theirs; continue; }
    const h = [...new Map([...(mine.h || []), ...theirs.h].map(x => [x[0], x])).values()].sort((a, b) => b[0] - a[0]).slice(0, 12);
    progress[id] = { ...(lastSeen(theirs) > lastSeen(mine) ? theirs : mine), h, n: Math.max(mine.n || 0, theirs.n, h.length) };
  }
  for (const [id, v] of nts) {
    const mine = notes[id] || '';
    notes[id] = mine.includes(v) ? mine : v.includes(mine) ? v : mine + '\n\n' + v;
  }
  activity = [...new Map([...activity, ...acts].map(a => [a[0] + '|' + a[1] + '|' + a[2], [a[0], a[1], a[2], a[3] ? 1 : 0]])).values()].sort((a, b) => a[0] - b[0]).slice(-ACTIVITY_MAX);
  let saved = store.set('activity', activity);
  for (const [id, v] of paths) saved = pathSeen(id, clamp(Math.floor(v.i), 0, PATH[id].steps.length - 1), !!v.done) && saved;
  return { prog: prog.length, notes: nts.length, acts: acts.length, paths: paths.length, total: prog.length + nts.length + acts.length + paths.length, saved };
}
