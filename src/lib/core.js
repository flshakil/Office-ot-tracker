// Pure logic ported 1:1 from the original file (calc / month / rate / formatting).
// Original globals (S, TODAY) are now explicit parameters.
export const dow = (d) => new Date(d + 'T00:00:00Z').getUTCDay();
export const mins = (t) => { const a = t.split(':'); return +a[0] * 60 + +a[1]; };
export const money = (n) => '৳' + (Math.round(n * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const hrs = (n) => { const sg = n < 0 ? '-' : '', tm = Math.round(Math.abs(+n || 0) * 60), h = Math.floor(tm / 60), m = tm % 60; return sg + h + '.' + (m < 10 ? '0' : '') + m; };
export const rate = (set, sal) => sal / 30 / (+set.rh || 8);
export const today = (set) => new Date().toLocaleDateString('en-CA', { timeZone: set.tz || 'Asia/Dhaka' });
export const nowT = (set) => new Date().toLocaleTimeString('en-GB', { timeZone: set.tz || 'Asia/Dhaka', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
export const ymAdd = (ym, n) => { const a = ym.split('-'), d = new Date(Date.UTC(+a[0], +a[1] - 1 + n, 1)); return d.toISOString().slice(0, 7); };
export const ymName = (ym) => { const a = ym.split('-'); return new Date(Date.UTC(+a[0], +a[1] - 1, 1)).toLocaleString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }); };
export const m12 = (t) => { if (!t) return '—'; const h = +t.slice(0, 2), s = h < 12 ? 'AM' : 'PM'; return ((h + 11) % 12 + 1) + ':' + t.slice(3) + ' ' + s; };

export function calc(set, r) {
  const z = { work: 0, ot: 0, reg: 0, sun: 0, oth: 0, short: 0 };
  if (!r || r.status === 'absent' || r.status === 'leave' || !r.start || !r.end) return z;
  const w = ((mins(r.end) - mins(r.start) + 1440) % 1440) / 60, std = +set.std;
  if (r.status === 'eid3') { z.work = w; z.reg = w; return z; }
  const wk = r.status === 'weekly' || dow(r.date) === +set.weekly;
  let ot;
  z.work = w;
  if (wk) { z.sun = w; ot = set.policy === 'A' ? w : set.policy === 'B' ? Math.max(w - std, 0) : 0; }
  else { ot = Math.max(w - std, 0); if (r.status === 'custom') z.oth = w; else z.short = Math.max(std - w, 0); }
  z.ot = ot; z.reg = w - ot; return z;
}

export function month(S, ym) {
  const list = Object.keys(S.rec).filter((d) => d.indexOf(ym) === 0).sort().map((d) => S.rec[d]);
  const m = { list, adj: 0, short: 0, pot: 0, present: 0, work: 0, reg: 0, ot: 0, abs: 0, leave: 0, sun: 0, oth: 0, eid: 0, eidPay: 0, otDays: 0, lateDays: 0 };
  list.forEach((r) => {
    const c = calc(S.set, r);
    if (r.status === 'absent') m.abs++; else if (r.status === 'leave') m.leave++;
    else if (r.status === 'eid3') { m.present++; m.eid++; }
    else if (c.work > 0 || r.status === 'present') m.present++;
    if (c.ot > 0) m.otDays++;
    if (c.short > 0) m.lateDays++;
    m.work += c.work; m.reg += c.reg; m.ot += c.ot; m.short += c.short; m.sun += c.sun; m.oth += c.oth;
  });
  const sn0 = S.snap[ym], sal0 = sn0 ? sn0.sal : S.set.salary, r0 = sn0 ? sn0.rate : rate(S.set, S.set.salary), pl = S.set.late;
  m.pot = pl === 'offset' ? Math.max(m.ot - m.short, 0) : m.ot;
  m.adj = pl === 'deduct' ? m.short * r0 : 0;
  m.eidPay = m.eid * 3 * (sal0 / 30);
  return m;
}
