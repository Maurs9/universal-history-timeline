/* ================= spaced repetition ================= */
const GRADES = ['difficult', 'review', 'mastered'].map(k => [k]);
const gName = k => t({ difficult: 'gDifficult', review: 'gReview', mastered: 'gMastered' }[k]);
const gSub = k => t({ difficult: 'gDifficultSub', review: 'gReviewSub', mastered: 'gMasteredSub' }[k]);
/* FSRS-5 (Free Spaced Repetition Scheduler, open-spaced-repetition) with its published default weights and 90% target retention.
   Difficult = "Again", Review soon = "Good", Mastered = "Easy". Cards rated before FSRS are migrated from their old interval. */
const FSRS_W = [0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621];
const FSRS_DECAY = -0.5, FSRS_FACTOR = 19 / 81, FSRS_RET = 0.9, FSRS_MAX = 3650, G_RATING = { difficult: 1, review: 3, mastered: 4 };
const fsrsD0 = g => Math.min(10, Math.max(1, FSRS_W[4] - Math.exp(FSRS_W[5] * (g - 1)) + 1));
const fsrsR = (t, S) => Math.pow(1 + FSRS_FACTOR * t / S, FSRS_DECAY);
function fsrsState(p) {
  if (!p) return null;
  if (p.fs && Number.isFinite(p.fs.S) && p.fs.S > 0 && Number.isFinite(p.fs.D) && p.fs.D >= 1 && p.fs.D <= 10 && Number.isFinite(p.fs.last)) return p.fs;
  const ivl = Math.max(0.5, Number.isFinite(p.ivl) && p.ivl > 0 ? p.ivl : 1);
  return { S: ivl, D: p.s === 'difficult' ? 7.5 : p.s === 'review' ? 5.5 : 3.5, last: (p.due || Date.now()) - ivl * DAY };
}
function fsrsNext(fs, g, now) {
  const W = FSRS_W;
  if (!fs) return { S: W[g - 1], D: fsrsD0(g), last: now };
  const t = Math.max(0, Number.isFinite(fs.last) ? (now - fs.last) / DAY : 0);
  const S = Math.max(0.1, Number.isFinite(fs.S) ? fs.S : W[g - 1]);
  const D = clamp(Number.isFinite(fs.D) ? fs.D : fsrsD0(g), 1, 10);
  let S2;
  if (t < 1) S2 = S * Math.exp(W[17] * (g - 3 + W[18]));
  else {
    const R = fsrsR(t, S);
    S2 = g === 1
      ? Math.min(W[11] * Math.pow(D, -W[12]) * (Math.pow(S + 1, W[13]) - 1) * Math.exp(W[14] * (1 - R)), S / Math.exp(W[17] * W[18]))
      : S * (1 + Math.exp(W[8]) * (11 - D) * Math.pow(S, -W[9]) * (Math.exp(W[10] * (1 - R)) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1));
  }
  const Dp = D - W[6] * (g - 3) * (10 - D) / 9;
  return { S: Math.max(0.1, S2), D: Math.min(10, Math.max(1, W[7] * fsrsD0(4) + (1 - W[7]) * Dp)), last: now };
}
const fsrsIvl = (fs, g) => g === 1 ? 1 : Math.min(FSRS_MAX, Math.max(1, Math.round(fs.S / FSRS_FACTOR * (Math.pow(FSRS_RET, 1 / FSRS_DECAY) - 1))));
// what each button would schedule, shown under it before you choose
function gradePreview(id, s) {
  const now = Date.now(), fs = fsrsNext(fsrsState(progress[id]), G_RATING[s], now);
  return now + fsrsIvl(fs, G_RATING[s]) * DAY;
}
function grade(id, s) {
  const p = progress[id] || { n: 0, ivl: 0, h: [] }, ts = Date.now(), g = G_RATING[s];
  const fs = fsrsNext(fsrsState(progress[id]), g, ts), ivl = fsrsIvl(fs, g);
  Object.assign(p, { s, ivl, due: ts + ivl * DAY, fs: { S: +fs.S.toFixed(3), D: +fs.D.toFixed(3), last: ts }, n: (p.n || 0) + 1, h: [[ts, s], ...(p.h || [])].slice(0, 12) });
  progress[id] = p;
  if (!store.set('progress', progress)) toast(t('saveFail'));
  logActivity('review', id, s !== 'difficult');
  return p;
}
function relDays(ts) {
  const d = Math.round((ts - Date.now()) / DAY);
  if (d <= 0) return t('relNow'); if (d === 1) return t('relTomorrow'); if (d < 15) return t('relDays', { n: d });
  return t('relOn', { d: new Date(ts).toLocaleDateString(LOC(), { day: 'numeric', month: 'short', year: d > 300 ? 'numeric' : undefined }) });
}
const shortDate = ts => new Date(ts).toLocaleDateString(LOC(), { day: 'numeric', month: 'short' });

