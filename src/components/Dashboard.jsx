import { useState } from 'react';
import Icon from './Icon.jsx';
import { DAYS, MON } from '../lib/defaults.js';
import { calc, month, rate, hrs, dow, ymAdd, ymName, today, nowT } from '../lib/core.js';
import { QuickCard, IncWarn } from './QuickCard.jsx';
import RecTable from './RecTable.jsx';
import Calc from './Calc.jsx';
import LogPop from './LogPop.jsx';
import { holName } from '../lib/actions.js';
import { expSum, expMonthIncome } from '../lib/wallet.js';
import { greet, snapFor, adjSum, loanDed, daysInMonth, shortMonth } from '../lib/helpers.js';

const K = ({ l, v }) => <div className="k"><small>{l}</small><b>{v}</b></div>;
const Key = ({ i, l, v, c, onClick, sub }) => (
  <div className="key" onClick={onClick} style={onClick ? { cursor: 'pointer' } : undefined}>
    <div className="bub" style={{ background: `color-mix(in srgb,${c} 16%,transparent)`, color: c }}><Icon n={i} /></div>
    <div><small>{l}</small><b>{v}</b>{sub && <span className="key-sub">{sub}</span>}</div>
  </div>
);

export default function Dashboard({ S, dispatch, go, money, api, Msg, openExp, openRep, openBadge, openSlip, openDua }) {
  const set = S.set, TODAY = today(set), cur = TODAY.slice(0, 7);
  const [dashYM, setDashYM] = useState('');
  const [dashAll, setDashAll] = useState(false);
  const [more, setMore] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);
  const [logKind, setLogKind] = useState('');
  const ym = dashYM || cur, isCur = ym === cur;
  const pm = (n) => (set.hideSal ? '৳••••••' : money(n));
  const m = month(S, ym), aj = adjSum(S, ym), lnD = loanDed(), sn = snapFor(S, ym, cur);
  const sal = sn.sal || set.salary, rt = sn.rate || rate(set, set.salary), oe = m.pot * rt;
  const tr = S.rec[TODAY], tc = calc(set, tr);
  const dim = daysInMonth(ym), dd = +TODAY.slice(8), st = tr ? tr.status : 'No record yet';
  const daysLeft = Math.max(0, dim - dd), mShort = shortMonth(ym);

  const list = m.list.slice().reverse();
  const endD = isCur ? TODAY : ym < cur ? ym + '-' + (dim < 10 ? '0' : '') + dim : '';
  const sd = new Date((endD || '1970-01-01') + 'T00:00:00Z'); sd.setUTCDate(sd.getUTCDate() - 6);
  const startD = sd.toISOString().slice(0, 10);
  const wkList = list.filter((r) => endD && r.date >= startD && r.date <= endD);
  const shown = dashAll ? list : wkList;
  const total = Math.max(0, sal + oe + m.eidPay - m.adj + aj.net - lnD);

  return (
    <>
      {S.demo && <div className="banner">Demo data is loaded — not real records. Clear it in Settings.</div>}
      {Msg}
      <div className="row np" style={{ alignItems: 'center', marginBottom: 10 }}>
        <button className="s" style={{ flex: '0 0 52px' }} aria-label="Previous month" onClick={() => setDashYM(ymAdd(ym, -1))}>‹</button>
        <button className="s" style={{ flex: 1 }} onClick={() => setDashYM('')}>{isCur ? 'This month' : 'Back to this month'}</button>
        <button className="s" style={{ flex: '0 0 52px' }} aria-label="Next month" onClick={() => setDashYM(ymAdd(ym, 1))}>›</button>
      </div>

      <div className="hero hero-id1">
        <svg className="h-id1-top" viewBox="0 0 190 150" aria-hidden="true">
          <circle className="h-id1-arc-in" cx="176" cy="14" r="46" fill="none" stroke="rgba(249,223,119,0.24)" strokeWidth="1.2" />
          <circle className="h-id1-arc-dash" cx="176" cy="14" r="78" fill="none" stroke="rgba(249,223,119,0.16)" strokeWidth="1" strokeDasharray="4 5" />
          <circle className="h-id1-arc-out" cx="176" cy="14" r="112" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          <path className="h-id1-sp1" d="M132,36 L134,42 L140,44 L134,46 L132,52 L130,46 L124,44 L130,42 Z" fill="rgba(249,223,119,0.72)" />
          <path className="h-id1-sp2" d="M164,66 L165.4,70 L169.4,71.4 L165.4,72.8 L164,76.8 L162.6,72.8 L158.6,71.4 L162.6,70 Z" fill="rgba(249,223,119,0.55)" />
          <circle className="h-id1-dot" cx="106" cy="24" r="1.7" fill="rgba(249,223,119,0.55)" />
        </svg>
        <div className="hero-top">
          <b style={{ fontSize: 21, margin: 0 }}><span>{greet(nowT(set).slice(0, 2))}{set.name ? ', ' + set.name : ''}</span></b>
          <div className="hero-acts np">
            <button className="calc-btn" onClick={() => setCalcOpen(true)}>Calc</button>
            <button className="dua-btn" onClick={openDua}>✦ দোয়া</button>
          </div>
        </div>
        <small>{isCur ? DAYS[dow(TODAY)] + ' · ' + TODAY : ym < cur ? 'Past month details' : 'Upcoming month'}</small>
        <b>{ymName(ym)}</b>
        <small>{isCur
          ? <>Today: <span style={{ textTransform: 'capitalize' }}>{st}</span> · {hrs(tc.work)} h worked · {hrs(tc.ot)} h OT</>
          : <>{m.present} days present · {hrs(m.work)} h worked</>}</small>
        <div className="hero-pills">
          {isCur && <span className="cd-pill">📅 {daysLeft === 0 ? 'Last day of ' + mShort : daysLeft + (daysLeft === 1 ? ' day left in ' : ' days left in ') + mShort}</span>}
          <button type="button" className="bdg-pill np" onClick={() => openBadge(ym)}>Monthly Badge</button>
        </div>
      </div>

      {isCur && <><QuickCard S={S} pm={pm} api={api} go={go} /><IncWarn S={S} api={api} go={go} /></>}
      {set.salary > 0 ? null : <div className="msg er">Set your monthly base salary in Settings to see earnings.</div>}
      <div className="grid kgrid">
        <Key i="wallet" l="Base salary" v={pm(sal)} c="#4D50A2" />
        <Key i="coin" l="OT earnings" v={pm(oe)} c="#d4a017" />
      </div>
      <Key i="clock" l="OT hours" v={hrs(m.pot) + ' h'} c="#117a45" onClick={() => setLogKind('ot')} sub={m.otDays + ' ' + (m.otDays === 1 ? 'OT day' : 'OT days')} />
      <Key i="no" l="Late Arrival" v={hrs(m.short) + ' h'} c="#b42318" onClick={() => setLogKind('late')} sub={m.lateDays + ' ' + (m.lateDays === 1 ? 'late day' : 'late days')} />

      <div className="hero est">
        <div className="hero-top">
          <small style={{ margin: 0 }}>Estimated total salary</small>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button className="eye-btn np" aria-label="Quick Salary Slip" title="Salary Slip (PDF)" onClick={() => openSlip(ym)}><Icon n="print" /></button>
            <button className={'eye-btn np' + (set.hideSal ? ' on' : '')} aria-label="Hide or show salary" title="Hide / Show salary"
              onClick={() => dispatch({ type: 'set', v: { hideSal: !set.hideSal } })}><Icon n={set.hideSal ? 'eyeo' : 'eye'} /></button>
          </div>
        </div>
        <b>{pm(total)}</b>
        <small>Base + OT{m.eidPay ? ' + Eid ' + pm(m.eidPay) : ''}{aj.bonus ? ' + bonus ' + pm(aj.bonus) : ''}{aj.minus ? ' − adv/ded ' + pm(aj.minus) : ''}{m.adj ? ' − late ' + pm(m.adj) : ''} · estimate only</small>
      </div>

      <button className="more np" onClick={() => setMore(!more)}>{more ? <>See less <Icon n="up" /></> : <>See more <Icon n="down" /></>}</button>
      {more && (
        <>
          <div className="grid" style={{ margin: '0 0 10px' }}>
            <K l="Days present" v={m.present} /><K l="Working hours" v={hrs(m.work) + ' h'} />
            <K l="Hourly OT rate" v={pm(rt)} /><K l="Leave days" v={m.leave} />
          </div>
          <p className="note">Estimated salary only — not an official payroll statement.</p>
        </>
      )}


      <ExpectedCard S={S} ym={ym} m={m} />
      <ExpHome S={S} ym={ym} cur={cur} pm={pm} openExp={openExp} />

      {!isCur && <button className="s np" style={{ margin: '0 0 10px' }} onClick={() => openRep(ym)}>Open full report</button>}
      <div className="qa np">
        {[['plus', 'Add', 'att'], ['cal', 'Calendar', 'cal'], ['rep', 'Report', 'rep'], ['set', 'Settings', 'set']].map(([i, l, v]) => (
          <button key={v} onClick={() => go(v, v === 'att' ? TODAY : undefined)}><Icon n={i} />{l}</button>
        ))}
      </div>

      {m.list.length ? (
        <>
          <h2>Daily summary · {ymName(ym)}{dashAll ? '' : ' · last 7 days'}</h2>
          {shown.length
            ? <div className="card tw"><RecTable list={shown} S={S} rt={rt} /></div>
            : <div className="card note">No records in the last 7 days.</div>}
          {(list.length > wkList.length || dashAll) && <button className="s np" onClick={() => setDashAll(!dashAll)}>{dashAll ? 'See less' : 'See more'}</button>}
        </>
      ) : <div className="card note">No attendance recorded in {ymName(ym)}.</div>}
      {calcOpen && <Calc S={S} close={() => setCalcOpen(false)} />}
      {logKind && <LogPop S={S} kind={logKind} setKind={setLogKind} ym={ym} cur={cur} pm={pm} dispatch={dispatch} close={() => setLogKind('')} edit={(d) => { setLogKind(''); go('att', d); }} />}
    </>
  );
}

function ExpectedCard({ S, ym, m }) {
  const dim = daysInMonth(ym); let n = 0;
  for (let i = 1; i <= dim; i++) {
    const ds = ym + '-' + (i < 10 ? '0' : '') + i, r = S.rec[ds];
    if (dow(ds) === +S.set.weekly || holName(S, ds) || (r && (r.status === 'leave' || r.status === 'custom' || r.status === 'weekly'))) continue;
    n++;
  }
  const sd = +S.set.std, ex = n * sd, wk = Math.max(m.work - m.sun - m.oth, 0), df = wk - ex, raw = ex > 0 ? (wk / ex) * 100 : 0, pc = Math.min(raw, 100), exP = df > 0 && ex > 0 ? (df / ex) * 100 : 0;
  const exLbl = exP > 0 ? (exP < 1 ? exP.toFixed(1) : Math.round(exP)) : '';
  const badge = exP > 0 ? Math.round(raw) + '% (+' + exLbl + '% OT)' : Math.round(pc) + '%';
  return (
    <div className="card"><div className="ew-top"><small className="note">Expected vs Worked</small><span className={'ew-pct' + (df >= 0 ? ' ok' : '')}>{badge}</span></div>
      <div className="row" style={{ marginTop: 8 }}>
        <div><small className="note">Expected</small><b style={{ display: 'block', fontSize: 20 }}>{hrs(ex)} h</b><small className="note">{n} days × {sd} h</small></div>
        <div><small className="note">Worked</small><b style={{ display: 'block', fontSize: 20 }}>{hrs(wk)} h</b></div></div>
      <div className="ew-trk"><div className={'ew-bar' + (df >= 0 ? ' ok' : '')} style={{ '--p': pc + '%' }} /></div>
      <b style={{ color: df >= 0 ? '#117a45' : '#b42318' }}>{df >= 0 ? '+' : '−'}{hrs(Math.abs(df))} h {df >= 0 ? 'beyond expected' : 'to go'}</b></div>
  );
}

function ExpHome({ S, ym, cur, pm, openExp }) {
  const inc = expMonthIncome(S, ym, cur), es = expSum(S, ym), sav = inc - es.spent, pct = inc > 0 ? Math.min(100, Math.round((es.spent / inc) * 100)) : 0;
  const open = () => openExp(ym);
  return (
    <div className="exp-card-home" role="button" tabIndex={0} onClick={open} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && open()}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0, flex: 1 }}>
        <div className="bub" style={{ background: 'color-mix(in srgb,var(--indigo) 14%,transparent)', color: 'var(--indigo)' }}><Icon n="coin" /></div>
        <div style={{ minWidth: 0, flex: 1 }}><small>Expense &amp; Savings · {MON[+ym.slice(5) - 1]}</small>
          <b style={{ color: sav >= 0 ? 'var(--ok)' : 'var(--bad)' }}>{pm(sav)}</b>
          <small>Spent: {pm(es.spent)}{inc > 0 ? ' (' + pct + '%)' : ''}</small>
          {inc > 0 && <div style={{ height: 5, borderRadius: 999, background: 'var(--surf)', marginTop: 6, overflow: 'hidden' }}><div style={{ height: '100%', width: pct + '%', borderRadius: 999, background: pct >= 90 ? 'var(--bad)' : 'linear-gradient(90deg,var(--indigo),var(--gold))' }} /></div>}
        </div></div><span className="ch">›</span></div>
  );
}
