import { useState } from 'react';
import Icon from './Icon.jsx';
import { MON } from '../lib/defaults.js';
import { today, ymAdd, ymName } from '../lib/core.js';
import * as W from '../lib/wallet.js';

const EyeBtn = ({ set, dispatch, onPrint, label }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
    {onPrint && <button className="eye-btn np" onClick={onPrint} aria-label={label} title="Print / PDF"><Icon n="print" /></button>}
    <button className={'eye-btn np' + (set.hideSal ? ' on' : '')} onClick={() => dispatch({ type: 'set', v: { hideSal: !set.hideSal } })} aria-label="Hide or show salary"><Icon n={set.hideSal ? 'eyeo' : 'eye'} /></button>
  </div>
);
const Back = ({ go }) => <button className="s" style={{ width: 'auto', minHeight: 36, padding: '6px 12px' }} onClick={() => go('menu')}>‹ Wallet</button>;
const Head = ({ icon, title, go }) => <div className="row np" style={{ alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}><h1 style={{ margin: 0 }}><Icon n={icon} /> {title}</h1><Back go={go} /></div>;

export default function Wallet({ S, dispatch, api, Msg, money, wallet, setWallet, openPay, openPrint }) {
  const set = S.set, TODAY = today(set), cur = TODAY.slice(0, 7);
  const pm = (n) => (set.hideSal ? '৳••••••' : money(n));
  const [ask, setAsk] = useState(null);
  const go = (tab) => setWallet({ ...wallet, tab, loanOpen: null, editId: null, payEditId: null });
  const ctx = { S, set, TODAY, cur, pm, api, dispatch, Msg, wallet, setWallet, go, openPay, openPrint, confirm: setAsk };
  const banner = S.demo ? <div className="banner">Demo data is loaded — not real records. Clear it in Settings.</div> : null;
  const tab = wallet.tab;
  return (
    <>
      {banner}
      {tab === 'menu' && <Menu {...ctx} />}
      {tab === 'exp' && <Expenses {...ctx} />}
      {tab === 'loan' && <Items {...ctx} kind="loans" />}
      {tab === 'lend' && <Items {...ctx} kind="lends" />}
      {ask && (
        <div className="cf-bg" onClick={(e) => e.target === e.currentTarget && setAsk(null)}><div className="cf-box">
          <h3>{ask.title}</h3><p>{ask.msg}</p>
          <div className="row"><button className="s" onClick={() => setAsk(null)}>Cancel</button><button className="d" onClick={() => { const fn = ask.fn; setAsk(null); fn(); }}>Delete</button></div>
        </div></div>
      )}
    </>
  );
}

function Menu({ S, set, cur, pm, go, dispatch, Msg, openPay }) {
  const inc = W.expMonthIncome(S, cur, cur), es = W.expSum(S, cur), sav = inc - es.spent;
  const lRem = Math.max(0, S.loans.reduce((a, x) => a + x.total - W.loanPaidSum(x), 0)), pRem = Math.max(0, S.lends.reduce((a, x) => a + x.total - W.loanPaidSum(x), 0));
  const Btn = ({ onClick, bg, c, i, t, sub }) => (
    <button className="wlt-btn" onClick={onClick}><div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
      <div className="bub" style={{ background: `color-mix(in srgb,${bg} 15%,transparent)`, color: c }}><Icon n={i} /></div>
      <div style={{ minWidth: 0 }}><b>{t}</b><small>{sub}</small></div></div><span className="ch">›</span></button>
  );
  return (
    <>
      <div className="row np" style={{ alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <h1 style={{ margin: 0 }}><Icon n="wallet" /> Wallet</h1>
        <button className={'eye-btn np' + (set.hideSal ? ' on' : '')} style={{ background: 'var(--card)', color: 'var(--tx)', borderColor: 'var(--bd)' }} onClick={() => dispatch({ type: 'set', v: { hideSal: !set.hideSal } })} aria-label="Hide or show salary"><Icon n={set.hideSal ? 'eyeo' : 'eye'} /></button>
      </div>
      {Msg}
      <Btn onClick={() => go('exp')} bg="var(--indigo)" c="var(--indigo)" i="coin" t="Expense & Savings" sub={`${MON[+cur.slice(5) - 1]} Savings: ${pm(sav)} · Spent: ${pm(es.spent)}`} />
      <Btn onClick={() => go('loan')} bg="#d4a017" c="#d4a017" i="wallet" t="Loan & Lend (Paona)" sub={`Loan: ${pm(lRem)} · Paona: ${pm(pRem)}`} />
      <Btn onClick={openPay} bg="var(--ok)" c="var(--ok)" i="coin" t="Payment QR Card" sub={(set.payMethod || 'bKash') + ' · Tap to set number'} />
    </>
  );
}

function Seg({ tab, go }) {
  return <div className="seg np"><button className={tab === 'loan' ? 'on' : ''} onClick={() => go('loan')}>My Loans</button><button className={tab === 'lend' ? 'on' : ''} onClick={() => go('lend')}>Lend (Paona)</button></div>;
}

const Row2 = ({ children }) => <div className="row">{children}</div>;

function Expenses({ S, set, TODAY, cur, pm, api, dispatch, Msg, wallet, setWallet, go, openPrint, confirm }) {
  const [mode, setMode] = useState('m'), [cat, setCat] = useState('Food'), [editId, setEditId] = useState(null), [f, setF] = useState({ amount: '', date: '', note: '' }), [ef, setEf] = useState({});
  const ym = wallet.expYM || cur, y = ym.slice(0, 4);
  const printIt = () => openPrint(mode === 'y' ? 'expy' : 'expm');
  const setYM = (v) => setWallet({ ...wallet, expYM: v });
  const seg = <div className="seg np"><button className={mode === 'm' ? 'on' : ''} onClick={() => setMode('m')}>Monthly</button><button className={mode === 'y' ? 'on' : ''} onClick={() => setMode('y')}>Yearly</button></div>;
  const hdr = <Head icon="coin" title="Expense & Savings" go={go} />;
  if (mode === 'y') {
    const ys = W.expYearSum(S, y, cur), pct = ys.inc > 0 ? Math.min(100, Math.round((ys.spent / ys.inc) * 100)) : 0, savPct = ys.inc > 0 ? Math.max(0, 100 - pct) : 0;
    return (
      <>{hdr}{Msg}{seg}
        <div className="row np" style={{ alignItems: 'center', marginBottom: 10 }}>
          <button className="s" style={{ flex: '0 0 52px' }} onClick={() => setYM(String(+y - 1) + '-' + ym.slice(5))}>‹</button><h2 style={{ textAlign: 'center', margin: 0 }}>{y}</h2>
          <button className="s" style={{ flex: '0 0 52px' }} onClick={() => setYM(String(+y + 1) + '-' + ym.slice(5))}>›</button></div>
        <div className="hero est"><div className="hero-top"><small style={{ margin: 0 }}>Yearly Savings · {y}</small><EyeBtn set={set} dispatch={dispatch} onPrint={printIt} label="Print Yearly Expense" /></div>
          <b style={{ color: ys.sav >= 0 ? '#F9DF77' : '#FFB4B4' }}>{pm(ys.sav)}</b>
          <div className="exp-sum"><div><small>Salary</small><b>{pm(ys.inc)}</b></div><div><small>Spent</small><b>{pm(ys.spent)}</b></div><div><small>Saved</small><b>{savPct}%</b></div></div></div>
        {ys.months.length ? <div className="card tw"><h3><Icon n="cal" /> Month-wise summary</h3>
          <table style={{ marginTop: 8 }}><thead><tr><th>Month</th><th>Salary</th><th>Spent</th><th>Savings</th></tr></thead><tbody>
            {ys.months.map((m) => <tr key={m.ym} style={{ cursor: 'pointer' }} onClick={() => { setYM(m.ym); setMode('m'); }}><td><b>{MON[m.i]}</b></td><td>{pm(m.inc)}</td><td className="adj-neg">{pm(m.spent)}</td><td className={m.sav >= 0 ? 'adj-pos' : 'adj-neg'}>{pm(m.sav)}</td></tr>)}</tbody></table></div>
          : <div className="card note">No expenses or records in {y}.</div>}
        <button className="np" style={{ marginTop: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }} onClick={printIt}><Icon n="print" /> Print / PDF ({y})</button>
      </>
    );
  }
  const ei = W.expInfo(S, ym, cur), inc = ei.inc, es = W.expSum(S, ym), sav = inc - es.spent, pct = inc > 0 ? Math.min(100, Math.round((es.spent / inc) * 100)) : 0, savPct = inc > 0 ? Math.max(0, 100 - pct) : 0;
  const mn = (v) => MON[+v.slice(5) - 1];
  const sub = ei.same ? `${mn(ym)} Base ${pm(ei.base)} + OT ${pm(ei.ot)}` : `${mn(ei.baseYM)} Base: ${pm(ei.base)} + ${mn(ei.otYM)} OT: ${pm(ei.ot)}`;
  const defDate = ym === cur ? TODAY : ym + '-01';
  const add = () => { if (api.apply((s) => W.addExpense(s, { ...f, cat, date: f.date || defDate }, TODAY))) { setYM((f.date || defDate).slice(0, 7)); setF({ amount: '', date: '', note: '' }); } };
  return (
    <>{hdr}{Msg}{seg}
      <div className="row np" style={{ alignItems: 'center', marginBottom: 10 }}>
        <button className="s" style={{ flex: '0 0 52px' }} onClick={() => setYM(ymAdd(ym, -1))}>‹</button><h2 style={{ textAlign: 'center', margin: 0 }}>{ymName(ym)}</h2>
        <button className="s" style={{ flex: '0 0 52px' }} onClick={() => setYM(ymAdd(ym, 1))}>›</button></div>
      <div className="hero est"><div className="hero-top"><small style={{ margin: 0 }}>Remaining Savings · {ymName(ym)}</small><EyeBtn set={set} dispatch={dispatch} onPrint={printIt} label="Print Monthly Expense" /></div>
        <b style={{ color: sav >= 0 ? '#F9DF77' : '#FFB4B4' }}>{pm(sav)}</b>
        <div className="exp-sum"><div><small>Received</small><b>{pm(inc)}</b></div><div><small>Spent</small><b>{pm(es.spent)}</b></div><div><small>Saved</small><b>{savPct}%</b></div></div>
        <div className="exp-brk-sub">{sub}</div></div>
      {ei.held > 0 && <div className="exp-held"><span>⏳ Held OT ({mn(ei.heldYM)}) → Next month</span><b>{pm(ei.held)}</b></div>}
      <div className="card"><h3><Icon n="plus" /> Add Expense</h3>
        <label>Category</label><div className="exp-cats">{W.EXP_CATS.map((c) => <button key={c} type="button" className={'exp-cat' + (cat === c ? ' on' : '')} onClick={() => setCat(c)}>{c}</button>)}</div>
        <Row2><div><label>Amount (৳)</label><input type="number" min="1" step="1" inputMode="decimal" placeholder="e.g. 500" value={f.amount} onChange={(e) => setF({ ...f, amount: e.target.value })} /></div>
          <div><label>Date</label><input type="date" value={f.date || defDate} onChange={(e) => setF({ ...f, date: e.target.value })} /></div></Row2>
        <label>Note (optional)</label><input maxLength={40} placeholder="e.g. House rent / Bazar / Bill" value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} />
        <button style={{ marginTop: 10 }} onClick={add}>Add Expense</button></div>
      <div className="card"><h3><Icon n="wallet" /> Expense History ({es.list.length})</h3>
        {es.list.length ? es.list.map((x) => {
          if (!x.fromLoan && editId === x.id) return (
            <div className="ed-box np" key={'e' + x.id}><Row2><div><label>Category</label><select value={ef.cat} onChange={(e) => setEf({ ...ef, cat: e.target.value })}>{W.EXP_CATS.map((c) => <option key={c}>{c}</option>)}</select></div>
              <div><label>Amount (৳)</label><input type="number" min="1" step="1" inputMode="decimal" value={ef.amount} onChange={(e) => setEf({ ...ef, amount: e.target.value })} /></div></Row2>
              <Row2><div><label>Date</label><input type="date" value={ef.date} onChange={(e) => setEf({ ...ef, date: e.target.value })} /></div><div><label>Note</label><input maxLength={40} value={ef.note} onChange={(e) => setEf({ ...ef, note: e.target.value })} /></div></Row2>
              <div className="row" style={{ marginTop: 8 }}><button className="s" onClick={() => setEditId(null)}>Cancel</button>
                <button onClick={() => { if (api.apply((s) => W.editExpense(s, x.id, ef, TODAY))) { setEditId(null); setYM(ef.date.slice(0, 7) || ym); } }}>Update</button></div></div>);
          return (
            <div className="adj" key={(x.fromLoan ? 'l' : 'e') + x.id}><span style={{ minWidth: 0 }}><span className={'adj-tag ' + (x.fromLoan ? 'd' : 'a')}>{x.cat}</span><span className="note">{x.date}{x.note ? ' · ' + x.note : ''}</span></span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, flex: 'none' }}><span className="adj-neg">−{pm(x.amount)}</span>
                <button className="ed-ic np" aria-label="Edit" title="Edit" onClick={() => x.fromLoan ? setWallet({ ...wallet, tab: 'loan', loanOpen: x.lid, payEditId: x.id }) : (setEf({ cat: x.cat, amount: x.amount, date: x.date, note: x.note }), setEditId(x.id))}>✎</button>
                <button className="x np" aria-label="Delete" onClick={() => confirm(x.fromLoan ? { title: 'Delete payment?', msg: 'Remove this payment record from history?', fn: () => api.apply((s) => W.deletePay(s, 'loans', x.lid, x.id)) } : { title: 'Delete expense?', msg: 'Remove this expense entry?', fn: () => api.apply((s) => W.deleteExpense(s, x.id)) })}>×</button></span></div>);
        }) : <p className="note" style={{ margin: '6px 0' }}>No expenses recorded in {ymName(ym)}.</p>}</div>
      <button className="np" style={{ marginTop: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }} onClick={printIt}><Icon n="print" /> Print / PDF ({MON[+ym.slice(5) - 1]})</button>
    </>
  );
}

const CFG = {
  loans: { icon: 'wallet', title: 'Loan', heroL: 'Total remaining loan', heroS: (a, p, t, pm) => `${a} active · Paid ${pm(p)} of ${pm(t)}`, list: 'My Loans', empty: 'No loans added yet.', tot: 'Total', paid: 'Paid', remC: 'var(--bad)', sign: '−', btn: 'Pay', go: '+ Pay', histT: 'Payment history', noHist: 'No payments recorded yet.', payPH: 'Pay amount (৳)', notePH: 'Payment note (optional, e.g. bKash / Cash)', nameL: 'Loan name', totL: 'Total loan (৳)', srcL: 'Loan from (Source)', chips: [['Bank', 'Bank Loan'], ['bKash', 'bKash Loan'], ['Office', 'Office Loan'], ['Personal', 'Personal Loan']], namePH: 'e.g. Bank Loan / bKash Loan', amtL: 'Total loan', addB: 'Add Loan', printL: 'Print / PDF (Loan)', delT: 'Delete loan?', delM: (n) => `Delete "${n || 'Loan'}" and all its payment history?`, delPT: 'Delete payment?' },
  lends: { icon: 'wallet', title: 'Lend (Paona)', heroL: 'Total Paona (To Receive)', heroS: (a, p, t, pm) => `${a} active · Received ${pm(p)} of ${pm(t)}`, list: 'Paona List', empty: 'No lent money recorded yet.', tot: 'Lent', paid: 'Received', remC: 'var(--pri)', sign: '+', btn: 'Receive', go: '+ Receive', histT: 'Received history', noHist: 'No repayments received yet.', payPH: 'Receive amount (৳)', notePH: 'Note (optional, e.g. bKash / Cash)', nameL: 'Person / Name', totL: 'Total lent (৳)', srcL: 'Lent to (Person)', chips: [['Friend', 'Friend'], ['Colleague', 'Colleague'], ['Family', 'Family'], ['Relative', 'Relative']], namePH: 'e.g. Shakil / Friend', amtL: 'Amount (৳)', addB: 'Add Lend', printL: 'Print / PDF (Lend)', delT: 'Delete lend entry?', delM: (n) => `Delete "${n || 'Person'}" and all its repayment history?`, delPT: 'Delete repayment?' },
};

function Items({ S, kind, TODAY, pm, api, dispatch, Msg, wallet, setWallet, go, openPrint, confirm, set }) {
  const printIt = () => openPrint('ln');
  const c = CFG[kind], ls = S[kind], isLend = kind === 'lends';
  const [editId, setEditId] = useState(null), [ef, setEf] = useState({}), [pf, setPf] = useState({}), [pef, setPef] = useState({}), [nf, setNf] = useState({ name: '', total: '', date: TODAY });
  const open = wallet.loanOpen, payEdit = wallet.payEditId;
  const setOpen = (v) => setWallet({ ...wallet, loanOpen: v, payEditId: null });
  let tot = 0, paid = 0, act = 0; ls.forEach((x) => { const p = W.loanPaidSum(x); tot += x.total; paid += p; if (p < x.total) act++; });
  const rem = Math.max(0, tot - paid);
  const key = (id, k) => pf[id + k] ?? (k === 'd' ? TODAY : '');
  const setP = (id, k, v) => setPf({ ...pf, [id + k]: v });
  return (
    <>
      <Head icon={c.icon} title={c.title} go={go} />{Msg}<Seg tab={isLend ? 'lend' : 'loan'} go={go} />
      <div className="hero est"><div className="hero-top"><small style={{ margin: 0 }}>{c.heroL}</small><EyeBtn set={set} dispatch={dispatch} onPrint={printIt} label="Print Report" /></div><b>{pm(rem)}</b><small>{c.heroS(act, paid, tot, pm)}</small></div>
      <div className="card"><h3><Icon n={isLend ? 'coin' : 'wallet'} /> {c.list}</h3>
        {ls.length ? ls.map((ln) => {
          const pd = W.loanPaidSum(ln), r = Math.max(0, ln.total - pd), pct = ln.total > 0 ? Math.min(100, Math.round((pd / ln.total) * 100)) : 100, done = r <= 0, isOpen = open === ln.id;
          const pays = (Array.isArray(ln.pays) ? ln.pays : []).slice().sort((a, b) => (a.date < b.date ? 1 : -1));
          return (
            <div className="ln-item" key={ln.id}>
              <div className="ln-top"><div><b>{ln.name}</b><div className="note">{c.tot}: {pm(ln.total)}{isLend && ln.date ? ' · ' + ln.date : ''}{done ? (isLend ? ' · ✓ Settled' : ' · ✓ Paid Off') : ''}</div></div>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}>
                  <button className="ed-ic np" aria-label="Edit" title="Edit" onClick={() => { setEf({ name: ln.name, total: ln.total }); setEditId(editId === ln.id ? null : ln.id); }}>✎</button>
                  <button className="x np" aria-label="Delete" onClick={() => confirm({ title: c.delT, msg: c.delM(ln.name), fn: () => api.apply((s) => W.deleteItem(s, kind, ln.id)) })}>×</button></span></div>
              {editId === ln.id && <div className="ed-box np"><label>{c.nameL}</label><input maxLength={30} value={ef.name} onChange={(e) => setEf({ ...ef, name: e.target.value })} />
                <label>{c.totL}</label><input type="number" min="1" step="1" inputMode="decimal" value={ef.total} onChange={(e) => setEf({ ...ef, total: e.target.value })} />
                <div className="row" style={{ marginTop: 8 }}><button className="s" onClick={() => setEditId(null)}>Cancel</button><button onClick={() => { if (api.apply((s) => W.editItem(s, kind, ln.id, ef))) setEditId(null); }}>Update</button></div></div>}
              <div className="ln-meta"><span>{c.paid}: <b style={{ color: 'var(--ok)' }}>{pm(pd)}</b></span><span>Remaining: <b style={{ color: done ? 'var(--ok)' : c.remC }}>{pm(r)}</b></span></div>
              <div className="ln-trk"><div className={'ln-bar' + (done ? ' done' : '')} style={{ width: pct + '%' }} /></div>
              <button className="ln-tgl np" onClick={() => setOpen(isOpen ? null : ln.id)}>{isOpen ? 'Hide details ▴' : done ? `View history (${pays.length}) ▾` : `${c.btn} / History${pays.length ? ` (${pays.length})` : ''} ▾`}</button>
              {isOpen && <>
                {!done && <>
                  <div className="ln-pay np"><input type="number" min="1" step="1" inputMode="decimal" placeholder={c.payPH} value={key(ln.id, 'a')} onChange={(e) => setP(ln.id, 'a', e.target.value)} />
                    <input type="date" value={key(ln.id, 'd')} onChange={(e) => setP(ln.id, 'd', e.target.value)} />
                    <button onClick={() => { if (api.apply((s) => W.addPay(s, kind, ln.id, { amount: key(ln.id, 'a'), date: key(ln.id, 'd'), note: key(ln.id, 'n') }, TODAY))) setPf({}); }}>{c.go}</button></div>
                  <input className="np" style={{ marginTop: 6, minHeight: 36, padding: '6px 9px', fontSize: 12.5 }} maxLength={40} placeholder={c.notePH} value={key(ln.id, 'n')} onChange={(e) => setP(ln.id, 'n', e.target.value)} /></>}
                {pays.length ? <div className="ln-hist"><small className="note" style={{ fontWeight: 700 }}>{c.histT} ({pays.length})</small>
                  {pays.map((p) => payEdit === p.id ? (
                    <div className="ed-box np" key={p.id}><div className="row"><div><label>Amount (৳)</label><input type="number" min="1" step="1" inputMode="decimal" value={pef.amount} onChange={(e) => setPef({ ...pef, amount: e.target.value })} /></div><div><label>Date</label><input type="date" value={pef.date} onChange={(e) => setPef({ ...pef, date: e.target.value })} /></div></div>
                      <label>Note</label><input maxLength={40} value={pef.note} onChange={(e) => setPef({ ...pef, note: e.target.value })} />
                      <div className="row" style={{ marginTop: 8 }}><button className="s" onClick={() => setWallet({ ...wallet, payEditId: null })}>Cancel</button><button onClick={() => { if (api.apply((s) => W.editPay(s, kind, ln.id, p.id, pef, TODAY))) setWallet({ ...wallet, payEditId: null }); }}>Update</button></div></div>
                  ) : (
                    <div className="ln-hrow" key={p.id}><span><b>{p.date}</b>{p.note ? <span className="note"> · {p.note}</span> : null}</span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}><b className="adj-pos">{c.sign}{pm(p.amount)}</b>
                        <button className="ed-ic np" style={{ width: 26, minHeight: 26, fontSize: 13 }} aria-label="Edit" onClick={() => { setPef({ amount: p.amount, date: p.date, note: p.note || '' }); setWallet({ ...wallet, payEditId: p.id }); }}>✎</button>
                        <button className="x np" style={{ width: 26, minHeight: 26, fontSize: 16 }} aria-label="Delete" onClick={() => confirm({ title: c.delPT, msg: 'Remove this payment record from history?', fn: () => api.apply((s) => W.deletePay(s, kind, ln.id, p.id)) })}>×</button></span></div>))}
                </div> : <p className="note" style={{ margin: '8px 0 0' }}>{c.noHist}</p>}
              </>}
            </div>);
        }) : <p className="note" style={{ margin: '6px 0' }}>{c.empty}</p>}
        <div className="np" style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--bd)' }}>
          <label style={{ marginTop: 2 }}>{c.srcL}</label>
          <div className="ln-chips">{c.chips.map(([l, v]) => <button key={l} type="button" onClick={() => setNf({ ...nf, name: v })}>{l}</button>)}</div>
          <input maxLength={30} placeholder={c.namePH} value={nf.name} onChange={(e) => setNf({ ...nf, name: e.target.value })} />
          {isLend ? <div className="row"><div><label>Amount (৳)</label><input type="number" min="1" step="1" inputMode="decimal" placeholder="5000" value={nf.total} onChange={(e) => setNf({ ...nf, total: e.target.value })} /></div><div><label>Date</label><input type="date" value={nf.date} onChange={(e) => setNf({ ...nf, date: e.target.value })} /></div></div>
            : <><label>Total loan (৳)</label><input type="number" min="1" step="1" inputMode="decimal" placeholder="20000" value={nf.total} onChange={(e) => setNf({ ...nf, total: e.target.value })} /></>}
          <button style={{ marginTop: 10 }} onClick={() => { if (api.apply((s) => W.addItem(s, kind, nf, TODAY))) setNf({ name: '', total: '', date: TODAY }); }}>{c.addB}</button></div></div>
      {ls.length > 0 && <button className="np" style={{ marginTop: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }} onClick={printIt}><Icon n="print" /> {c.printL}</button>}
    </>
  );
}
