// Browser test of the exercises, through the learning hub: node test/exercises.mjs   (needs Playwright with Chromium; run node build.mjs first)
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = 'file://' + join(dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
const b = await chromium.launch(); let failed = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${extra ? ' · ' + extra : ''}`); if (!ok) failed++; };

async function open(viewport, lang, seed = {}) {
  const ctx = await b.newContext({ viewport, locale: lang === 'ro' ? 'ro-RO' : 'en-GB', reducedMotion: 'reduce' }), p = await ctx.newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => ['error', 'warning'].includes(m.type()) && errs.push(m.text()));
  await p.addInitScript(s => { if (!localStorage.length) for (const [k, v] of Object.entries(s)) localStorage.setItem('uhlt:' + k, JSON.stringify(v)); }, { welcome: 'done', ...seed });
  await p.goto(url); await p.waitForSelector('#cards .ev', { timeout: 8000 });
  await p.keyboard.press('e'); await p.click('[data-hk=tab-practise]');
  return { ctx, p, errs };
}
const stored = (p, k) => p.evaluate(k => JSON.parse(localStorage.getItem('uhlt:' + k) || 'null'), k);
const focused = p => p.evaluate(() => document.activeElement.dataset.hk || document.activeElement.className);
// Escape, then wait for the dialog's close event: it arrives a frame later and moves the focus back
async function escape(p) {
  await p.evaluate(() => { window.closing = new Promise(r => document.addEventListener('close', r, { capture: true, once: true })); });
  await p.keyboard.press('Escape'); await p.evaluate(() => window.closing.then(() => {}));
}
// one question, with the keyboard only
async function answer(p, key) {
  if (key === 0) { await p.keyboard.press('ArrowLeft'); await p.keyboard.press('Enter'); }
  else if (key === 1) await p.keyboard.press('1');
  else if (key === 2) { if (!await p.locator('#exDlg .ex-opt').count()) await p.keyboard.press('Enter'); await p.keyboard.press('2'); }
  else { await p.keyboard.type('zzz'); await p.keyboard.press('Enter'); }
}
async function round(p, key, how = answer) {
  await p.focus(`[data-hk=ex-${key}]`); await p.keyboard.press('Enter');
  let n = 0;
  while (await p.locator('#exDlg .ex-score').count() === 0 && n < 9) { await how(p, key); n++; await p.keyboard.press('Enter'); }
  return n;
}

{ // desktop, English, keyboard
  const { ctx, p, errs } = await open({ width: 1440, height: 900 }, 'en');
  for (const [key, name] of ['place', 'cause', 'where', 'who'].entries()) {
    const n = await round(p, key);
    check(`${name}: a round of 8 reaches the results`, n === 8 && await p.locator('#exDlg .ex-score').count() === 1, await p.locator('#exDlg .ex-score').textContent());
    if (key === 3) break;
    await escape(p);
    check(`${name}: closing returns to its card in the hub`, await focused(p) === `ex-${key}`, await focused(p));
  }
  check('every answer is logged', (await stored(p, 'activity')).length === 32);
  await p.locator('#exDlg .ex-end [data-ex-open]').first().click(); await p.waitForSelector('#pull[open]');
  await p.keyboard.press('Escape'); await p.waitForSelector('#pull:not([open])', { state: 'attached' });
  check('a missed event opens its sheet and returns to the results', await p.locator('#exDlg[open] .ex-score').count() === 1);
  check('nothing is scheduled unasked', !await stored(p, 'progress'));
  const missed = await p.locator('#exDlg .ex-end .link-chip').count();
  await p.click('[data-ex=add]');
  check('the missed ones join review, and not as answers', Object.keys(await stored(p, 'progress')).length === missed && (await stored(p, 'activity')).length === 32);
  await p.click('[data-ex=retry]');
  check('practising the missed ones again asks only those', (await p.locator('#exDlg .ex-count').textContent()).endsWith(`of ${missed}`));
  await escape(p);
  await p.focus('[data-hk=ex-4]'); await p.keyboard.press('Enter'); await p.focus('#ordGo'); await p.keyboard.press('Enter');
  check('order logs one answer per event', (await stored(p, 'activity')).filter(a => a[1] === 'order').length === 5);
  await escape(p);
  check('order returns to its card in the hub', await focused(p) === 'ex-4', await focused(p));
  await p.click('[data-hk=tab-today]');
  check('today’s plan counts the exercise', await p.locator('.hub-steps li.done').filter({ hasText: 'One exercise' }).count() === 1);
  check('desktop: no errors', !errs.length, errs.slice(0, 3).join(' | '));
  await ctx.close();
}

{ // phone, Romanian, pointer; three events whose dates overlap or nearly meet
  const wrong = ['ww1', 'russian-revolution', 'great-union'];
  const { ctx, p, errs } = await open({ width: 390, height: 844 }, 'ro', { activity: wrong.map(id => [Date.now(), 'who', id, 0]) });
  await p.click('[data-hk=pool-wrong]'); await p.click('[data-hk=ex-4]');
  check('order refuses dates too close to tell apart', !await p.locator('#order[open]').count());
  check('the toast shows above the dialog', await p.locator('.toast').evaluate(t => { const r = t.getBoundingClientRect(); return t.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)); }));
  await p.click('[data-hk=ex-2]');
  check('a small pool says so, in Romanian', /întrebări/.test(await p.locator('#exDlg .ex-note').textContent()));
  await p.click('[data-mode=four]');
  check('four different countries', new Set(await p.locator('#exDlg .ex-opt b').allTextContents()).size === 4);
  await p.click('#exDlg .ex-opt >> nth=0');
  check('phone: no sideways scroll', await p.locator('#exDlg .body').evaluate(x => x.scrollWidth <= x.clientWidth));
  await p.click('#exDlg [data-close]'); await p.click('[data-hk=ex-3]'); await p.click('[data-ex=four]');
  check('the four names carry no pictogram to match against the clue', !await p.locator('#exDlg .ex-opt svg').count());
  check('phone: no errors', !errs.length, errs.slice(0, 3).join(' | '));
  await ctx.close();
}
await b.close(); process.exit(failed ? 1 : 0);
