// Behaviour checks: dates, scheduling, search and filters, links, import and export, damaged input.
// node test/unit.mjs   (needs Playwright with Chromium; run node build.mjs first). The date is fixed at 15 June 2026.
import { readFileSync } from 'node:fs';
import { suite, NOW } from './lib/app.mjs';
const { open, check, same, finish } = await suite();
const DAY = 864e5;

/* ---------- dates, both languages ---------- */
{
  const { t, errors, context } = await open();
  const read = [
    [1789, 1789], ['1789', 1789], ['-500', -500], ['500 BCE', -500], ['500 î.Hr.', -500], ['1200 d.Hr.', 1200], ['AD 1066', 1066], ['1453-05-29', 1453],
    ['c. 1200 î.Hr.', -1200], ['1,000 BCE', -1000], ['44 BC', -44], ['66 Ma', 2026 - 66e6], ['13.8 Ga', 2026 - 13.8e9], ['300 ka', 2026 - 3e5],
    ['13,8 miliarde de ani', 2026 - 13.8e9], ['acum 4,6 miliarde de ani', 2026 - 4.6e9], ['2 milioane de ani', 2026 - 2e6], ['70 000 years ago', null], ['70,000 years ago', 2026 - 7e4],
    [{ year: 1918 }, 1918], [{ ma: 66 }, 2026 - 66e6], [{ ka: 300 }, 2026 - 3e5], [{ bce: 44 }, -44], [{ ago: 12000 }, 2026 - 12000], ['yesterday', null], ['', null],
    ['4.543 Ga', 2026 - 4.543e9], ['1,500 million years ago', 2026 - 1.5e9], ['1.500 milioane de ani', 2026 - 1.5e9], ['1,5 milioane de ani', 2026 - 1.5e6], ['1.500 Ma', 2026 - 1.5e6],
    ['0,125 ka', 1901], ['2,500,000 BCE', -2500000], ['AD 1,066', 1066], ['1.200 d.Hr.', 1200],
  ];
  const got = await t(`${JSON.stringify(read.map(r => r[0]))}.map(v => { const y = parseWhen(v); return Number.isFinite(y) ? y : null; })`);
  same('dates are read', got, read.map(r => r[1]));
  const show = `[fmtYear(-490), fmtYear(900), fmtYear(1789), fmtSpan({ y: 1914, y2: 1918 }), fmtSpan({ y: -500, y2: -400 }), fmtSpan({ y: -50, y2: 14 }),
    fmtSpan({ y: 1850, y2: null, _approx: true }), fmtYear(2026 - 13.8e9), agoWords(13.8e9), agoWords(2e7), agoWords(1e9), humanYears(2.5), dec('1.5')]`;
  same('dates in English', await t(show), ['490 BCE', '900 CE', '1789', '1914–1918', '500–400 BCE', '50 BCE–14 CE', 'c. 1850', '13.8 Ga',
    '13.8 billion years ago', '20 million years ago', '1 billion years ago', '2.5 years', '1.5']);
  const roundTrip = `[-9000, -3000, -753, -44, -1, 1, 33, 999, 1000, 1453, 1918, 2026].filter(y => parseWhen(fmtYear(y)) !== y)`;
  same('English dates read back', await t(roundTrip), []);
  await t(`setLang('ro')`);
  same('dates in Romanian', await t(show), ['490 î.Hr.', '900 d.Hr.', '1789', '1914–1918', '500–400 î.Hr.', '50 î.Hr.–14 d.Hr.', 'c. 1850', '13,8 Ga',
    'acum 13,8 miliarde de ani', 'acum 20 de milioane de ani', 'acum un miliard de ani', '2,5 ani', '1,5']);
  same('Romanian dates read back', await t(roundTrip), []);
  same('Romanian takes "de" from 20 up', await t(`[1, 2, 19, 20, 101, 119, 120, 200].map(n => PL(n, 'an', 'ani', 'de ani'))`), ['an', 'ani', 'ani', 'de ani', 'ani', 'ani', 'de ani', 'de ani']);
  check('dates: no errors', !errors.length, errors.join(' | '));
  await context.close();
}

/* ---------- spaced repetition ---------- */
{
  const now = NOW.getTime();
  const { t, errors, context } = await open({ storage: { progress: JSON.stringify({ 'great-union': { s: 'review', ivl: 10, due: now - DAY, n: 3 } }) } });
  const first = await t(`['difficult', 'review', 'mastered'].map((g, i) => { const id = events[i].id, shown = gradePreview(id, g), p = grade(id, g); return [p.ivl, p.due - Date.now(), shown === p.due]; })`);
  same('first intervals: 1, 3 and 16 days', first.map(x => x[0]), [1, 3, 16]);
  check('due date is the interval from now', first.every(x => x[1] === x[0] * DAY), JSON.stringify(first));
  check('the button shows what will be scheduled', first.every(x => x[2]));
  const old = await t(`grade('great-union', 'review').ivl`);
  check('a record from before FSRS grows from its old interval', old > 10, String(old));
  const [good, hard] = await t(`(() => { const fs = { S: 20, D: 5, last: Date.now() - 20 * DAY }; return [3, 1].map(g => fsrsNext(fs, g, Date.now()).S); })()`);
  check('recall lengthens stability, forgetting shortens it', good > 20 && hard < 20, `${good} / ${hard}`);
  same('history keeps the last twelve ratings', await t(`(() => { const id = events[5].id; for (let i = 0; i < 15; i++) grade(id, 'review'); return [progress[id].h.length, progress[id].n]; })()`), [12, 15]);
  same('status: new, scheduled, due', await t(`[statusOf(events[9]), statusOf(events[1]), statusOf(events[1], Date.now() + 40 * DAY)]`), ['new', 'review', 'due']);
  check('scheduling: no errors', !errors.length, errors.join(' | '));
  await context.close();
}

/* ---------- search and filters ---------- */
{
  const { t, errors, context } = await open();
  const find = q => t(`(state.f.q = ${JSON.stringify(q)}, computeFiltered(), filtered.map(e => e.id))`);
  check('finds by title', (await find('french revolution')).includes('french-revolution'));
  check('Romanian without diacritics', (await find('revolutia franceza')).includes('french-revolution'));
  check('forgives a typo', (await find('reformaton')).includes('reformation') && await t('query.corrected === "reformation"'));
  check('finds by year', (await find('1848')).includes('revolutions-1848'));
  await find('secolul XIX');
  check('finds by century', await t('filtered.length > 10 && filtered.every(e => e.y <= 1900 && (e.y2 ?? e.y) >= 1801)'));
  await find('romania');
  // "romania" is the country and the word, never every word that starts with "roman"
  check('a country name means the country', await t(`events.filter(e => e.places.includes('RO')).every(e => filtered.includes(e)) && filtered.every(e => e.places.includes('RO') || searchWords(e).all.includes(' romania'))`));
  same('nonsense matches nothing', await find('zzzzqqq'), []);
  await find('');
  await t(`(state.f.places = new Set(['RO']), state.f.domains = new Set(['wars']), computeFiltered(), renderRail())`);
  check('filters combine', await t('filtered.length > 3 && filtered.every(e => e.places.includes("RO") && e.domains.includes("wars"))'));
  same('the rail counts each facet as if it alone were unset', await t(`[...document.querySelectorAll('.dom')].map(b => +b.querySelector('.n').textContent)`),
    await t(`DOMAINS.map(d => events.filter(e => e.places.includes('RO') && e.domains.includes(d.key)).length)`));
  await t(`(clearFilters(), computeFiltered())`);
  same('reset shows everything', await t('filtered.length === events.length'), true);
  check('search: no errors', !errors.length, errors.join(' | '));
  await context.close();
}

/* ---------- links ---------- */
{
  const snap = `[state.layout, state.view.mode, Math.round(state.view.u0), Math.round(state.view.u1), [...state.f.domains].sort(), [...state.f.places].sort(),
    [...state.f.scopes], [...state.f.topics], [...state.f.sapiens], state.f.status, state.f.q, state.region, state.mapAll, LANG]`;
  const a = await open();
  await a.t(`(setLang('ro'), state.layout = 'map', state.view = { mode: 'lin', u0: 1700, u1: 1950 }, state.f.domains = new Set(['wars', 'art']), state.f.places = new Set(['RO', 'europe']),
    state.f.scopes = new Set(['national']), state.f.topics = new Set(['states']), state.f.sapiens = new Set(['scientific']), state.f.status = 'new', state.f.q = 'unire', state.region = 'europe', state.mapAll = true)`);
  const want = await a.t(snap), hash = await a.t('stateToHash()');
  const b = await open({ hash });
  same('a link brings back the same view', await b.t(snap), want);
  const log = await open({ hash: '#view=list&t=log_-9.5_-1.25&lang=en' });
  same('log scale and list survive', await log.t('[state.layout, state.view.mode, state.view.u0, state.view.u1]'), ['index', 'log', -9.5, -1.25]);
  for (const h of ['#event=french-revolution', '#card=french-revolution']) {
    const c = await open({ hash: h });
    await c.page.waitForSelector('#pull[open]', { timeout: 3000 }).catch(() => {});
    check(`${h} opens the event`, await c.page.locator('#pullTitle').textContent().catch(() => '') === 'The French Revolution');
    await c.context.close();
  }
  for (const h of ['#event=constructor', '#t=toString_0_1', '#view=constructor&d=__proto__', '#path=constructor', '#%%%&s=toString']) {
    const c = await open({ hash: h });
    check(`bad link ${h} still draws the chart`, await c.page.locator('#cards .ev').count() > 5 && !c.errors.length, c.errors.join(' | '));
    await c.context.close();
  }
  check('links: no errors', !a.errors.length && !b.errors.length && !log.errors.length);
  for (const x of [a, b, log]) await x.context.close();
}

/* ---------- import and export ---------- */
{
  const a = await open(), total = await a.t('events.length');
  same('every built-in event survives export and re-reading', await a.t(`seedEvents.filter(e => JSON.stringify(exportShape(normalizeEvent(exportShape(e)))) !== JSON.stringify(exportShape(e))).map(e => e.id)`), []);
  const file = (name, data) => ({ name, mimeType: 'application/json', buffer: Buffer.from(typeof data === 'string' ? data : JSON.stringify(data)) });
  const mine = [{ id: 'test-event', title: 'A test event', date: '1850', domains: ['science'], places: ['Romania'], i18n: { ro: { title: 'Un eveniment de test' } } },
    { id: 'great-union', title: 'My own title', date: 1918, domains: ['wars'], places: ['RO'] }];
  await a.page.setInputFiles('#file', file('mine.json', { events: mine }));
  await a.page.waitForFunction(() => window.__t('customEvents.length === 2'));
  same('import adds and updates', await a.t(`[events.length, byId.get('great-union').title, byId.get('test-event').places]`), [total + 1, 'My own title', ['RO']]);
  await a.t(`(grade('test-event', 'mastered'), notes['test-event'] = 'a note', store.set('notes', notes))`);
  const [download] = await Promise.all([a.page.waitForEvent('download'), a.t(`doAct('export')`)]);
  const backup = readFileSync(await download.path(), 'utf8'), data = JSON.parse(backup);
  same('the backup holds events and the study record', [data.events.length, data.custom.sort(), Object.keys(data.progress), data.notes['test-event']], [total + 1, ['great-union', 'test-event'], ['test-event'], 'a note']);
  const b = await open();
  const state = `[events.length, customEvents.length, byId.get('great-union').title, byId.get('test-event')?.tx.ro?.title, progress['test-event']?.s, notes['test-event']]`;
  const want = [total + 1, 2, 'My own title', 'Un eveniment de test', 'mastered', 'a note'];
  await b.page.setInputFiles('#file', file('backup.json', backup));
  await b.page.waitForFunction(() => window.__t('customEvents.length === 2'));
  same('a backup restores on another device, built-in events untouched', await b.t(state), want);
  await b.page.setInputFiles('#file', file('backup.json', backup));
  await b.settle(); await b.page.waitForTimeout(100);
  same('loading it twice changes nothing', await b.t(state), want);
  await b.page.reload(); await b.page.waitForFunction(() => window.__t);
  same('and it is still there after a reload', await b.t(state), want);
  check('import: no errors', !a.errors.length && !b.errors.length, [...a.errors, ...b.errors].join(' | '));
  await a.context.close(); await b.context.close();
}

/* ---------- hostile and damaged input ---------- */
{
  const x = '<img src=x onerror="window.pwned=1">', a = await open();
  const bad = [{ id: 'constructor', title: 'Constructor ' + x, short: x, label: x, date: 1900, domains: ['wars'], places: [x, '__proto__'], scope: 'constructor', era: 'constructor', tags: [x], topics: ['toString'],
    art: 'constructor', summary: x, significance: x, clue: x, sources: [{ title: x, publisher: x, url: 'https://example.org/"><img src=x>' }, { url: 'javascript:window.pwned=1' }],
    connections: [{ id: 'great-union', note: x }], count: { symbol: 'constructor', unit: x, note: x, rows: [null, { label: x, n: 3, of: 1e12 }] } },
    { title: { toString: 1 }, date: 1, domains: ['art'] }, null, 'text'];
  await a.page.setInputFiles('#file', { name: x + '.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({ events: bad, progress: { constructor: null } })) });
  await a.page.waitForFunction(() => window.__t('customEvents.length === 1'));
  await a.t(`(document.querySelector('#notice').close(), openCard('constructor'))`); await a.settle();
  const injected = () => a.page.evaluate(() => !!window.pwned || !!document.querySelector('body img, a[href^="javascript"]'));
  check('imported text stays text (sheet)', !await injected());
  await a.t(`(document.querySelector('#pull').close(), state.f.q = 'onerror', setLayout('index'), invalidate('filter'))`); await a.settle(); await a.settle();
  check('imported text stays text (list)', !await injected() && await a.page.locator('.ix-row').count() === 1);
  check('hostile import: no errors', !a.errors.length, a.errors.join(' | '));
  await a.context.close();

  const damaged = { progress: '{"great-union":null,"x":{"s":"nope"},"french-revolution":{"s":"review","due":"5","h":7,"fs":{"S":-1}}}', notes: '[1]', custom: '{"a":1}', activity: '{"a":1}', paths: 'null', hubDay: '5', hubNew: '{',
    prefs: '{"view":{"mode":"toString","u0":"a"},"f":{"status":"zz","places":5,"domains":["constructor"]},"study":"abc","theme":{},"openConts":7,"lens":"constructor"}' };
  const b = await open({ storage: damaged });
  check('damaged storage still draws the chart', await b.page.locator('#cards .ev').count() > 5);
  same('usable records are kept', await b.t('Object.keys(progress)'), ['french-revolution']);
  await b.t('openHub()'); for (const tab of ['practise', 'progress', 'paths', 'today']) await b.t(`hubTab('${tab}')`);
  check('damaged storage: no errors', !b.errors.length, b.errors.join(' | '));
  await b.context.close();

  const c = await open();
  await c.t(`Storage.prototype.setItem = () => { throw new DOMException('full', 'QuotaExceededError'); }`);
  await c.t(`(openCard('great-union'), grade('great-union', 'review'))`); await c.settle();
  check('full storage is reported, not fatal', /could not|storage|save/i.test(await c.page.locator('#toastHost').textContent()) && !c.errors.length, c.errors.join(' | '));
  await c.context.close();
}

/* ---------- study mode, Wikidata, map on a phone ---------- */
{
  const a = await open();
  same('a clue hides inflected title words, not the middle of others', await a.t(`[redact('The Romans fought.', 'Roman wars'), redact('Imperiul Romanilor', 'Lumea: Roman'), redact('Warm lakes', 'The arms')]`),
    ['The … fought.', 'Imperiul …', 'Warm lakes']);
  await a.page.route('https://query.wikidata.org/**', () => {});   // never answers
  await a.t('openWikidata()'); await a.page.click('#wdGo');
  const during = await a.page.textContent('#wdStatus');
  await a.t('wdEl.close()'); await a.settle(); await a.t('openWikidata()');
  check('closing Wikidata mid-search leaves no stale status', !!during && await a.page.textContent('#wdStatus') === '' && await a.page.isEnabled('#wdGo'), during);
  await a.context.close();

  for (const width of [390, 560, 570, 1440]) {
    const b = await open({ viewport: { width, height: 844 }, reducedMotion: 'reduce' });
    await b.t(`(state.mapAll = true, setLayout('map'), invalidate('map'))`); await b.settle(); await b.settle();
    const got = await b.page.evaluate(() => {
      const c = [...document.querySelectorAll('.pin')].map(x => ({ x: parseFloat(x.style.left), y: parseFloat(x.style.top), w: x.offsetWidth }));
      return { n: c.length, over: c.flatMap((p, i) => c.slice(i + 1).filter(q => Math.hypot(p.x - q.x, p.y - q.y) < p.w)).length };
    });
    check(`map pins do not overlap at ${width}px`, got.n > 3 && !got.over, JSON.stringify(got));
    await b.context.close();
  }
}

/* ---------- keyboard ---------- */
{
  const a = await open();
  await a.page.keyboard.press('/'); await a.page.keyboard.type('qqqqzz');
  await a.page.waitForSelector('#suggest .s-eg');
  await a.page.keyboard.press('ArrowDown'); await a.page.keyboard.press('ArrowDown'); await a.page.keyboard.press('Enter');
  same('an example search can be chosen with the keyboard', await a.page.inputValue('#q'), 'Romania');
  await a.context.close();
}

await finish();
