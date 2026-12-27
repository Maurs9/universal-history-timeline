/* ================= header, toolbar, study bar, rail ================= */
$('#filtersBtn').addEventListener('click', () => setRail(!railEl.classList.contains('open')));
$('#scrim').addEventListener('click', () => setRail(false));
$('#studyBtn').addEventListener('click', () => toggleStudy());
$('#reviewBtn').addEventListener('click', startReview);
$('#learnBtn').addEventListener('click', () => doAct('hub'));
// on a phone the search field and the zoom controls stay folded away until asked for
const topEl = $('.top');
function openSearch() { topEl.classList.add('searching'); qEl.focus(); qEl.select(); }
$('#searchBtn').addEventListener('click', openSearch);
$('#searchClose').addEventListener('click', () => { if (qEl.value) runSearch(''); qEl.blur(); topEl.classList.remove('searching'); $('#searchBtn').focus(); });
qEl.addEventListener('blur', () => setTimeout(() => { if (document.activeElement !== qEl) topEl.classList.remove('searching'); }, 150));
$('#optsBtn').addEventListener('click', ev => {
  const open = $('#main').classList.toggle('opts'); ev.currentTarget.setAttribute('aria-expanded', String(open));
  if (open && !ev.detail) $('.presetseg button').focus(); // opened from the keyboard: the controls sit earlier in the tab order
});
moreBtn.addEventListener('click', () => setMenu(menuEl.hidden));
document.addEventListener('pointerdown', ev => { if (!menuEl.hidden && !ev.target.closest('.menu-wrap')) setMenu(false); });
menuEl.addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return;
  setMenu(false); moreBtn.focus();
  if (b.dataset.themeSet) { state.theme = b.dataset.themeSet; savePrefs(); applyTheme(); } else if (b.dataset.calSet) setCal(b.dataset.calSet, true); else if (b.dataset.langSet) setLang(b.dataset.langSet, true); else doAct(b.dataset.act);
});
menuEl.addEventListener('keydown', ev => {
  const items = $$('button', menuEl), i = items.indexOf(document.activeElement);
  if (ev.key === 'ArrowDown') { ev.preventDefault(); items[(i + 1) % items.length].focus(); }
  else if (ev.key === 'ArrowUp') { ev.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
  else if (ev.key === 'Home') { ev.preventDefault(); items[0]?.focus(); }
  else if (ev.key === 'End') { ev.preventDefault(); items[items.length - 1]?.focus(); }
  else if (ev.key === 'Escape') { ev.preventDefault(); setMenu(false); moreBtn.focus(); }
  else if (ev.key === 'Tab') setMenu(false);
});
document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-act]');
  if (b && !b.closest('#pull') && !b.closest('.menu')) doAct(b.dataset.act);
  const c = ev.target.closest('dialog.modal [data-close]'); if (c) c.closest('dialog').close();
});
$$('dialog.modal').forEach(d => {
  let downOnBackdrop = false;
  d.addEventListener('pointerdown', ev => { downOnBackdrop = ev.target === d; });
  d.addEventListener('click', ev => { if (ev.target === d && downOnBackdrop) d.close(); downOnBackdrop = false; });
});
$('.toolbar').addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return;
  if (b.id === 'periodsBtn') { togglePeriods(); return; }
  if (b.dataset.preset) { if (state.layout === 'index') setLayout('drawer'); setView(PRESETS[b.dataset.preset](), true, true); }
  else if (b.dataset.mode) setMode(b.dataset.mode);
  else if (b.dataset.view) setLayout(b.dataset.view);
});
$('#studybar').addEventListener('change', ev => {
  const k = ev.target.dataset.hide; if (!k) return;
  state.study[k] = ev.target.checked; savePrefs(); invalidate('content', 'canvas', 'index');
});
function renderEras() {
  $('#eras').innerHTML = ERAS.map(er => `<button class="era-chip" data-era="${er.key}" aria-current="false" title="${esc(fmtYear(er.a))} – ${er.key === 'contemporary' ? t('todayLc') : esc(fmtYear(er.b))}">${esc(er.name)}</button>`).join('');
}
$('#eras').addEventListener('click', ev => {
  const b = ev.target.closest('[data-era]'); if (!b) return; const er = ERA[b.dataset.era];
  if (state.layout === 'index') { $('#ix-' + er.key)?.scrollIntoView({ behavior: motionOK() ? 'smooth' : 'auto', block: 'start' }); return; }
  // the map shows exactly the era; the chart pads it so labels fit
  if (state.layout === 'map') { const m = state.view.mode; state.mapAll = false; setView({ mode: m, u0: uOf(er.a, m), u1: uOf(Math.min(er.b, NOW), m) }, false); return; }
  setView(rangeView(er.a, Math.min(er.b, NOW)), true, true);
  b.scrollIntoView({ behavior: motionOK() ? 'smooth' : 'auto', block: 'nearest', inline: 'nearest' });
});
railEl.addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b || b.dataset.act) return; const f = state.f;
  if (b.dataset.dom) { const k = b.dataset.dom; f.domains.has(k) ? f.domains.delete(k) : f.domains.add(k); }
  else if (b.dataset.only) { const k = b.dataset.only; f.domains = f.domains.size === 1 && f.domains.has(k) ? new Set(DOMAINS.map(d => d.key)) : new Set([k]); }
  else if ('place' in b.dataset) { const k = b.dataset.place; if (!k) f.places.clear(); else f.places.has(k) ? f.places.delete(k) : f.places.add(k); }
  else if (b.dataset.cont) { const k = b.dataset.cont; state.openConts.has(k) ? state.openConts.delete(k) : state.openConts.add(k); savePrefs(); invalidate('rail'); return; }
  else if (b.dataset.scope) { const k = b.dataset.scope; f.scopes.has(k) ? f.scopes.delete(k) : f.scopes.add(k); }
  else if (b.dataset.topic) { const k = b.dataset.topic; f.topics.has(k) ? f.topics.delete(k) : f.topics.add(k); }
  else if (b.dataset.sap) { const k = b.dataset.sap, set = f[LENSES[b.dataset.lensOf || 'sapiens'].f]; set.has(k) ? set.delete(k) : set.add(k); }
  else if (b.dataset.lens) { state.lens = b.dataset.lens; savePrefs(); invalidate('rail'); return; }
  else if (b.dataset.path) { startPath(b.dataset.path); return; }
  else if (b.dataset.status) f.status = b.dataset.status;
  else return;
  filterMotion(); savePrefs(); invalidate('filter');
});
// on a narrow screen a leftward swipe pushes the drawer back out; up and down still scrolls it
let swipe = null;
railEl.addEventListener('pointerdown', ev => {
  swipe = ev.pointerType === 'touch' && ev.isPrimary && railEl.classList.contains('open') && matchMedia('(max-width:900px)').matches
    ? { x: ev.clientX, y: ev.clientY, t: ev.timeStamp, on: false } : null;
});
railEl.addEventListener('pointermove', ev => {
  if (!swipe) return;
  const dx = ev.clientX - swipe.x;
  if (!swipe.on) {
    if (Math.abs(dx) < 10) return;
    if (dx > 0 || Math.abs(ev.clientY - swipe.y) > -dx) { swipe = null; return; }
    swipe.on = true; railEl.setPointerCapture(ev.pointerId); railEl.style.transition = 'none';
  }
  railEl.style.translate = `${Math.min(0, dx)}px 0`;
});
function endSwipe(ev) {
  const s = swipe; swipe = null; if (!s?.on) return;
  railEl.style.transition = railEl.style.translate = '';
  const dx = ev.clientX - s.x;
  if (ev.type === 'pointerup' && (dx < -railEl.offsetWidth / 3 || dx < -40 && -dx / (ev.timeStamp - s.t) > .5)) setRail(false);
}
railEl.addEventListener('pointerup', endSwipe);
railEl.addEventListener('pointercancel', endSwipe);
railEl.addEventListener('keydown', ev => {
  const r = ev.target.closest('[role=radio]'); if (!r || (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft' && ev.key !== 'ArrowDown' && ev.key !== 'ArrowUp')) return;
  const all = $$('[role=radio]', r.parentElement), i = all.indexOf(r), n = all[(i + (ev.key === 'ArrowRight' || ev.key === 'ArrowDown' ? 1 : -1) + all.length) % all.length];
  ev.preventDefault(); n.click(); requestAnimationFrame(() => railEl.querySelector(`[data-fk="${CSS.escape(n.dataset.fk)}"]`)?.focus());
});
$('#index').addEventListener('scroll', () => invalidate('chrome'), { passive: true });
$('#index').addEventListener('click', ev => { const b = ev.target.closest('[data-open]'); if (b) openCard(b.dataset.open, { from: b.querySelector('.ix-sym') }); });

/* ================= chart: pointer, wheel, pinch, keyboard ================= */
let drag = null, suppressClick = false; const ptrs = new Map();
const tipEl = $('#tip');
const localX = ev => ev.clientX - drawerEl.getBoundingClientRect().left;
function showTip(el) {
  const e = el && byId.get(el.dataset.id);
  // bare tiles have no label and captioned tiles a shortened one: the tip carries the full title
  if (!e || !(el.classList.contains('bare') || (el._full && !hidesTitle())) || (drag && drag.moved)) { tipEl.hidden = true; return; }
  const r = el.querySelector('.ev-sym').getBoundingClientRect(), d = drawerEl.getBoundingClientRect();
  tipEl.innerHTML = (hidesTitle() ? t('hiddenCard') : esc(e.title)) + `<span>${hidesDate() ? t('openToTest') : esc(fmtSpan(e))}</span>`;
  tipEl.hidden = false;
  const above = r.top - d.top - 8, below = above < tipEl.offsetHeight + 6;
  tipEl.classList.toggle('below', below);
  tipEl.style.left = clamp(r.left + r.width / 2 - d.left, 130, GEO.w - 130) + 'px'; tipEl.style.top = (below ? r.bottom - d.top + 8 : above) + 'px';
}
drawerEl.addEventListener('pointerdown', ev => {
  if (ev.pointerType === 'mouse' && ev.button !== 0) return;
  if (ev.target.closest('.zoombar, .note, .peek, .tour-hud')) return;
  if (typeof pauseTour === 'function') pauseTour();
  ptrs.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
  // a finger on a moving chart stops it (a log/linear morph runs on: there is no view half-way between)
  const caught = !!anim?.glide;
  if (anim && !morph) { anim = null; viewChanged(true); }
  if (ptrs.size === 2) {
    const [a, b] = [...ptrs.values()];
    tipEl.hidden = true; setHover(null);
    drag = { pinch: true, d0: Math.hypot(a.x - b.x, a.y - b.y), v0: { ...state.view }, mid: (a.x + b.x) / 2 - drawerEl.getBoundingClientRect().left, moved: true };
    return;
  }
  drag = { x0: ev.clientX, y0: ev.clientY, v0: { ...state.view }, moved: false, caught, trail: [] };
});
drawerEl.addEventListener('pointermove', ev => {
  if (ptrs.has(ev.pointerId)) ptrs.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
  if (!drag) return;
  if (drag.pinch) {
    if (ptrs.size < 2) return;
    const [a, b] = [...ptrs.values()], v = drag.v0, span = (v.u1 - v.u0) * drag.d0 / Math.max(Math.hypot(a.x - b.x, a.y - b.y), 1);
    // the date first under the fingers stays under them, so two fingers pan as well as zoom
    const u = uOfX(drag.mid, v), r = ((a.x + b.x) / 2 - drawerEl.getBoundingClientRect().left - GEO.padL) / innerW();
    setView({ mode: v.mode, u0: u - r * span, u1: u - r * span + span }, false); return;
  }
  const dx = ev.clientX - drag.x0;
  if (!drag.moved && Math.hypot(dx, ev.clientY - drag.y0) > 4) {
    drag.moved = true; anim = null; morph = null; drag.v0 = { ...state.view };
    try { drawerEl.setPointerCapture(ev.pointerId); } catch {}
    drawerEl.classList.add('dragging'); tipEl.hidden = true; setHover(null);
  }
  if (drag.moved) {
    drag.trail?.push([ev.timeStamp, ev.clientX]); while (drag.trail?.[0]?.[0] < ev.timeStamp - 100) drag.trail.shift(); const v = drag.v0, du = -dx / innerW() * (v.u1 - v.u0); setView({ mode: v.mode, u0: v.u0 + du, u1: v.u1 + du }, false); }
});
function endPointer(ev) {
  ptrs.delete(ev.pointerId);
  if (!drag) return;
  if (drag.pinch) { if (!ptrs.size) drag = null; else { const [p] = [...ptrs.values()]; drag = { x0: p.x, y0: p.y, v0: { ...state.view }, moved: true }; } return; }
  // a touch that only stopped a coasting chart is not a tap on the tile under it
  if (drag.moved || drag.caught) { suppressClick = true; setTimeout(() => { suppressClick = false; }, 0); }
  const first = drag.trail?.[0], last = drag.trail?.[drag.trail.length - 1];
  // a finger that rested before lifting does not throw the chart
  if (ev.type === 'pointerup' && first && last[0] - first[0] > 8 && ev.timeStamp - last[0] < 60) glide((last[1] - first[1]) / (last[0] - first[0]));
  drag = null; drawerEl.classList.remove('dragging');
}
drawerEl.addEventListener('pointerup', endPointer);
drawerEl.addEventListener('pointercancel', endPointer);
window.addEventListener('pointerup', ev => { ptrs.delete(ev.pointerId); if (drag && !drag.moved && !ptrs.size) drag = null; });
// focusing an edge tile must never scroll the overflow-hidden chart out of register with its canvas
drawerEl.addEventListener('scroll', () => { if (drawerEl.scrollLeft || drawerEl.scrollTop) drawerEl.scrollLeft = drawerEl.scrollTop = 0; });
drawerEl.addEventListener('pointerleave', () => { if (!drag) tipEl.hidden = true; });
drawerEl.addEventListener('wheel', ev => {
  if (ev.target.closest('.peek')) return;
  if (typeof pauseTour === 'function') pauseTour();
  ev.preventDefault(); tipEl.hidden = true;
  const k = ev.deltaMode === 1 ? 16 : ev.deltaMode === 2 ? GEO.w : 1, dx = ev.deltaX * k, dy = ev.deltaY * k, x = localX(ev);
  if (ev.ctrlKey) zoomAt(x, Math.exp(dy * .01));
  else if (Math.abs(dx) > Math.abs(dy)) panPx(-dx);
  else if (ev.shiftKey) panPx(-dy);
  // a mouse wheel notch is a big step, so it glides there; a trackpad's small steps follow directly
  else zoomAt(x, Math.exp(dy * .0016), Math.abs(dy) >= 40 && 180);
}, { passive: false });
drawerEl.addEventListener('keydown', ev => {
  if (ev.target !== drawerEl) return;
  if (ev.key === 'ArrowLeft') panPx(GEO.w * .15); else if (ev.key === 'ArrowRight') panPx(-GEO.w * .15);
  else if (ev.key === 'Home') setView(PRESETS.cosmic(), true, true);
  else if (ev.key === 'End') setView(PRESETS.modern(), true, true);
  else return;
  ev.preventDefault();
});
$('#zoomSeg').addEventListener('click', ev => {
  const z = ev.target.closest('[data-zoom]')?.dataset.zoom;
  if (z === 'in') zoomAt(GEO.w / 2, .6, true); else if (z === 'out') zoomAt(GEO.w / 2, 1.7, true); else if (z === 'fit') fitTo(filtered);
});
stacksEl.addEventListener('click', ev => {
  const b = ev.target.closest('.stack'); if (!b || suppressClick || !b._ids) return;
  if (b._ids.length === 1) { openCard(b._ids[0], { from: b }); return; }
  if (peekFrom === b) closePeek(); else openPeek(b);
});
cardsEl.addEventListener('click', ev => { const el = ev.target.closest('.ev'); if (el && !suppressClick) { tipEl.hidden = true; openCard(el.dataset.id, { from: el.querySelector('.ev-sym') }); } });
const setHover = id => { if (state.hover !== id) { state.hover = id; invalidate('cards', 'canvas'); } };
// a finger has no hover: a swipe that starts on a tile must not dim the chart
cardsEl.addEventListener('pointerover', ev => { const el = ev.target.closest('.ev'); if (el && ev.pointerType !== 'touch' && !(drag && drag.moved)) { setHover(el.dataset.id); if (ev.pointerType === 'mouse') showTip(el); } });
cardsEl.addEventListener('pointerout', ev => {
  const el = ev.target.closest('.ev'); if (!el || el.contains(ev.relatedTarget)) return;
  tipEl.hidden = true; if (state.hover === el.dataset.id) setHover(null);
});
// focus handed back after a tap (a closed sheet) must not leave the chart dimmed under a tooltip
cardsEl.addEventListener('focusin', ev => { const el = ev.target.closest('.ev'); if (el?.matches(':focus-visible')) { setHover(el.dataset.id); showTip(el); } });
cardsEl.addEventListener('focusout', ev => { tipEl.hidden = true; if (!cardsEl.contains(ev.relatedTarget)) setHover(null); });
cardsEl.addEventListener('keydown', ev => {
  const k = ev.key, el = ev.target.closest('.ev');
  if (!el || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(k)) return;
  ev.preventDefault();
  const me = placed.find(p => p.e.id === el.dataset.id); if (!me) return;
  if (k === 'ArrowLeft' || k === 'ArrowRight') {
    const dir = k === 'ArrowRight' ? 1 : -1, row = placed.filter(p => p.row === me.row).sort((a, b) => a.x - b.x);
    const next = row[row.indexOf(me) + dir];
    if (next && pool.get(next.e.id)) pool.get(next.e.id).focus(); else panPx(-dir * GEO.w * .3);
  } else {
    const row = GEO.rows[me.row.i + (k === 'ArrowDown' ? 1 : -1)]; if (!row) return;
    let best = null, bd = Infinity;
    for (const p of placed) if (p.row === row) { const d = Math.abs(p.x - me.x); if (d < bd) { bd = d; best = p; } }
    if (best) pool.get(best.e.id)?.focus();
  }
});

/* ================= overview strip ================= */
let ovDrag = null;
function leftEdgeTo(y, animate) { const v = state.view, span = v.u1 - v.u0, u = uOf(Math.min(y, NOW), v.mode); setView({ mode: v.mode, u0: u, u1: u + span }, animate); }
ovEl.addEventListener('pointerdown', ev => {
  if (typeof pauseTour === 'function') pauseTour();
  const x = ev.clientX - ovEl.getBoundingClientRect().left, [a, b] = MINI.win;
  try { ovEl.setPointerCapture(ev.pointerId); } catch {}
  if (state.layout === 'index') setLayout('drawer');
  if (x >= a - 4 && x <= b + 4) ovDrag = { off: x - a };
  else { ovDrag = { off: (b - a) / 2, from: x }; const v = state.view, span = v.u1 - v.u0, u = uOf(Math.min(yAtMini(x), NOW), v.mode); setView({ mode: v.mode, u0: u - span / 2, u1: u + span / 2 }); }
});
ovEl.addEventListener('pointermove', ev => {
  if (!ovDrag || ev.buttons === 0) return;
  const x = ev.clientX - ovEl.getBoundingClientRect().left;
  // the jitter of a tap must not cut short the flight to the tapped place
  if (ovDrag.from !== undefined) { if (Math.abs(x - ovDrag.from) < 6) return; delete ovDrag.from; }
  leftEdgeTo(yAtMini(x - ovDrag.off), false);
});
ovEl.addEventListener('pointerup', () => { ovDrag = null; });
ovEl.addEventListener('pointercancel', () => { ovDrag = null; });
ovEl.addEventListener('keydown', ev => {
  if (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') { ev.preventDefault(); panPx((ev.key === 'ArrowLeft' ? 1 : -1) * GEO.w * .25); }
});

/* ================= the detail sheet: events ================= */
let noteT = 0;
pullEl.addEventListener('cancel', ev => { if (motionOK()) { ev.preventDefault(); closePull(); } });
let pullDownOnBackdrop = false;
pullEl.addEventListener('pointerdown', ev => { pullDownOnBackdrop = ev.target === pullEl; });
pullEl.addEventListener('click', ev => {
  if (ev.target === pullEl) { if (pullDownOnBackdrop) closePull(); pullDownOnBackdrop = false; return; }
  pullDownOnBackdrop = false;
  const b = ev.target.closest('button'); if (!b) return;
  if (b.dataset.grade) return onGrade(b.dataset.grade);
  if (b.dataset.filterTopic || b.dataset.filterLens) {
    const f = state.f, k = b.dataset.filterTopic || b.dataset.part, L = LENSES[b.dataset.filterLens];
    f.topics.clear(); LENS_KEYS.forEach(x => f[x].clear());
    if (L) { f[L.f].add(k); state.lens = L.key; } else f.topics.add(k);
    closePull(); filterMotion(); savePrefs(); invalidate('filter');
    toast(t('nowShowing', { x: L ? L.map[k].name : TOPIC[k].name }));
    return;
  }
  if (b.dataset.period) { const id = b.dataset.period; closePull(); setTimeout(() => goPeriod(id), motionOK() ? 300 : 0); return; }
  if (b.dataset.open) return openCard(b.dataset.open);
  const s = pull.session;
  switch (b.dataset.act) {
    case 'close': closePull(); break;
    case 'back': if (pull.trail.length) openCard(pull.trail.pop(), { push: false }); break;
    case 'reveal': doReveal(); break;
    case 'path-next': pathStep(1); break;
    case 'order-chapter': orderChapter(); break;
    case 'order-session': if (pull.lastQueue) openOrder(pull.lastQueue, t('ordFromReview')); break;
    case 'think-write': { const n = $('#noteIn'); if (n) { n.scrollIntoView({ block: 'center', behavior: motionOK() ? 'smooth' : 'auto' }); n.focus({ preventScroll: true }); } break; }
    case 'path-prev': pathStep(-1); break;
    case 'path-resume': if (pull.path) { pull.trail = []; openCard(PATH[pull.path.id].steps[pull.path.i].id, { push: false }); } break;
    case 'skip': if (s) { clearTimeout(pull.advT); s.i++; s.i < s.queue.length ? openCard(s.queue[s.i], { push: false, dir: 1 }) : renderSummary(); } break;
    case 'resume': if (s) openCard(s.queue[s.i], { push: false }); break;
    default: if (b.dataset.act) doAct(b.dataset.act);
  }
});
pullEl.addEventListener('input', ev => {
  if (ev.target.id === 'guessIn') pull.guess = ev.target.value.trim();
  if (ev.target.id === 'noteIn') {
    const id = pull.id, v = ev.target.value; clearTimeout(noteT);
    noteT = setTimeout(() => {
      if (v.trim()) notes[id] = v; else delete notes[id];
      const ok = store.set('notes', notes), el = $('#noteSaved'); if (el) el.textContent = ok ? t('noteSaved') : t('noteFail');
    }, 400);
  }
});
pullEl.addEventListener('close', () => {
  if (pullEl.open) return; // reported late: the sheet has already opened again
  clearTimeout(pull.advT); clearTimeout(pull.closeT); flight?.cancel();
  pullEl.classList.remove('opening', 'closing');
  const s = pull.session;
  if (s) { const n = s.tally.difficult + s.tally.review + s.tally.mastered; toast(t('paused', { n, m: s.queue.length })); }
  const last = pull.id;
  pull.session = null; pull.path = null; pull.id = null; pull.trail = []; pull.lastSummary = null; state.active = null;
  invalidate('cards', 'canvas', 'chrome', 'status');
  syncHash(true);
  requestAnimationFrame(() => {
    const el = last && (state.layout === 'index' ? $(`#index [data-open="${CSS.escape(last)}"]`)
      : state.layout === 'map' ? ($(`.pin[data-ids~="${CSS.escape(last)}"]`, mapEl) || $(`.tray-chip[data-ids~="${CSS.escape(last)}"]`, mapEl) || mapEl)
      : pool.get(last));
    if (el) el.focus({ preventScroll: true });
  });
});

/* ================= global keyboard ================= */
document.addEventListener('keydown', ev => {
  if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
  const typing = ev.target.closest && ev.target.closest('textarea, select, [contenteditable=true], input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button]):not([type=file])');
  if (pullEl.open) {
    if (pullEl.classList.contains('closing')) return;
    if (typing) { if (ev.key === 'Enter' && ev.target.id === 'guessIn') { ev.preventDefault(); doReveal(); } return; }
    if (ev.key === ' ' && !pull.revealed && studying()) { ev.preventDefault(); doReveal(); }
    else if (/^[123]$/.test(ev.key) && pull.id) { ev.preventDefault(); onGrade(GRADES[+ev.key - 1][0]); }
    else if (ev.key === 'Backspace' && pull.trail.length) { ev.preventDefault(); openCard(pull.trail.pop(), { push: false }); }
    else if ((ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') && pull.path && PATH[pull.path.id].steps[pull.path.i].id === pull.id) { ev.preventDefault(); pathStep(ev.key === 'ArrowRight' ? 1 : -1); }
    return;
  }
  if (typing || document.querySelector('dialog.modal[open]')) return;
  const k = ev.key.length === 1 ? ev.key.toLowerCase() : ev.key, drawer = state.layout === 'drawer';
  if (k === '/') openSearch();
  else if (k === '?') $('#help').showModal();
  else if (k === 's') toggleStudy();
  else if (k === 'r') startReview();
  else if (k === 'e') openHub();
  else if (k === 'p' && drawer) togglePeriods();
  else if (k === 'l') setMode(state.view.mode === 'log' ? 'lin' : 'log');
  else if (k === 'v') setLayout({ drawer: 'index', index: 'map', map: 'drawer' }[state.layout]);
  else if (k === 'f') doAct('fit');
  else if (/^[123]$/.test(k)) { if (state.layout !== 'drawer') setLayout('drawer'); setView(PRESETS[['cosmic', 'ancient', 'modern'][+k - 1]](), true, true); }
  else if ((k === '+' || k === '=') && drawer) zoomAt(GEO.w / 2, .6, true);
  else if ((k === '-' || k === '_') && drawer) zoomAt(GEO.w / 2, 1.7, true);
  else if (k === ' ' && typeof tourState !== 'undefined' && tourState.playing) pauseTour();
  else if (k === 'Escape' && railEl.classList.contains('open')) setRail(false);
  else if (k === 'Escape' && !peekEl.hidden) closePeek(true);
  else if (k === 'Escape' && typeof welcomeShown === 'function' && welcomeShown()) closeWelcome(true);
  else if (k === 'Escape' && typeof tourState !== 'undefined' && tourState.open) stopTour();
  else return;
  ev.preventDefault();
});

/* ================= drag & drop import ================= */
let dropDepth = 0;
const hasFiles = ev => [...(ev.dataTransfer?.types || [])].includes('Files');
window.addEventListener('dragenter', ev => { if (!hasFiles(ev)) return; dropDepth++; $('#drop').hidden = false; });
window.addEventListener('dragleave', ev => { if (!hasFiles(ev)) return; if (--dropDepth <= 0) { dropDepth = 0; $('#drop').hidden = true; } });
window.addEventListener('dragover', ev => { if (hasFiles(ev)) ev.preventDefault(); });
window.addEventListener('drop', ev => {
  if (!hasFiles(ev)) return; ev.preventDefault(); dropDepth = 0; $('#drop').hidden = true;
  const files = [...ev.dataTransfer.files].filter(f => /\.json$/i.test(f.name) || /json/.test(f.type));
  files.length ? importFiles(files) : toast(t('onlyJson'));
});
$('#file').addEventListener('change', ev => { const files = [...ev.target.files]; ev.target.value = ''; if (files.length) importFiles(files); });

/* ================= language ================= */
// static markup keeps its English in the DOM; data-i (innerHTML) and data-ia ("attr:key;…") swap it for the active language
function applyStatic() {
  document.documentElement.lang = LANG;
  document.title = t('docTitle');
  $$('[data-i]').forEach(el => { el._en ??= el.innerHTML; el.innerHTML = LANG === 'en' ? el._en : t(el.dataset.i); });
  $$('[data-ia]').forEach(el => {
    el._ena ??= {};
    el.dataset.ia.split(';').forEach(pair => { const [a, k] = pair.split(':'); if (!(a in el._ena)) el._ena[a] = el.getAttribute(a) ?? '';
      el.setAttribute(a, LANG === 'en' ? el._ena[a] : t(k)); });
  });
}
function setLang(l, announce = false) {
  if (!LANGS.includes(l)) return;
  const changed = l !== LANG;
  LANG = l; state.lang = l; savePrefs();
  applyStatic(); renderEras();
  if (typeof peekEl !== 'undefined') peekEl.setAttribute('aria-label', t('peekAria'));
  if (typeof updateTourUI === 'function') updateTourUI();
  if (!changed) return;
  buildCatalog(); lwCache.clear(); clearPool(); rowLabelEls.forEach(el => el.remove()); rowLabelEls.clear(); closePeek();
  if (motionOK()) popUntil = performance.now() + 700;
  invalidate('filter', 'content', 'rows', 'index', 'rail', 'chrome', 'status', 'canvas', 'mini');
  if (pullEl.open) { if (pull.id) { const top = pullBody.scrollTop; pull.mode = 'calm'; renderPull(); pullBody.scrollTop = top; } else if (pull.lastSummary) renderSummary(pull.lastSummary); else if (!pull.session) closePull(); }
  if (state.f.q) renderSuggest();
  if (announce) toast(t('langChanged'));
}
function setCal(c, announce = false, force = false) {
  if (c !== 'ce' && c !== 'he') return;
  const changed = force || c !== state.cal;
  state.cal = c; savePrefs();
  if (!changed) return;
  renderEras(); lwCache.clear(); clearPool(); closePeek();
  invalidate('content', 'rows', 'cards', 'canvas', 'mini', 'index', 'rail', 'chrome', 'status', 'map');
  if (pullEl.open && pull.id) { const top = pullBody.scrollTop; pull.mode = 'calm'; renderPull(); pullBody.scrollTop = top; }
  if (typeof updateTourUI === 'function') updateTourUI();
  if (state.f.q) renderSuggest();
  if (announce) toast(t(c === 'he' ? 'calToastHE' : 'calToastCE'));
}
$('.langseg').addEventListener('click', ev => { const b = ev.target.closest('[data-lang-set]'); if (b) setLang(b.dataset.langSet, true); });

/* ================= periods ================= */
function togglePeriods() { state.periods = !state.periods; savePrefs(); invalidate('rows', 'cards', 'canvas', 'chrome'); toast(t(state.periods ? 'periodsOn' : 'periodsOff')); }
function goPeriod(id) {
  const p = PERIODS.find(x => x.id === id); if (!p) return;
  if (state.layout !== 'drawer') setLayout('drawer');
  setView(rangeView(p.start, Math.min(p.end, NOW)), true, true);
}
function showPeriodTip(b) {
  const p = PERIODS.find(x => x.id === b.dataset.period); if (!p || (drag && drag.moved)) return;
  const r = b.getBoundingClientRect(), d = drawerEl.getBoundingClientRect();
  const places = p.places.slice(0, 3).map(placeName).join(', ');
  tipEl.innerHTML = esc(p.label) + `<span>${hidesDate() ? esc(places) : esc(fmtYear(p.start) + ' – ' + fmtYear(p.end) + ' · ' + places)}</span>`;
  tipEl.hidden = false; tipEl.classList.add('below');
  tipEl.style.left = clamp(clamp(lastPointerX ?? r.left + r.width / 2, r.left, r.right) - d.left, 130, GEO.w - 130) + 'px'; tipEl.style.top = (r.bottom - d.top + 8) + 'px';
}
let lastPointerX = null;
periodsEl.addEventListener('pointermove', ev => { lastPointerX = ev.clientX; const b = ev.target.closest('.period'); if (b && ev.pointerType === 'mouse') showPeriodTip(b); });
periodsEl.addEventListener('pointerout', ev => { const b = ev.target.closest('.period'); if (b && !b.contains(ev.relatedTarget)) tipEl.hidden = true; });
periodsEl.addEventListener('focusin', ev => { const b = ev.target.closest('.period'); if (b) { lastPointerX = null; showPeriodTip(b); } });
periodsEl.addEventListener('focusout', () => { tipEl.hidden = true; });
periodsEl.addEventListener('click', ev => { const b = ev.target.closest('.period'); if (b && !suppressClick) { tipEl.hidden = true; goPeriod(b.dataset.period); } });

/* ================= map ================= */
mapEl.addEventListener('click', ev => {
  const r = ev.target.closest('[data-region]'); if (r) { setRegion(r.dataset.region); return; }
  const b = ev.target.closest('.pin, .tray-chip'); if (!b) return;
  mapTip.hidden = true;
  const ids = b.dataset.ids.split(' ');
  if (ids.length === 1 && b.classList.contains('pin')) { openCard(ids[0], { from: b.querySelector('.ps') }); return; }
  if (peekFrom === b) closePeek(); else openPeek(b);
});
$('#mapAll').addEventListener('change', ev => { state.mapAll = ev.target.checked; savePrefs(); invalidate('map', 'status'); });
pinsEl.addEventListener('pointerover', ev => { const p = ev.target.closest('.pin'); if (p && ev.pointerType === 'mouse') showMapTip(p); });
pinsEl.addEventListener('pointerout', ev => { const p = ev.target.closest('.pin'); if (p && !p.contains(ev.relatedTarget)) mapTip.hidden = true; });
pinsEl.addEventListener('focusin', ev => { const p = ev.target.closest('.pin'); if (p) showMapTip(p); });
pinsEl.addEventListener('focusout', () => { mapTip.hidden = true; });

