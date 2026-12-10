import { KEY, DEF, emptyState } from './defaults.js';

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const arr = (v) => (Array.isArray(v) ? v : []);

/** Validate + migrate any stored/imported backup. Never throws; returns a safe state. */
export function normalize(p) {
  const S = emptyState();
  if (!isObj(p)) return S;
  const ps = isObj(p.set) ? p.set : {};
  S.set = { ...DEF, ...ps };
  if (ps.themeV !== 3) { S.set.theme = 'light'; S.set.themeV = 3; }
  if (ps.duaV !== 2) { S.set.duaMode = 'off'; S.set.duaV = 2; }
  if (ps.lvQV !== 2) { S.set.lvQuota = 22; S.set.lvQV = 2; }
  if (ps.stdV !== 2) S.set.std = 8.5;
  if (ps.nmzV !== 2) { S.set.namazCity = 'dhaka'; S.set.namazAsr = 'shafi'; S.set.nmzV = 2; }
  if (ps.bgV !== 2) { S.set.idBlood = 'AB+'; S.set.bgV = 2; }
  S.rec = isObj(p.rec) ? p.rec : {};
  S.snap = isObj(p.snap) ? p.snap : {};
  S.demo = !!p.demo;
  S.adj = arr(p.adj); S.hol = arr(p.hol); S.pre = arr(p.pre); S.skip = arr(p.skip);
  S.loans = arr(p.loans); S.lends = arr(p.lends); S.exp = arr(p.exp); S.blood = arr(p.blood);
  S.salRx = isObj(p.salRx) ? p.salRx : {};
  if (S.set.idPhoto && !/^data:image\/(png|jpe?g|webp|gif);/i.test(String(S.set.idPhoto))) S.set.idPhoto = '';
  S.lock = isObj(p.lock) && typeof p.lock.h === 'string' ? p.lock : null;
  // keep only well-formed daily records (YYYY-MM-DD keys)
  for (const k of Object.keys(S.rec)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(k) || !isObj(S.rec[k])) { delete S.rec[k]; continue; }
    if (S.rec[k].status === 'absent') S.rec[k].status = 'leave';
  }
  return S;
}

export function load() {
  try { const raw = localStorage.getItem(KEY); return raw ? normalize(JSON.parse(raw)) : emptyState(); }
  catch { return emptyState(); }
}
export function save(S) {
  try { localStorage.setItem(KEY, JSON.stringify(S)); return true; } catch { return false; }
}
