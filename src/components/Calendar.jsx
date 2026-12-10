import { useState } from 'react';
import Icon from './Icon.jsx';
import { DAYS, MON, DAYF } from '../lib/defaults.js';
import { calc, dow, hrs, m12, month, today, ymAdd, ymName } from '../lib/core.js';
import { snapFor, daysInMonth, stl } from '../lib/helpers.js';
import { holName, openRec } from '../lib/actions.js';

const OPTS = [['present', 'Present'], ['eid3', 'Eid Duty (+3d)'], ['leave', 'Leave'], ['weekly', 'Weekly Holiday'], ['custom', 'Custom Holiday']];
const isInc = (S, r) => !!(r && r.status !== 'absent' && r.status !== 'leave' && r.start && !r.end && r !== openRec(S));

export default function Calendar({ S, api, Msg, go, money, calYM, setCalYM }) {
  const set = S.set, TODAY = today(set);
  const [pop, setPop] = useState(''), [editMode, setEditMode] = useState(false);
  const pm = (n) => (set.hideSal ? '৳••••••' : money(n));
  const first = dow(calYM + '-01'), dim = daysInMonth(calYM);
  const m = month(S, calYM), sn = snapFor(S, calYM, TODAY.slice(0, 7));
  const close = () => { setPop(''); setEditMode(false); };

  const cells = [];
  for (let i = 0; i < first; i++) cells.push(<div key={'b' + i} className="h" />);
  for (let d = 1; d <= dim; d++) {
    const ds = calYM + '-' + (d < 10 ? '0' : '') + d, r = S.rec[ds], c = calc(set, r), hn = holName(S, ds);
    const cl = (dow(ds) === +set.weekly ? ' sun' : '') + (ds === TODAY ? ' t' : '') + (hn ? ' sun' : '') + (c.ot > 0 ? ' otd' : '') + (r && r.status === 'leave' ? ' lvd' : '') + (r && r.status === 'eid3' ? ' eid' : '');
    const tag = r ? (isInc(S, r) ? <i className="A">No out</i> : r.status === 'present' ? <i className="P">P</i> : r.status === 'leave' ? <i className="L">Leave</i> : r.status === 'eid3' ? <i style={{ color: 'var(--pri)', fontWeight: 700 }}>Eid +3d</i> : <i>Hol</i>) : null;
    cells.push(<div key={ds} className={cl.trim()} onClick={() => { setPop(ds); setEditMode(false); }}>{d}{tag}{hn && !r ? <i>{hn}</i> : null}{c.ot > 0 ? <i className="P">OT {hrs(c.ot)}</i> : null}</div>);
  }

  return (
    <>
      {S.demo && <div className="banner">Demo data is loaded — not real records. Clear it in Settings.</div>}
      <h1><Icon n="cal" /> Calendar</h1>
      {Msg}
      <div className="row np">
        <button className="s" onClick={() => setCalYM(ymAdd(calYM, -1))}>‹ Prev</button>
        <button className="s" onClick={() => setCalYM(TODAY.slice(0, 7))}>Today</button>
        <button className="s" onClick={() => setCalYM(ymAdd(calYM, 1))}>Next ›</button>
      </div>
      <h2 style={{ textAlign: 'center' }}>{ymName(calYM)}</h2>
      <div className="cal">{DAYS.map((d) => <div key={d} className="h">{d}</div>)}{cells}</div>
      <div className="lg"><span><i style={{ background: '#117a45' }} />OT day</span><span><i style={{ background: '#d9730d' }} />Leave</span><span><i style={{ background: '#b42318' }} />Weekly off</span></div>
      <div className="grid" style={{ marginTop: 12 }}>
        <div className="k"><small>Days present</small><b>{m.present}</b></div>
        <div className="k"><small>Leave days</small><b>{m.leave}</b></div>
        <div className="k"><small>OT hours</small><b>{hrs(m.pot)} h</b></div>
        <div className="k"><small>OT earnings</small><b>{pm(m.pot * sn.rate)}</b></div>
      </div>
      <button className="s np" style={{ marginTop: 10 }} onClick={() => go('rep', 'keep')}>Open full report</button>
      <p className="note">Sunday (weekly holiday) is highlighted. Tap a date to preview or edit. Dates are never auto-filled.</p>
      {pop && <Sheet key={pop + editMode} S={S} api={api} ds={pop} editMode={editMode} setEditMode={setEditMode} close={close} pm={pm} sn={sn} />}
    </>
  );
}

function Sheet({ S, api, ds, editMode, setEditMode, close, pm }) {
  const set = S.set, r = S.rec[ds], c = calc(set, r), hn = holName(S, ds), isWk = dow(ds) === +set.weekly;
  const sn = snapFor(S, ds.slice(0, 7), today(set).slice(0, 7));
  const base = r || { date: ds, status: hn ? 'custom' : isWk ? 'weekly' : 'present', start: isWk ? '' : set.start, end: isWk ? '' : set.end, notes: '' };
  const [f, setF] = useState({ status: base.status, start: base.start || '', end: base.end || '', notes: base.notes || '' });
  const head = (
    <div className="cs-hd">
      <div><b>{+ds.slice(8)} {MON[+ds.slice(5, 7) - 1]} {ds.slice(0, 4)}</b><small>{DAYF[dow(ds)]}{hn ? ' · ' + hn : ''}</small></div>
      <button className="cs-x" aria-label="Close" onClick={close}>×</button>
    </div>
  );
  const bg = (e) => { if (e.target === e.currentTarget) close(); };

  if (editMode) {
    const onStatus = (v) => setF((p) => v === 'leave' ? { ...p, status: v, start: '', end: '' } : v === 'present' && !p.start ? { ...p, status: v, start: set.start, end: set.end } : { ...p, status: v });
    return (
      <div className="cs-bg np" onClick={bg}><div className="cs-sh">
        {head}
        <label style={{ marginTop: 2 }}>Status</label>
        <select value={f.status} onChange={(e) => onStatus(e.target.value)}>{OPTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        <div className="row">
          <div><label>Start time</label><input type="time" value={f.start} onChange={(e) => setF({ ...f, start: e.target.value })} /></div>
          <div><label>End time</label><input type="time" value={f.end} onChange={(e) => setF({ ...f, end: e.target.value })} /></div>
        </div>
        <label>Notes (optional)</label>
        <textarea rows="2" maxLength={500} value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} />
        <div className="row" style={{ marginTop: 12 }}>
          <button className="s" onClick={() => setEditMode(false)}>Back</button>
          <button onClick={() => { if (api.saveRecord(ds, f)) close(); else window.scrollTo(0, 0); }}>{r ? 'Update' : 'Save'}</button>
          {r && <button className="d" onClick={() => { if (api.deleteRecord(ds)) close(); }}>Delete</button>}
        </div>
      </div></div>
    );
  }

  const stTxt = r ? (isInc(S, r) ? 'Missing check-out' : stl(r.status)) : hn ? hn : isWk ? 'Weekly Holiday' : 'No record yet';
  const bCls = r && r.status === 'present' ? ' p' : r && r.status === 'leave' ? ' l' : '';
  return (
    <div className="cs-bg np" onClick={bg}><div className="cs-sh">
      {head}
      <span className={'cs-badge' + bCls}>{stTxt}</span>
      {r && r.status !== 'leave' && r.status !== 'absent' && (r.start || r.end) ? (
        <div className="cs-grid">
          <div className="cs-it"><small>Time</small><b>{m12(r.start)} → {m12(r.end)}</b></div>
          <div className="cs-it"><small>Worked</small><b>{hrs(c.work)} h</b></div>
          <div className="cs-it"><small>OT hours</small><b style={{ color: 'var(--ok)' }}>{hrs(c.ot)} h</b></div>
          <div className="cs-it"><small>OT earnings</small><b>{pm(c.ot * sn.rate)}</b></div>
        </div>
      ) : !r ? <p className="note" style={{ margin: '0 0 12px' }}>No attendance recorded for this date yet.</p> : null}
      {r && r.notes ? <div className="cs-note">{r.notes}</div> : null}
      <div className="row">
        <button onClick={() => setEditMode(true)}>{r ? 'Edit record' : 'Add record'}</button>
        {(!r || r.status !== 'leave') && <button className="s" onClick={() => { api.quickLeave(ds); close(); }}>Mark Leave</button>}
      </div>
    </div></div>
  );
}
