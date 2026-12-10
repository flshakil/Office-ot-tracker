import { useState } from 'react';
import Icon from './Icon.jsx';
import RecTable from './RecTable.jsx';
import { DAYS, MON, DAYF } from '../lib/defaults.js';
import { calc, dow, hrs, month, rate, today, ymAdd, ymName } from '../lib/core.js';
import { adjSum, loanDed, snapFor, stl } from '../lib/helpers.js';
import { buildReportXlsx, downloadBlob } from '../lib/exportXlsx.js';

const MONF = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const Stat = ({ i, l, v, c, onClick, sub }) => (
  <div className="k" role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined} onClick={onClick}
    style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: 14, cursor: onClick ? 'pointer' : undefined }}>
    <div className="bub" style={{ width: 40, height: 40, background: `color-mix(in srgb,${c} 16%,transparent)`, color: c }}><Icon n={i} /></div>
    <div><small>{l}</small><b style={{ fontSize: 24 }}>{v}</b>
      {sub ? <small style={{ marginTop: 2, fontWeight: 600, color: 'var(--pri)' }}>{sub}</small> : onClick ? <small style={{ marginTop: 2 }}>Tap to see all leave</small> : null}</div>
  </div>
);
const leaveDays = (S, y) => Object.keys(S.rec).filter((d) => d.slice(0, 4) === y && S.rec[d].status === 'leave').sort();

export default function Reports({ S, dispatch, api, Msg, go, money, calYM, setCalYM, openPrint, openLvPrint }) {
  const set = S.set, TODAY = today(set), cur = TODAY.slice(0, 7);
  const [mode, setMode] = useState('m'), [repY, setRepY] = useState(calYM.slice(0, 4));
  const [flt, setFlt] = useState('all'), [q, setQ] = useState(''), [csvOpen, setCsvOpen] = useState(false), [lvOpen, setLvOpen] = useState(false), [lvY, setLvY] = useState('');
  const pm = (n) => (set.hideSal ? '৳••••••' : money(n));
  const eye = () => dispatch({ type: 'set', v: { hideSal: !set.hideSal } });
  const openLv = () => { setLvY(mode === 'y' && repY ? repY : calYM.slice(0, 4)); setLvOpen(true); };
  const quota = +set.lvQuota || 0;

  const seg = (
    <div className="seg np">
      <button className={mode === 'm' ? 'on' : ''} onClick={() => setMode('m')}>Monthly</button>
      <button className={mode === 'y' ? 'on' : ''} onClick={() => { setMode('y'); setRepY(calYM.slice(0, 4)); }}>Yearly</button>
    </div>
  );
  const banner = S.demo ? <div className="banner">Demo data is loaded — not real records. Clear it in Settings.</div> : null;
  const leaveModal = lvOpen && <LeaveModal S={S} y={lvY} setY={setLvY} close={() => setLvOpen(false)} go={go} openLvPrint={openLvPrint} />;

  if (mode === 'y') {
    const y = repY || calYM.slice(0, 4); let rows = [], T = { p: 0, l: 0, ot: 0, e: 0, est: 0, mo: 0 };
    for (let i = 1; i <= 12; i++) {
      const ym = y + '-' + (i < 10 ? '0' : '') + i, m = month(S, ym);
      if (!m.list.some((r) => !r.auto)) continue;
      const rt = S.snap[ym] ? S.snap[ym].rate : rate(set, set.salary), sal = S.snap[ym] ? S.snap[ym].sal : set.salary, e = m.pot * rt, aj = adjSum(S, ym);
      T.p += m.present; T.l += m.leave; T.ot += m.pot; T.e += e; T.est += Math.max(0, sal + e + m.eidPay - m.adj + aj.net - loanDed()); T.mo++;
      rows.push(<tr key={ym}><td>{MON[i - 1]}</td><td>{m.present}</td><td>{m.leave}</td><td>{hrs(m.pot)}</td><td>{(Math.round(e * 100) / 100).toFixed(2)}</td></tr>);
    }
    return (
      <>
        {banner}<h1><Icon n="rep" /> Yearly summary</h1>{seg}
        <div className="row np" style={{ alignItems: 'center', marginBottom: 10 }}>
          <button className="s" style={{ flex: '0 0 52px' }} onClick={() => setRepY(String(+y - 1))}>‹</button>
          <h2 style={{ textAlign: 'center', margin: 0 }}>{y}</h2>
          <button className="s" style={{ flex: '0 0 52px' }} onClick={() => setRepY(String(+y + 1))}>›</button>
        </div>
        <div className="hero est"><div className="hero-top"><small style={{ margin: 0 }}>Estimated total salary · {y}</small>
          <button className={'eye-btn np' + (set.hideSal ? ' on' : '')} onClick={eye} aria-label="Hide or show salary"><Icon n={set.hideSal ? 'eyeo' : 'eye'} /></button></div>
          <b>{pm(T.est)}</b><small>Base + OT, months with records only · estimate only</small></div>
        <div className="hero ot"><small>Total OT earnings · {y}</small><b>{pm(T.e)}</b><small>{hrs(T.ot)} h OT · {T.mo}{T.mo === 1 ? ' month' : ' months'} recorded</small></div>
        <div className="grid" style={{ marginBottom: 12 }}>
          <Stat i="ok" l="Present days" v={T.p} c="#117a45" />
          <Stat i="no" l="Leave days" v={T.l} c="#d4a017" onClick={openLv} sub={quota > 0 ? Math.max(0, quota - T.l) + ' left this year' : ''} />
        </div>
        {leaveModal}
        <YearChart S={S} y={y} />
        {rows.length ? <div className="card tw"><table><thead><tr><th>Month</th><th>Present</th><th>Leave</th><th>OT h</th><th>OT ৳</th></tr></thead><tbody>{rows}</tbody></table></div> : <div className="card note">No records in {y}.</div>}
      </>
    );
  }

  const ym = calYM, m = month(S, ym), aj = adjSum(S, ym), sn = snapFor(S, ym, cur), oe = m.pot * sn.rate, sal = sn.sal != null ? sn.sal : set.salary;
  const list = m.list.slice().reverse().filter((r) => (flt === 'all' || r.status === flt) && (!q || r.date.indexOf(q) > -1 || (r.notes || '').toLowerCase().indexOf(q.toLowerCase()) > -1));
  const csv = 'Date,Day,Status,Start,End,Working Hours,OT Hours,OT Earnings\n' + list.map((r) => { const c = calc(set, r); return [r.date, DAYS[dow(r.date)], stl(r.status), r.start, r.end, hrs(c.work), hrs(c.ot), (c.ot * sn.rate).toFixed(2)].join(','); }).join('\n');
  const used = leaveDays(S, ym.slice(0, 4)).length;

  return (
    <>
      {banner}<h1><Icon n="rep" /> Monthly Report</h1>{Msg}{seg}
      <div className="np"><input type="month" value={ym} onChange={(e) => e.target.value && setCalYM(e.target.value)} /></div>
      <h2>{ymName(ym)}</h2>
      <div className="grid" style={{ marginBottom: 12 }}>
        <Stat i="ok" l="Attendance days" v={m.present} c="#117a45" />
        <Stat i="no" l="Leave days" v={m.leave} c="#d4a017" onClick={openLv} sub={quota > 0 ? Math.max(0, quota - used) + ' left this year' : ''} />
      </div>
      {leaveModal}
      <div className="hero est">
        <div className="hero-top"><small style={{ margin: 0 }}>Estimated total salary</small>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button className="eye-btn np" onClick={() => openPrint('ps')} aria-label="Quick Salary Slip" title="Salary Slip (PDF)"><Icon n="print" /></button>
            <button className={'eye-btn np' + (set.hideSal ? ' on' : '')} onClick={eye} aria-label="Hide or show salary"><Icon n={set.hideSal ? 'eyeo' : 'eye'} /></button>
          </div></div>
        <b>{pm(Math.max(0, sal + oe + m.eidPay - m.adj + aj.net - loanDed()))}</b>
        {m.eidPay ? <small>Eid Duty ({m.eid}d × 3): +{pm(m.eidPay)}</small> : null}
        {aj.bonus ? <small>Bonus: +{pm(aj.bonus)}</small> : null}
        {aj.minus ? <small>Advance / Deductions: −{pm(aj.minus)}</small> : null}
        {m.adj ? <small>Late deduction: −{pm(m.adj)}</small> : null}
        {m.short > 0 ? <small>Late Arrival: {hrs(m.short)} h · {set.late === 'offset' ? 'taken off OT' : set.late === 'deduct' ? 'deducted from salary' : 'not counted'}</small> : null}
      </div>
      <p className="note">Estimated salary only — not an official payroll statement.</p>
      {m.list.length ? <OtChart S={S} m={m} rt={sn.rate} /> : null}
      <Compare S={S} ym={ym} pm={pm} cur={cur} />
      <AdjCard S={S} ym={ym} aj={aj} api={api} cur={cur} TODAY={TODAY} money={money} />
      {!m.list.length && <div className="card note">No attendance records for this month.</div>}
      {m.list.length > 0 && (
        <>
          <div className="row np">
            <select value={flt} onChange={(e) => setFlt(e.target.value)}>{['all', 'present', 'eid3', 'leave', 'weekly', 'custom'].map((o) => <option key={o} value={o}>{stl(o)}</option>)}</select>
            <input placeholder="Search date or note" value={q} onChange={(e) => setQ(e.target.value.slice(0, 60))} />
          </div>
          <div className="card tw" style={{ marginTop: 10 }}>{list.length ? <RecTable list={list} S={S} rt={sn.rate} notes /> : <span className="note">No records match.</span>}</div>
          <div className="row np"><button className="s" onClick={async () => { try { downloadBlob(new Blob([await buildReportXlsx(S, ym, cur)], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), 'OT-Report-' + ym + '.xlsx'); api.flash(['ok', 'Excel report downloaded.']); } catch { downloadBlob(new Blob([csv], { type: 'text/csv;charset=utf-8' }), 'OT-Report-' + ym + '.csv'); api.flash(['ok', 'Excel could not be created, so a CSV report was downloaded.']); } }}>Excel (.xlsx)</button><button className="s" onClick={() => { setCsvOpen(!csvOpen); try { navigator.clipboard.writeText(csv); } catch { /* clipboard may be blocked */ } }}>Copy CSV</button></div>
          <div className="row np" style={{ marginTop: 8 }}><button className="s" onClick={() => openPrint('share')}>Share</button><button className="s" onClick={() => openPrint('pv')}>Print / PDF</button></div>
          <button className="np" style={{ marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }} onClick={() => openPrint('ps')}><Icon n="print" /> Salary Slip (PDF)</button>
          {csvOpen && <><textarea rows="7" readOnly style={{ marginTop: 10 }} value={csv} onFocus={(e) => e.target.select()} /><p className="note">Copied if allowed. Otherwise select all and copy.</p></>}
        </>
      )}
    </>
  );
}

function OtChart({ S, m, rt }) {
  const wks = [0, 0, 0, 0, 0];
  m.list.forEach((r) => { const c = calc(S.set, r), dd = +r.date.slice(8); wks[Math.min(4, Math.floor((dd - 1) / 7))] += c.ot; });
  const mx = Math.max(...wks, 0.01), tot = wks.reduce((a, b) => a + b, 0);
  if (tot <= 0) return null;
  const pkI = wks.indexOf(mx), byDow = [0, 0, 0, 0, 0, 0, 0];
  m.list.forEach((r) => { const c = calc(S.set, r); if (c.ot > 0) byDow[dow(r.date)] += c.ot; });
  let bW = -1, bV = 0; byDow.forEach((v, k) => { if (v > bV) { bV = v; bW = k; } });
  return (
    <div className="card">
      <div className="ch-hd"><h3><Icon n="rep" /> Weekly OT chart</h3><span className="ch-pill">Peak: W{pkI + 1} · {hrs(mx)}h</span></div>
      <div className="ch-box"><div className="ch-grid"><i /><i /><i /></div>
        <div className="ch-wrap" style={{ gridTemplateColumns: 'repeat(5,1fr)' }}>
          {wks.map((v, i) => { const h = v > 0 ? Math.max(12, Math.round((v / mx) * 100)) : 0, pk = v === mx && v > 0; return (
            <div key={i} className={'ch-col' + (pk ? ' pk' : '')}><span className="ch-val">{v > 0 ? hrs(v) + 'h' : '0h'}</span>
              <div className="ch-trk"><div className={'ch-bar' + (pk ? ' pk' : '')} style={{ height: h + '%' }} /></div>
              <span className="ch-lbl">W{i + 1}</span><span className="ch-sub">{v > 0 ? (S.set.hideSal ? '৳•••' : '৳' + Math.round(v * rt).toLocaleString('en-US')) : '—'}</span></div>); })}
        </div></div>
      {bW >= 0 && <p className="note" style={{ margin: '9px 2px 0', fontWeight: 600 }}>Highest OT day: <b style={{ color: 'var(--tx)' }}>{DAYF[bW]}</b> ({hrs(bV)} h total)</p>}
    </div>
  );
}

function Compare({ S, ym, pm, cur }) {
  const py = ymAdd(ym, -1), m1 = month(S, ym), m2 = month(S, py);
  if (!m1.list.length && !m2.list.length) return null;
  const e1 = m1.pot * snapFor(S, ym, cur).rate, e2 = m2.pot * snapFor(S, py, cur).rate, pName = MON[+py.slice(5) - 1];
  const dl = (c, p, inv) => {
    if (p <= 0 && c <= 0) return <span className="cmp-d eq">0%</span>;
    if (p <= 0) return <span className={'cmp-d ' + (inv ? 'dn' : 'up')}>↑ New</span>;
    const pc = Math.round(((c - p) / p) * 100); if (pc === 0) return <span className="cmp-d eq">0%</span>;
    const good = inv ? pc < 0 : pc > 0;
    return <span className={'cmp-d ' + (good ? 'up' : 'dn')}>{pc > 0 ? '↑ +' : '↓ '}{pc}%</span>;
  };
  const C = ({ l, v, pv, d }) => <div className="cmp-c"><small>{l}</small><b>{v}</b><small>{pName}: {pv}</small>{d}</div>;
  return (
    <div className="card"><h3><Icon n="rep" /> vs {ymName(py)}</h3>
      <div className="cmp-g">
        <C l="OT hours" v={hrs(m1.pot) + ' h'} pv={hrs(m2.pot) + ' h'} d={dl(m1.pot, m2.pot, false)} />
        <C l="OT earnings" v={pm(e1)} pv={pm(e2)} d={dl(e1, e2, false)} />
        <C l="Days present" v={m1.present} pv={m2.present} d={dl(m1.present, m2.present, false)} />
        <C l="Leave days" v={m1.leave} pv={m2.leave} d={dl(m1.leave, m2.leave, true)} />
      </div></div>
  );
}

function AdjCard({ S, ym, aj, api, cur, TODAY, money }) {
  const [f, setF] = useState({ date: ym === cur ? TODAY : ym + '-01', type: 'bonus', amount: '', note: '' });
  const up = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const l = aj.list;
  return (
    <div className="card"><h3><Icon n="wallet" /> Advance, Bonus &amp; Deductions</h3>
      {l.length ? <>
        {l.map((a) => { const isB = a.type === 'bonus', cls = isB ? 'b' : a.type === 'advance' ? 'a' : 'd', lbl = isB ? 'Bonus' : a.type === 'advance' ? 'Advance' : 'Deduction'; return (
          <div className="adj" key={a.id}><span style={{ minWidth: 0 }}><span className={'adj-tag ' + cls}>{lbl}</span><span className="note">{a.date}{a.note ? ' · ' + a.note : ''}</span></span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, flex: 'none' }}><span className={isB ? 'adj-pos' : 'adj-neg'}>{isB ? '+' : '−'}{money(a.amount)}</span>
              <button className="x np" aria-label="Delete" onClick={() => api.removeAdj(a.id)}>×</button></span></div>); })}
        <div className="adj"><b>Net adjustment</b><b className={aj.net >= 0 ? 'adj-pos' : 'adj-neg'}>{aj.net >= 0 ? '+' : '−'}{money(Math.abs(aj.net))}</b></div>
      </> : <p className="note" style={{ margin: '6px 0' }}>No entries this month.</p>}
      <div className="np">
        <div className="row"><div><label>Date</label><input type="date" value={f.date} onChange={up('date')} /></div>
          <div><label>Type</label><select value={f.type} onChange={up('type')}><option value="bonus">Bonus (+)</option><option value="advance">Advance (−)</option><option value="deduction">Deduction (−)</option></select></div></div>
        <div className="row"><div><label>Amount (৳)</label><input type="number" min="0" step="0.01" inputMode="decimal" placeholder="e.g. 2000" value={f.amount} onChange={up('amount')} /></div>
          <div><label>Note</label><input placeholder="e.g. Eid bonus" maxLength={100} value={f.note} onChange={up('note')} /></div></div>
        <button style={{ marginTop: 10 }} onClick={() => { if (api.addAdj(ym, f)) setF({ ...f, amount: '', note: '' }); }}>Add entry</button>
      </div></div>
  );
}

function LeaveModal({ S, y, setY, close, go, openLvPrint }) {
  const [sel, setSel] = useState('y');
  const l = leaveDays(S, y), q = +S.set.lvQuota || 0, counts = Array(12).fill(0); l.forEach((d) => counts[+d.slice(5, 7) - 1]++);
  let cur = -1;
  return (
    <div className="ov np">
      <div className="ovh"><button onClick={close}>‹ Back</button><b>Leave</b><span style={{ width: 72 }} /></div>
      <div className="ovb">
        <div className="lvh"><div className="yr"><button className="yb" aria-label="Previous year" onClick={() => setY(String(+y - 1))}>‹</button><span>{y}</span><button className="yb" aria-label="Next year" onClick={() => setY(String(+y + 1))}>›</button></div>
          <b className="big">{l.length}</b><span>{l.length === 1 ? 'day of leave' : 'days of leave'}</span></div>
        {q > 0 && (() => { const rem = q - l.length, pct = Math.min(100, Math.round((l.length / q) * 100)), over = rem < 0; return (
          <div className="lvb"><div className="lvb-r"><div><small>Annual quota</small><b>{q}</b></div><div><small>Used ({y})</small><b>{l.length}</b></div>
            <div><small>{over ? 'Over quota' : 'Remaining'}</small><b style={{ color: over ? 'var(--bad)' : 'var(--ok)' }}>{Math.abs(rem)}</b></div></div>
            <div className="lvb-trk"><div className={'lvb-bar' + (over ? ' over' : '')} style={{ width: pct + '%' }} /></div></div>); })()}
        <div className="mcg">{counts.map((n, i) => <div key={i} className={'mc' + (n ? ' on' : '')}><small>{MON[i]}</small><b>{n}</b></div>)}</div>
        <div className="card" style={{ marginTop: 12 }}><h3><Icon n="print" /> Print leave report</h3><label>What to print</label>
          <select value={sel} onChange={(e) => setSel(e.target.value)}><option value="y">Whole year {y}</option>{MONF.map((m, i) => <option key={m} value={String(i)}>{m} {y}</option>)}</select>
          <button style={{ marginTop: 10 }} onClick={() => openLvPrint(y, sel)}>Print / PDF</button></div>
        {l.length ? l.map((d) => { const mi = +d.slice(5, 7) - 1, n = S.rec[d].notes, head = mi !== cur ? (cur = mi, <div className="mh" key={'h' + mi}>{MONF[mi]} · {counts[mi]}{counts[mi] === 1 ? ' day' : ' days'}</div>) : null; return (
          <div key={d}>{head}<div className="li" onClick={() => { close(); go('att', d); }}><div className="db"><b>{+d.slice(8)}</b><small>{MON[mi]}</small></div><div className="lt"><b>{DAYF[dow(d)]}</b><small>{n || 'Tap to edit'}</small></div><span className="ch">›</span></div></div>); })
          : <div className="card note" style={{ textAlign: 'center', marginTop: 12 }}>No leave recorded in {y}.</div>}
      </div>
    </div>
  );
}

function YearChart({ S, y }) {
  const vals = []; for (let i = 1; i <= 12; i++) vals.push(month(S, y + '-' + (i < 10 ? '0' : '') + i).pot);
  const mx = Math.max(...vals, 0.01), tot = vals.reduce((a, b) => a + b, 0);
  if (tot <= 0) return null;
  const pk = vals.indexOf(mx);
  return (
    <div className="card"><div className="ch-hd"><h3><Icon n="rep" /> Monthly OT trend</h3><span className="ch-pill">Peak: {MON[pk]} · {hrs(mx)}h</span></div>
      <div className="ch-box"><div className="ch-grid"><i /><i /><i /></div>
        <div className="ch-wrap" style={{ gridTemplateColumns: 'repeat(12,1fr)', gap: 4 }}>
          {vals.map((v, i) => { const h = v > 0 ? Math.max(12, Math.round((v / mx) * 100)) : 0, p = v === mx && v > 0; return (
            <div key={i} className={'ch-col' + (p ? ' pk' : '')}><span className="ch-val" style={{ fontSize: 9 }}>{v > 0 ? hrs(v) : ''}</span>
              <div className="ch-trk" style={{ maxWidth: 20 }}><div className={'ch-bar' + (p ? ' pk' : '')} style={{ height: h + '%' }} /></div>
              <span className="ch-lbl" style={{ fontSize: 9.5 }}>{MON[i].slice(0, 1)}</span></div>); })}
        </div></div></div>
  );
}
