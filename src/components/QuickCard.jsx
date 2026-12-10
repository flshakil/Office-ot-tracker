import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { calc, hrs, m12, mins, nowT, rate, today } from '../lib/core.js';
import { openRec, incList } from '../lib/actions.js';

export function QuickCard({ S, pm, api, go }) {
  const [, tick] = useState(0);
  useEffect(() => { const id = setInterval(() => tick((n) => n + 1), 30000); return () => clearInterval(id); }, []);
  const [pick, setPick] = useState(false), [edit, setEdit] = useState(false);
  const [ciT, setCiT] = useState(S.set.start || '07:00'), [inT, setInT] = useState('');
  const set = S.set, TODAY = today(set), o = openRec(S), r = S.rec[TODAY], std = +set.std;

  if (o) {
    const e = ((mins(nowT(set)) - mins(o.start) + 1440) % 1440) / 60, tm = Math.round(e * 60), sm = Math.round(std * 60), rem = sm - tm;
    const otH = Math.max(e - std, 0), otEarn = otH * rate(set, set.salary), pct = sm > 0 ? Math.min(100, Math.round((tm / sm) * 100)) : 100;
    const todayEarn = (std > 0 ? Math.min(e, std) / std : 1) * (set.salary / 30) + otEarn;
    return (
      <div className="qc live" style={{ flexWrap: 'wrap' }}>
        <div style={{ minWidth: 0, flex: 1 }}>
          <small>Checked in at {m12(o.start)}{o.date !== TODAY ? ' (' + o.date + ')' : ''}{' '}
            <button type="button" className="qc-sub-btn np" style={{ margin: '0 0 0 4px', padding: '2px 8px' }} onClick={() => { setInT(o.start); setEdit(!edit); }}>✎ Edit</button></small>
          <b>{Math.floor(tm / 60)}h {tm % 60}m</b>
          {rem > 0
            ? <span className="qc-live-tag">⏳ {Math.floor(rem / 60)}h {rem % 60}m left in shift</span>
            : <span className="qc-live-tag ot">⚡ Live OT: +{hrs(otH)}h{set.salary > 0 ? ' · +' + pm(otEarn) : ''}</span>}
          {set.salary > 0 && <span className="qc-live-tag earn">💵 {pm(todayEarn)}</span>}
          <div className="qc-mini"><i className={rem <= 0 ? 'ot' : ''} style={{ width: pct + '%' }} /></div>
        </div>
        <button className="co" onClick={api.checkOut}><Icon n="out" /> Check Out</button>
        {edit && (
          <div className="qc-in-row">
            <input type="time" value={inT} onChange={(e2) => setInT(e2.target.value)} />
            <button onClick={() => { api.editLiveIn(inT); setEdit(false); }}>Save</button>
            <button className="s" onClick={() => setEdit(false)}>✕</button>
          </div>
        )}
      </div>
    );
  }
  if (r && (r.status === 'absent' || r.status === 'leave'))
    return <div className="qc"><div><small>Today</small><b style={{ textTransform: 'capitalize' }}>Marked {r.status}</b></div><button className="s" onClick={() => go('att', TODAY)}>Edit</button></div>;
  if (r && r.start && r.end) {
    const c = calc(set, r);
    return <div className="qc"><div><small>Today is done</small><b>{m12(r.start)} → {m12(r.end)}</b><small>{hrs(c.work)} h worked · {hrs(c.ot)} h OT</small></div><button className="s" onClick={() => go('att', TODAY)}>Edit</button></div>;
  }
  return (
    <div className="qc" style={{ flexWrap: 'wrap' }}>
      <div style={{ minWidth: 0, flex: 1 }}>
        <small>Ready to start?</small><b>Not checked in</b>
        <div><button type="button" className="qc-sub-btn np" onClick={() => setPick(!pick)}>🕒 Set In-Time</button></div>
      </div>
      <button className="ci" onClick={() => api.checkIn()}><Icon n="in" /> Check In</button>
      {pick && (
        <div className="qc-in-row">
          <input type="time" value={ciT} onChange={(e) => setCiT(e.target.value)} />
          <button onClick={() => { if (!ciT) return api.flash(['er', 'Select your arrival time.']); api.checkIn(ciT); setPick(false); }}>Start</button>
          <button className="s" onClick={() => setPick(false)}>✕</button>
        </div>
      )}
    </div>
  );
}

export function IncWarn({ S, api, go }) {
  const l = incList(S), n = l.length;
  if (!n) return null;
  return (
    <div className="msg er">
      <div>{n} day{n > 1 ? 's' : ''} missing check-out. OT is not counted until fixed.</div>
      <div className="row" style={{ marginTop: 8 }}>
        <button className="s" style={{ minHeight: 42 }} onClick={() => { go('att', l[0]); setTimeout(() => { const e = document.getElementById('f_b'); if (e) { e.focus(); e.scrollIntoView({ behavior: 'smooth', block: 'center' }); } }, 80); }}>Fix manually</button>
        <button style={{ minHeight: 42 }} onClick={api.fixAllEnd}>Set end to {m12(S.set.end)}</button>
      </div>
    </div>
  );
}
