// Wallet logic (expenses, savings, loans, lends). Pure functions; never mutate input state.
import { month, money, ymAdd } from './core.js';
import { MON } from './defaults.js';
import { adjSum, snapFor } from './helpers.js';

export const EXP_CATS = ['Rent', 'Family', 'Food', 'Transport', 'Bills', 'Shopping', 'Medical', 'Other'];
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const cleanDate = (d, fb) => (DATE.test(d || '') ? d : fb);
const amt = (v) => { const n = parseFloat(v); return isNaN(n) || n <= 0 || n > 1e10 ? NaN : n; };
const txt = (v, n) => String(v || '').trim().slice(0, n);
let lastId = 0;
export const newId = (...lists) => {
  const max = lists.flat().reduce((m, x) => Math.max(m, +x.id || 0), 0);
  lastId = Math.max(Date.now(), lastId + 1, max + 1); return lastId;
};

export function loanPaidSum(ln) {
  let p = ln.initPaid || 0;
  if (Array.isArray(ln.pays)) ln.pays.forEach((x) => { p += +x.amount || 0; });
  else if (ln.paid) p = +ln.paid || 0;
  return Math.min(ln.total || 0, p);
}

/** Money received for month ym, following the paycheck rule. Labels are built by the UI. */
export function expInfo(S, ym, cur) {
  const set = S.set;
  if (set.payRule === 'same') {
    const m = month(S, ym), aj = adjSum(S, ym), sn = snapFor(S, ym, cur), sal = sn.sal != null ? sn.sal : set.salary, oe = m.pot * sn.rate;
    return { inc: Math.max(0, sal + oe + m.eidPay - m.adj + aj.net), base: sal, ot: oe, held: 0, heldYM: '', baseYM: ym, otYM: ym, same: true, subRaw: MON[+ym.slice(5) - 1] + ' Base ' + money(sal) + ' + OT ' + money(oe) };
  }
  const bYM = ymAdd(ym, -1), oYM = ymAdd(ym, -2);
  const mB = month(S, bYM), ajB = adjSum(S, bYM), snB = snapFor(S, bYM, cur), salB = snB.sal != null ? snB.sal : set.salary;
  const mO = month(S, oYM), snO = snapFor(S, oYM, cur), oeO = mO.pot * snO.rate;
  const bMon = MON[+bYM.slice(5) - 1], oMon = MON[+oYM.slice(5) - 1];
  return { inc: Math.max(0, salB + oeO + mB.eidPay - mB.adj + ajB.net), base: salB, ot: oeO, held: mB.pot * snB.rate, heldYM: bYM, baseYM: bYM, otYM: oYM, same: false, subRaw: bMon + ' Base: ' + money(salB) + ' + ' + oMon + ' OT: ' + money(oeO) };
}
export const expMonthIncome = (S, ym, cur) => expInfo(S, ym, cur).inc;

export function expSum(S, ym) {
  const list = S.exp.filter((x) => x.date && x.date.slice(0, 7) === ym).map((x) => ({ id: x.id, cat: x.cat, amount: +x.amount || 0, date: x.date, note: x.note || '', fromLoan: false }));
  S.loans.forEach((ln) => (Array.isArray(ln.pays) ? ln.pays : []).forEach((p) => {
    if (p.date && p.date.slice(0, 7) === ym && +p.amount > 0) list.push({ id: p.id, lid: ln.id, cat: 'Loan', amount: +p.amount, date: p.date, note: (ln.name || 'Loan') + (p.note ? ' · ' + p.note : ''), fromLoan: true });
  }));
  list.sort((a, b) => (a.date < b.date ? 1 : -1));
  let spent = 0; const byCat = {};
  list.forEach((x) => { spent += x.amount; byCat[x.cat] = (byCat[x.cat] || 0) + x.amount; });
  return { list, spent, byCat };
}
export function expYearSum(S, y, cur) {
  let inc = 0, spent = 0; const months = [], list = [];
  const has = (ym) => month(S, ym).list.some((r) => !r.auto);
  for (let i = 1; i <= 12; i++) {
    const ym = y + '-' + (i < 10 ? '0' : '') + i, es = expSum(S, ym), hasRec = has(ym) || has(ymAdd(ym, -1)) || has(ymAdd(ym, -2));
    const mi = hasRec || es.spent > 0 ? expMonthIncome(S, ym, cur) : 0;
    inc += mi; spent += es.spent; es.list.forEach((x) => list.push(x));
    if (es.spent > 0 || hasRec) months.push({ i: i - 1, ym, inc: mi, spent: es.spent, sav: mi - es.spent });
  }
  list.sort((a, b) => (a.date < b.date ? 1 : -1));
  return { list, inc, spent, sav: inc - spent, months };
}

// ---- transitions (return { patch?, msg }) ----
export function addExpense(S, f, today) {
  const a = amt(f.amount); if (isNaN(a)) return { msg: ['er', 'Enter expense amount greater than 0.'] };
  const cat = EXP_CATS.includes(f.cat) ? f.cat : 'Other';
  return { patch: { exp: [...S.exp, { id: newId(S.exp), cat, amount: a, date: cleanDate(f.date, today), note: txt(f.note, 40) }] }, msg: ['ok', 'Expense added.'] };
}
export function editExpense(S, id, f, today) {
  const a = amt(f.amount); if (isNaN(a)) return { msg: ['er', 'Enter expense amount greater than 0.'] };
  const cat = EXP_CATS.includes(f.cat) ? f.cat : 'Other';
  return { patch: { exp: S.exp.map((x) => (x.id === id ? { ...x, cat, amount: a, date: cleanDate(f.date, today), note: txt(f.note, 40) } : x)) }, msg: ['ok', 'Expense updated.'] };
}
export const deleteExpense = (S, id) => ({ patch: { exp: S.exp.filter((x) => x.id !== id) }, msg: ['ok', 'Expense deleted.'] });

const L = { loans: { add: 'Loan added.', upd: 'Loan updated.', del: 'Loan deleted.', pay: 'Payment recorded.', payU: 'Payment updated.', payD: 'Payment deleted.', e1: 'Enter total loan amount greater than 0.', e2: 'Enter payment amount greater than 0.', fb: 'Loan' },
  lends: { add: 'Lend entry added.', upd: 'Lend entry updated.', del: 'Lend entry deleted.', pay: 'Repayment recorded.', payU: 'Repayment updated.', payD: 'Repayment deleted.', e1: 'Enter amount greater than 0.', e2: 'Enter amount greater than 0.', fb: 'Person' } };
export function addItem(S, kind, f, today) {
  const t = amt(f.total); if (isNaN(t)) return { msg: ['er', L[kind].e1] };
  const item = { id: newId(S[kind]), name: txt(f.name, 30) || L[kind].fb, total: t, pays: [] };
  if (kind === 'lends') item.date = cleanDate(f.date, today);
  return { patch: { [kind]: [...S[kind], item] }, msg: ['ok', L[kind].add] };
}
export function editItem(S, kind, id, f) {
  const t = amt(f.total); if (isNaN(t)) return { msg: ['er', L[kind].e1] };
  return { patch: { [kind]: S[kind].map((x) => (x.id === id ? { ...x, name: txt(f.name, 30) || L[kind].fb, total: t } : x)) }, msg: ['ok', L[kind].upd] };
}
export const deleteItem = (S, kind, id) => ({ patch: { [kind]: S[kind].filter((x) => x.id !== id) }, msg: ['ok', L[kind].del] });
export function addPay(S, kind, id, f, today) {
  const a = amt(f.amount); if (isNaN(a)) return { msg: ['er', L[kind].e2] };
  const all = S[kind].flatMap((x) => (Array.isArray(x.pays) ? x.pays : []));
  return { patch: { [kind]: S[kind].map((ln) => {
    if (ln.id !== id) return ln;
    let n = ln; if (!Array.isArray(n.pays)) { n = { ...n, pays: [] }; if (n.paid > 0) { n.initPaid = n.paid; delete n.paid; } }
    const add = Math.min(a, Math.max(0, n.total - loanPaidSum(n)));
    return add > 0 ? { ...n, pays: [...n.pays, { id: newId(all, S.exp), date: cleanDate(f.date, today), amount: add, note: txt(f.note, 40) }] } : n;
  }) }, msg: ['ok', L[kind].pay] };
}
export function editPay(S, kind, lid, pid, f, today) {
  const a = amt(f.amount); if (isNaN(a)) return { msg: ['er', L[kind].e2] };
  return { patch: { [kind]: S[kind].map((ln) => (ln.id === lid && Array.isArray(ln.pays) ? { ...ln, pays: ln.pays.map((p) => (p.id === pid ? { ...p, amount: a, date: cleanDate(f.date, today), note: txt(f.note, 40) } : p)) } : ln)) }, msg: ['ok', L[kind].payU] };
}
export const deletePay = (S, kind, lid, pid) => ({ patch: { [kind]: S[kind].map((ln) => (ln.id === lid && Array.isArray(ln.pays) ? { ...ln, pays: ln.pays.filter((p) => p.id !== pid) } : ln)) }, msg: ['ok', L[kind].payD] });
