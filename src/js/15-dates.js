/* ================= dates ================= */
const sig = n => dec(n >= 100 ? String(Math.round(n)) : String(+n.toPrecision(3)));
const BCE = () => LANG === 'ro' ? 'î.Hr.' : 'BCE', CE = () => LANG === 'ro' ? 'd.Hr.' : 'CE';
function fmtAgo(ago) {
  if (ago >= 1e9 || Math.round(ago / 1e6) >= 1000) return sig(Math.max(ago, 1e9) / 1e9) + ' Ga';
  if (ago >= 1e6 || Math.round(ago / 1e3) >= 1000) return sig(Math.max(ago, 1e6) / 1e6) + ' Ma';
  if (ago >= 1e3 || Math.round(ago) >= 1000) return sig(Math.max(ago, 1e3) / 1e3) + ' ka';
  return LANG === 'ro' ? `acum ${Math.round(ago)} ani` : Math.round(ago) + ' yrs ago';
}
// "13.8 billion years" / "13,8 miliarde de ani"
function agoAmount(ago) {
  if (LANG === 'ro') {
    if (ago >= 1e9) { const r = sig(ago / 1e9), rv = +r.replace(',', '.'); return rv === 1 ? 'un miliard de ani' : `${r} ${deRo(rv)}miliarde de ani`; }
    if (ago >= 1e6) { const r = sig(ago / 1e6), rv = +r.replace(',', '.'); return rv === 1 ? 'un milion de ani' : `${r} ${deRo(rv)}milioane de ani`; }
    return `${nfmt(ago)} ${deRo(Math.round(ago))}ani`;
  }
  if (ago >= 1e9) return sig(ago / 1e9) + ' billion years';
  if (ago >= 1e6) return sig(ago / 1e6) + ' million years';
  return nfmt(ago) + ' years';
}
const agoWords = ago => LANG === 'ro' ? 'acum ' + agoAmount(ago) : agoAmount(ago) + ' ago';
const isHE = () => typeof state !== 'undefined' && state.cal === 'he';
const HE_SUF = () => LANG === 'ro' ? 'EH' : 'HE';
const fmtHE = y => nfmt(Math.max(0, Math.round(y) + 10000)) + ' ' + HE_SUF();
function fmtCalStd(y) { y = Math.round(y); if (y <= 0) return (y === 0 ? 1 : -y) + ' ' + BCE(); return y < 1000 ? y + ' ' + CE() : String(y); }
function fmtCal(y) { y = Math.round(y); return isHE() && y >= -10000 ? fmtHE(y) : fmtCalStd(y); }
const fmtYear = y => y < -10000 ? fmtAgo(NOW - y) : fmtCal(y);
function fmtSpan(e) {
  // deep-time dates are estimates, so they always carry "c."
  if (e.y < -10000) {
    if (e.y2 == null) return 'c. ' + fmtYear(e.y);
    // keep both ends of a deep-time span in the same unit: "c. 13–11 ka", not "13 ka–8974 BCE"
    const a = fmtAgo(NOW - e.y).split(' '), b = fmtAgo(Math.max(NOW - e.y2, 1)).split(' ');
    return a[1] === b[1] ? `c. ${a[0]}–${b[0]} ${a[1]}` : `c. ${a.join(' ')}–${b.join(' ')}`;
  }
  if (e._approx) return 'c. ' + fmtSpanExact(e);
  return fmtSpanExact(e);
}
function fmtSpanStd(e) {
  if (e.y < -10000) return fmtSpan(e);
  const s = e.y2 == null ? fmtCalStd(e.y) : (() => {
    const a = Math.round(e.y), b = Math.round(e.y2);
    if (a <= 0 && b <= 0) { const ya = a || -1, yb = b || -1; return ya === yb ? fmtCalStd(ya) : `${-ya}–${-yb} ${BCE()}`; }
    if (a > 0 && b > 0) return b < 1000 ? `${a}–${b} ${CE()}` : `${a}–${b}`;
    return fmtCalStd(a) + '–' + fmtCalStd(b);
  })();
  return e._approx ? 'c. ' + s : s;
}
function fmtSpanExact(e) {
  if (e.y2 == null) return fmtYear(e.y);
  const a = Math.round(e.y), b = Math.round(e.y2);
  if (isHE() && a >= -10000 && b >= -10000) return `${nfmt(a + 10000)}–${nfmt(b + 10000)} ${HE_SUF()}`;
  if (a <= 0 && b <= 0) { const ya = a || -1, yb = b || -1; return ya === yb ? fmtCalStd(ya) : `${-ya}–${-yb} ${BCE()}`; }
  if (a > 0 && b > 0) return b < 1000 ? `${a}–${b} ${CE()}` : `${a}–${b}`;
  return fmtCal(a) + '–' + fmtCal(b);
}
// the chart's caption: the authored short form, else the title up to its first colon, trimmed to a few words
function caption(e) {
  if (e.short) return e.short;
  const c = e.title.split(/[:;(]/)[0].trim();
  return c.length <= 22 ? c : c.split(/\s+/).reduce((s, w) => (s + ' ' + w).trim().length <= 20 ? (s + ' ' + w).trim() : s, '') || c.slice(0, 20);
}
const placeLabel = (pl, e) => pl !== 'global' ? placeName(pl) : t(e.scope === 'cosmic' ? 'plCosmic' : e.scope === 'planetary' ? 'plPlanet' : 'plWorld');
const stdLongDate = e => e.label || (e.y < -10000 ? (LANG === 'ro' ? 'acum c. ' + agoAmount(NOW - e.y) : 'c. ' + agoWords(NOW - e.y)) : fmtSpanStd(e));
const longDate = e => isHE() && e.y >= -10000 ? fmtSpan(e) : stdLongDate(e);
function humanYears(v) {
  const ro = LANG === 'ro';
  if (v >= 1e9) return sig(v / 1e9) + (ro ? ' mld. ani' : ' billion years');
  if (v >= 1e6) return sig(v / 1e6) + (ro ? ' mil. ani' : ' million years');
  if (v >= 1e4) return sig(v / 1e3) + (ro ? ' mii de ani' : ' thousand years');
  if (v >= 1.5) return sig(v) + (ro ? ' ani' : ' years');
  if (v >= 1 / 12) return sig(v * 12) + (ro ? ' luni' : ' months');
  return Math.max(1, Math.round(v * 365)) + (ro ? ' zile' : ' days');
}
// thousands: the separator that groups digits when a scale word follows (',' in English, '.' in Romanian, '' for billions, where 4.543 is a decimal)
function normDateNum(n, scaled, thousands) {
  const hasC = n.includes(','), hasD = n.includes('.');
  if (hasC && hasD) {
    const decSep = n.lastIndexOf(',') > n.lastIndexOf('.') ? ',' : '.';
    const thSep = decSep === ',' ? /\./g : /,/g;
    return n.replace(thSep, '').replace(decSep, '.');
  }
  if (hasC) {
    if ((n.match(/,/g) || []).length > 1) return n.replace(/,/g, '');
    if ((!scaled || thousands === ',') && /^[1-9]\d{0,2},\d{3}$/.test(n)) return n.replace(',', '');
    return n.replace(',', '.');
  }
  if (hasD) {
    if ((n.match(/\./g) || []).length > 1) return n.replace(/\./g, '');
    if ((!scaled || thousands === '.') && /^[1-9]\d{0,2}\.\d{3}$/.test(n)) return n.replace('.', '');
  }
  return n;
}
function parseWhen(v) {
  if (v === null || v === undefined || v === '') return NaN;
  if (typeof v === 'number') return v;
  if (typeof v === 'string') {
    let s = fold(v.trim()).replace(/^(c\.|ca\.|circa|cca\.?|c)\s*/, '');
    const roScale = /\d\s*(milioane|milion|mil\.?|mii)\b/.test(s);
    s = s.replace(/^acum\s+/, '').replace(/\s+(in urma|ago)$/, ' ago')
      .replace(/\s*(miliarde|miliard|mld\.?)(\s+de)?(\s+ani)?$/, ' ga').replace(/\s*(milioane|milion|mil\.?)(\s+de)?(\s+ani)?$/, ' ma')
      .replace(/\s*mii(\s+de)?(\s+ani)?$/, ' ka').replace(/\s+(de\s+)?ani$/, ' years ago')
      .replace(/\s*(i\.?\s?hr\.?|i\.?\s?e\.?\s?n\.?)$/, ' bce').replace(/\s*(d\.?\s?hr\.?|e\.?\s?n\.?)$/, ' ce').replace(/\s*(he|eh)$/, ' he');
    const scaled = /\s*(ga|gya|bya|ma|mya|ka|kya|billion|million|thousand)\b/.test(s);
    const thousands = /\s*(ga|gya|bya|billion)\b/.test(s) ? '' : roScale ? '.' : ',';
    s = s.replace(/^((?:ad|ce)\s*|-)?(\d[\d.,]*)/, (_, pre = '', numStr) => pre + normDateNum(numStr, scaled, thousands));
    let m;
    if ((m = s.match(/^(-?\d+(?:\.\d+)?)\s*(ga|gya|bya|billion years ago|billion years|billion)$/))) return NOW - m[1] * 1e9;
    if ((m = s.match(/^(-?\d+(?:\.\d+)?)\s*(ma|mya|million years ago|million years|million)$/))) return NOW - m[1] * 1e6;
    if ((m = s.match(/^(-?\d+(?:\.\d+)?)\s*(ka|kya|thousand years ago|thousand years|thousand)$/))) return NOW - m[1] * 1e3;
    if ((m = s.match(/^(\d+(?:\.\d+)?)\s*(years ago|yrs ago|ya|bp)$/))) return NOW - m[1];
    if ((m = s.match(/^(\d+(?:\.\d+)?)\s*he$/))) return +m[1] - 10000;
    if ((m = s.match(/^(\d+(?:\.\d+)?)\s*(bce|bc|b\.c\.|b\.c\.e\.)$/))) return -m[1];
    if ((m = s.match(/^(\d+)\s*(ce|ad|a\.d\.)$/) || s.match(/^(?:ad|ce)\s*(\d+)$/))) return +m[1];
    if ((m = s.match(/^(-?\d+)(?:-\d\d?(?:-\d\d?)?)?$/))) return +m[1];
    return NaN;
  }
  if (typeof v === 'object') {
    if (!isNaN(num(v.year))) return num(v.year);
    if (!isNaN(num(v.ga))) return NOW - num(v.ga) * 1e9;
    if (!isNaN(num(v.ma))) return NOW - num(v.ma) * 1e6;
    if (!isNaN(num(v.ka))) return NOW - num(v.ka) * 1e3;
    if (!isNaN(num(v.ago))) return NOW - num(v.ago);
    if (!isNaN(num(v.bce))) return -num(v.bce);
    if (!isNaN(num(v.ce))) return num(v.ce);
  }
  return NaN;
}

