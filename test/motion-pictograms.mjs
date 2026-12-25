// Pictogram idle motion: nothing plays or shifts at rest, it starts from the drawn pose, and it plays on the tile that is touched.
import { suite } from './lib/app.mjs';
const { open, check, same, finish } = await suite();
const { page, t, errors, settle } = await open();
// pictogram animations outside the always-live places
const playing = () => page.evaluate(() => document.getAnimations().filter(a => a.animationName?.startsWith('pg-') && !a.effect.target.closest('.live')).length);

same('a chart at rest animates no pictogram', await playing(), 0);
const tile = page.locator('.ev:not(.leaving):has(.pg [class*="a-"])').first();
await tile.hover();
check('the hovered tile plays', await playing() > 0);
await page.mouse.move(2, 2);
await settle(); await settle();
same('leaving puts the drawing back', await playing(), 0);
await tile.focus();
await page.keyboard.press('Shift+Tab'); await page.keyboard.press('Tab');
check('keyboard focus plays', await playing() > 0);
await tile.evaluate(el => el.blur());

// every pictogram, in a live box
const all = await t(`(() => {
  const box = document.createElement('div'); box.className = 'live'; document.body.append(box);
  const bad = { noName: [], jump: [], draw: [] };
  for (const k of Object.keys(PG)) {
    box.innerHTML = picto(k);
    const parts = box.querySelectorAll('[class*="a-"]'), anims = box.getAnimations({ subtree: true });
    if (anims.length !== parts.length) bad.noName.push(k);
    for (const a of anims) { a.pause(); a.currentTime = 0; }
    for (const p of parts) {
      const s = getComputedStyle(p), zero = v => v === 'none' || v.split(' ').every(n => parseFloat(n) === 0);
      if (!zero(s.translate) || !zero(s.rotate) || !(s.scale === 'none' || s.scale === '1') || s.opacity !== '1') bad.jump.push(k);
      if (p.classList.contains('a-draw') && p.getAttribute('pathLength') !== '100') bad.draw.push(k);
    }
  }
  box.remove(); return bad;
})()`);
same('every moving part has an animation', all.noName, []);
same('every animation starts from the drawn pose', all.jump, []);
same('drawn lines have pathLength 100', all.draw, []);
same('no page errors', errors, []);

await page.emulateMedia({ reducedMotion: 'reduce' });
await tile.hover();
same('reduced motion: a hovered tile stays still', await playing(), 0);
await finish();
