import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { load, save } from './lib/storage.js';
import { BUBBLES_HTML } from './lib/bubbles.js';
import { money, today, ymAdd } from './lib/core.js';
import * as A from './lib/actions.js';
import Dashboard from './components/Dashboard.jsx';
import Attendance from './components/Attendance.jsx';
import Calendar from './components/Calendar.jsx';
import { IMP0 } from './components/ImportCard.jsx';
import Settings from './components/Settings.jsx';
import Reports from './components/Reports.jsx';
import Wallet from './components/Wallet.jsx';
import Nav from './components/Nav.jsx';
import TzBar from './components/TzBar.jsx';
import { NamazOverlay, BloodOverlay, BadgeOverlay } from './components/Overlays.jsx';
import { IdCardOverlay, QrOverlay } from './components/CardOverlays.jsx';
import PayOverlay from './components/PayOverlay.jsx';
import { ReportPrint, SalarySlip, ShareReport, ExpensePrint, LoanPrint, LeavePrint } from './components/PrintViews.jsx';
import { MorningDua, MasnoonLibrary } from './components/Dua.jsx';
import LockScreen from './components/LockScreen.jsx';
import Onboarding from './components/Onboarding.jsx';
import { useBengali } from './lib/bengali.js';
import { emptyState } from './lib/defaults.js';

const reducer = (S, a) => (a.type === 'patch' ? { ...S, ...a.v } : a.type === 'set' ? { ...S, set: { ...S.set, ...a.v } } : S);
const dimOf = (ym) => new Date(Date.UTC(+ym.slice(0, 4), +ym.slice(5), 0)).getUTCDate();

export default function App() {
  const [S, dispatch] = useReducer(reducer, null, load);
  const [view, setView] = useState('dash');
  const TODAY = today(S.set);
  const [editDate, setEditDate] = useState(TODAY);
  const [calYM, setCalYM] = useState(TODAY.slice(0, 7));
  const [attMode, setAttMode] = useState('one');
  const [msg, setMsg] = useState(null);
  const [ov, setOv] = useState({ nmz: false, badge: '', blood: false, id: false, qr: false, pay: false, mas: false });
  const [wallet, setWallet] = useState({ tab: 'menu', expYM: '', loanOpen: null, payEditId: null });
  const [lastDel, setLastDel] = useState(null);
  const delT = useRef(0);
  const [locked, setLocked] = useState(() => !!S.lock);
  const [prn, setPrn] = useState('');
  const [forceOnb, setForceOnb] = useState(false);
  const [imp, setImp] = useState(IMP0);
  const [lv, setLv] = useState({ y: '', sel: 'y' });
  const [dua, setDua] = useState({ done: false, step: 1, manual: false });
  useBengali(S.set.lang);
  useEffect(() => { dispatch({ type: 'set', v: { hideSal: true } }); }, []); // salary is hidden every time the app opens (as in the original)
  useEffect(() => {
    let hidAt = 0;
    const on = () => { if (document.hidden) hidAt = Date.now(); else if (SR.current.lock && hidAt && Date.now() - hidAt > 30000) setLocked(true); };
    document.addEventListener('visibilitychange', on); return () => document.removeEventListener('visibilitychange', on);
  }, []);
  const SR = useRef(S); SR.current = S;
  const calYMRef = useRef(calYM); calYMRef.current = calYM;

  useEffect(() => { if (!save(S)) setMsg(['er', 'Could not save in this browser.']); }, [S]);
  useEffect(() => { document.documentElement.dataset.theme = S.set.theme; }, [S.set.theme]);

  const flash = useCallback((m) => { setMsg(m); window.scrollTo(0, 0); }, []);
  const run = useCallback((r) => { if (r.patch) dispatch({ type: 'patch', v: r.patch }); if (r.msg) setMsg(r.msg); }, []);

  const go = useCallback((v, d) => {
    setMsg(null);
    if (d && d !== 'keep') {
      if (v === 'att') setAttMode('one');
      setEditDate(d); setCalYM(d.slice(0, 7));
    }
    setView(v); window.scrollTo(0, 0);
  }, []);

  const attMonth = useCallback((n) => {
    const ym = ymAdd(calYM, n), dd = Math.min(+editDate.slice(8), dimOf(ym));
    setCalYM(ym);
    setEditDate(ym === TODAY.slice(0, 7) ? TODAY : ym + '-' + (dd < 10 ? '0' : '') + dd);
  }, [calYM, editDate, TODAY]);

  const api = useMemo(() => ({
    flash,
    checkIn: (t) => run(A.checkIn(SR.current, t)),
    checkOut: () => run(A.checkOut(SR.current)),
    editLiveIn: (t) => run(A.editLiveIn(SR.current, t)),
    fixAllEnd: () => { run(A.setAllEnd(SR.current)); window.scrollTo(0, 0); },
    saveRecord: (d, f) => { const r = A.saveRecord(SR.current, d, f); run(r); return !!r.patch; },
    addAdj: (ym, f) => { const r = A.addAdj(SR.current, ym, f); run(r); return !!r.patch; },
    removeAdj: (id) => run(A.removeAdj(SR.current, id)),
    apply: (fn) => { const r = fn(SR.current); run(r); return !!r.patch; },
    bulkAdd: (f) => { const r = A.bulkAdd(SR.current, f); run(r); return !!r.patch; },
    addBlood: A.addBlood,
    delBlood: A.delBlood,
    importApply: (rows, over, ym) => { const r = A.importApply(SR.current, rows, over, ym, calYMRef.current); run(r); return r.patch ? r : null; },
    quickLeave: (d) => { const r = A.quickLeave(SR.current, d); run(r); return true; },
    deleteRecord: (d) => {
      const r = A.deleteRecord(SR.current, d); run(r);
      if (r.deleted) { setLastDel(r.deleted); clearTimeout(delT.current); delT.current = setTimeout(() => setLastDel(null), 8000); }
      return !!r.deleted;
    },
    undo: () => {
      if (!lastDel) return;
      const r = A.restoreRecord(SR.current, lastDel); run(r);
      if (r.patch) { setEditDate(lastDel.date); setLastDel(null); clearTimeout(delT.current); }
    },
  }), [flash, run, lastDel]);

  // forceOnb: the welcome screen was opened on purpose from Settings (Login with Gmail / Logout)
  const needOnb = forceOnb || (!S.set.onb && !(S.set.name && S.set.salary > 0));
  useEffect(() => { if (!forceOnb && !S.set.onb && S.set.name && S.set.salary > 0) dispatch({ type: 'set', v: { onb: 'done' } }); }, [forceOnb, S.set.onb, S.set.name, S.set.salary]);
  if (locked && S.lock) {
    return <LockScreen lock={S.lock} onUnlock={(up) => { if (up) dispatch({ type: 'patch', v: { lock: up } }); setLocked(false); }}
      onForgot={() => { if (window.confirm('Forgot PIN? This deletes ALL data stored in this browser and removes the lock. Continue?')) { dispatch({ type: 'patch', v: emptyState() }); setLocked(false); } }} />;
  }
  if (needOnb) {
    return <Onboarding S={S}
      setGmail={(em, nm) => dispatch({ type: 'set', v: { gmail: em, name: nm, qrEmail: S.set.qrEmail || em } })}
      logoutGmail={() => dispatch({ type: 'set', v: { gmail: '', onb: '' } })}
      finish={(n, sal, full, em) => { dispatch({ type: 'set', v: { ...(n ? { name: n.slice(0, 40) } : {}), ...(sal > 0 ? { salary: sal } : {}), onb: full ? 'done' : 'skipped', ...(em ? { gmail: em } : {}) } }); setCalYM(TODAY.slice(0, 7)); setView('dash'); setForceOnb(false); }} />;
  }

  const showDua = !dua.done && (dua.manual || (S.set.duaMode !== 'off' && !(S.set.duaMode === 'daily' && S.set.duaDay === TODAY)));
  const Msg = msg ? <div className={'msg ' + msg[0]}>{msg[1]}</div> : null;

  return (
    <div key={S.set.lang} style={{ display: 'contents' }}>
      <div className="bg-bbl np" aria-hidden="true" dangerouslySetInnerHTML={{ __html: BUBBLES_HTML }} />
      <TzBar set={S.set} openNmz={() => setOv({ ...ov, nmz: true })} />
      <main id="app">
        {view === 'dash' && <Dashboard S={S} dispatch={dispatch} go={go} money={money} api={api} Msg={Msg} openDua={() => setDua({ done: false, step: 1, manual: true })} openSlip={(ym) => { setCalYM(ym); setPrn('ps'); }} openBadge={(ym) => setOv({ ...ov, badge: ym })} openRep={(ym) => { setCalYM(ym); go('rep', 'keep'); }} openExp={(ym) => { setWallet({ tab: 'exp', expYM: ym, loanOpen: null, payEditId: null }); go('money'); }} />}
        {view === 'att' && <Attendance S={S} api={api} Msg={Msg} imp={imp} setImp={setImp} onApplied={(r) => { setCalYM(r.month); setEditDate(r.month === TODAY.slice(0, 7) ? TODAY : r.month + '-01'); }} editDate={editDate} setEditDate={(d) => { setEditDate(d); setCalYM(d.slice(0, 7)); }} calYM={calYM} attMonth={attMonth} attMode={attMode} setAttMode={setAttMode} />}
        {view === 'cal' && <Calendar S={S} api={api} Msg={Msg} go={go} money={money} calYM={calYM} setCalYM={setCalYM} />}
        {view === 'set' && <Settings S={S} dispatch={dispatch} Msg={Msg} flash={flash} money={money} openBlood={() => setOv({ ...ov, blood: true })} openPay={() => setOv({ ...ov, pay: true })} openOnb={() => { dispatch({ type: 'set', v: { onb: '' } }); setForceOnb(true); }} logoutGmail={() => { dispatch({ type: 'set', v: { gmail: '', onb: '' } }); setForceOnb(true); flash(['ok', 'Logged out.']); }} openQr={() => setOv({ ...ov, qr: true })} openDua={() => setDua({ done: false, step: 1, manual: true })} openMasnoon={() => setOv({ ...ov, mas: true })} openId={() => setOv({ ...ov, id: true })} />}
        {view === 'money' && <Wallet S={S} dispatch={dispatch} api={api} Msg={Msg} money={money} wallet={wallet} setWallet={setWallet} openPrint={setPrn} openPay={() => setOv({ ...ov, pay: true })} />}
        {view === 'rep' && <Reports S={S} dispatch={dispatch} api={api} Msg={Msg} go={go} money={money} calYM={calYM} setCalYM={setCalYM} openPrint={setPrn} openLvPrint={(y, sel) => { setLv({ y, sel }); setPrn('lv'); }} />}
        {!['dash', 'att', 'cal', 'set', 'rep', 'money'].includes(view) && <div className="card note">This screen is not converted yet.</div>}
      </main>
      {ov.nmz && <NamazOverlay S={S} dispatch={dispatch} close={() => setOv({ ...ov, nmz: false })} openMasnoon={() => setOv({ ...ov, nmz: false, mas: true })} />}
      {ov.badge && <BadgeOverlay S={S} ym={ov.badge} flash={flash} close={() => setOv({ ...ov, badge: '' })} />}
      {ov.id && <IdCardOverlay S={S} dispatch={dispatch} flash={flash} close={() => setOv({ ...ov, id: false })} openBlood={() => setOv({ ...ov, id: false, blood: true })} />}
      {showDua && <MorningDua step={dua.step} setStep={(n) => setDua({ ...dua, step: n })} toLibrary={() => { setDua({ ...dua, done: true, manual: false }); setOv({ ...ov, mas: true }); }} finish={() => { setDua({ done: true, step: 1, manual: false }); if (S.set.duaMode === 'daily') dispatch({ type: 'set', v: { duaDay: TODAY } }); go('dash'); }} />}
      {prn === 'pv' && <ReportPrint S={S} ym={calYM} setYM={setCalYM} close={() => setPrn('')} />}
      {prn === 'ps' && <SalarySlip S={S} ym={calYM} setYM={setCalYM} close={() => setPrn('')} />}
      {(prn === 'expm' || prn === 'expy') && <ExpensePrint S={S} isY={prn === 'expy'} wallet={wallet} setWallet={setWallet} close={() => setPrn('')} />}
      {prn === 'ln' && <LoanPrint S={S} wallet={wallet} setWallet={setWallet} close={() => setPrn('')} />}
      {prn === 'lv' && <LeavePrint S={S} y={lv.y} sel={lv.sel} setSel={(sel) => setLv({ ...lv, sel })} close={() => setPrn('')} />}
      {prn === 'share' && <ShareReport S={S} ym={calYM} flash={flash} Msg={Msg} close={() => setPrn('')} />}
      {ov.mas && <MasnoonLibrary close={() => setOv({ ...ov, mas: false })} />}
      {ov.pay && <PayOverlay S={S} dispatch={dispatch} flash={flash} Msg={Msg} close={() => setOv({ ...ov, pay: false })} />}
      {ov.qr && <QrOverlay S={S} dispatch={dispatch} flash={flash} close={() => setOv({ ...ov, qr: false })} />}
      {ov.blood && <BloodOverlay S={S} api={api} Msg={Msg} close={() => setOv({ ...ov, blood: false })} />}
      <div id="toast">{lastDel && <div className="toast np"><span>Record deleted</span><button onClick={api.undo}>Undo</button></div>}</div>
      <Nav view={view} go={go} />
    </div>
  );
}
