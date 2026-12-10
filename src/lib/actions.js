// Pure state transitions ported from ci/co/saveRec/delRec/undoDel/fixAllEnd.
// Each returns { patch?, msg? } and never mutates the input state.
import { calc, hrs, m12, mins, nowT, today } from './core.js';

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
export const holName = (S, d) => (S.hol.find((h) => h.date === d) || {}).name || '';
export const prevDay = (d) => { const y = new Date(d + 'T00:00:00Z'); y.setUTCDate(y.getUTCDate() - 1); return y.toISOString().slice(0, 10); };

export function openRec(S) {
  const d = today(S.set); let r = S.rec[d];
  if (r && r.start && !r.end) return r;
  r = S.rec[prevDay(d)];
  return r && r.start && !r.end ? r : null;
}
export const incList = (S) => { const o = openRec(S); return Object.keys(S.rec).filter((d) => { const r = S.rec[d]; return r && r.status !== 'absent' && r.status !== 'leave' && r.start && !r.end && r !== o; }).sort(); };

export function checkIn(S, customT) {
  const T = today(S.set);
  if (openRec(S)) return { msg: ['er', 'You are already checked in.'] };
  const t = customT || nowT(S.set);
  if (!TIME.test(t)) return { msg: ['er', 'Select your arrival time.'] };
  const r = S.rec[T];
  const status = r && (r.status === 'weekly' || r.status === 'custom') ? r.status : holName(S, T) ? 'custom' : 'present';
  return { patch: { rec: { ...S.rec, [T]: { date: T, status, start: t, end: '', notes: (r && r.notes) || '' } } }, msg: ['ok', 'Checked in at ' + m12(t) + '. Have a good day!'] };
}
export function checkOut(S) {
  const o = openRec(S), t = nowT(S.set);
  if (!o) return {};
  if (t === o.start) return { msg: ['er', 'Check-out time is the same as check-in. Wait a minute and try again.'] };
  const r = { ...o, end: t }, c = calc(S.set, r);
  return { patch: { rec: { ...S.rec, [o.date]: r } }, msg: ['ok', 'Checked out at ' + m12(t) + ' · ' + hrs(c.work) + ' h worked, ' + hrs(c.ot) + ' h OT'] };
}
export function editLiveIn(S, t) {
  const o = openRec(S);
  if (!o || !TIME.test(t || '')) return { msg: ['er', 'Select check-in time.'] };
  return { patch: { rec: { ...S.rec, [o.date]: { ...o, start: t } } }, msg: ['ok', 'Check-in time updated to ' + m12(t) + '.'] };
}
export function saveRecord(S, date, f) {
  const { status: s, start: a, end: b, notes } = f;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) return { msg: ['er', 'Choose a date.'] };
  if (s === 'present' && (!a || !b)) return { msg: ['er', 'Enter both start and end time for a present day.'] };
  if ((a && !b) || (!a && b)) return { msg: ['er', 'Enter both times or leave both empty.'] };
  if ((a && !TIME.test(a)) || (b && !TIME.test(b))) return { msg: ['er', 'Enter valid times.'] };
  if (a && b && a === b) return { msg: ['er', 'Start and end time are identical — check the times.'] };
  const off = s === 'absent' || s === 'leave', up = !!S.rec[date];
  return { patch: { rec: { ...S.rec, [date]: { date, status: s, start: off ? '' : a, end: off ? '' : b, notes: String(notes || '').trim().slice(0, 500) } } }, msg: ['ok', up ? 'Record updated.' : 'Record saved.'] };
}
export function deleteRecord(S, date) {
  const r = S.rec[date]; if (!r) return {};
  const rec = { ...S.rec }; delete rec[date];
  const skip = r.status === 'weekly' && !r.start && !S.skip.includes(date) ? [...S.skip, date] : S.skip;
  return { patch: { rec, skip }, deleted: r, msg: ['ok', 'Record deleted.'] };
}
export function restoreRecord(S, r) {
  if (S.rec[r.date]) return { msg: ['er', 'A record already exists for that date.'] };
  return { patch: { rec: { ...S.rec, [r.date]: r }, skip: S.skip.filter((x) => x !== r.date) }, msg: ['ok', 'Record restored.'] };
}
export function setAllEnd(S) {
  let n = 0, k = 0; const rec = { ...S.rec };
  incList(S).forEach((d) => { const r = rec[d]; if (mins(S.set.end) > mins(r.start)) { rec[d] = { ...r, end: S.set.end }; n++; } else k++; });
  return { patch: { rec }, msg: ['ok', 'End time set on ' + n + ' day' + (n === 1 ? '' : 's') + (k ? '. ' + k + ' need a manual fix.' : '.')] };
}
export function prevRecord(S, editDate) {
  const l = Object.keys(S.rec).filter((d) => { const r = S.rec[d]; return d < editDate && r.start && r.end; }).sort();
  return l.length ? S.rec[l[l.length - 1]] : null;
}
export function quickLeave(S, ds) {
  const old = S.rec[ds];
  return { patch: { rec: { ...S.rec, [ds]: { date: ds, status: 'leave', start: '', end: '', notes: (old && old.notes) || '' } } }, msg: ['ok', ds + ' marked as Leave.'] };
}
export function addAdj(S, ym, f) {
  const a = parseFloat(f.amount);
  if (!f.date || f.date.slice(0, 7) !== ym) return { msg: ['er', 'Pick a date inside ' + ym + '.'] };
  if (isNaN(a) || a <= 0 || a > 1e9) return { msg: ['er', 'Enter an amount greater than 0.'] };
  const type = ['bonus', 'advance', 'deduction'].includes(f.type) ? f.type : 'deduction';
  return { patch: { adj: [...S.adj, { id: Date.now(), date: f.date, type, amount: a, note: String(f.note || '').trim().slice(0, 100) }] }, msg: ['ok', 'Entry added.'] };
}
export const removeAdj = (S, id) => ({ patch: { adj: S.adj.filter((a) => a.id !== id) } });
export function bulkAdd(S, f) {
  const { from, to, status: s, start: a, end: b } = f, D = /^\d{4}-\d{2}-\d{2}$/;
  if (!D.test(from || '') || !D.test(to || '') || from > to) return { msg: ['er', 'Choose a valid From and To date.'] };
  const d = new Date(from + 'T00:00:00Z'), e = new Date(to + 'T00:00:00Z');
  if ((e - d) / 864e5 > 62) return { msg: ['er', 'Choose a range of 62 days or less.'] };
  if (s !== 'present' && s !== 'leave') return { msg: ['er', 'Choose Present or Leave.'] };
  if (s === 'present' && (!TIME.test(a || '') || !TIME.test(b || '') || a === b)) return { msg: ['er', 'Enter different start and end times.'] };
  const rec = { ...S.rec }; let n = 0, k = 0;
  while (d <= e) {
    const ds = d.toISOString().slice(0, 10);
    if (rec[ds] || new Date(ds + 'T00:00:00Z').getUTCDay() === +S.set.weekly || holName(S, ds)) k++;
    else { rec[ds] = { date: ds, status: s, start: s === 'present' ? a : '', end: s === 'present' ? b : '', notes: '' }; n++; }
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return { patch: { rec }, msg: ['ok', 'Added ' + n + ' day' + (n === 1 ? '' : 's') + ', skipped ' + k + '.'] };
}
export function addBlood(S, f, todayStr) {
  const d = /^\d{4}-\d{2}-\d{2}$/.test(f.date || '') ? f.date : todayStr;
  const id = Math.max(Date.now(), ...S.blood.map((x) => +x.id || 0).map((n) => n + 1));
  return { patch: { blood: [...S.blood, { id, date: d, blood: S.set.idBlood || 'AB+', loc: String(f.loc || '').trim().slice(0, 50), note: String(f.note || '').trim().slice(0, 60) }] }, msg: ['ok', 'Blood donation logged!'] };
}
export const delBlood = (S, id) => ({ patch: { blood: S.blood.filter((x) => x.id !== id) }, msg: ['ok', 'Record removed.'] });
const TIME_OK = /^([01]\d|2[0-3]):[0-5]\d$/, DATE_OK = /^\d{4}-\d{2}-\d{2}$/, IMP_STATUS = ['present', 'leave', 'weekly', 'custom'];
export function importApply(S, rows, over, ym, fallbackYM) {
  const sel = rows.filter((r) => r.on);
  if (!sel.length) return { msg: ['er', 'Select at least one row to update.'] };
  const rec = { ...S.rec }; let added = 0, updated = 0, skipped = 0, bad = 0;
  sel.forEach((r) => {
    const off = r.status === 'leave', st = IMP_STATUS.includes(r.status) ? r.status : 'present';
    if (!DATE_OK.test(r.date || '') || (!off && ((r.start && !TIME_OK.test(r.start)) || (r.end && !TIME_OK.test(r.end)) || (r.start && r.end && r.start === r.end)))) { bad++; return; }
    const ex = rec[r.date];
    if (ex && !ex.auto && !over) { skipped++; return; }
    rec[r.date] = { date: r.date, status: st, start: off ? '' : r.start || '', end: off ? '' : r.end || '', notes: (ex && ex.notes) || '' };
    if (ex && !ex.auto) updated++; else added++;
  });
  const month = ym || (sel[0] && sel[0].date.slice(0, 7)) || fallbackYM;
  if (!added && !updated) return { msg: ['er', 'Nothing was updated' + (skipped ? ' (' + skipped + ' skipped)' : '') + (bad ? ', ' + bad + ' row' + (bad > 1 ? 's' : '') + ' had invalid date or time' : '') + '.'] };
  return { patch: { rec }, month, msg: ['ok', 'Attendance updated: ' + added + ' added, ' + updated + ' updated' + (skipped ? ', ' + skipped + ' skipped' : '') + (bad ? ', ' + bad + ' invalid' : '') + '.'] };
}
