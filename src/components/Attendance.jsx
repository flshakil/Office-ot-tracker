import { useState } from 'react';
import Icon from './Icon.jsx';
import { DAYS } from '../lib/defaults.js';
import { calc, dow, hrs, m12, ymName } from '../lib/core.js';
import { holName, prevRecord, prevDay } from '../lib/actions.js';
import { daysInMonth } from '../lib/helpers.js';
import ImportCard from './ImportCard.jsx';

const OPTS = [['present', 'Present'], ['eid3', 'Eid Duty (+3d)'], ['leave', 'Leave'], ['weekly', 'Weekly Holiday'], ['custom', 'Custom Holiday']];

export default function Attendance({ S, api, Msg, imp, setImp, onApplied, editDate, setEditDate, calYM, attMonth, attMode, setAttMode }) {
  const rec = S.rec[editDate];
  return (
    <>
      <h1><Icon n="att" /> Attendance</h1>
      {S.demo && <div className="banner">Demo data is loaded — not real records. Clear it in Settings.</div>}
      {Msg}
      <div className="seg np">
        {[['one', 'One record'], ['bulk', 'Bulk add'], ['imp', 'Auto Import']].map(([k, l]) => <button key={k} className={attMode === k ? 'on' : ''} onClick={() => setAttMode(k)}>{l}</button>)}
      </div>
      <div className="row np" style={{ alignItems: 'center', marginBottom: 10 }}>
        <button className="s" style={{ flex: '0 0 52px' }} aria-label="Previous month" onClick={() => attMonth(-1)}>‹</button>
        <h2 style={{ textAlign: 'center', margin: 0 }}>{ymName(calYM)}</h2>
        <button className="s" style={{ flex: '0 0 52px' }} aria-label="Next month" onClick={() => attMonth(1)}>›</button>
      </div>
      {attMode === 'imp' ? <ImportCard S={S} imp={imp} setImp={setImp} calYM={calYM} api={api} onApplied={onApplied} />
        : attMode === 'bulk' ? <Bulk key={calYM} S={S} api={api} calYM={calYM} setEditDate={setEditDate} />
        : <OneRecord key={editDate + '|' + (rec ? [rec.status, rec.start, rec.end, rec.notes].join('|') : '')} S={S} api={api} editDate={editDate} setEditDate={setEditDate} />}
    </>
  );
}

function OneRecord({ S, api, editDate, setEditDate }) {
  const set = S.set, rec = S.rec[editDate], ex = !!rec, hn = holName(S, editDate);
  const init = rec || { date: editDate, status: hn ? 'custom' : 'present', start: set.start, end: set.end, notes: '' };
  const [f, setF] = useState({ status: init.status, start: init.start || '', end: init.end || '', notes: init.notes || '' });
  const up = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const c = calc(set, { ...init, date: editDate });
  const pv = prevRecord(S, editDate);
  return (
    <>
      <div className="card">
        <label>Date</label>
        <input type="date" id="f_d" value={editDate} onChange={(e) => e.target.value && setEditDate(e.target.value)} />
        <div className="note">{DAYS[dow(editDate)]}{dow(editDate) === +set.weekly ? ' · weekly holiday' : ''}{hn ? ' · holiday: ' + hn : ''}{ex ? ' · editing existing record' : ' · new record'}</div>
        {init.status === 'weekly' && !init.start && <p className="note" style={{ margin: '10px 0 0' }}>Weekly holiday. Add start and end time only if you worked this day. It counts as OT by your weekly-holiday rule.</p>}
        <label>Status</label>
        <select id="f_s" value={f.status} onChange={up('status')}>{OPTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        {rec && rec.start && !rec.end && <button className="s np" style={{ marginTop: 10 }} onClick={() => setF({ ...f, end: set.end })}>Use office end time · {m12(set.end)}</button>}
        {pv && <button className="s np" style={{ marginTop: 8 }} onClick={() => setF({ ...f, start: pv.start, end: pv.end, status: pv.status === 'leave' ? 'present' : pv.status })}>{pv.date === prevDay(editDate) ? 'Same as yesterday' : 'Same as last day'} · {m12(pv.start)}–{m12(pv.end)}</button>}
        <div className="row">
          <div><label>Start time</label><input type="time" id="f_a" value={f.start} onChange={up('start')} /></div>
          <div><label>End time</label><input type="time" id="f_b" value={f.end} onChange={up('end')} /></div>
        </div>
        <label>Notes (optional)</label>
        <textarea id="f_n" rows="2" maxLength={500} value={f.notes} onChange={up('notes')} />
        {ex && <p className="note">Saved: {hrs(c.work)} h worked, {hrs(c.ot)} h OT.</p>}
        <div className="row" style={{ marginTop: 12 }}>
          <button onClick={() => api.saveRecord(editDate, f)}>{ex ? 'Update' : 'Save'}</button>
          {ex && <button className="d" onClick={() => api.deleteRecord(editDate)}>Delete</button>}
        </div>
      </div>
      <p className="note">One record per date. Overnight shifts are handled; no break is deducted.</p>
    </>
  );
}

function Bulk({ S, api, calYM, setEditDate }) {
  const set = S.set, today = new Date().toLocaleDateString('en-CA', { timeZone: set.tz || 'Asia/Dhaka' });
  const dim = daysInMonth(calYM), last = calYM === today.slice(0, 7) ? today : calYM + '-' + (dim < 10 ? '0' : '') + dim;
  const [f, setF] = useState({ from: calYM + '-01', to: last, status: 'present', start: set.start, end: set.end });
  const up = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <div className="card"><h3><Icon n="att" /> Bulk add</h3>
      <p className="note" style={{ margin: '6px 0 4px' }}>Fill many days at once. Weekly holidays and dates that already have a record are skipped.</p>
      <div className="row"><div><label>From</label><input type="date" value={f.from} onChange={up('from')} /></div><div><label>To</label><input type="date" value={f.to} onChange={up('to')} /></div></div>
      <label>Status</label><select value={f.status} onChange={up('status')}><option value="present">Present</option><option value="leave">Leave</option></select>
      <div className="row"><div><label>Start</label><input type="time" value={f.start} onChange={up('start')} /></div><div><label>End</label><input type="time" value={f.end} onChange={up('end')} /></div></div>
      <button style={{ marginTop: 12 }} onClick={() => { if (api.bulkAdd(f)) setEditDate(f.from); }}>Add days</button></div>
  );
}
