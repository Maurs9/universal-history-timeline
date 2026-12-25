// The detail sheet's motion: it ends where it should, however it is interrupted.
import { suite } from './lib/app.mjs';

const { open, check, same, finish } = await suite();
const { page: p, t, errors } = await open();
const sheet = () => p.evaluate(() => { const d = document.querySelector('#pull'); return { open: d.open, cls: d.className }; });
const radius = () => p.evaluate(() => +/circle\(([\d.]+)px/.exec(getComputedStyle(document.querySelector('#pull')).clipPath)?.[1]);
const ended = () => p.waitForFunction(() => !document.querySelector('#pull').classList.contains('opening'));
const shut = () => p.waitForFunction(() => !document.querySelector('#pull').open);
const id = await t('[...pool.keys()][5]');

// the backdrop's and the children's animations end first: the aperture must outlast them
await p.evaluate(() => { const d = document.querySelector('#pull'); d.addEventListener('animationend', ev => { if (ev.pseudoElement === '::backdrop') window.midway = d.className; }); });
await t(`openCard('${id}')`);
await p.waitForFunction(() => window.midway !== undefined);
check('the aperture is still running when the scrim has faded in', (await p.evaluate(() => window.midway)).includes('opening'));
await ended();
await p.keyboard.press('Escape'); await shut();

// closed while opening, it turns back from where it is instead of jumping to full size
await t(`openCard('${id}')`);
await p.evaluate(() => document.querySelector('#pull').getAnimations().forEach(a => { a.pause(); a.currentTime = 60; }));
const before = await radius();
await t('closePull()');
await p.evaluate(() => document.querySelector('#pull').getAnimations().forEach(a => { a.pause(); a.currentTime = 0; }));
check('closing starts from the current radius', Math.abs(await radius() - before) < 2, `${before} then ${await radius()}`);
await p.evaluate(() => document.querySelector('#pull').getAnimations().forEach(a => a.play()));
await shut();

// another event opened while the sheet is leaving stays open
await t(`openCard('${id}')`); await ended();
await t(`closePull(); openCard([...byId.keys()][3])`);
await p.waitForTimeout(600);
const again = await sheet();
check('a sheet reopened while closing stays open', again.open && !again.cls.includes('closing'), JSON.stringify(again));

// moving on comes from the side of the event's place in time
const side = dir => t(`(() => { const n = timeNeighbours(byId.get(pull.id)).${dir}; openCard(n.id); return pullBody.firstElementChild.className; })()`);
check('a later event comes in from the right', (await side('next')).includes('go-r'));
check('an earlier one from the left', (await side('prev')).includes('go-l'));
await p.keyboard.press('Escape'); await shut();

// the iris aims at what is on screen: the list row, or nothing
await t(`setLayout('index')`);
await p.waitForFunction(i => document.querySelector(`#index [data-open="${i}"]`), id);
check('in the list it aims at the row', await t(`(() => { document.querySelector('#index [data-open="${id}"]').scrollIntoView({ block: 'center' }); return symOf('${id}')?.matches('.ix-sym'); })()`));
await t(`setLayout('map')`);
check('a tile hidden behind another view is not aimed at', !(await t(`symOf('${id}')?.matches('.ev-sym')`)));
await t(`setLayout('drawer')`);

// reveal: moving on while the card turns must not uncover the next one
await t('startReview()');
await t(`doReveal(); openCard(pull.session.queue[1], { push: false, dir: 1 })`);
await p.waitForTimeout(400);
same('the next card stays hidden', await t('[pull.id === pull.session.queue[1], pull.revealed]'), [true, false]);
await t(`doReveal(); doReveal()`);
await p.waitForFunction(() => window.__t('pull.revealed'));

// grading fills the progress bar at once, and closing during the pause cancels the advance
const n = await t('pull.session.queue.length');
await t(`openCard(pull.session.queue[0], { push: false }); doReveal()`);
await p.waitForFunction(() => window.__t('pull.revealed'));
await t(`onGrade('review')`);
same('the bar counts the graded card', await t(`pullBar.querySelector('.progress i').style.transform`), `scaleX(${+(1 / n).toFixed(3)})`);
await t('closePull()'); await shut();
await p.waitForTimeout(500);
check('no card opens after closing', !(await sheet()).open);

// scrolled out of sight, the hero rests
await t(`openCard('${id}')`); await ended();
await p.evaluate(() => { document.querySelector('#pullBody').scrollTop = 2000; });
await p.waitForSelector('.scene.away');
same('motes pause out of view', await p.evaluate(() => getComputedStyle(document.querySelector('.motes i')).animationPlayState), 'paused');

// reduced motion: no iris, no slide, nothing waiting on a delay
await p.keyboard.press('Escape'); await shut();
await p.emulateMedia({ reducedMotion: 'reduce' });
await t(`openCard('${id}')`);
same('reduced motion opens at once', await sheet(), { open: true, cls: 'pull' });
same('and the hero does not wait', await p.evaluate(() => getComputedStyle(document.querySelector('.scene-art')).animationName), 'none');

same('no errors', errors, []);
await finish();
