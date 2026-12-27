// Shared by the browser tests: opens the built page in Chromium with a fixed date, and lets a test look inside it.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const NOW = new Date('2026-06-15T12:00:00Z');

// The app is one closure. The page served to tests is the built one plus window.__t, which evaluates an expression inside it.
const html = readFileSync(join(root, 'index.html'), 'utf8'), end = '\ninit();\n})();';
if (!html.includes(end)) throw new Error('test hook: the end of the script has moved');
const body = html.replace(end, '\ninit();\nwindow.__t = code => eval(code);\n})();');
// answered by the test itself, never by the network: Chromium can drop a file: page's localStorage on reload
export const pageURL = 'http://app.test/index.html';

export async function suite() {
  const browser = await chromium.launch();
  let failed = 0;
  const check = (name, ok, extra = '') => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${!ok && extra ? ' · ' + extra : ''}`); if (!ok) failed++; };
  const same = (name, got, want) => check(name, JSON.stringify(got) === JSON.stringify(want), `got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)}`);
  // storage: values put under "uhlt:" before the page first loads
  async function open({ locale = 'en-GB', viewport = { width: 1440, height: 900 }, hash = '', storage = {}, colorScheme = 'light', reducedMotion } = {}) {
    const context = await browser.newContext({ locale, viewport, colorScheme, ...(reducedMotion ? { reducedMotion } : {}) }), page = await context.newPage(), errors = [];
    await context.route('**/*', route => {
      const u = route.request().url();
      if (u.split('#')[0] === pageURL) return route.fulfill({ contentType: 'text/html; charset=utf-8', body });
      if (/^(?:data|blob|about):/i.test(u)) return route.continue();
      errors.push(`blocked external request: ${u}`);
      return route.abort();
    });
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => ['error', 'warning'].includes(m.type()) && !/^Seed|^Import issues/.test(m.text()) && errors.push(m.text()));
    page.on('dialog', d => d.accept());
    await page.clock.setFixedTime(NOW);
    await context.addInitScript(values => {
      if (sessionStorage.getItem('seeded')) return;
      sessionStorage.setItem('seeded', '1');
      for (const [k, v] of Object.entries({ welcome: '"done"', ...values })) if (v !== null) localStorage.setItem('uhlt:' + k, v);
    }, storage);
    await page.goto(pageURL + hash);
    await page.waitForFunction(() => window.__t);
    const t = code => page.evaluate(c => window.__t(c), code);
    // the chart draws on the next frame
    const settle = () => page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
    await settle();
    return { page, context, errors, t, settle };
  }
  async function finish() { await browser.close(); if (failed) console.error(`${failed} check(s) failed`); process.exit(failed ? 1 : 0); }
  return { open, check, same, finish };
}
