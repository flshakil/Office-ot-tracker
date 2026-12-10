import { useEffect, useRef, useState } from 'react';
import { hrs, mins, nowT, today, ymName } from '../lib/core.js';
import { BD_CITIES, nextNamaz } from '../lib/namaz.js';
import { badgeStats, drawBadge } from '../lib/badge.js';

const Head = ({ title, close }) => <div className="ovh"><button onClick={close}>‹ Back</button><b>{title}</b><span style={{ width: 56 }} /></div>;

export function NamazOverlay({ S, dispatch, close, openMasnoon }) {
  const set = S.set, T = today(set), nx = nextNamaz(set, T, mins(nowT(set))), ct = BD_CITIES[set.namazCity] || BD_CITIES.dhaka, adj = +set.namazAdj || 0;
  const bump = (d) => dispatch({ type: 'set', v: { namazAdj: Math.max(-15, Math.min(15, adj + d)) } });
  return (
    <div className="ov np"><Head title={'Namaz Times · ' + ct.name} close={close} />
      <div className="ovb">
        <p className="note" style={{ margin: '0 0 10px' }}>Daily solar calculation for {T}. Times shift automatically every day.</p>
        {nx.list.map((x) => { const isCur = nx.cur && x.k === nx.cur.k, on = !x.info && x.k === nx.item.k && !nx.tmr; return (
          <div key={x.k} className={'nmz-row' + (isCur || on ? ' on' : '')}><b>{x.n}{isCur ? ' · Now' : on ? ' · Next' : ''}</b><span>{x.str}{x.end ? <span className="nmz-end">– {x.end}</span> : null}</span></div>); })}
        <button type="button" className="s" style={{ margin: '8px 0 4px' }} onClick={() => { close(); openMasnoon && openMasnoon(); }}>📖 Masnoon Dua Library</button>
        <div className="card" style={{ marginTop: 10 }}><label>District / City</label>
          <select value={set.namazCity} onChange={(e) => BD_CITIES[e.target.value] && dispatch({ type: 'set', v: { namazCity: e.target.value } })}>{Object.keys(BD_CITIES).map((k) => <option key={k} value={k}>{BD_CITIES[k].name}</option>)}</select>
          <label>Local Mosque Adjustment</label>
          <div className="row" style={{ alignItems: 'center', marginTop: 6 }}><button className="s" onClick={() => bump(-1)}>−1 min</button><div style={{ textAlign: 'center', fontWeight: 700, fontSize: 15 }}>{adj > 0 ? '+' + adj : adj} min</div><button className="s" onClick={() => bump(1)}>+1 min</button></div></div>
      </div></div>
  );
}

export function BloodOverlay({ S, api, Msg, close }) {
  const T = today(S.set), bg = S.set.idBlood || 'AB+', list = S.blood.slice().sort((a, b) => (a.date < b.date ? 1 : -1));
  const [f, setF] = useState({ date: T, loc: '', note: '' }), [ask, setAsk] = useState(null);
  let stat = <><small style={{ opacity: 0.85 }}>No donation logged yet</small><b style={{ fontSize: 20, display: 'block', marginTop: 4 }}>Ready to donate</b></>;
  if (list.length) {
    const last = list[0].date, t0 = new Date(last + 'T00:00:00Z'), t1 = new Date(T + 'T00:00:00Z'), next = new Date(t0.getTime() + 120 * 864e5);
    const ago = Math.max(0, Math.round((t1 - t0) / 864e5)), left = Math.max(0, Math.ceil((next - t1) / 864e5)), pct = Math.min(100, Math.round((ago / 120) * 100));
    stat = <><small style={{ opacity: 0.88 }}>Last donated: {last} ({ago} days ago)</small>
      <b style={{ fontSize: 20, display: 'block', marginTop: 3 }}>{left > 0 ? '⏳ Eligible in ' + left + ' days (' + next.toISOString().slice(0, 10) + ')' : '✅ Ready to donate now!'}</b>
      <div className="bld-trk"><div className="bld-bar" style={{ width: pct + '%' }} /></div><small style={{ opacity: 0.82 }}>{pct}% of 120-day recovery complete</small></>;
  }
  return (
    <div className="ov np"><Head title="Blood Donation Log" close={close} />
      <div className="ovb">{Msg}
        <div className="bld-hero"><div className="bld-top"><div><small style={{ opacity: 0.85, display: 'block' }}>Donor Profile · Total: {list.length}</small></div><span className="bld-bg">🩸 {bg}</span></div><div style={{ marginTop: 8 }}>{stat}</div></div>
        <div className="card"><h3>+ Log Blood Donation</h3>
          <div className="row"><div><label>Donation Date</label><input type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} /></div><div><label>Hospital / Place</label><input maxLength={50} placeholder="e.g. Dhaka Medical" value={f.loc} onChange={(e) => setF({ ...f, loc: e.target.value })} /></div></div>
          <label>Note (optional)</label><input maxLength={60} placeholder="e.g. Emergency / Voluntary" value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} />
          <button style={{ marginTop: 10 }} onClick={() => { if (api.apply((s) => api.addBlood(s, f, T))) setF({ date: T, loc: '', note: '' }); }}>Save Donation</button></div>
        <h2 style={{ marginTop: 14 }}>Donation History ({list.length})</h2>
        {list.length ? list.map((x) => (
          <div className="pay-hist-row" key={x.id}><div><b>{x.date} · {x.blood || bg}</b><small>{x.loc || 'Blood Donation'}{x.note ? ' · ' + x.note : ''}</small></div>
            <button type="button" className="x np" aria-label="Delete" onClick={() => setAsk(x.id)}>×</button></div>
        )) : <div className="card note" style={{ textAlign: 'center' }}>No blood donations recorded yet.</div>}
      </div>
      {ask != null && <div className="cf-bg" onClick={(e) => e.target === e.currentTarget && setAsk(null)}><div className="cf-box"><h3>Delete log?</h3><p>Remove this blood donation record?</p>
        <div className="row"><button className="s" onClick={() => setAsk(null)}>Cancel</button><button className="d" onClick={() => { api.apply((s) => api.delBlood(s, ask)); setAsk(null); }}>Delete</button></div></div></div>}
    </div>
  );
}

export function BadgeOverlay({ S, ym, close, flash }) {
  const cv = useRef(null), st = badgeStats(S, ym);
  useEffect(() => { if (cv.current) drawBadge(cv.current, ym, S.set.name, st); });
  const dl = () => { const a = document.createElement('a'); a.download = 'Office_Badge_' + ym + '.png'; a.href = cv.current.toDataURL('image/png'); a.click(); flash(['ok', 'Badge PNG downloaded.']); };
  const share = () => {
    const txt = 'Office Badge · ' + ymName(ym) + (S.set.name ? ' (' + S.set.name + ')' : '') + '\nPresent: ' + st.m.present + 'd · Worked: ' + hrs(st.m.work) + ' h · OT: ' + hrs(st.m.pot) + ' h (' + st.m.otDays + ' days) · Punctuality: ' + st.pct + '%';
    const wa = () => window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank', 'noopener,noreferrer');
    if (navigator.share && cv.current.toBlob) cv.current.toBlob((blob) => {
      try { const f = new File([blob], 'Office_Badge_' + ym + '.png', { type: 'image/png' }); if (navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ title: 'Monthly Badge', text: txt, files: [f] }); return; } } catch { /* fall back to WhatsApp */ }
      wa();
    }); else wa();
  };
  return (
    <div className="ov np"><Head title="Monthly Badge" close={close} />
      <div className="ovb"><div className="bdg-wrap"><canvas ref={cv} className="bdg-cv" />
        <div className="row" style={{ width: '100%', maxWidth: 380 }}><button onClick={dl}>Download PNG</button><button className="s" onClick={share}>Share</button></div>
        <p className="note" style={{ textAlign: 'center', margin: 0 }}>Privacy-safe card — no salary or money amounts shown.</p></div></div></div>
  );
}
