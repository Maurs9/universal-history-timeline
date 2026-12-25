// Shared motion: dialogs and menu leave cleanly, toasts survive dialogs, reduced motion holds nothing back.
import { suite } from './lib/app.mjs';
const { open, check, same, finish } = await suite();
const { page, t, errors } = await open({ viewport: { width: 390, height: 844 } });
const wait = ms => page.waitForTimeout(ms);
const display = sel => page.evaluate(s => getComputedStyle(document.querySelector(s)).display, sel);
const onTop = sel => page.evaluate(s => { const el = document.querySelector(s), r = el.getBoundingClientRect(); return el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)); }, sel);

await page.click('#moreBtn'); await wait(300);
await page.keyboard.press('Escape');
same('menu: closed at once for keys and pointer', await t(`[menuEl.hidden, menuEl.inert, document.activeElement.id]`), [true, true, 'moreBtn']);
await wait(300); same('menu: gone after its exit', await display('#moreMenu'), 'none');
await page.click('#moreBtn'); await page.keyboard.press('Tab');
check('menu: Tab does not stay inside the closing menu', await t(`!menuEl.contains(document.activeElement)`));
await wait(300);

await page.click('#moreBtn'); await page.click('[data-act=help]'); await wait(400);
await page.keyboard.press('Escape');
check('dialog: the exit holds its box', await display('#help') === 'grid');
check('dialog: no clicks on the leaving box or backdrop', await page.evaluate(() => !document.querySelector('#help').contains(document.elementFromPoint(195, 420))));
same('dialog: focus is back', await t(`document.activeElement.id`), 'moreBtn');
await wait(300); same('dialog: gone after its exit', await display('#help'), 'none');
await t(`$('#help').showModal(); $('#help').close(); $('#help').showModal()`); await wait(400);
same('dialog: reopened while closing is fully there', await page.evaluate(() => { const d = document.querySelector('#help'), s = getComputedStyle(d); return [d.open, s.display, s.opacity]; }), [true, 'grid', '1']);
check('dialog: reopened while closing is on top', await onTop('#help .body'));

await t(`toast('one')`); await wait(500);
await t(`window.__toast = $('.toast'); toast('two')`);
same('toast: a repeat keeps the same box', await t(`[$('.toast') === window.__toast, $('.toast').textContent]`), [true, 'two']);
await t(`$('#help').close()`); await wait(300);
check('toast: survives its dialog closing', await t(`$('#toastHost').parentElement === document.body`) && await page.locator('.toast').isVisible());

await t(`openCard('big-bang')`); await wait(700);
await t(`pullBody.scrollTop = pullBody.scrollHeight`); await wait(200);
const running = () => page.evaluate(() => document.querySelector('.scene').getAnimations({ subtree: true }).filter(a => a.playState === 'running' && a.effect.getTiming().iterations === Infinity).length);
same('hero: loops pause out of view', await running(), 0);
await t(`pullBody.scrollTop = 0`); await wait(200);
check('hero: loops resume in view', await running() > 0);

await page.emulateMedia({ reducedMotion: 'reduce' });
await t(`closePull(); openCard('writing')`);
same('reduced motion: nothing is delayed or looping', await page.evaluate(() => document.getAnimations().filter(a => { const c = a.effect.getTiming(); return c.delay > 0 || c.iterations === Infinity; }).length), 0);
await t(`closePull(); $('#help').showModal(); $('#help').close()`); await wait(50);
same('reduced motion: a dialog leaves at once', await display('#help'), 'none');
await t(`setRail(true)`);
check('reduced motion: the filter drawer takes focus', await t(`railEl.contains(document.activeElement)`));
await t(`setRail(false)`); await wait(50);
same('reduced motion: the closed drawer is hidden at once', await page.evaluate(() => getComputedStyle(document.querySelector('#rail')).visibility), 'hidden');
same('no page errors', errors, []);
await finish();
