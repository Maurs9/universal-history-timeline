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
let tourRaf = 0, tourTimer = 0, tourHud = null, tourOut = 0;
// the camera: ramp eases it in, rate glides between speeds, pace lingers where events are; view is where the tour last left it
const tourCam = { ramp: 0, rate: 1, pace: 1, view: null };
const TOUR_ICON = ['<path d="M6.5 4.2 16 10l-9.5 5.8Z"/>', '<rect x="5" y="4" width="3.5" height="12" rx="1"/><rect x="11.5" y="4" width="3.5" height="12" rx="1"/>'];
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

// rewritten only on a change: replacing the icon under a pressed pointer swallows the click
function tourIcon(svg) {
  const k = +tourState.playing; if (!svg || svg._k === k) return;
  svg.innerHTML = TOUR_ICON[k]; svg._k = k;
}
// the middle of the screen; with reduced motion the tour goes stop by stop, so it names the stop's own year
function tourDate(y = yOf((state.view.u0 + state.view.u1) / 2, state.view.mode)) {
  const el = tourHud?.querySelector('.tour-date'); if (!el) return;
  const s = hidesDate() ? '· · · ·' : fmtYear(Math.min(y, NOW));
  if (el.textContent !== s) el.textContent = s;
}
function updateTourUI() {
  if (tourBtn) {
    tourBtn.setAttribute('aria-pressed', String(tourState.playing));
    tourBtn.setAttribute('aria-label', t(tourState.playing ? 'tourPauseT' : 'tourPlayT'));
    tourBtn.title = t(tourState.playing ? 'tourPauseT' : 'tourPlayT');
    tourBtn.hidden = state.layout !== 'drawer';
    const lbl = tourBtn.querySelector('[data-i]');
    if (lbl) lbl.textContent = t(tourState.playing ? 'tourPause' : 'tourPlay');
    tourIcon(tourBtn.querySelector('svg'));
  }
  if (!tourHud) return;
  const shown = tourState.open && state.layout === 'drawer';
  if (shown) { clearTimeout(tourOut); tourOut = 0; tourHud.hidden = false; tourHud.inert = false; tourHud.classList.remove('out'); }
  else if (!tourOut) tourHud.hidden = true;
  tourHud.setAttribute('aria-label', t('tourHudAria'));
  if (!tourState.open) return;
  const toggleBtn = tourHud.querySelector('[data-tour="toggle"]');
  if (toggleBtn) {
    const label = t(tourState.playing ? 'tourPause' : 'tourPlay');
    toggleBtn.setAttribute('aria-label', label);
    toggleBtn.title = label;
    toggleBtn.setAttribute('aria-pressed', String(tourState.playing));
    if (!toggleBtn.firstChild) toggleBtn.innerHTML = '<svg class="ico" viewBox="0 0 20 20" aria-hidden="true"></svg>';
    tourIcon(toggleBtn.firstChild);
  }
  tourDate();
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

// anything else that moved the camera (a button, a key, an event opened over the chart) ends the ride
const tourBumped = () => !!document.querySelector('dialog[open]') || (anim ? anim.b : state.view) !== tourCam.view;
function tourStep(ts) {
  if (!tourState.playing || state.layout !== 'drawer') { tourRaf = 0; return; }
  if (tourBumped()) { tourRaf = 0; pauseTour(); return; }
  const dt = tourState.last ? Math.min(0.1, (ts - tourState.last) / 1000) : 0.016;
  tourState.last = ts;
  // the flight to the starting point lands first
  if (anim) { tourDate(); tourRaf = requestAnimationFrame(tourStep); return; }
  const v = state.view, S = SCALES[v.mode], span = v.u1 - v.u0;
  let n = 0;
  for (const e of filtered) if (e._u[v.mode] >= v.u0 && e._u[v.mode] <= v.u1) n++;
  tourCam.ramp = Math.min(1, tourCam.ramp + dt / .8);
  tourCam.rate += (tourState.speed - tourCam.rate) * Math.min(1, dt * 4);
  tourCam.pace += (clamp(8 / (n + 2), .35, 3) - tourCam.pace) * Math.min(1, dt * 1.5);
  // Base pace: traverse ~1 viewport span every 5s in linear, 12s in log, at 1x
  const base = (v.mode === 'lin' ? span / 5 : span / 12) * tourCam.rate * tourCam.pace;
  // and brake into today instead of stopping dead
  const left = S.max - v.u1, speed = Math.min(base * tourCam.ramp * tourCam.ramp * (3 - 2 * tourCam.ramp), Math.max(left * 2, base * .08));
  const nextU1 = Math.min(S.max, v.u1 + speed * dt);
  setView({ mode: v.mode, u0: nextU1 - span, u1: nextU1 }, false);
  tourCam.view = state.view;
  tourDate();
  if (nextU1 >= S.max - (v.mode === 'lin' ? 0.5 : 1e-4)) {
    pauseTour();
    toast(t('tourEnded'));
    return;
  }
  tourRaf = requestAnimationFrame(tourStep);
}

function tourReducedStep() {
  if (!tourState.playing || state.layout !== 'drawer') { tourTimer = 0; return; }
  if (tourBumped()) { tourTimer = 0; pauseTour(); return; }
  const list = filtered.slice().sort((a, b) => a.y - b.y);
  if (!list.length) { pauseTour(); toast(t('tourNoEvents')); return; }
  if (tourState.idx < 0 || tourState.idx >= list.length) {
    const cy = yOf((state.view.u0 + state.view.u1) / 2, state.view.mode);
    const nextIdx = list.findIndex(e => e.y >= cy);
    tourState.idx = nextIdx >= 0 ? nextIdx : 0;
  }
  const e = list[tourState.idx];
  focusOn(e, true);
  tourCam.view = state.view;
  // mark the stop, since nothing glides to lead the eye there
  state.hover = e.id; invalidate('cards', 'canvas');
  tourDate(e.y);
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
  const S = SCALES[state.view.mode], done = state.view.u1 >= S.max - (state.view.mode === 'lin' ? 1 : 1e-3);
  if (fresh && (activePreset() === 'cosmic' || (state.view.mode === 'log' && (state.view.u1 - state.view.u0) > 6))) {
    // fly to a linear 20 ka window just ahead of the first human-age event, so prehistory feels vast but never blank
    const first = filtered.find(e => e.y >= -200000), u0 = first ? Math.min(first.y - 7000, SCALES.lin.max - 30000) : -200000;
    setView({ mode: 'lin', u0, u1: u0 + 20000 });
    tourState.idx = -1;
  } else if (done) {
    // Play at the end starts over
    const span = state.view.u1 - state.view.u0;
    const u0 = state.view.mode === 'lin' ? Math.max(-200000, filtered.length ? filtered[0].y : -200000) : SCALES.log.min;
    setView({ mode: state.view.mode, u0, u1: u0 + span });
    tourState.idx = -1;
  }
  cancelAnimationFrame(tourRaf); tourRaf = 0;
  clearTimeout(tourTimer); tourTimer = 0;
  tourState.playing = true;
  tourState.last = 0;
  Object.assign(tourCam, { ramp: 0, rate: tourState.speed, pace: 1, view: anim ? anim.b : state.view });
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
  const held = tourHud?.contains(document.activeElement), shown = tourHud && !tourHud.hidden && state.layout === 'drawer';
  if (tourState.idx >= 0) { state.hover = null; invalidate('cards', 'canvas'); }
  tourState.playing = false;
  tourState.open = false;
  tourState.idx = -1;
  cancelAnimationFrame(tourRaf); tourRaf = 0;
  clearTimeout(tourTimer); tourTimer = 0;
  if (shown && motionOK() && !tourOut) {
    tourHud.inert = true; tourHud.classList.add('out');
    tourOut = setTimeout(() => { tourOut = 0; tourHud.hidden = true; }, 180);
  }
  updateTourUI(); updateNote();
  // the pressed button is gone: hand focus to what started the tour, or the chart where that button is tucked away
  if (held) (tourBtn?.offsetParent ? tourBtn : drawerEl).focus({ preventScroll: true });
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
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseTour(); });
