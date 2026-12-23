// Browser smoke test: node test/smoke.mjs   (needs Playwright with Chromium; run node build.mjs first)
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = 'file://' + join(dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
const b = await chromium.launch(); let failed = 0;
const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${extra ? ' · ' + extra : ''}`); if (!ok) failed++; };
for (const [name, viewport] of [['desktop', { width: 1440, height: 900 }], ['phone', { width: 390, height: 844 }]]) for (const lang of ['en', 'ro']) {
  const ctx = await b.newContext({ viewport, locale: lang === 'ro' ? 'ro-RO' : 'en-GB' }), p = await ctx.newPage(), errs = [], tag = `${name}/${lang}`;
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => ['error', 'warning'].includes(m.type()) && errs.push(m.text()));
  await p.goto(url); await p.waitForSelector("#cards .ev", { timeout: 8000 });
  check(`${tag} draws events`, await p.locator('#cards .ev').count() > 5);
  check(`${tag} no sideways scroll`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  for (const v of ['index', 'map', 'drawer']) { await p.click(`[data-view=${v}]`); await p.waitForTimeout(250); }
  await p.keyboard.press('r'); await p.waitForSelector('#pull[open]');
  await p.keyboard.press('Space'); await p.waitForTimeout(400); await p.keyboard.press('2'); await p.waitForTimeout(200);
  check(`${tag} review saves a grade`, await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('uhlt:progress') || '{}')).length === 1));
  check(`${tag} no errors`, !errs.length, errs.slice(0, 3).join(' | '));
  await ctx.close();
}
await b.close(); process.exit(failed ? 1 : 0);
