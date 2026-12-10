// Solar prayer-time calculation ported 1:1 from the original app (Dhaka-region method; Asr uses factor 2, as before).
import { m12 } from './core.js';

export const BD_CITIES = {
  rangpur: { name: 'Rangpur', lat: 25.7439, lon: 89.2752 }, dhaka: { name: 'Dhaka', lat: 23.8103, lon: 90.4125 },
  chattogram: { name: 'Chattogram', lat: 22.3569, lon: 91.7832 }, rajshahi: { name: 'Rajshahi', lat: 24.3745, lon: 88.6042 },
  sylhet: { name: 'Sylhet', lat: 24.8949, lon: 91.8687 }, khulna: { name: 'Khulna', lat: 22.8456, lon: 89.5403 },
  barishal: { name: 'Barishal', lat: 22.7010, lon: 90.3535 }, mymensingh: { name: 'Mymensingh', lat: 24.7471, lon: 90.4203 },
};
const d2r = (d) => (d * Math.PI) / 180, r2d = (r) => (r * 180) / Math.PI;
const fixA = (a, m) => { a = a - m * Math.floor(a / m); return a < 0 ? a + m : a; };

export function calcNamaz(set, ds) {
  const ct = BD_CITIES[set.namazCity] || BD_CITIES.dhaka, lat = ct.lat, lon = ct.lon, tz = 6;
  const p = ds.split('-'); let y = +p[0], m = +p[1]; const d = +p[2];
  if (m <= 2) { y -= 1; m += 12; }
  const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
  const jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5, D = jd - 2451545.0;
  const g = fixA(357.529 + 0.98560028 * D, 360), q = fixA(280.459 + 0.98564736 * D, 360);
  const L = fixA(q + 1.915 * Math.sin(d2r(g)) + 0.02 * Math.sin(d2r(2 * g)), 360), e = 23.439 - 0.00000036 * D;
  const RA = fixA(r2d(Math.atan2(Math.cos(d2r(e)) * Math.sin(d2r(L)), Math.cos(d2r(L)))) / 15, 24);
  const decl = r2d(Math.asin(Math.sin(d2r(e)) * Math.sin(d2r(L)))), eqt = q / 15 - RA, dhuhr = 12 + tz - lon / 15 - eqt;
  const ha = (ang) => {
    const num = -Math.sin(d2r(ang)) - Math.sin(d2r(lat)) * Math.sin(d2r(decl)), den = Math.cos(d2r(lat)) * Math.cos(d2r(decl));
    return r2d(Math.acos(Math.max(-1, Math.min(1, num / den)))) / 15;
  };
  const asrAng = -r2d(Math.atan(1 / (2 + Math.tan(d2r(Math.abs(lat - decl))))));
  const adj = (+set.namazAdj || 0) / 60;
  const raw = [
    { k: 'fajr', n: 'Fajr', t: dhuhr - ha(18) + adj }, { k: 'sunrise', n: 'Sunrise', t: dhuhr - ha(0.833) + adj, info: true },
    { k: 'dhuhr', n: 'Dhuhr', t: dhuhr + 2 / 60 + adj }, { k: 'asr', n: 'Asr', t: dhuhr + ha(asrAng) + adj },
    { k: 'maghrib', n: 'Maghrib', t: dhuhr + ha(0.833) + adj }, { k: 'isha', n: 'Isha', t: dhuhr + ha(18) + adj },
  ];
  const out = raw.map((x) => {
    const tm = Math.round(fixA(x.t, 24) * 60), hh = Math.floor(tm / 60) % 24, mm = tm % 60;
    return { k: x.k, n: x.n, min: tm, str: m12((hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm), info: !!x.info, end: '', endMin: 0 };
  });
  const em = { fajr: 1, dhuhr: 3, asr: 4, maghrib: 5, isha: 0 };
  out.forEach((x) => { if (em[x.k] !== undefined) { x.end = out[em[x.k]].str; x.endMin = out[em[x.k]].min; } });
  return out;
}
export function nextNamaz(set, ds, nowM) {
  const list = calcNamaz(set, ds), pr = list.filter((x) => !x.info); let cur = null;
  if (nowM >= list[0].min && nowM < list[1].min) cur = list[0];
  else if (nowM >= list[2].min && nowM < list[3].min) cur = list[2];
  else if (nowM >= list[3].min && nowM < list[4].min) cur = list[3];
  else if (nowM >= list[4].min && nowM < list[5].min) cur = list[4];
  else if (nowM >= list[5].min || nowM < list[0].min) cur = list[5];
  for (const x of pr) if (x.min > nowM) return { item: x, left: x.min - nowM, list, cur };
  return { item: pr[0], left: 1440 - nowM + pr[0].min, list, tmr: true, cur };
}
