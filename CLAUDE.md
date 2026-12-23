# Universal History & Learning Timeline

`index.html` is the whole app: one offline file, no dependencies, opened directly in a browser. It is **generated**; edit `src/` and rebuild.

- `node build.mjs` writes `index.html` (commit it with the source change); `--check` fails if it is stale.
- `node test/validate.mjs` checks events, links, periods and paths. `node test/smoke.mjs` drives the page in Chromium (Playwright).
- `npm test` runs the build check and every `test/*.mjs`, as CI does. `test/unit.mjs` reaches inside the app through a hook that relies on the script ending with `init();` and `})();`.
- `node tools/pictosheet.mjs out.png key…` draws pictograms on a contact sheet. Look at every new one.

## Source layout
- `src/shell.html`: markup with English text. `src/css/*.css` and `src/js/*.js` are concatenated in filename order. All JS shares one IIFE scope: no imports, and top-level names must be unique.
- `src/data/events/*.json`: event arrays. `src/data/periods.json`, `src/data/paths/*.json`, `src/data/map.json`.

## Rules
- Every string and every event exists in English and Romanian (comma-below ș/ț). Interface strings: `t(key)`; new modules add theirs with `Object.assign(I18N.en, {…})` and `I18N.ro`. Static markup text uses `data-i` / `data-ia`.
- Every event has its own pictogram in `PG` (48-unit grid, baseline about 44, four tones), at least two sources that were actually opened, and connections with a note in both languages.
- Read `PRODUCT.md` for purpose and `DESIGN.md` for the visual system before changing the interface. No network requests, WCAG AA, full keyboard use, a reduced-motion alternative, light and dark themes.
- Do not rename event ids: saved progress and shared links use them.
