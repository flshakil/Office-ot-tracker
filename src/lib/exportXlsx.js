import { DAYS } from './defaults.js';
import { calc, dow, m12, month, ymName } from './core.js';
import { adjSum, loanDed, snapFor, stl } from './helpers.js';

const r2 = (n) => Math.round(n * 100) / 100;

/** Rows of the Excel report (same layout as the original). exceljs stores strings as text cells, so a note such as "=1+1" is never evaluated as a formula. */
export function reportRows(S, ym, cur) {
  const m = month(S, ym), aj = adjSum(S, ym), lnD = loanDed(), sn = snapFor(S, ym, cur), oe = m.pot * sn.rate, sal = sn.sal != null ? sn.sal : S.set.salary;
  const rows = [
    ['Office OT Report', ymName(ym)], ['Name', S.set.name || ''], ['Base Salary (BDT)', sal], ['Hourly OT Rate (BDT)', r2(sn.rate)], ['Days Present', m.present], ['Leave Days', m.leave],
    ['Total OT Hours', r2(m.pot)], ['OT Earnings (BDT)', r2(oe)], ['Bonus (BDT)', r2(aj.bonus)], ['Eid Duty Extra (BDT)', r2(m.eidPay)], ['Advance & Deductions (BDT)', r2(aj.minus)],
    ['Estimated Total Salary (BDT)', r2(Math.max(0, sal + oe + m.eidPay - m.adj + aj.net - lnD))], [],
    ['Date', 'Day', 'Status', 'Start', 'End', 'Work Hours', 'OT Hours', 'OT Earnings (BDT)', 'Note'],
  ];
  m.list.slice().reverse().forEach((r) => { const c = calc(S.set, r); rows.push([r.date, DAYS[dow(r.date)], stl(r.status), m12(r.start), m12(r.end), r2(c.work), r2(c.ot), r2(c.ot * sn.rate), r.notes || '']); });
  return rows;
}

export async function buildReportXlsx(S, ym, cur) {
  const ExcelJS = (await import('exceljs')).default;
  const wb = new ExcelJS.Workbook(), ws = wb.addWorksheet(ym);
  reportRows(S, ym, cur).forEach((row) => ws.addRow(row));
  [14, 8, 12, 11, 11, 11, 10, 16, 22].forEach((w, i) => { ws.getColumn(i + 1).width = w; });
  return wb.xlsx.writeBuffer();
}

export function downloadBlob(blob, name) {
  const u = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = u; a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(u); }, 250);
}
