// Motion on the chart: momentum and interruptions, leaving tiles, the peek's exit.
import { suite } from './lib/app.mjs';
const { open, check, finish } = await suite();
const { page, context, errors, t, settle } = await open();
try {
  const wait = ms => page.waitForTimeout(ms);
  const still = () => page.waitForFunction(() => !window.__t('anim'), null, { timeout: 4000 });
  const jump = async preset => { await t(`setView(PRESETS.${preset}(), false)`); await settle(); };
  const box = await page.locator('#drawer').boundingBox(), y = box.y + box.height / 2;
  // drags the chart itself (not a tile) and lets go; moves are sent from inside the page so their timing does not depend on the runner
  const fling = () => page.evaluate(async y => {
    const d = document.querySelector('#drawer'), at = (type, x) => d.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerId: 7, pointerType: 'touch', button: 0, clientX: x, clientY: y }));
    at('pointerdown', 500);
    for (let i = 1; i <= 6; i++) { await new Promise(r => setTimeout(r, 12)); at('pointermove', 500 + i * 30); }
    at('pointerup', 680);
  }, y);

  await jump('ancient');
  await fling();
  const u = await t('state.view.u0');
  check('a released drag coasts', await t('!!anim?.glide'));
  await still();
  check('and comes to rest further on', await t('state.view.u0') < u);
  await fling(); await t(`drawerEl.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 8, button: 0, clientX: 400, clientY: ${y} }))`);
  check('a touch stops it', await t('anim === null && drag.caught'));
  await page.evaluate(() => window.dispatchEvent(new PointerEvent('pointerup', { pointerId: 8 })));

  await jump('modern'); await t(`setMode('log')`); await wait(250);
  check('switching the scale back mid-morph does not jump', await t(`{ const e = placed[placed.length - 1].e, was = pxE(e); setMode('lin'); Math.abs(pxE(e) - was) < 2 }`));
  await still();

  await jump('modern');
  await page.mouse.move(box.x + 600, y); await page.mouse.wheel(0, 100); await wait(20);
  const first = await t('anim && anim.b.u1 - anim.b.u0');
  await page.mouse.wheel(0, 100); await wait(20);
  check('wheel notches glide and add up', first > 0 && await t('anim && anim.b.u1 - anim.b.u0') > first * 1.1);
  await still();

  await t(`(filterMotion(), state.f.domains.delete('science'), invalidate('filter'))`); await settle();
  const leaver = await t(`[...leaving.keys()][0]`);
  check('filtered tiles leave, out of reach', !!leaver && await t(`[...leaving.values()].every(el => el.tabIndex === -1 && el.getAttribute('aria-hidden') === 'true')`));
  await t(`(filterMotion(), state.f.domains.add('science'), invalidate('filter'))`); await settle();
  check('a tile asked back while leaving is reused, not doubled', await t(`document.querySelectorAll('.ev[data-id="${leaver}"]').length === 1 && !pool.get('${leaver}').classList.contains('leaving')`));
  await t(`panPx(20)`);
  check('moving the chart ends the filter settle', await t(`!cardsEl.classList.contains('settle')`));

  await jump('cosmic');
  await t(`openPeek(stacksEl.querySelector('[aria-haspopup]'))`);
  await t('closePeek()');
  check('the peek closes at once and leaves an inert copy to fade', await t(`peekEl.hidden && !!document.querySelector('.peek.out[inert]')`));
  await wait(300);
  check('which is then removed', await page.locator('.peek').count() === 1);
  check('no errors', !errors.length, errors.join(' | '));
} finally {
  await context.close();
}
// a sheet closed by touch hands focus back without leaving the chart dimmed
{
  const phone = await open({ viewport: { width: 390, height: 844 } }), p = phone.page;
  try {
    await p.locator('#cards .ev .ev-sym').first().click(); await p.waitForSelector('#pull[open]');
    await p.mouse.move(5, 5); await p.locator('#pull .close').click(); await p.waitForSelector('#pull[open]', { state: 'detached' });
    await p.waitForFunction(() => document.activeElement?.classList.contains('ev'));
    check('closing the sheet by pointer leaves the chart clear', await phone.t('state.hover === null && tipEl.hidden'));
  } finally {
    await phone.context.close();
  }
}
await finish();
