// Contact sheet of pictograms, to look at drawings: node tools/pictosheet.mjs out.png key1 key2 …   (reads src/ directly)
import { createRequire } from 'node:module';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..'), src = join(root, 'src');
const [out, ...keys] = process.argv.slice(2);
if (!out || !keys.length) {
  console.error('Usage: node tools/pictosheet.mjs out.png key1 [key2 ...]');
  process.exit(1);
}
const js = readdirSync(join(src, 'js')).filter(f => /pictogram/.test(f)).sort().map(f => readFileSync(join(src, 'js', f), 'utf8')).join('\n');
const css = readdirSync(join(src, 'css')).sort().map(f => readFileSync(join(src, 'css', f), 'utf8')).join('\n');
const b = await chromium.launch();
let missing = [];
try {
  const p = await b.newPage({ viewport: { width: 1200, height: 800 } });
  p.on('pageerror', e => console.error('PAGE ERROR', e.message));
  await p.setContent(`<!doctype html><html data-theme="light"><head><meta charset="utf-8"><style>${css}
body{display:grid!important;grid-template-areas:none!important;grid-template-rows:none!important;grid-auto-rows:max-content!important;grid-template-columns:repeat(6,1fr)!important;gap:18px;padding:18px;overflow:visible!important;height:auto!important;background:var(--surface)!important}figure{margin:0;display:flex;flex-wrap:wrap;gap:12px;align-items:end;font:13px sans-serif;color:var(--science)}figure>.b{width:130px;height:130px}figure>.m{width:40px;height:40px}figcaption{width:100%;color:var(--ink)}</style></head><body></body></html>`);
  await p.addScriptTag({ content: `const DOMAINS=[];const hashIdx=s=>[...s].reduce((a,c)=>a+c.charCodeAt(0),0);const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));${js}
window.__missing = ${JSON.stringify(keys)}.filter(k => !Object.hasOwn(PG, k));
document.body.innerHTML=${JSON.stringify(keys)}.map(k=>'<figure><div class="b">'+picto(k)+'</div><div class="m">'+picto(k)+'</div><figcaption>'+esc(k)+(Object.hasOwn(PG,k)?'':' MISSING')+'</figcaption></figure>').join('');` });
  missing = await p.evaluate(() => window.__missing);
  await p.screenshot({ path: out, fullPage: true });
} finally {
  await b.close();
}
if (missing.length) {
  console.error(`Missing pictogram(s): ${missing.join(', ')}`);
  process.exit(1);
}
