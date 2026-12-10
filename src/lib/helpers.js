import { rate, dow } from './core.js';

export const greet = (hourStr) => { const h = +hourStr; return h >= 5 && h < 12 ? 'Good morning' : h < 16 && h >= 12 ? 'Good afternoon' : h >= 16 && h < 19 ? 'Good evening' : 'Good night'; };
export const stl = (x) => (x === 'weekly' ? 'Weekly Off' : x === 'eid3' ? 'Eid (+3d)' : x);
export const isIncomplete = (r, open) => !!(r && r.status !== 'absent' && r.status !== 'leave' && r.start && !r.end && r !== open);

/** Pure version of the original snapFor(): no mutation/saving during render. */
export function snapFor(S, ym, todayYM) {
  const live = { sal: S.set.salary, rate: rate(S.set, S.set.salary), live: true };
  if (ym >= todayYM || (!S.snap[ym] && S.set.salary <= 0)) return live;
  return S.snap[ym] || { sal: S.set.salary, rate: rate(S.set, S.set.salary) };
}
export function adjSum(S, ym) {
  const list = S.adj.filter((a) => a.date.slice(0, 7) === ym).sort((a, b) => (a.date < b.date ? -1 : 1));
  let bonus = 0, adv = 0, ded = 0;
  list.forEach((a) => { const n = +a.amount || 0; if (a.type === 'bonus') bonus += n; else if (a.type === 'advance') adv += n; else ded += n; });
  return { list, bonus, adv, ded, minus: adv + ded, net: bonus - adv - ded };
}
export const loanDed = () => 0;
export const daysInMonth = (ym) => new Date(Date.UTC(+ym.slice(0, 4), +ym.slice(5), 0)).getUTCDate();
export const shortMonth = (ym) => new Date(Date.UTC(+ym.slice(0, 4), +ym.slice(5) - 1, 1)).toLocaleString('en-US', { month: 'short', timeZone: 'UTC' });
export { dow };
