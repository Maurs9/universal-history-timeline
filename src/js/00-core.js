(() => {
'use strict';

/* ================= utilities ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ESC[c]);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const fold = s => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const slug = s => fold(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
const num = v => (v === null || v === undefined || v === '' || typeof v === 'boolean') ? NaN : Number(v);
const arr = v => v == null ? [] : Array.isArray(v) ? v : [v];
const plain = v => v && typeof v === 'object' && !Array.isArray(v) ? v : {};
// a lookup table without Object's own members, so a key like "constructor" from a link or a file finds nothing
const dict = o => Object.assign(Object.create(null), o);
const NOW = new Date().getFullYear();
const DAY = 864e5;
const motionOK = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;
const easeOut = t => t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
const easeInOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const store = {
  get(k, d) { try { const v = localStorage.getItem('uhlt:' + k); return (v ? JSON.parse(v) : d) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('uhlt:' + k, JSON.stringify(v)); return true; } catch { return false; } },
  del(k) { try { localStorage.removeItem('uhlt:' + k); } catch {} }
};

