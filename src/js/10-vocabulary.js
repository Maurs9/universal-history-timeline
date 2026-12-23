/* ================= vocabulary ================= */
const DOMAINS = [
  { key: 'science', lcc: 'Q', name: 'Science & Tech', short: 'Science', cv: 'science', icon: '🔬', words: ['science', 'tech', 'technology', 'math', 'medicine', 'astronomy', 'physics', 'biology', 'invention'] },
  { key: 'languages', lcc: 'P', name: 'Languages & Literature', short: 'Language', cv: 'languages', icon: '📜', words: ['language', 'literature', 'writing', 'linguistic', 'poetry', 'book', 'script'] },
  { key: 'geography', lcc: 'G', name: 'Geography & Climate', short: 'Geography', cv: 'geography', icon: '🌍', words: ['geography', 'climate', 'environment', 'geology', 'disaster', 'nature', 'exploration', 'disease'] },
  { key: 'wars', lcc: 'U', name: 'Wars & Revolts', short: 'Wars', cv: 'wars', icon: '⚔️', words: ['war', 'revolt', 'revolution', 'battle', 'military', 'conflict', 'politic', 'treaty', 'empire', 'uprising'] },
  { key: 'art', lcc: 'N', name: 'Architecture & Art', short: 'Art', cv: 'art', icon: '🏛️', words: ['art', 'architecture', 'music', 'painting', 'sculpture', 'monument', 'building'] },
  { key: 'philosophy', lcc: 'B', name: 'Philosophy & Religion', short: 'Ideas', cv: 'philosophy', icon: '🕯️', words: ['philosophy', 'religion', 'law', 'ethic', 'myth', 'belief', 'theology'] },
];
const DOMAIN = dict(Object.fromEntries(DOMAINS.map(d => [d.key, d])));
const DOMAIN_ALIAS = dict();
DOMAINS.forEach(d => [d.key, d.lcc, d.name, d.name.replace('&', 'and')].forEach(a => DOMAIN_ALIAS[fold(a)] = d.key));
DOMAIN_ALIAS.architecture = 'art'; DOMAIN_ALIAS.literature = 'languages'; DOMAIN_ALIAS.climate = 'geography';
DOMAIN_ALIAS.religion = 'philosophy'; DOMAIN_ALIAS.tech = 'science'; DOMAIN_ALIAS.revolts = 'wars';
DOMAINS.forEach(d => { const [ro, roShort] = RO.dom[d.key]; [ro, roShort].forEach(a => DOMAIN_ALIAS[fold(a)] = d.key); dual(d, 'name', d.name, ro); dual(d, 'short', d.short, roShort); });
function domainKey(v) {
  const f = fold(v).trim(); if (DOMAIN_ALIAS[f]) return DOMAIN_ALIAS[f];
  for (const d of DOMAINS) if (d.words.some(w => f.includes(w))) return d.key;
  return null;
}

const CONTINENTS = [
  { key: 'global', name: 'Global & cosmic', icon: '🌐' }, { key: 'africa', name: 'Africa' }, { key: 'americas', name: 'Americas' },
  { key: 'asia', name: 'Asia' }, { key: 'europe', name: 'Europe' }, { key: 'oceania', name: 'Oceania' },
];
CONTINENTS.forEach(c => dual(c, 'name', c.name, RO.cont[c.key]));
const CONT = dict(Object.fromEntries(CONTINENTS.map(c => [c.key, c])));
const CONT_ALIAS = dict({ world: 'global', earth: 'global', cosmic: 'global', universe: 'global', worldwide: 'global', 'north america': 'americas',
  'south america': 'americas', america: 'americas', 'latin america': 'americas', caribbean: 'americas', 'middle east': 'asia', 'near east': 'asia',
  australasia: 'oceania', pacific: 'oceania', mediterranean: 'europe' });
const CC = { af: 'africa', am: 'americas', as: 'asia', eu: 'europe', oc: 'oceania' };
const COUNTRY_SRC = 'RO Romania eu|MD Moldova eu|FR France eu|DE Germany eu|GB United Kingdom eu|IT Italy eu|ES Spain eu|PT Portugal eu|GR Greece eu|' +
  'NL Netherlands eu|BE Belgium eu|CH Switzerland eu|AT Austria eu|PL Poland eu|CZ Czechia eu|SK Slovakia eu|HU Hungary eu|BG Bulgaria eu|RS Serbia eu|' +
  'HR Croatia eu|SI Slovenia eu|BA Bosnia and Herzegovina eu|AL Albania eu|MK North Macedonia eu|ME Montenegro eu|UA Ukraine eu|BY Belarus eu|' +
  'LT Lithuania eu|LV Latvia eu|EE Estonia eu|FI Finland eu|SE Sweden eu|NO Norway eu|DK Denmark eu|IS Iceland eu|IE Ireland eu|VA Vatican City eu|' +
  'RU Russia eu,as|TR Türkiye as,eu|GE Georgia as|AM Armenia as|AZ Azerbaijan as|CY Cyprus eu|IL Israel as|PS Palestine as|LB Lebanon as|SY Syria as|' +
  'JO Jordan as|IQ Iraq as|IR Iran as|SA Saudi Arabia as|YE Yemen as|BH Bahrain as|OM Oman as|AE United Arab Emirates as|AF Afghanistan as|PK Pakistan as|IN India as|' +
  'NP Nepal as|BD Bangladesh as|LK Sri Lanka as|CN China as|MN Mongolia as|KZ Kazakhstan as|UZ Uzbekistan as|JP Japan as|KR South Korea as|KP North Korea as|' +
  'TW Taiwan as|VN Vietnam as|KH Cambodia as|TH Thailand as|MM Myanmar as|LA Laos as|MY Malaysia as|SG Singapore as|ID Indonesia as|PH Philippines as|' +
  'EG Egypt af|LY Libya af|TN Tunisia af|DZ Algeria af|MA Morocco af|SD Sudan af|ET Ethiopia af|KE Kenya af|TZ Tanzania af|UG Uganda af|NG Nigeria af|' +
  'GH Ghana af|ML Mali af|SN Senegal af|GN Guinea af|NE Niger af|ER Eritrea af|TD Chad af|AO Angola af|CD DR Congo af|RW Rwanda af|ZA South Africa af|ZW Zimbabwe af|MG Madagascar af|' +
  'US United States am|CA Canada am|GL Greenland am|MX Mexico am|GT Guatemala am|CU Cuba am|HT Haiti am|BS Bahamas am|CO Colombia am|VE Venezuela am|PE Peru am|' +
  'BR Brazil am|BO Bolivia am|CL Chile am|AR Argentina am|EC Ecuador am|PA Panama am|PR Puerto Rico am|AU Australia oc|NZ New Zealand oc|PG Papua New Guinea oc|FJ Fiji oc|TO Tonga oc|WS Samoa oc|VU Vanuatu oc|SB Solomon Islands oc';
const COUNTRIES = dict(), NAME_TO_CODE = dict();
const mkCountry = (code, name, cont) => { const c = { code, cont }; Object.defineProperty(c, 'name', { get: () => (LANG === 'ro' && /^[A-Z]{2}$/.test(code) && roRegion(code)) || name, enumerable: true }); return c; };
COUNTRY_SRC.split('|').forEach(row => {
  const parts = row.split(' '); const code = parts.shift(); const cont = parts.pop();
  COUNTRIES[code] = mkCountry(code, parts.join(' '), cont.split(',').map(c => CC[c]));
  NAME_TO_CODE[fold(parts.join(' '))] = code;
});
Object.assign(NAME_TO_CODE, { turkey: 'TR', england: 'GB', britain: 'GB', 'great britain': 'GB', uk: 'GB', scotland: 'GB', wales: 'GB', usa: 'US',
  'united states of america': 'US', america: 'US', holland: 'NL', persia: 'IR', burma: 'MM', 'czech republic': 'CZ', korea: 'KR', vatican: 'VA',
  'ivory coast': 'CI', russia: 'RU', 'soviet union': 'RU', ussr: 'RU', prussia: 'DE', byzantium: 'TR', mesopotamia: 'IQ', anatolia: 'TR' });
const flag = code => /^[A-Z]{2}$/.test(code) ? String.fromCodePoint(...[...code].map(c => 0x1F1E6 + c.charCodeAt(0) - 65)) : '';
function placeKey(v) {
  const raw = String(v ?? '').trim(); if (!raw) return null;
  const f = fold(raw);
  if (CONT[f]) return f;
  if (CONT_ALIAS[f]) return CONT_ALIAS[f];
  if (/^[a-z]{2}$/i.test(raw)) { const c = raw.toUpperCase(); if (!COUNTRIES[c]) COUNTRIES[c] = mkCountry(c, c, []); return c; }
  if (NAME_TO_CODE[f]) return NAME_TO_CODE[f];
  const k = 'x-' + slug(raw);
  if (!COUNTRIES[k]) COUNTRIES[k] = mkCountry(k, raw, []);
  return k;
}
const placeName = p => CONT[p] ? CONT[p].name : COUNTRIES[p]?.name || p;
const placeIcon = p => CONT[p] ? (CONT[p].icon || '') : flag(p);

const SCOPES = [['cosmic', 'Cosmic'], ['planetary', 'Planetary'], ['global', 'Global'], ['continental', 'Continental'], ['regional', 'Regional'],
  ['national', 'National'], ['local', 'Local']].map(([key, name]) => ({ key, name }));
SCOPES.forEach(s => dual(s, 'name', s.name, RO.scope[s.key]));
const SCOPE = dict(Object.fromEntries(SCOPES.map(s => [s.key, s])));

/* topics: subject categories that cut across the six domain rows */
const TOPIC_GROUPS = [
  { key: 'science', en: 'Science', ro: 'Știință', topics: [
    ['biology', 'Biology', 'Biologie', 'sprout'], ['chemistry', 'Chemistry', 'Chimie', 'flask'], ['physics', 'Physics', 'Fizică', 'atom'],
    ['astronomy', 'Astronomy & cosmos', 'Astronomie și cosmos', 'telescope'], ['medicine', 'Medicine & health', 'Medicină și sănătate', 'petri'],
    ['mathematics', 'Mathematics', 'Matematică', 'compass-geometry'], ['earth', 'Earth & climate', 'Pământ și climă', 'globe'],
    ['evolution', 'Human evolution', 'Evoluția omului', 'walker']] },
  { key: 'tech', en: 'Discoveries & technology', ro: 'Descoperiri și tehnologie', topics: [
    ['discovery', 'Scientific discoveries', 'Descoperiri științifice', 'heliocentric'], ['technology', 'Inventions & technology', 'Invenții și tehnologie', 'flywheel'],
    ['computing', 'Computing & AI', 'Informatică și IA', 'web'], ['space', 'Spaceflight', 'Zboruri spațiale', 'sputnik']] },
  { key: 'society', en: 'Society', ro: 'Societate', topics: [
    ['economy', 'Money & trade', 'Bani și comerț', 'gold'], ['states', 'Empires & states', 'Imperii și state', 'crown'],
    ['religion', 'Religion & belief', 'Religie și credințe', 'lotus'], ['exploration', 'Exploration & migration', 'Explorare și migrație', 'caravel'],
    ['farming', 'Food & farming', 'Agricultură și hrană', 'wheat'], ['writing', 'Writing & knowledge', 'Scris și cunoaștere', 'book'],
    ['rights', 'Rights & revolutions', 'Drepturi și revoluții', 'raised-fist'], ['culture', 'Arts & culture', 'Artă și cultură', 'palette']] },
];
const TOPICS = TOPIC_GROUPS.flatMap(g => g.topics.map(([key, en, ro, art]) => { const o = { key, group: g.key, art }; dual(o, 'name', en, ro); return o; }));
TOPIC_GROUPS.forEach(g => dual(g, 'name', g.en, g.ro));
const TOPIC = dict(Object.fromEntries(TOPICS.map(x => [x.key, x])));
// imports without "topics" get a best guess from their words and domains
const TOPIC_GUESS = [[/\b(cell|gene|genom|dna|species|evolution|life|plant|animal|bacteri|microb)/, 'biology'], [/\b(chemi|element|molecul|reaction|oxygen|acid)/, 'chemistry'],
  [/\b(physic|atom|quantum|relativ|electr|magnet|nuclear|energy)/, 'physics'], [/\b(star|planet|galax|cosmic|universe|telescope|comet|moon)/, 'astronomy'],
  [/\b(disease|vaccin|medic|epidemic|plague|pandemic|surgery|hospital|health)/, 'medicine'], [/\b(math|geometr|algebra|number|zero)/, 'mathematics'],
  [/\b(climate|volcan|earthquake|glacier|ice age|extinct|geolog|ocean)/, 'earth'], [/\b(hominin|homo |neanderthal|stone tool|prehistor)/, 'evolution'],
  [/\b(discover|theory|law of)/, 'discovery'], [/\b(invent|machine|engine|railway|canal|bridge|printing)/, 'technology'], [/\b(computer|internet|software|digital|algorithm|ai\b)/, 'computing'],
  [/\b(rocket|satellite|spaceflight|astronaut|orbit)/, 'space'], [/\b(money|coin|trade|bank|market|merchant|company)/, 'economy'], [/\b(empire|kingdom|dynasty|state|war|battle|conquest)/, 'states'],
  [/\b(relig|church|temple|god|faith|mosque|monaster|christian|islam|buddh)/, 'religion'], [/\b(voyage|explor|migrat|settle)/, 'exploration'], [/\b(farm|agricult|harvest|crop|famine|domestic)/, 'farming'],
  [/\b(writing|script|alphabet|book|poem|novel|literature|librar|school|universit)/, 'writing'], [/\b(revolution|revolt|rights|independence|democra|suffrage|constitution)/, 'rights']];
function guessTopics(text, domains) {
  const s = fold(text), out = TOPIC_GUESS.filter(([re]) => re.test(s)).map(([, k]) => k);
  if (!out.length) out.push({ science: 'discovery', languages: 'writing', geography: 'earth', wars: 'states', art: 'culture', philosophy: 'religion' }[domains[0]]);
  return [...new Set(out)].slice(0, 3);
}

/* the "Sapiens" lens: the periods Yuval Noah Harari's book is built around, assigned by date (human-evolution events before 70,000 years ago go with "Human species") */
const SAPIENS = [
  ['prologue', 'Before humans', 'Înainte de oameni', 'Physics, chemistry and biology set the stage', 'Fizica, chimia și biologia pregătesc scena'],
  ['species', 'Human species', 'Speciile umane', 'From c. 2.5 million years ago: an animal of no significance', 'De acum c. 2,5 milioane de ani: un animal fără importanță'],
  ['cognitive', 'Cognitive Revolution', 'Revoluția cognitivă', 'From c. 70,000 years ago: language, fiction, cooperation', 'De acum c. 70.000 de ani: limbaj, ficțiune, cooperare'],
  ['agricultural', 'Agricultural Revolution', 'Revoluția agricolă', 'From c. 12,000 years ago: farming, villages, writing', 'De acum c. 12.000 de ani: agricultură, sate, scriere'],
  ['unification', 'Unification of humankind', 'Unificarea omenirii', 'From c. 3000 BCE: money, empires, religions', 'De la c. 3000 î.Hr.: bani, imperii, religii'],
  ['scientific', 'Scientific Revolution', 'Revoluția științifică', 'From c. 1500: science, empire and capital', 'De la c. 1500: știință, imperiu și capital'],
].map(([key, en, ro, sen, sro]) => { const o = { key }; dual(o, 'name', en, ro); dual(o, 'sub', sen, sro); return o; });
const SAP = Object.fromEntries(SAPIENS.map(s => [s.key, s]));
/* the "Nexus" lens: eras of human information networks, after Harari's Nexus (2024) and Homo Deus (2016); our own date mapping */
const NEXUS = [
  ['before', 'Before human networks', 'Înainte de rețelele umane', 'Before c. 70,000 years ago', 'Înainte de acum c. 70.000 de ani'],
  ['stories', 'Stories', 'Povești', 'Shared myths connect strangers', 'Miturile comune leagă străinii'],
  ['documents', 'Documents and holy books', 'Documente și cărți sfinte', 'From c. 3200 BCE: writing, archives, scripture', 'De la c. 3200 î.Hr.: scriere, arhive, scripturi'],
  ['print', 'Print', 'Tipar', 'From c. 1450: printing, science, revolutions', 'De la c. 1450: tipar, știință, revoluții'],
  ['mass', 'Mass media', 'Mass-media', 'From c. 1840: telegraph, radio, mass politics', 'De la c. 1840: telegraf, radio, politica de masă'],
  ['inorganic', 'The inorganic network', 'Rețeaua anorganică', 'From 1945: computers, internet, AI', 'Din 1945: calculatoare, internet, IA'],
].map(([key, en, ro, sen, sro]) => { const o = { key }; dual(o, 'name', en, ro); dual(o, 'sub', sen, sro); return o; });
const NEX = Object.fromEntries(NEXUS.map(s => [s.key, s]));
function nexusOf(e) {
  const y = e.y;
  if (y < NOW - 70000) return 'before';
  if (y < -3200) return 'stories';
  if (y < 1450) return 'documents';
  if (y < 1837) return 'print';
  if (y < 1945) return 'mass';
  return 'inorganic';
}
/* the "Big History" lens: David Christian's eight thresholds of increasing complexity, assigned by date */
const BIGH = [
  ['bang', 'The Big Bang', 'Big Bangul', '13.8 billion years ago: space, time, energy', 'Acum 13,8 miliarde de ani: spațiu, timp, energie'],
  ['stars', 'Stars and galaxies', 'Stele și galaxii', 'Gravity gathers gas into the first stars', 'Gravitația adună gazul în primele stele'],
  ['elements', 'New chemical elements', 'Elemente chimice noi', 'Dying stars forge heavier atoms', 'Stelele care mor făuresc atomi mai grei'],
  ['earth', 'The Sun and Earth', 'Soarele și Pământul', 'From 4.6 billion years ago: a planet forms', 'De acum 4,6 miliarde de ani: se formează o planetă'],
  ['life', 'Life', 'Viața', 'From c. 3.8 billion years ago: cells, evolution', 'De acum c. 3,8 miliarde de ani: celule, evoluție'],
  ['humans', 'Humans and collective learning', 'Oamenii și învățarea colectivă', 'From c. 300,000 years ago: we share what we learn', 'De acum c. 300.000 de ani: împărtășim ce învățăm'],
  ['farming', 'Agriculture', 'Agricultura', 'From c. 10,000 BCE: farms, cities, states', 'De la c. 10.000 î.Hr.: ferme, orașe, state'],
  ['modern', 'The modern revolution', 'Revoluția modernă', 'From c. 1750: fossil fuels, industry, a global world', 'De la c. 1750: combustibili fosili, industrie, o lume globală'],
].map(([key, en, ro, sen, sro]) => { const o = { key }; dual(o, 'name', en, ro); dual(o, 'sub', sen, sro); return o; });
function bigOf(e) {
  const y = e.y;
  if (y < -13.7e9) return 'bang';
  if (y < -13.58e9) return 'stars';
  if (y < -4.6e9) return 'elements';
  if (y < -3.9e9) return 'earth';
  if (y < NOW - 300000) return 'life';
  if (y < -10000) return 'humans';
  if (y < 1750) return 'farming';
  return 'modern';
}
/* the "Silk Roads" lens: only member events (seed data or imports with "lenses": ["silk"]), grouped by our own date mapping inspired by Peter Frankopan's The Silk Roads */
const SILKR = [
  ['silk', 'Roads of silk and faith', 'Drumurile mătăsii și ale credinței', 'To 600 CE: caravans, Buddhism, Christianity', 'Până la 600 d.Hr.: caravane, budism, creștinism'],
  ['revolution', 'Roads of revolution', 'Drumurile revoluției', '600–1200: Islam, Baghdad, paper', '600–1200: islamul, Bagdadul, hârtia'],
  ['mongol', 'Roads of heaven and hell', 'Drumurile raiului și ale iadului', '1200–1400: the Mongols and the plague', '1200–1400: mongolii și ciuma'],
  ['sea', 'Roads of gold and silver', 'Drumurile aurului și argintului', '1400–1750: oceans bypass the caravans', '1400–1750: oceanele ocolesc caravanele'],
  ['empire', 'Roads of empire', 'Drumurile imperiului', '1750–1900: European empires in Asia', '1750–1900: imperiile europene în Asia'],
  ['oil', 'Roads of black gold and war', 'Drumurile aurului negru și ale războiului', '1900–1991: oil, world wars, Cold War', '1900–1991: petrol, războaie mondiale, Războiul Rece'],
  ['new', 'New Silk Roads', 'Noile drumuri ale mătăsii', 'Since 1991: the heart of the world again', 'Din 1991: din nou inima lumii'],
].map(([key, en, ro, sen, sro]) => { const o = { key }; dual(o, 'name', en, ro); dual(o, 'sub', sen, sro); return o; });
function silkOf(e) {
  if (!(e.lenses || []).includes('silk')) return null;
  const y = e.y;
  if (y < 600) return 'silk';
  if (y < 1200) return 'revolution';
  if (y < 1400) return 'mongol';
  if (y < 1750) return 'sea';
  if (y < 1900) return 'empire';
  if (y < 1991) return 'oil';
  return 'new';
}
const mkLens = (key, list, prop, hash, of, tab, sub, tag) => ({ key, list, map: dict(Object.fromEntries(list.map(s => [s.key, s]))), prop, f: key, hash, of, tab, sub, tag, base: key === 'big' || key === 'silk' ? 1 : 0 });
const LENSES = dict({
  sapiens: mkLens('sapiens', SAPIENS, '_sap', 'sap', e => sapiensOf(e), 'lensSapiens', 'fSapiensSub', 'sapLens'),
  nexus: mkLens('nexus', NEXUS, '_nex', 'nex', e => nexusOf(e), 'lensNexus', 'fNexusSub', 'nexLens'),
  big: mkLens('big', BIGH, '_big', 'big', e => bigOf(e), 'lensBig', 'fBigSub', 'bigLens'),
  silk: mkLens('silk', SILKR, '_silk', 'silk', e => silkOf(e), 'lensSilk', 'fSilkSub', 'silkLens'),
});
const LENS_KEYS = Object.keys(LENSES);
function sapiensOf(e) {
  const y = e.y;
  if (y < NOW - 70000) return e.topics.includes('evolution') || y >= NOW - 2.6e6 ? 'species' : 'prologue';
  if (y < -10000) return 'cognitive';
  if (y < -3000) return 'agricultural';
  if (y < 1500) return 'unification';
  return 'scientific';
}

const ERAS = [
  { key: 'cosmos', name: 'Cosmos', a: -13.8e9, b: -4.6e9 },
  { key: 'early-earth', name: 'Early Earth', a: -4.6e9, b: -538.8e6 },
  { key: 'animals', name: 'Age of Animals', a: -538.8e6, b: -2.6e6 },
  { key: 'stone-age', name: 'Stone Age', a: -2.6e6, b: -10000 },
  { key: 'neolithic', name: 'Neolithic', a: -10000, b: -3300 },
  { key: 'antiquity', name: 'Antiquity', a: -3300, b: 500 },
  { key: 'middle-ages', name: 'Middle Ages', a: 500, b: 1500 },
  { key: 'early-modern', name: 'Early Modern', a: 1500, b: 1800 },
  { key: 'modern', name: 'Modern', a: 1800, b: 1945 },
  { key: 'contemporary', name: 'Contemporary', a: 1945, b: NOW + 1 },
];
ERAS.forEach(e => dual(e, 'name', e.name, RO.era[e.key]));
const ERA = dict(Object.fromEntries(ERAS.map(e => [e.key, e])));
const eraOf = y => (ERAS.find(e => y >= e.a && y < e.b) || (y < ERAS[0].a ? ERAS[0] : ERAS[ERAS.length - 1])).key;

