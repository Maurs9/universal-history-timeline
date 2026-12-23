/* ================= learning core: the exercise registry and the activity log that the hub and the exercises share ================= */
Object.assign(I18N.en, { learnBtn: 'Learn', learnT: 'Learn: exercises and your progress (E)' });
Object.assign(I18N.ro, { learnBtn: 'Învață', learnT: 'Învață: exerciții și progresul tău (E)' });
// { key, art, name(), desc(), min: fewest events needed, start(pool, from) }; the hub draws one card per entry
const EXERCISES = [];
// one entry per answer: [timestamp, kind, event id, 1 right / 0 wrong]; kind is an exercise key or 'review'
const ACTIVITY_MAX = 4000;
let activity = arr(store.get('activity', [])).filter(a => Array.isArray(a) && Number.isFinite(a[0]));
function logActivity(kind, id, ok) {
  activity.push([Date.now(), kind, id || '', ok ? 1 : 0]);
  if (activity.length > ACTIVITY_MAX) activity = activity.slice(-ACTIVITY_MAX);
  store.set('activity', activity);
}
