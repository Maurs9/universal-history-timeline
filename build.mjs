// Assembles src/ into the single self-contained index.html.  Usage: node build.mjs [--check]
// The app itself needs no build: index.html is committed and opens directly in a browser.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = dirname(fileURLToPath(import.meta.url)), src = join(root, 'src');
const read = p => readFileSync(join(src, p), 'utf8');
const dir = (p, ext) => readdirSync(join(src, p)).filter(f => f.endsWith(ext)).sort().map(f => join(p, f));
const json = p => { try { return JSON.parse(read(p)); } catch (e) { throw new Error(`${p}: ${e.message}`); } };
// "<" is escaped so no text can close the surrounding <script>
const inline = v => JSON.stringify(v).replace(/</g, '\\u003c');
const fill = (s, map) => s.replace(/\/\*@(\w+)\*\//g, (m, k) => k in map ? map[k]() : m);

const js = fill(dir('js', '.js').map(read).join('\n'), {
  periods: () => inline(json('data/periods.json')),
  map: () => inline(json('data/map.json')),
  paths: () => inline(dir('data/paths', '.json').map(json)),
});
const html = fill(read('shell.html'), {
  css: () => dir('css', '.css').map(read).join('\n').trimEnd(),
  events: () => inline({ schema: 'uhlt/1', name: 'Core catalog', events: dir('data/events', '.json').flatMap(json) }),
  js: () => js.trimEnd(),
});
const out = join(root, 'index.html');
if (process.argv.includes('--check')) {
  if (readFileSync(out, 'utf8') !== html) { console.error('index.html is out of date: run node build.mjs'); process.exit(1); }
  console.log('index.html is up to date');
} else { writeFileSync(out, html); console.log(`index.html written, ${(Buffer.byteLength(html) / 1024).toFixed(0)} KB`); }
