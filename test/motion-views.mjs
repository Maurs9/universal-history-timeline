// Motion of the views and the filter rail: nodes that survive a re-render, exits, interrupted flights, the drawer on a phone.
import { suite } from './lib/app.mjs';

const { open, check, same, finish } = await suite();
const phone = { width: 390, height: 844 };
const wait = (page, ms) => page.waitForTimeout(ms);

{ // the rail keeps its nodes, so a switch moves and an open country list does not replay
  const { page, context, errors, settle } = await open();
  try {
    await page.click('[data-cont="europe"]'); await wait(page, 400);
    await page.evaluate(() => { window.kept = [document.querySelector('[data-dom="science"]'), document.querySelector('#ct-europe')]; });
    await page.click('[data-dom="science"]'); await settle();
    same('rail nodes survive a filter change', await page.evaluate(() => [kept[0].isConnected, kept[1].isConnected, kept[0].getAttribute('aria-pressed'), document.activeElement === kept[0]]), [true, true, 'false', true]);
    same('an open country list does not replay its entrance', await page.evaluate(() => kept[1].getAnimations().length), 0);
    await page.click('[data-lens="nexus"]'); await settle();
    same('switching lens still swaps the list', await page.evaluate(() => [...new Set([...document.querySelectorAll('.sap')].map(b => b.dataset.lensOf))]), ['nexus']);
    same('no errors (rail)', errors, []);
  } finally {
    await context.close();
  }
}

{ // a redraw during a region flight leaves the pins visible at the end
  const { page, context, errors, t } = await open();
  try {
    await page.click('[data-view="map"]'); await wait(page, 300);
    await page.click('[data-region="europe"]'); await wait(page, 150);
    await t("invalidate('map', 'status')"); await wait(page, 100);
    await page.click('#mapAll'); await wait(page, 900);
    same('pins come back after a redraw mid-flight', await page.evaluate(() => [pins.classList.contains('moving'), pins.children.length > 0]), [false, true]);
    await page.click('[data-region="asia"]'); await wait(page, 100);
    await page.click('[data-region="world"]'); await wait(page, 900);
    same('a flight interrupted by another ends with pins', await page.evaluate(() => [pins.classList.contains('moving'), pins.children.length > 0]), [false, true]);
    same('no errors (map)', errors, []);
  } finally {
    await context.close();
  }
}

{ // the list holds its place through a redraw, and only rows that joined it rise
  const { page, context, errors, t, settle } = await open();
  try {
    await page.click('[data-view="index"]'); await settle();
    same('rows do not stagger on top of the view transition', await page.evaluate(() => document.querySelectorAll('.ix-list li.in').length), 0);
    for (let i = 0; i < 3; i++) { await page.evaluate(() => { document.querySelector('#index').scrollTop = 4000; }); await wait(page, 120); }
    const first = () => page.evaluate(() => { const top = document.querySelector('#index').getBoundingClientRect().top;
      const r = [...document.querySelectorAll('.ix-row')].find(r => r.getBoundingClientRect().bottom > top + 50); return [r.dataset.open, Math.round(r.getBoundingClientRect().top)]; });
    const before = await first();
    await t("invalidate('index')"); await settle();
    same('a redraw keeps the row in view', await first(), before);
    await t("state.f.domains = new Set(['science']); invalidate('filter')"); await settle();
    same('narrowing adds no entrance', await page.evaluate(() => document.querySelectorAll('.ix-list li.in').length), 0);
    await t("document.querySelector('#index').scrollTop = 0; clearFilters()"); await settle();
    check('rows that join the list rise', await page.evaluate(() => document.querySelectorAll('.ix-list li.in').length > 0));
    same('no errors (list)', errors, []);
  } finally {
    await context.close();
  }
}

{ // phone: the scrim fades out without blocking taps, and a leftward swipe closes the drawer
  const { page, context, errors } = await open({ viewport: phone });
  try {
    const state = () => page.evaluate(() => [rail.classList.contains('open'), scrim.hidden, getComputedStyle(scrim).visibility, main.inert]);
    await page.click('#filtersBtn'); await wait(page, 450);
    await page.click('[data-act="close-rail"]');
    same('closing: the scrim lets taps through at once', await page.evaluate(() => getComputedStyle(scrim).pointerEvents), 'none');
    await wait(page, 450);
    same('closed', await state(), [false, true, 'hidden', false]);
    await page.click('#filtersBtn'); await wait(page, 40);
    await page.keyboard.press('Escape'); await wait(page, 40);
    await page.click('#filtersBtn'); await wait(page, 500);
    same('reopened while closing', await state(), [true, false, 'visible', true]);
    const cdp = await context.newCDPSession(page);
    const touch = async (x0, x1) => {
      const send = (type, x) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: x === undefined ? [] : [{ x, y: 500 }] });
      await send('touchStart', x0);
      for (let i = 1; i <= 6; i++) await send('touchMove', x0 + (x1 - x0) * i / 6);
      await send('touchEnd'); await wait(page, 450);
    };
    await touch(300, 60);
    same('a swipe to the left closes the drawer', await state(), [false, true, 'hidden', false]);
    same('focus returns to the filters button', await page.evaluate(() => document.activeElement.id), 'filtersBtn');
    same('the swipe leaves no inline style', await page.evaluate(() => rail.style.translate + rail.style.transition), '');
    same('no errors (drawer)', errors, []);
  } finally {
    await context.close();
  }
}

{ // the view switch is one short animation, and none under reduced motion
  const { page, context, errors, settle } = await open();
  try {
    const running = () => page.evaluate(() => document.querySelector('#index').getAnimations().length);
    await page.click('[data-view="index"]'); await settle();
    same('the new view animates in', await running(), 1);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.click('[data-view="drawer"]'); await page.click('[data-view="index"]'); await wait(page, 100);
    same('no view animation under reduced motion', await running(), 0);
    same('no errors (views)', errors, []);
  } finally {
    await context.close();
  }
}

await finish();
