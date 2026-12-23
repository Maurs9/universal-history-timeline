/* ================= play through time: linear auto-pan tour + Human Era strings ================= */
Object.assign(I18N.en, {
  mCal: 'Calendar', mCalCE: 'Standard (BCE / CE)', mCalHE: 'Human Era (+10,000)',
  calToastCE: 'Calendar: standard (BCE / CE)', calToastHE: 'Calendar: Human Era (+10,000)',
  mTour: 'Play through time', tourPlay: 'Play', tourPause: 'Pause', tourStop: 'Stop tour',
  tourPlayT: 'Play through time', tourPauseT: 'Pause tour', tourSpeedAria: 'Tour speed',
  tourHudAria: 'Time tour controls', tourEnded: 'Reached today — tour paused.', tourNoEvents: 'No matching events to step through.',
});
Object.assign(I18N.ro, {
  mCal: 'Calendar', mCalCE: 'Standard (î.Hr. / d.Hr.)', mCalHE: 'Era Umană (+10.000)',
  calToastCE: 'Calendar: standard (î.Hr. / d.Hr.)', calToastHE: 'Calendar: Era Umană (+10.000)',
  mTour: 'Redă prin timp', tourPlay: 'Redă', tourPause: 'Pauză', tourStop: 'Oprește turul',
  tourPlayT: 'Redă prin timp', tourPauseT: 'Pune turul pe pauză', tourSpeedAria: 'Viteza turului',
  tourHudAria: 'Controale pentru turul prin timp', tourEnded: 'Ai ajuns în prezent — tur în pauză.', tourNoEvents: 'Niciun eveniment de parcurs.',
});

const tourState = { open: false, playing: false, speed: 1, last: 0, idx: -1 };
let tourRaf = 0, tourTimer = 0, tourHud = null;
const tourBtn = $('#tourBtn');

function ensureTourHud() {
  if (tourHud) return tourHud;
  tourHud = document.createElement('div');
  tourHud.id = 'tourHud';
  tourHud.className = 'tour-hud';
  tourHud.hidden = true;
  tourHud.setAttribute('role', 'region');
  tourHud.addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.tour === 'toggle') tourState.playing ? pauseTour() : startTour(false);
    else if (b.dataset.tour === 'stop') stopTour();
    else if (b.dataset.tourSpeed) setTourSpeed(+b.dataset.tourSpeed);
  });
  tourHud.addEventListener('pointerdown', ev => ev.stopPropagation());
  $('#drawer').appendChild(tourHud);
  return tourHud;
}

function updateTourUI() {
  if (tourBtn) {
    tourBtn.setAttribute('aria-pressed', String(tourState.playing));
    tourBtn.setAttribute('aria-label', t(tourState.playing ? 'tourPauseT' : 'tourPlayT'));
    tourBtn.title = t(tourState.playing ? 'tourPauseT' : 'tourPlayT');
    tourBtn.hidden = state.layout !== 'drawer';
    const lbl = tourBtn.querySelector('[data-i]');
    if (lbl) lbl.textContent = t(tourState.playing ? 'tourPause' : 'tourPlay');
    const ico = tourBtn.querySelector('svg');
    if (ico) ico.innerHTML = tourState.playing ? '<rect x="5" y="4" width="3.5" height="12" rx="1"/><rect x="11.5" y="4" width="3.5" height="12" rx="1"/>' : '<path d="M6.5 4.2 16 10l-9.5 5.8Z"/>';
  }
  if (!tourHud) return;
  tourHud.hidden = !tourState.open || state.layout !== 'drawer';
  tourHud.setAttribute('aria-label', t('tourHudAria'));
  if (!tourState.open) return;
  const v = state.view, centerY = yOf((v.u0 + v.u1) / 2, v.mode);
  const readout = hidesDate() ? '· · · ·' : fmtYear(Math.min(centerY, NOW));
  const toggleBtn = tourHud.querySelector('[data-tour="toggle"]');
  if (toggleBtn) {
    const label = t(tourState.playing ? 'tourPause' : 'tourPlay');
    toggleBtn.setAttribute('aria-label', label);
    toggleBtn.title = label;
    toggleBtn.setAttribute('aria-pressed', String(tourState.playing));
    toggleBtn.innerHTML = tourState.playing
      ? '<svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><rect x="5" y="4" width="3.5" height="12" rx="1"/><rect x="11.5" y="4" width="3.5" height="12" rx="1"/></svg>'
      : '<svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M6.5 4.2 16 10l-9.5 5.8Z"/></svg>';
  }
  const dateEl = tourHud.querySelector('.tour-date');
  if (dateEl) dateEl.textContent = readout;
  const speeds = tourHud.querySelectorAll('[data-tour-speed]');
  speeds.forEach(s => s.setAttribute('aria-pressed', String(+s.dataset.tourSpeed === tourState.speed)));
  const stopBtn = tourHud.querySelector('[data-tour="stop"]');
  if (stopBtn) { const sl = t('tourStop'); stopBtn.setAttribute('aria-label', sl); stopBtn.title = sl; }
  const spdGroup = tourHud.querySelector('.tour-spd');
  if (spdGroup) spdGroup.setAttribute('aria-label', t('tourSpeedAria'));
}

function renderTourHudMarkup() {
  const h = ensureTourHud();
  if (h.firstChild) { updateTourUI(); return; }
  h.innerHTML = `<button type="button" class="btn sm icon tour-toggle" data-tour="toggle" aria-pressed="false"></button>` +
    `<span class="tour-date" aria-live="off"></span>` +
    `<div class="seg tour-spd" role="group">` +
    [1, 3, 10].map(sp => `<button type="button" data-tour-speed="${sp}" aria-pressed="${sp === tourState.speed}">${sp}×</button>`).join('') +
    `</div>` +
    `<button type="button" class="btn sm icon tour-stop" data-tour="stop">×</button>`;
  updateTourUI();
}

function tourStep(ts) {
  if (!tourState.playing || state.layout !== 'drawer') { tourRaf = 0; return; }
  const dt = tourState.last ? Math.min(0.1, (ts - tourState.last) / 1000) : 0.016;
  tourState.last = ts;
  const v = state.view, S = SCALES[v.mode], span = v.u1 - v.u0;
  // Base pace: traverse ~1 viewport span every 6s in linear (or 200 ka in ~50s at 1x)
  const unitsPerSec = v.mode === 'lin' ? Math.max(span / 6, 4000 * (span / 20000)) * tourState.speed : (span / 12) * tourState.speed;
  const step = unitsPerSec * dt;
  const nextU1 = Math.min(S.max, v.u1 + step), nextU0 = nextU1 - span;
  setView({ mode: v.mode, u0: nextU0, u1: nextU1 }, false);
  updateTourUI();
  if (nextU1 >= S.max - (v.mode === 'lin' ? 0.5 : 1e-4)) {
    pauseTour();
    toast(t('tourEnded'));
    return;
  }
  tourRaf = requestAnimationFrame(tourStep);
}

function tourReducedStep() {
  if (!tourState.playing || state.layout !== 'drawer') { tourTimer = 0; return; }
  const list = filtered.slice().sort((a, b) => a.y - b.y);
  if (!list.length) { pauseTour(); toast(t('tourNoEvents')); return; }
  if (tourState.idx < 0 || tourState.idx >= list.length) {
    const cy = yOf((state.view.u0 + state.view.u1) / 2, state.view.mode);
    const nextIdx = list.findIndex(e => e.y >= cy);
    tourState.idx = nextIdx >= 0 ? nextIdx : 0;
  }
  const e = list[tourState.idx];
  focusOn(e, true);
  updateTourUI();
  tourState.idx++;
  if (tourState.idx >= list.length) {
    pauseTour();
    toast(t('tourEnded'));
    return;
  }
  const ms = Math.max(450, Math.round(1800 / (tourState.speed === 10 ? 3.5 : tourState.speed === 3 ? 2 : 1)));
  tourTimer = setTimeout(tourReducedStep, ms);
}

function startTour(fresh = true) {
  if (state.layout !== 'drawer') setLayout('drawer');
  renderTourHudMarkup();
  tourState.open = true;
  if (fresh && (activePreset() === 'cosmic' || (state.view.mode === 'log' && (state.view.u1 - state.view.u0) > 6))) {
    // Switch to a linear 20 ka window starting at 200 ka BCE so prehistory feels vast
    setView({ mode: 'lin', u0: -200000, u1: -180000 }, false);
    tourState.idx = -1;
  } else if (fresh && state.view.u1 >= SCALES[state.view.mode].max - 1) {
    const span = state.view.u1 - state.view.u0;
    const u0 = state.view.mode === 'lin' ? Math.max(-200000, filtered.length ? filtered[0].y : -200000) : SCALES.log.min;
    setView({ mode: state.view.mode, u0, u1: u0 + span }, false);
    tourState.idx = -1;
  }
  cancelAnimationFrame(tourRaf); tourRaf = 0;
  clearTimeout(tourTimer); tourTimer = 0;
  tourState.playing = true;
  tourState.last = 0;
  updateTourUI();
  if (motionOK()) tourRaf = requestAnimationFrame(tourStep);
  else tourReducedStep();
}

function pauseTour() {
  if (!tourState.playing && !tourRaf && !tourTimer) return;
  tourState.playing = false;
  cancelAnimationFrame(tourRaf); tourRaf = 0;
  clearTimeout(tourTimer); tourTimer = 0;
  updateTourUI(); updateNote();
}

function stopTour() {
  tourState.playing = false;
  tourState.open = false;
  tourState.idx = -1;
  cancelAnimationFrame(tourRaf); tourRaf = 0;
  clearTimeout(tourTimer); tourTimer = 0;
  updateTourUI(); updateNote();
}

function toggleTour() {
  if (tourState.playing) pauseTour();
  else startTour(!tourState.open);
}

function setTourSpeed(sp) {
  tourState.speed = [1, 3, 10].includes(sp) ? sp : 1;
  updateTourUI();
}

if (tourBtn) tourBtn.addEventListener('click', toggleTour);
