// Contact sheet of pictograms, to look at drawings: node tools/pictosheet.mjs out.png key1 key2 …   (run node build.mjs first)
import { createRequire } from 'node:module';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..'), src = join(root, 'src');
const [out, ...keys] = process.argv.slice(2);
const js = readdirSync(join(src, 'js')).filter(f => /pictogram/.test(f)).sort().map(f => readFileSync(join(src, 'js', f), 'utf8')).join('\n');
const css = readdirSync(join(src, 'css')).sort().map(f => readFileSync(join(src, 'css', f), 'utf8')).join('\n');
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 800 } });
p.on('pageerror', e => console.error('PAGE ERROR', e.message));
await p.setContent(`<html data-theme="light"><style>${css}
body{display:grid!important;grid-template-areas:none!important;grid-template-rows:none!important;grid-auto-rows:max-content!important;grid-template-columns:repeat(6,1fr)!important;gap:18px;padding:18px;overflow:visible!important;height:auto!important;background:var(--surface)!important}figure{margin:0;display:flex;flex-wrap:wrap;gap:12px;align-items:end;font:13px sans-serif;color:var(--science)}figure>.b{width:130px;height:130px}figure>.m{width:40px;height:40px}figcaption{width:100%;color:var(--ink)}</style><body></body></html>`);
await p.addScriptTag({ content: `const DOMAINS=[];const hashIdx=s=>[...s].reduce((a,c)=>a+c.charCodeAt(0),0);${js}
document.body.innerHTML=${JSON.stringify(keys)}.map(k=>'<figure><div class="b">'+picto(k)+'</div><div class="m">'+picto(k)+'</div><figcaption>'+k+(PG[k]?'':' MISSING')+'</figcaption></figure>').join('')` });
await p.screenshot({ path: out, fullPage: true }); await b.close();
