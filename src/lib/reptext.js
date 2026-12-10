import { hrs, month, money, ymName } from './core.js';
import { adjSum, loanDed, snapFor } from './helpers.js';

/** Plain-text monthly report (same lines as the original). */
export function repText(S, ym, cur) {
  const m = month(S, ym), aj = adjSum(S, ym), lnD = loanDed(), sn = snapFor(S, ym, cur), sal = sn.sal != null ? sn.sal : S.set.salary, oe = m.pot * sn.rate;
  return 'Office Report · ' + ymName(ym) + (S.set.name ? '\nName: ' + S.set.name : '') + '\nBase salary: ' + money(sal) + '\nOT hours: ' + hrs(m.pot) + ' h\nOT earnings: ' + money(oe)
    + (m.eidPay ? '\nEid Duty (+3d): +' + money(m.eidPay) : '') + (aj.bonus ? '\nBonus: +' + money(aj.bonus) : '') + (aj.adv ? '\nAdvance: −' + money(aj.adv) : '') + (aj.ded ? '\nDeductions: −' + money(aj.ded) : '')
    + (m.short ? '\nLate Arrival: ' + hrs(m.short) + ' h' : '') + (m.adj ? '\nLate deduction: −' + money(m.adj) : '')
    + '\nEstimated total salary: ' + money(Math.max(0, sal + oe + m.eidPay - m.adj + aj.net - lnD)) + '\nDays present: ' + m.present + '\nLeave days: ' + m.leave + '\n(Estimate only, not official payroll)';
}
export function numWords(n) {
  n = Math.round(Math.max(0, n)); if (n === 0) return 'Zero';
  const a = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
  const u = (x) => (x < 20 ? a[x] : x < 100 ? b[Math.floor(x / 10)] + (x % 10 ? ' ' + a[x % 10] : '') : a[Math.floor(x / 100)] + ' Hundred' + (x % 100 ? ' ' + u(x % 100) : ''));
  let out = '';
  if (n >= 10000000) { out += u(Math.floor(n / 10000000)) + ' Crore '; n %= 10000000; }
  if (n >= 100000) { out += u(Math.floor(n / 100000)) + ' Lakh '; n %= 100000; }
  if (n >= 1000) { out += u(Math.floor(n / 1000)) + ' Thousand '; n %= 1000; }
  if (n > 0) out += u(n);
  return out.trim();
}
