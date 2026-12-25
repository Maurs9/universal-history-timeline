/* ================= chronology quiz: put a handful of events in order (retrieval practice for "when") ================= */
const ordEl = $('#order'), ordList = $('#ordList'), ordStatus = $('#ordStatus'), ordGo = $('#ordGo'), ordSub = $('#ordSub');
const ord = { ids: [], src: null, checked: false, from: '' };
// two events are fair to order if their spans don't overlap and the gap is real for their age (8% of how long ago, at least 3 years)
function ordApart(a, b, share = .08, least = 3) {
  const lo = a.y <= b.y ? a : b, hi = lo === a ? b : a;
  if ((lo.y2 ?? lo.y) >= hi.y) return false;
  return hi.y - lo.y >= Math.max(least, share * (NOW - hi.y));
}
// up to n events far enough apart that their order is knowable; a tight selection gets a smaller gap, never overlapping or near-equal dates
function ordPick(pool, n = 5) {
  for (const [share, least] of [[.08, 3], [.02, 2]]) {
    let best = [];
    for (let k = 0; k < 12 && best.length < n; k++) {
      const out = [];
      for (const e of shuffle(pool.slice())) if (out.length < n && out.every(o => ordApart(o, e, share, least))) out.push(e);
      if (out.length > best.length) best = out;
    }
    if (best.length >= 3) return best;
  }
  return [];
}
function ordShuffle(list) {
  const sorted = list.slice().sort((a, b) => a.y - b.y).map(e => e.id).join();
  let out = shuffle(list.slice()), tries = 0;
  while (out.length > 2 && out.map(e => e.id).join() === sorted && tries++ < 8) out = shuffle(out);
  return out;
}
function openOrder(src, from) {
  const pool = typeof src === 'function' ? src() : src.map(id => byId.get(id)).filter(Boolean);
  const pick = ordPick(pool, 5);
  if (pick.length < 3) { toast(t('ordNone')); return; }
  Object.assign(ord, { ids: ordShuffle(pick).map(e => e.id), src, checked: false, from: from || '' });
  ordList.textContent = '';
  renderOrder();
  if (!ordEl.open) ordEl.showModal();
  ordList.querySelector('.ord-item')?.focus();
}
const ordTops = () => new Map([...ordList.children].map(li => [li.dataset.id, li.getBoundingClientRect().top]));
// rows slide from where they were to where they are now; a press during a slide picks up mid-way
function ordFlip(was) {
  if (!motionOK()) return;
  const moves = [...ordList.children].map(li => { li.getAnimations().forEach(a => a.id === 'flip' && a.cancel()); return [li, (was.get(li.dataset.id) ?? NaN) - li.getBoundingClientRect().top]; });
  for (const [li, d] of moves) if (Math.abs(d) > 1) li.animate([{ translate: `0 ${d}px` }, { translate: '0 0' }], { id: 'flip', duration: 250, easing: 'cubic-bezier(.2,0,0,1)' });
}
// calm: everything but the moment of checking redraws without replaying the marks
function renderOrder(focusId, focusSel, calm = true) {
  const was = ordTops();
  ordList.classList.toggle('calm', calm);
  ordSub.textContent = ord.from;
  const sorted = ord.ids.slice().sort((a, b) => byId.get(a).y - byId.get(b).y);
  ordList.innerHTML = ord.ids.map((id, i) => {
    const e = byId.get(id), d = DOMAIN[e.domains[0]], ok = sorted[i] === id;
    const state = ord.checked ? (ok ? ' ok' : ' bad') : '';
    return `<li class="ord-item${state}" draggable="${!ord.checked}" data-id="${id}" tabindex="-1" style="--c:var(--${d.cv});--i:${i}">` +
      `<span class="ord-n" aria-hidden="true">${i + 1}</span><span class="ord-sym">${picto(e.art || DOMAIN_ART[e.domains[0]])}</span>` +
      `<span class="ord-t">${ord.checked ? `<button class="link" data-ord-open="${id}">${esc(e.title)}</button>` : `<b>${esc(e.title)}</b>`}` +
      `${ord.checked ? `<small>${esc(longDate(e))}${ok ? '' : ` · ${esc(t('ordShould', { n: sorted.indexOf(id) + 1 }))}`}</small>` : ''}</span>` +
      (ord.checked ? `<span class="ord-mark" aria-label="${t(ok ? 'ordRight' : 'ordWrong')}">${ok ? '✓' : '✗'}</span>` :
        `<span class="ord-btns"><button class="btn sm icon" data-ord-move="-1" ${i ? '' : 'disabled'} aria-label="${esc(t('ordUp', { x: e.title }))}">↑</button>` +
        `<button class="btn sm icon" data-ord-move="1" ${i < ord.ids.length - 1 ? '' : 'disabled'} aria-label="${esc(t('ordDown', { x: e.title }))}">↓</button></span>`) + '</li>';
  }).join('');
  if (ord.checked) {
    const n = ord.ids.filter((id, i) => sorted[i] === id).length;
    ordStatus.textContent = n === ord.ids.length ? t('ordPerfect') : t('ordScore', { n, m: ord.ids.length });
    ordGo.textContent = t('ordAgain');
    if (n === ord.ids.length && !calm) burst(ordStatus, 'var(--ok)');
  } else { ordStatus.textContent = ''; ordGo.textContent = t('ordCheck'); }
  ordFlip(was);
  if (focusId) ordList.querySelector(`[data-id="${focusId}"] ${focusSel || ''}`)?.focus();
}
function ordMove(id, d) {
  const i = ord.ids.indexOf(id), j = i + d; if (i < 0 || j < 0 || j >= ord.ids.length) return;
  [ord.ids[i], ord.ids[j]] = [ord.ids[j], ord.ids[i]];
  const btn = j === 0 ? '[data-ord-move="1"]' : j === ord.ids.length - 1 ? '[data-ord-move="-1"]' : `[data-ord-move="${d}"]`;
  renderOrder(id, btn);
  // the row that was moved passes over the one it swaps with
  ordList.querySelector(`[data-id="${id}"]`).style.cssText += ';position:relative;z-index:1';
}
ordGo.addEventListener('click', () => {
  if (!ord.checked) {
    ord.checked = true; renderOrder(null, null, false);
    const sorted = ord.ids.slice().sort((a, b) => byId.get(a).y - byId.get(b).y);
    ord.ids.forEach((id, i) => logActivity('order', id, sorted[i] === id));
    return;
  }
  openOrder(ord.src, ord.from);
});
ordList.addEventListener('click', ev => {
  const m = ev.target.closest('[data-ord-move]');
  if (m) return ordMove(m.closest('.ord-item').dataset.id, +m.dataset.ordMove);
  const o = ev.target.closest('[data-ord-open]');
  // a quiz started over the sheet has to close first; otherwise it stays underneath, to come back to
  if (o) { if (pullEl.open) ordEl.close(); openCard(o.dataset.ordOpen); if (!pull.revealed) { pull.revealed = true; renderPull(); } }
});
let ordDrag = null;
ordList.addEventListener('dragstart', ev => { const li = ev.target.closest('.ord-item'); if (!li || ord.checked) return; ordDrag = li.dataset.id; li.classList.add('dragging'); ev.dataTransfer.effectAllowed = 'move'; ev.dataTransfer.setData('text/plain', ordDrag); });
ordList.addEventListener('dragover', ev => {
  if (!ordDrag) return; ev.preventDefault();
  const li = ev.target.closest('.ord-item'); if (!li || li.dataset.id === ordDrag || li.getAnimations().length) return;
  const r = li.getBoundingClientRect(), after = ev.clientY > r.top + r.height / 2;
  const dragEl = ordList.querySelector(`[data-id="${ordDrag}"]`); if (!dragEl) return;
  const ref = after ? li.nextElementSibling : li;
  if (dragEl !== ref && dragEl.nextElementSibling !== ref) {
    const was = ordTops();
    ordList.insertBefore(dragEl, ref);
    ordFlip(was);
    const els = [...ordList.children];
    ord.ids = els.map(el => el.dataset.id);
    els.forEach((el, i) => {
      const n = el.querySelector('.ord-n'); if (n) n.textContent = i + 1;
      const up = el.querySelector('[data-ord-move="-1"]'), dn = el.querySelector('[data-ord-move="1"]');
      if (up) up.disabled = i === 0;
      if (dn) dn.disabled = i === els.length - 1;
    });
  }
});
ordList.addEventListener('drop', ev => ev.preventDefault());
ordList.addEventListener('dragend', () => { ordDrag = null; ordList.querySelectorAll('.dragging').forEach(x => x.classList.remove('dragging')); });
// the steps of a path chapter: from the chapter's first step to the step before the next chapter
function chapterRange(pt, i) {
  let a = i; while (a > 0 && !pt.steps[a].chapter) a--;
  let b = i + 1; while (b < pt.steps.length && !pt.steps[b].chapter) b++;
  return [a, b];
}
function orderChapter() {
  const pt = pull.path && PATH[pull.path.id]; if (!pt) return;
  const [a, b] = chapterRange(pt, pull.path.i), ro = LANG === 'ro';
  const chap = ro ? pt.steps[a].chapter_ro || pt.steps[a].chapter : pt.steps[a].chapter;
  openOrder(pt.steps.slice(a, b).map(s => s.id), `${ro ? pt.title_ro : pt.title}${chap ? ' · ' + chap : ''}`);
}
const orderFiltered = () => openOrder(() => filtered.length >= 3 ? filtered : events, activeFilterCount() || state.f.q ? t('ordFromFilters') : t('ordFromAll'));


