// Motion in the learning features: the tour, the order quiz, hub and first-visit redraws, path steps.
import { suite } from './lib/app.mjs';
const { open, check, same, finish } = await suite();

const running = (page, sel) => page.evaluate(s => document.getAnimations().filter(a => a.effect.target?.matches?.(s) && a.playState === 'running').length, sel);
const press = async (page, sel) => {
  const b = await page.locator(sel).boundingBox();
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down(); await page.waitForTimeout(80); await page.mouse.up();
};

{
  const { page, t, errors, context } = await open();
  try {
    const wait = ms => page.waitForTimeout(ms);
    await t('startTour(true)'); await wait(1100);
    check('tour: a fresh start from the cosmic view has an event ahead', await t('filtered.some(e => e.y >= state.view.u0 && e.y <= state.view.u1)'));
    await press(page, '#tourHud [data-tour=toggle]');
    check('tour: a real click on pause lands while the chart moves', !await t('tourState.playing'));
    await t('startTour(false)'); await wait(100);
    await page.click('#zoomSeg [data-zoom=out]'); await wait(200);
    check('tour: a zoom button takes over from the tour', !await t('tourState.playing'));
    await t('startTour(false)'); await wait(100);
    await t('openCard(events[5].id)'); await wait(100);
    check('tour: opening an event pauses it', !await t('tourState.playing'));
    await t('pullEl.close()');
    await t('setView({ mode: "lin", u0: NOW - 1001, u1: SCALES.lin.max }, false); startTour(false)'); await wait(100);
    check('tour: play at the end starts over', await t('tourState.playing && state.view.u1 < SCALES.lin.max'));
    await page.click('#tourHud [data-tour=stop]'); await wait(400);
    check('tour: stop hides the controls', await t('tourHud.hidden && !tourRaf && !tourTimer'));
    same('tour: stop returns focus to Play', await page.evaluate(() => document.activeElement.id), 'tourBtn');

    await t('orderFiltered()'); await wait(400);
    const before = await t('ord.ids.slice()');
    await page.click('#ordList .ord-item:first-child [data-ord-move="1"]');
    check('order: both swapped rows slide', await running(page, '.ord-item') === 2);
    same('order: focus stays with the moved row', await t('document.activeElement.closest(".ord-item")?.dataset.id'), before[0]);
    await page.click('#ordGo');
    check('order: checking reveals the marks', await running(page, '.ord-mark') === 5);
    await t('renderOrder()');
    same('order: a redraw does not replay them', await running(page, '.ord-mark'), 0);
    await t('ordEl.close()');

    await t('openHub()'); await wait(400);
    await page.click('#hub-tab-practise');
    check('hub: a tab change brings the content in', await running(page, '.hub .body > *') > 0);
    await wait(400); await t('renderHub()');
    same('hub: a redraw stays still', await running(page, '.hub .body > *'), 0);
    await t('hubEl.close()');

    await t('openWelcome(moreBtn)'); await wait(450);
    await page.click('.welcome [data-wc=close].link');
    check('welcome: it leaves, inert', await t('welcomeEl.inert && !welcomeEl.hidden'));
    await t('openWelcome(moreBtn)'); await wait(300);
    check('welcome: reopening during the exit keeps it', await t('!welcomeEl.inert && !welcomeEl.hidden'));
    await t('closeWelcome()'); await wait(300);
    check('welcome: gone after the exit', await t('welcomeEl.hidden'));

    await t('startPath(PATHS[0].id)'); await wait(600);
    await page.click('[data-act=path-next]');
    check('path: the next step slides in and the line grows', await t('!!pullBody.querySelector(".reveal-in.step.go-r") && $(".progress.path i", pullBar).getAnimations().length > 0'));
    same('no errors', errors, []);
  } finally {
    await context.close();
  }
}
{
  const { page, t, errors, context } = await open();
  try {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await t('startTour(true)'); await page.waitForTimeout(200);
    check('reduced: the tour marks its stop', await t('tourState.playing && byId.has(state.hover) && !tourRaf'));
    await t('stopTour()');
    check('reduced: stop is immediate', await t('tourHud.hidden && state.hover === null'));
    await t('openWelcome(moreBtn); closeWelcome()');
    check('reduced: the first-visit card closes at once', await t('welcomeEl.hidden'));
    same('reduced: no errors', errors, []);
  } finally {
    await context.close();
  }
}
await finish();
