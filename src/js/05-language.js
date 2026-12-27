/* ================= language ================= */
// interface strings live in I18N (30-strings.js); everything here only reads LANG at call time
let LANG = 'en';
const LANGS = ['en', 'ro'];
const LOC = () => LANG === 'ro' ? 'ro-RO' : 'en-GB';
// plural forms; Romanian takes "de" from 20 upward (20 de ani, 101 ani, 120 de ani)
const PL = (n, one, few, many = few) => n === 1 ? one : LANG === 'ro' && Number.isInteger(n) && n >= 20 && (n % 100 === 0 || n % 100 >= 20) ? many : few;
const deRo = n => LANG === 'ro' && Number.isInteger(n) && n >= 20 && (n % 100 === 0 || n % 100 >= 20) ? 'de ' : '';
const dec = s => LANG === 'ro' ? String(s).replace('.', ',') : String(s);
const nfmt = n => Math.round(n).toLocaleString(LOC());
function t(k, v = {}) {
  const s = (typeof I18N !== 'undefined' && (I18N[LANG][k] ?? I18N.en[k]));
  if (s == null) return k;
  return typeof s === 'function' ? s(v) : typeof s === 'string' ? s.replace(/\{(\w+)\}/g, (_, n) => v[n] ?? '') : s;
}
const RO = {
  dom: { science: ['Știință și tehnică', 'Știință'], languages: ['Limbi și literatură', 'Limbi'], geography: ['Geografie și climă', 'Geografie'],
    wars: ['Războaie și revolte', 'Războaie'], art: ['Arhitectură și artă', 'Artă'], philosophy: ['Filosofie și religie', 'Idei'] },
  cont: { global: 'Global și cosmic', africa: 'Africa', americas: 'Americile', asia: 'Asia', europe: 'Europa', oceania: 'Oceania' },
  scope: { cosmic: 'Cosmic', planetary: 'Planetar', global: 'Global', continental: 'Continental', regional: 'Regional', national: 'Național', local: 'Local' },
  era: { cosmos: 'Cosmosul', 'early-earth': 'Pământul timpuriu', animals: 'Era animalelor', 'stone-age': 'Epoca de piatră', neolithic: 'Neoliticul',
    antiquity: 'Antichitatea', 'middle-ages': 'Evul Mediu', 'early-modern': 'Modernitatea timpurie', modern: 'Epoca modernă', contemporary: 'Epoca contemporană' },
  region: { GB: 'Regatul Unit', US: 'Statele Unite', CD: 'R.D. Congo', VA: 'Vatican', KR: 'Coreea de Sud', KP: 'Coreea de Nord', CZ: 'Cehia',
    BA: 'Bosnia și Herțegovina', MK: 'Macedonia de Nord', TR: 'Turcia', PS: 'Palestina', AE: 'Emiratele Arabe Unite', PG: 'Papua-Noua Guinee', MM: 'Myanmar' },
};
// a name that follows the interface language
const dual = (obj, prop, en, ro) => Object.defineProperty(obj, prop, { get: () => LANG === 'ro' && ro ? ro : en, enumerable: true, configurable: true });
let regionNames = null;
function roRegion(code) {
  if (RO.region[code]) return RO.region[code];
  try { regionNames ||= new Intl.DisplayNames(['ro'], { type: 'region' }); const n = regionNames.of(code); return n && n !== code ? n : null; } catch { return null; }
}

