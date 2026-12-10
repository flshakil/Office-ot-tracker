import { useEffect, useRef, useState } from 'react';
import RecTable from './RecTable.jsx';
import { DAYS, MON } from '../lib/defaults.js';
import { dow, hrs, month, money, today, ymAdd, ymName } from '../lib/core.js';
import * as W from '../lib/wallet.js';
import { adjSum, loanDed, snapFor } from '../lib/helpers.js';
import { numWords, repText } from '../lib/reptext.js';
import { drawShareCard } from '../lib/sharecard.js';
import { trs } from '../lib/bengali.js';

/** Shows the print layout (the page CSS hides the app while body has class "pvon"). */
export function usePrintMode() {
  useEffect(() => { document.body.classList.add('pvon'); return () => document.body.classList.remove('pvon'); }, []);
}
const doPrint = () => { try { window.print(); } catch { /* print not available */ } };
const Bar = ({ close, label }) => <div className="pvb np"><button className="s" onClick={close}>‹ Back</button><button onClick={doPrint}>{label}</button></div>;
const Pick = ({ ym, setYM }) => <div className="ps-pick np"><label>Select month</label><input type="month" value={ym} onChange={(e) => e.target.value && setYM(e.target.value)} /></div>;
const Dev = ({ style }) => <div style={style}>Developed by <b style={{ color: '#2F3273' }}>Shakil</b></div>;

export function ReportPrint({ S, ym, setYM, close }) {
  usePrintMode();
  const cur = today(S.set).slice(0, 7), m = month(S, ym), aj = adjSum(S, ym), lnD = loanDed(), sn = snapFor(S, ym, cur), sal = sn.sal != null ? sn.sal : S.set.salary, oe = m.pot * sn.rate;
  const R = (a, b) => <tr><td>{a}</td><td>{b}</td></tr>;
  return (
    <div className="pv"><Bar close={close} label="Print / PDF" />
      <div className="pvp"><Pick ym={ym} setYM={setYM} />
        <h2 style={{ fontSize: 22, margin: 0 }}>Office Report</h2>
        <p style={{ margin: '2px 0 12px' }}>{S.set.name ? <><b>{S.set.name}</b> · </> : null}{ymName(ym)}</p>
        <table className="pvs"><tbody>
          {R('Base salary', money(sal))}{R('Hourly OT rate', money(sn.rate))}{R('Days present', m.present)}{R('Leave days', m.leave)}{R('Working hours', hrs(m.work) + ' h')}{R('OT hours', hrs(m.pot) + ' h')}{R('OT earnings', money(oe))}
          {m.short ? R('Late Arrival', hrs(m.short) + ' h') : null}{m.eidPay ? R('Eid Duty (' + m.eid + 'd × 3)', '+' + money(m.eidPay)) : null}{aj.bonus ? R('Bonus', '+' + money(aj.bonus)) : null}
          {aj.adv ? R('Salary Advance', '−' + money(aj.adv)) : null}{aj.ded ? R('Deductions', '−' + money(aj.ded)) : null}{m.adj ? R('Late deduction', '−' + money(m.adj)) : null}
          {R(<b>Estimated total salary</b>, <b>{money(Math.max(0, sal + oe + m.eidPay - m.adj + aj.net - lnD))}</b>)}
        </tbody></table>
        <h2>Daily records</h2><div className="tw"><RecTable list={m.list.slice().reverse()} S={S} rt={sn.rate} notes print /></div>
        <p className="note">Estimate only, not an official payroll statement.</p>
        <p className="note np">If Print does not open here, use your browser menu (Share, then Print), or copy the report text with Share.</p>
        <Dev style={{ textAlign: 'center', marginTop: 28, paddingTop: 12, borderTop: '1px solid #ddd', fontSize: 12, color: '#666', letterSpacing: '.3px' }} />
      </div></div>
  );
}

export function SalarySlip({ S, ym, setYM, close }) {
  usePrintMode();
  const [mode, setMode] = useState('earned'), TODAY = today(S.set), cur = TODAY.slice(0, 7), isHold = mode === 'hold1';
  const bYM = isHold ? ymAdd(ym, -1) : ym, oYM = isHold ? ymAdd(ym, -2) : ym;
  const mB = month(S, bYM), aj = adjSum(S, bYM), snB = snapFor(S, bYM, cur), sal = snB.sal != null ? snB.sal : S.set.salary;
  const mO = month(S, oYM), snO = snapFor(S, oYM, cur), oe = mO.pot * snO.rate, bMon = MON[+bYM.slice(5) - 1], oMon = MON[+oYM.slice(5) - 1];
  const gross = sal + oe + mB.eidPay + aj.bonus, ded = (mB.adj || 0) + aj.minus, net = Math.max(0, gross - ded);
  const period = isHold ? ymName(ym) + ' (' + bMon + ' Base + ' + oMon + ' OT)' : ymName(ym);
  const basic = isHold ? 'Basic Salary (' + bMon + ')' : 'Basic Salary';
  const otL = isHold ? 'Overtime Earnings (' + oMon + ' · ' + hrs(mO.pot) + ' h × ' + money(snO.rate) + ')' : 'Overtime Earnings (' + hrs(mO.pot) + ' h × ' + money(snO.rate) + ')';
  const eidL = isHold ? 'Eid Duty Extra (' + bMon + ' · ' + mB.eid + 'd × 3d)' : 'Eid Duty Extra (' + mB.eid + ' day × 3d)';
  const Meta = ({ l, v }) => <div><span>{l}</span><b>{v}</b></div>;
  return (
    <div className="pv"><Bar close={close} label="Print / Save PDF" />
      <div className="pvp"><Pick ym={ym} setYM={setYM} />
        <div className="seg np" style={{ marginBottom: 12 }}><button className={mode === 'earned' ? 'on' : ''} onClick={() => setMode('earned')}>Earned (Same Month)</button><button className={mode === 'hold1' ? 'on' : ''} onClick={() => setMode('hold1')}>Paycheck (1-Mo OT Hold)</button></div>
        <div className="ps-box">
          <div className="ps-hd"><div><h2>SALARY SLIP</h2><small>{period}</small></div><div style={{ textAlign: 'right' }}><small>Generated</small><b style={{ color: '#F9DF77', fontSize: 13 }}>{TODAY}</b></div></div>
          <div className="ps-bd">
            <div className="ps-meta">
              <Meta l="Employee" v={S.set.name || '—'} /><Meta l="Pay Period" v={period} /><Meta l={'Days Present (' + bMon + ')'} v={mB.present} /><Meta l={'Leave Days (' + bMon + ')'} v={mB.leave} />
              <Meta l={'Working Hours (' + bMon + ')'} v={hrs(mB.work) + ' h'} /><Meta l={'Payable OT (' + oMon + ')'} v={hrs(mO.pot) + ' h'} /><Meta l={'Hourly OT Rate (' + oMon + ')'} v={money(snO.rate)} />
            </div>
            <table className="ps-tbl"><tbody>
              <tr><th>Earnings</th><th>Amount</th></tr>
              <tr><td>{basic}</td><td>{money(sal)}</td></tr><tr><td>{otL}</td><td>{money(oe)}</td></tr>
              {mB.eidPay ? <tr><td>{eidL}</td><td>{money(mB.eidPay)}</td></tr> : null}{aj.bonus ? <tr><td>Bonus / Allowance</td><td>{money(aj.bonus)}</td></tr> : null}
              <tr className="sub"><td>Gross Earnings</td><td>{money(gross)}</td></tr>
            </tbody></table>
            <table className="ps-tbl"><tbody>
              <tr><th>Deductions</th><th>Amount</th></tr>
              {mB.adj > 0 ? <tr><td>Late Arrival Deduction ({hrs(mB.short)} h)</td><td>−{money(mB.adj)}</td></tr> : null}
              {aj.adv > 0 ? <tr><td>Salary Advance</td><td>−{money(aj.adv)}</td></tr> : null}{aj.ded > 0 ? <tr><td>Other Deductions</td><td>−{money(aj.ded)}</td></tr> : null}
              {ded === 0 ? <tr><td>No Deductions</td><td>৳0.00</td></tr> : null}
              <tr className="sub"><td>Total Deductions</td><td>{ded > 0 ? '−' + money(ded) : '৳0.00'}</td></tr>
            </tbody></table>
            <div className="ps-net"><div><small>NET ESTIMATED PAYABLE</small><b>{money(net)}</b></div><div className="ps-wds">In words: Taka {numWords(net)} Only</div></div>
            <div className="ps-sig"><div>Employee Signature</div><div>Authorized Signature</div></div>
            <p className="note" style={{ textAlign: 'center', margin: '18px 0 4px' }}>Estimated salary slip for personal reference — not an official payroll statement.</p>
            <Dev style={{ textAlign: 'center', marginTop: 8, fontSize: 11.5, color: '#636796' }} />
          </div>
        </div>
        <p className="note np" style={{ marginTop: 10 }}>If Print does not open here, use your browser menu (Share → Print).</p>
      </div></div>
  );
}

export function ShareReport({ S, ym, close, flash, Msg }) {
  const cv = useRef(null), cur = today(S.set).slice(0, 7);
  const text = () => { const t = repText(S, ym, cur); return S.set.lang === 'bn' ? trs(t) : t; };
  useEffect(() => { if (cv.current) drawShareCard(cv.current, S, ym, cur); });
  const dl = () => { const a = document.createElement('a'); a.download = 'Office_Report_' + ym + '.png'; a.href = cv.current.toDataURL('image/png'); a.click(); flash(['ok', 'Report Card PNG downloaded.']); };
  const share = () => {
    const txt = text(), title = 'Office Report · ' + ymName(ym);
    const wa = () => window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank', 'noopener,noreferrer');
    const textOnly = () => { try { navigator.share({ title, text: txt }); return true; } catch { return false; } };
    if (navigator.share && cv.current.toBlob) cv.current.toBlob((blob) => {
      try { const f = new File([blob], 'Office_Report_' + ym + '.png', { type: 'image/png' }); if (navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ title, text: txt, files: [f] }); return; } } catch { /* try text */ }
      if (!textOnly()) wa();
    }); else if (navigator.share) { if (!textOnly()) wa(); } else wa();
  };
  return (
    <div className="ov np"><div className="ovh"><button onClick={close}>‹ Back</button><b>Share Report</b><span style={{ width: 56 }} /></div>
      <div className="ovb">{Msg}<div className="bdg-wrap"><canvas ref={cv} className="bdg-cv" />
        <div className="row" style={{ width: '100%', maxWidth: 380 }}><button onClick={dl}>Download PNG</button><button className="s" onClick={share}>Share</button></div></div></div></div>
  );
}

const MONF = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const Gen = ({ d }) => <div style={{ textAlign: 'right' }}><small>Generated</small><b style={{ color: '#F9DF77', fontSize: 13 }}>{d}</b></div>;
const Meta = ({ l, v }) => <div><span>{l}</span><b>{v}</b></div>;
const Foot = ({ note }) => <><div className="ps-sig"><div>Prepared By</div><div>Verified By</div></div><p className="note" style={{ textAlign: 'center', margin: '18px 0 4px' }}>{note}</p><Dev style={{ textAlign: 'center', marginTop: 8, fontSize: 11.5, color: '#636796' }} /></>;
const Words = ({ n }) => <div className="ps-wds">In words: Taka {numWords(n)} Only</div>;

export function ExpensePrint({ S, isY, wallet, setWallet, close }) {
  usePrintMode();
  const set = S.set, TODAY = today(set), cur = TODAY.slice(0, 7);
  const [ym, setYm] = useState(wallet.expYM || cur), [y, setY] = useState((wallet.expYM || cur).slice(0, 4));
  const pct = (spent, inc) => (inc > 0 ? Math.max(0, 100 - Math.min(100, Math.round((spent / inc) * 100))) : 0);
  if (isY) {
    const ys = W.expYearSum(S, y, cur), sp = pct(ys.spent, ys.inc);
    return (
      <div className="pv"><Bar close={close} label="Print / PDF" />
        <div className="pvp">
          <div className="ps-pick np"><label>Select year</label><div className="row" style={{ flex: 1, alignItems: 'center' }}>
            <button className="s" style={{ flex: '0 0 44px', minHeight: 38, padding: 4 }} onClick={() => setY(String(+y - 1))}>‹</button><b style={{ textAlign: 'center', color: '#202354' }}>{y}</b>
            <button className="s" style={{ flex: '0 0 44px', minHeight: 38, padding: 4 }} onClick={() => setY(String(+y + 1))}>›</button></div></div>
          <div className="ps-box ps-exp"><div className="ps-hd"><div><h2>YEARLY EXPENSE &amp; SAVINGS</h2><small>{y}</small></div><Gen d={TODAY} /></div>
            <div className="ps-bd">
              <div className="ps-meta"><Meta l="Name" v={set.name || '—'} /><Meta l="Year" v={y} /><Meta l="Total Salary" v={money(ys.inc)} /><Meta l="Total Spent" v={money(ys.spent)} /><Meta l="Saved" v={sp + '%'} /><Meta l="Entries" v={ys.list.length} /></div>
              <table className="ps-tbl"><tbody><tr><th>Month</th><th>Salary</th><th>Spent</th><th>Savings</th></tr>
                {ys.months.length ? <>{ys.months.map((m) => <tr key={m.ym}><td>{MONF[m.i]}</td><td>{money(m.inc)}</td><td>{money(m.spent)}</td><td><b>{money(m.sav)}</b></td></tr>)}
                  <tr className="sub"><td>Total</td><td>{money(ys.inc)}</td><td>{money(ys.spent)}</td><td>{money(ys.sav)}</td></tr></> : <tr><td colSpan="4">No records in {y}.</td></tr>}</tbody></table>
              <div className="ps-net"><div><small>YEARLY NET SAVINGS</small><b style={{ color: ys.sav >= 0 ? '#2F3273' : '#b42318' }}>{money(ys.sav)}</b></div>{ys.sav >= 0 ? <Words n={ys.sav} /> : null}</div>
              <Foot note="Personal yearly expense & savings statement for reference." />
            </div></div>
          <p className="note np" style={{ marginTop: 10 }}>If Print does not open here, use your browser menu (Share, then Print).</p>
        </div></div>
    );
  }
  const ei = W.expInfo(S, ym, cur), inc = ei.inc, es = W.expSum(S, ym), sav = inc - es.spent, sp = pct(es.spent, inc);
  return (
    <div className="pv"><Bar close={close} label="Print / PDF" />
      <div className="pvp">
        <div className="ps-pick np"><label>Select month</label><input type="month" value={ym} onChange={(e) => { if (e.target.value) { setYm(e.target.value); setY(e.target.value.slice(0, 4)); setWallet({ ...wallet, expYM: e.target.value }); } }} /></div>
        <div className="ps-box ps-exp"><div className="ps-hd"><div><h2>EXPENSE &amp; SAVINGS</h2><small>{ymName(ym)}</small></div><Gen d={TODAY} /></div>
          <div className="ps-bd">
            <div className="ps-meta"><Meta l="Name" v={set.name || '—'} /><Meta l="Period" v={ymName(ym)} /><Meta l="Salary Received" v={money(inc)} /><Meta l="Total Spent" v={money(es.spent)} /><Meta l="Saved" v={sp + '%'} /><Meta l="Entries" v={es.list.length} /></div>
            <table className="ps-tbl"><tbody><tr><th>Summary</th><th>Amount</th></tr>
              <tr><td>Salary Received<br /><small className="note">{ei.subRaw}</small></td><td>{money(inc)}</td></tr><tr><td>Total Spent</td><td>−{money(es.spent)}</td></tr>
              <tr className="sub"><td>Remaining Savings</td><td>{money(sav)}</td></tr></tbody></table>
            <table className="ps-tbl"><tbody><tr><th>Expense Details</th><th>Amount</th></tr>
              {es.list.length ? <>{es.list.map((x, i) => <tr key={(x.fromLoan ? 'l' : 'e') + x.id}><td>{i + 1}. {x.date} · <b>{x.cat}</b>{x.note ? <><br /><small className="note">{x.note}</small></> : null}</td><td>{money(x.amount)}</td></tr>)}
                <tr className="sub"><td>Total Spent ({es.list.length})</td><td>{money(es.spent)}</td></tr></> : <tr><td colSpan="2">No expenses recorded in {ymName(ym)}.</td></tr>}</tbody></table>
            <div className="ps-net"><div><small>REMAINING SAVINGS</small><b style={{ color: sav >= 0 ? '#2F3273' : '#b42318' }}>{money(sav)}</b></div>{sav >= 0 ? <Words n={sav} /> : null}</div>
            <Foot note="Personal expense & savings statement for reference." />
          </div></div>
        <p className="note np" style={{ marginTop: 10 }}>If Print does not open here, use your browser menu (Share, then Print).</p>
      </div></div>
  );
}

export function LoanPrint({ S, wallet, setWallet, close }) {
  usePrintMode();
  const TODAY = today(S.set), isLend = wallet.tab === 'lend', ls = isLend ? S.lends || [] : S.loans || [], [ym, setYm] = useState('');
  let tot = 0, paid = 0, moPaid = 0, act = 0, doneC = 0;
  ls.forEach((x) => { const pd = W.loanPaidSum(x); tot += x.total; paid += pd; if (pd >= x.total) doneC++; else act++; if (ym) (Array.isArray(x.pays) ? x.pays : []).forEach((p) => { if (p.date && p.date.slice(0, 7) === ym) moPaid += +p.amount || 0; }); });
  const rem = Math.max(0, tot - paid), mn = ym ? MON[+ym.slice(5) - 1] : '', hist = [];
  ls.forEach((x) => {
    const pays = (Array.isArray(x.pays) ? x.pays : []).filter((p) => !ym || (p.date && p.date.slice(0, 7) === ym)).sort((a, b) => (a.date < b.date ? 1 : -1));
    if (!pays.length) return; let sub = 0; pays.forEach((p) => { sub += +p.amount || 0; });
    hist.push(<table className="ps-tbl" style={{ marginTop: 6 }} key={x.id}><tbody><tr><th>{x.name} · {isLend ? 'Received' : 'Paid'} History{ym ? ' (' + mn + ')' : ''}</th><th>Amount</th></tr>
      {pays.map((p, i) => <tr key={p.id}><td>{i + 1}. {p.date}{p.note ? ' · ' + p.note : ''}</td><td>{money(p.amount)}</td></tr>)}<tr className="sub"><td>Subtotal</td><td>{money(sub)}</td></tr></tbody></table>);
  });
  return (
    <div className="pv"><Bar close={close} label="Print / PDF" />
      <div className="pvp">
        <div className="ps-pick np"><label>Select month</label><input type="month" value={ym || TODAY.slice(0, 7)} onChange={(e) => e.target.value && setYm(e.target.value)} />
          <button className="s" style={{ width: 'auto', minHeight: 40, padding: '6px 12px', flex: 'none', background: ym ? '#F3F4FC' : '#2F3273', color: ym ? '#2F3273' : '#FFFFFF', borderColor: '#DCDFF2' }} onClick={() => setYm('')}>All</button></div>
        <div className="seg np" style={{ marginBottom: 12 }}><button className={wallet.tab === 'loan' ? 'on' : ''} onClick={() => setWallet({ ...wallet, tab: 'loan' })}>My Loans</button><button className={wallet.tab === 'lend' ? 'on' : ''} onClick={() => setWallet({ ...wallet, tab: 'lend' })}>Lend (Paona)</button></div>
        <div className={'ps-box ' + (isLend ? 'ps-lend' : 'ps-loan')}><div className="ps-hd"><div><h2>{isLend ? 'LEND (PAONA) REPORT' : 'LOAN REPORT'}</h2><small>{ym ? ymName(ym) : 'All Time Summary'}</small></div><Gen d={TODAY} /></div>
          <div className="ps-bd">
            <div className="ps-meta"><Meta l="Name" v={S.set.name || '—'} /><Meta l="Period" v={ym ? ymName(ym) : 'All Time'} /><Meta l="Active" v={act} /><Meta l={isLend ? 'Settled' : 'Paid Off'} v={doneC} />
              <Meta l={isLend ? 'Total Lent' : 'Total Loan'} v={money(tot)} /><Meta l={isLend ? 'Total Received' : 'Total Paid'} v={money(paid)} />{ym ? <Meta l={(isLend ? 'Received' : 'Paid') + ' (' + mn + ')'} v={money(moPaid)} /> : null}</div>
            <table className="ps-tbl"><tbody><tr><th>{isLend ? 'Person' : 'Source'}</th><th>Total</th><th>{isLend ? 'Received' : 'Paid'}</th><th>Remaining</th></tr>
              {ls.length ? <>{ls.map((x, i) => { const pd = W.loanPaidSum(x), rm = Math.max(0, x.total - pd); return <tr key={x.id}><td>{i + 1}. {x.name}{x.date ? <> <small className="note">({x.date})</small></> : null}</td><td>{money(x.total)}</td><td>{money(pd)}</td><td><b>{money(rm)}</b></td></tr>; })}
                <tr className="sub"><td>Total</td><td>{money(tot)}</td><td>{money(paid)}</td><td>{money(rem)}</td></tr></> : <tr><td colSpan="4">No records.</td></tr>}</tbody></table>
            {hist.length ? hist : ym ? <p className="note" style={{ margin: '6px 0 12px' }}>No {isLend ? 'repayments' : 'payments'} in {ymName(ym)}.</p> : null}
            <div className="ps-net"><div><small>{isLend ? 'TOTAL PAONA REMAINING' : 'TOTAL REMAINING LOAN'}</small><b>{money(rem)}</b></div><Words n={rem} /></div>
            <Foot note={'Personal ' + (isLend ? 'lend' : 'loan') + ' statement for reference.'} />
          </div></div>
        <p className="note np" style={{ marginTop: 10 }}>If Print does not open here, use your browser menu (Share → Print).</p>
      </div></div>
  );
}

export function LeavePrint({ S, y, sel, setSel, close }) {
  usePrintMode();
  const all = sel === 'y', mi = all ? -1 : +sel;
  const l = Object.keys(S.rec).filter((d) => d.slice(0, 4) === y && S.rec[d].status === 'leave' && (all || +d.slice(5, 7) - 1 === mi)).sort();
  const title = all ? 'Leave Report · ' + y : 'Leave Report · ' + MONF[mi] + ' ' + y;
  const c = Array(12).fill(0); l.forEach((d) => { c[+d.slice(5, 7) - 1]++; });
  return (
    <div className="pv"><Bar close={close} label="Print / PDF" />
      <div className="pvp">
        <div className="ps-pick np"><label>Select month</label>
          <select style={{ background: '#F3F4FC', color: '#202354', border: '1.5px solid #DCDFF2', minHeight: 40, padding: '6px 10px', borderRadius: 12, fontWeight: 700 }} value={sel} onChange={(e) => setSel(e.target.value)}>
            <option value="y">Whole year {y}</option>{MONF.map((m, i) => <option key={m} value={String(i)}>{m} {y}</option>)}</select></div>
        <h2 style={{ fontSize: 22, margin: 0 }}>{title}</h2>
        {S.set.name ? <p style={{ margin: '2px 0 0' }}><b>{S.set.name}</b></p> : null}
        <p style={{ margin: '2px 0 12px' }}>Total leave: <b>{l.length}{l.length === 1 ? ' day' : ' days'}</b></p>
        {all && <><h2>Month-wise summary</h2><table className="pvs"><tbody><tr><td><b>Month</b></td><td><b>Leave days</b></td></tr>{c.map((n, i) => <tr key={i}><td>{MONF[i]}</td><td>{n}</td></tr>)}<tr><td><b>Total</b></td><td><b>{l.length}</b></td></tr></tbody></table></>}
        <h2>Leave dates</h2>
        {l.length ? <div className="tw"><table><tbody><tr><th>No.</th><th>Date</th><th>Day</th><th>Note</th></tr>{l.map((d, i) => <tr key={d}><td>{i + 1}</td><td>{+d.slice(8)} {MON[+d.slice(5, 7) - 1]} {y}</td><td>{DAYS[dow(d)]}</td><td>{S.rec[d].notes}</td></tr>)}</tbody></table></div> : <p className="note">No leave recorded.</p>}
        <p className="note np">If Print does not open here, use your browser menu (Share, then Print).</p>
        <Dev style={{ textAlign: 'center', marginTop: 28, paddingTop: 12, borderTop: '1px solid #ddd', fontSize: 12, color: '#666', letterSpacing: '.3px' }} />
      </div></div>
  );
}
