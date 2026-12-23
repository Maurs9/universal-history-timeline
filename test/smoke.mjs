// Browser smoke test: node test/smoke.mjs   (needs Playwright with Chromium; run node build.mjs first)
import { createRequire } from 'node:module';
import { suite } from './lib/app.mjs';
const { open, check, same, finish } = await suite();
const desktop = { width: 1440, height: 900 }, phone = { width: 390, height: 844 };

for (const [name, viewport] of [['desktop', desktop], ['phone', phone]]) for (const lang of ['en', 'ro']) {
  const { page: p, context, errors } = await open({ viewport, locale: lang === 'ro' ? 'ro-RO' : 'en-GB' }), tag = `${name}/${lang}`;
  await p.waitForSelector('#cards .ev', { timeout: 8000 });
  check(`${tag} draws events`, await p.locator('#cards .ev').count() > 5);
  check(`${tag} no sideways scroll`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  for (const v of ['index', 'map', 'drawer']) { await p.click(`[data-view=${v}]`); await p.waitForTimeout(250); }
  await p.keyboard.press('r'); await p.waitForSelector('#pull[open]');
  await p.keyboard.press('Space'); await p.waitForTimeout(400); await p.keyboard.press('2'); await p.waitForTimeout(200);
  check(`${tag} review saves a grade`, await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('uhlt:progress') || '{}')).length === 1));
  check(`${tag} no errors`, !errors.length, errors.slice(0, 3).join(' | '));
  await context.close();
}

for (const [name, viewport, lang] of [['desktop', desktop, 'en'], ['phone', phone, 'ro']]) {
  const { page: p, context, errors, t } = await open({ viewport, locale: lang === 'ro' ? 'ro-RO' : 'en-GB' }), tag = `${name}/${lang}`;
  const menu = async sel => { await p.click('#moreBtn'); await p.click(`.menu ${sel}`); };
  await p.waitForSelector('#cards .ev', { timeout: 8000 });

  await p.click('[data-view=index]');
  await p.waitForSelector('#index [data-open]');
  check(`${tag} list view shows rows`, await p.locator('#index [data-open]').count() > 20);
  await p.click('[data-view=map]');
  await p.waitForSelector('#mapLand path', { state: 'attached' });
  check(`${tag} map view shows pins`, await p.locator('#pins > *').count() > 0);
  await p.click('[data-view=drawer]');

  const tile = p.locator('#cards .ev').first(), id = await tile.getAttribute('data-id');
  await tile.focus(); await p.keyboard.press('Enter'); await p.waitForSelector('#pull[open]');
  check(`${tag} sheet opens and the address names the event`, (await p.evaluate(() => location.hash)).includes(id));
  await p.keyboard.press('Escape'); await p.waitForSelector('#pull[open]', { state: 'detached' });
  same(`${tag} closing the sheet returns focus to its tile`, await p.evaluate(() => document.activeElement?.dataset.id), id);

  await p.keyboard.press('e');
  await p.click('[data-tab=practise]');
  check(`${tag} hub lists exercises`, await p.locator('.hub-card').count() > 0);
  await p.click('[data-tab=progress]');
  await p.click('[data-tab=paths]');
  await p.locator('[data-hub=path]').first().click();
  await p.waitForSelector('#pull[open] .path-note');
  const first = await t('pull.id');
  await p.keyboard.press('ArrowRight');
  await p.waitForFunction(was => window.__t('pull.id') !== was, first);
  same(`${tag} path goes to the next step`, await t('pull.path.i'), 1);
  await p.keyboard.press('Escape'); await p.waitForSelector('#pull[open]', { state: 'detached' });
  await p.keyboard.press('Escape'); await p.waitForFunction(() => !document.querySelector('dialog[open]'));

  await menu('[data-act=order-quiz]');
  await p.waitForSelector('#order[open] #ordList li');
  await p.click('#ordGo');
  check(`${tag} order quiz scores the answer`, (await p.locator('#ordStatus').textContent()).trim().length > 0);
  await p.keyboard.press('Escape');

  const other = lang === 'en' ? 'ro' : 'en', title = await t(`byId.get(${JSON.stringify(id)}).title`);
  await menu(`[data-lang-set=${other}]`);
  await p.waitForFunction(l => document.documentElement.lang === l, other);
  check(`${tag} language switch retitles events`, await t(`byId.get(${JSON.stringify(id)}).title`) !== title);
  await menu('[data-theme-set=dark]');
  same(`${tag} dark theme applies`, await p.evaluate(() => document.documentElement.dataset.theme), 'dark');
  // the address carries the language too and is written a moment later
  await p.waitForFunction(l => location.hash.includes('lang=' + l), other);
  await p.reload(); await p.waitForFunction(() => window.__t);
  same(`${tag} language and theme survive a reload`, await p.evaluate(() => [document.documentElement.lang, document.documentElement.dataset.theme]), [other, 'dark']);
  check(`${tag} no errors in the full walk`, !errors.length, errors.slice(0, 3).join(' | '));
  await context.close();
}
// the way it is really used: the untouched file, opened from disk
{
  const { chromium } = createRequire(import.meta.url)('playwright'), b = await chromium.launch(), p = await b.newPage(), errors = [];
  p.on('pageerror', e => errors.push(e.message)); p.on('console', m => ['error', 'warning'].includes(m.type()) && errors.push(m.text()));
  await p.goto(new URL('../index.html', import.meta.url).href);
  await p.waitForSelector('#cards .ev', { timeout: 8000 });
  check('opens from disk without errors', !errors.length, errors.slice(0, 3).join(' | '));
  await b.close();
}
await finish();
