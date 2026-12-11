import { useEffect, useRef, useState } from 'react';
import GoogleG from './GoogleG.jsx';
import Icon from './Icon.jsx';
import { DAYS, DEF, emptyState } from '../lib/defaults.js';
import { normalize } from '../lib/storage.js';
import { today } from '../lib/core.js';
import { checkLock, makeLock } from '../lib/lock.js';

const num = (v) => (v === '' || v == null ? NaN : Number(v));
const PILLS = [['sec_prof', 'Profile'], ['sec_sal', 'Salary'], ['sec_hrs', 'Office hours'], ['sec_wk', 'Weekly holiday'], ['sec_late', 'Late Arrival'], ['sec_lv', 'Leave Quota'], ['sec_dua', 'Dua Popup'], ['sec_bk', 'Backup'], ['sec_del', 'Danger zone']];
const LATE = [['offset', 'Offset against OT', 'Late Arrival time is taken off your total OT at month end (never below 0). Salary is not reduced.'], ['deduct', 'Deduct from salary', 'Late Arrival time × hourly OT rate is subtracted from your estimated salary.'], ['none', 'Ignore', 'Late Arrival is only shown. Nothing changes.']];
const MAX_BACKUP = 5 * 1024 * 1024;

export default function Settings({ S, dispatch, Msg, flash, money, openQr, openId, openBlood, openPay, openOnb, logoutGmail, openDua, openMasnoon }) {
  const set = S.set;
  const [D, setD] = useState(() => ({ ...set }));
  const [peek, setPeek] = useState(false), [saved, setSaved] = useState(false), [sec, setSec] = useState('sec_prof'), [del, setDel] = useState('');
  const fileRef = useRef(null), savedT = useRef(0);
  const dk = set.theme === 'dark';
  const ch = (k) => (e) => { setSaved(false); setD({ ...D, [k]: e.target.value }); };
  const pick = (k, v) => { setSaved(false); setD({ ...D, [k]: v }); };
  const dirty = ['salary', 'start', 'end', 'std', 'rh', 'weekly', 'policy', 'late', 'name', 'lvQuota', 'otGoal', 'payday'].some((k) => String(D[k] ?? '') !== String(set[k] ?? ''));
  const a = parseFloat(D.salary), h = parseFloat(D.rh);

  // Highlights the pill of the section being read, and keeps that pill visible in the bar (same rules as the original app).
  const barRef = useRef(null), secRef = useRef('sec_prof'), secLock = useRef(0);
  const syncPill = (id) => {
    secRef.current = id; setSec(id);
    const bar = barRef.current, b = bar && bar.querySelector('[data-sec="' + id + '"]');
    if (b && bar.clientWidth > 0 && bar.scrollTo) bar.scrollTo({ left: Math.max(0, b.offsetLeft - (bar.clientWidth - b.offsetWidth) / 2), behavior: 'smooth' });
  };
  useEffect(() => {
    const onScroll = () => {
      if (Date.now() < secLock.current) return;
      const ids = PILLS.map((p) => p[0]), topEl = document.querySelector('.set-top'), off = (topEl ? topEl.getBoundingClientRect().bottom : 120) + 28;
      let hit = ids[0];
      if (window.innerHeight + (window.scrollY || 0) >= (document.documentElement.scrollHeight || 0) - 20) hit = ids[ids.length - 1];
      else ids.forEach((id) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= off) hit = id; });
      if (hit !== secRef.current) syncPill(hit);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const jump = (id) => { secLock.current = Date.now() + 750; syncPill(id); const el = document.getElementById(id); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); el.classList.add('hl'); setTimeout(() => el.classList.remove('hl'), 1100); } };

  const saveSet = () => {
    const sal = num(D.salary === '' ? 0 : D.salary), std = num(D.std), rh = num(D.rh);
    if (isNaN(sal) || sal < 0) return flash(['er', 'Salary must be a number, 0 or more.']);
    if (isNaN(std) || std <= 0 || std > 24) return flash(['er', 'Standard hours must be between 0 and 24.']);
    if (isNaN(rh) || rh <= 0 || rh > 24) return flash(['er', 'Hours used for OT rate must be between 0 and 24.']);
    if (!D.start || !D.end) return flash(['er', 'Office start and end time are required.']);
    const patch = {};
    if (+D.weekly !== +set.weekly) {
      const rec = { ...S.rec }; Object.keys(rec).forEach((d) => { if (rec[d].auto && !rec[d].start) delete rec[d]; });
      patch.rec = rec; patch.skip = [];
    }
    if (Object.keys(patch).length) dispatch({ type: 'patch', v: patch });
    const next = { salary: sal, start: D.start, end: D.end, std, rh, weekly: +D.weekly, policy: D.policy, late: D.late, name: String(D.name || '').trim().slice(0, 40),
      lvQuota: Math.max(0, Math.min(365, parseInt(D.lvQuota || '0', 10) || 0)), otGoal: Math.max(0, Math.min(500, parseFloat(D.otGoal || '0') || 0)), payday: Math.max(0, Math.min(31, parseInt(D.payday || '0', 10) || 0)) };
    dispatch({ type: 'set', v: next }); setD({ ...set, ...next }); setPeek(false);
    flash(['ok', 'Save successfully']); setSaved(true); clearTimeout(savedT.current); savedT.current = setTimeout(() => setSaved(false), 2600);
  };

  const download = () => {
    const data = JSON.stringify({ v: 1, set, rec: S.rec, snap: S.snap, adj: S.adj, hol: S.hol, pre: S.pre, skip: S.skip, loans: S.loans, lends: S.lends, exp: S.exp, salRx: S.salRx, blood: S.blood }, null, 2);
    const url = URL.createObjectURL(new Blob([data], { type: 'application/json' }));
    const el = document.createElement('a'); el.href = url; el.download = 'office-ot-backup-' + today(set) + '.json'; el.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    flash(['ok', 'Backup file downloaded.']);
  };
  const upload = (file) => {
    if (!file) return;
    if (file.size > MAX_BACKUP) return flash(['er', 'Backup file is too large.']);
    const fr = new FileReader();
    fr.onerror = () => flash(['er', 'Could not read backup file.']);
    fr.onload = () => {
      let p; try { p = JSON.parse(String(fr.result || '').trim()); } catch { return flash(['er', 'This is not a valid backup file.']); }
      if (!p || typeof p !== 'object' || !p.rec || !p.set) return flash(['er', 'This is not a valid backup file.']);
      const n = normalize(p); n.lock = S.lock; // never import/overwrite the PIN lock
      dispatch({ type: 'patch', v: { ...n } }); setD({ ...n.set });
      flash(['ok', 'Backup restored.']);
    };
    fr.readAsText(file);
  };
  const delAll = () => {
    if (del.trim() !== 'DELETE') return flash(['er', 'Type DELETE exactly to confirm.']);
    const e = emptyState(); e.lock = S.lock;
    dispatch({ type: 'patch', v: e }); setD({ ...DEF }); setDel(''); flash(['ok', 'All data deleted.']);
  };

  return (
    <>
      {S.demo && <div className="banner">Demo data is loaded — not real records. Clear it in Settings.</div>}
      <div className="set-top np">
        <div className="set-hd">
          <h1><Icon n="set" /> Settings</h1>
          {dirty ? <button className="svb unsaved" onClick={saveSet} aria-label="Save changes"><span className="dot" />Unsaved</button>
            : saved ? <button className="svb just" onClick={saveSet}>✓ Save successfully</button>
            : <button className="svb saved" onClick={saveSet}>✓ Save</button>}
        </div>
        <div className="qjp" id="qjp" ref={barRef}>{PILLS.map(([id, l]) => <button key={id} data-sec={id} className={sec === id ? 'on' : ''} onClick={() => jump(id)}>{l}</button>)}</div>
      </div>
      {Msg}
      <div className="set-pref">
        <div className="pref-card"><h3><Icon n="globe" /> Language</h3>
          <div className="seg">
            <button className={set.lang === 'en' ? 'on' : ''} onClick={() => dispatch({ type: 'set', v: { lang: 'en' } })}>English</button>
            <button className={set.lang === 'bn' ? 'on' : ''} onClick={() => dispatch({ type: 'set', v: { lang: 'bn' } })}>বাংলা</button>
          </div></div>
        <button className="pref-card pref-dm" onClick={() => dispatch({ type: 'set', v: { theme: dk ? 'light' : 'dark' } })} aria-label="Switch light or dark mode">
          <h3><Icon n={dk ? 'moon' : 'sun'} /> {dk ? 'Dark mode' : 'Light mode'}</h3>
          <div className="pref-dm-row"><small>{dk ? 'On' : 'Off'}</small><span className={'sw' + (dk ? ' on' : '')}><i /></span></div>
        </button>
      </div>

      <div id="sec_prof" className="card set-sec"><h3><Icon n="user" /> Profile</h3>
        <label>Your name</label>
        <input maxLength={40} placeholder="Your name" autoComplete="name" value={D.name || ''} onChange={ch('name')} />
        <p className="note" style={{ margin: '6px 0 0' }}>Shown on your reports. When you sign in with Gmail later, your name will fill in automatically and you can still edit it.</p>
        {set.gmail
          ? <div className="g-acc"><span>✓ <b>{set.gmail}</b></span><button type="button" className="g-out" onClick={logoutGmail}>Logout</button></div>
          : <button type="button" className="g-btn" style={{ minHeight: 38, padding: '7px 12px', fontSize: 13, marginTop: 10 }} onClick={openOnb}><span className="g-ic"><GoogleG /></span><span>Login with Gmail</span></button>}
        <div className="prof-acts"><button type="button" className="prof-btn" onClick={openQr}>QR Info Card</button><button type="button" className="prof-btn" onClick={openId}>Office ID Card</button></div>
        <div className="prof-acts" style={{ marginTop: 8 }}><button type="button" className="prof-btn" onClick={openBlood}>🩸 Blood Log ({D.idBlood || 'AB+'})</button><button type="button" className="prof-btn" onClick={openPay}>💳 Payment QR</button></div>
      </div>

      <div id="sec_sal" className="card set-sec"><h3><Icon n="wallet" /> Salary</h3>
        <label>Monthly base salary (৳)</label>
        <div className="sal-w">
          <input type={!peek && parseFloat(D.salary) > 0 ? 'password' : 'number'} min="0" step="0.01" inputMode="decimal" autoComplete="off" placeholder="e.g. 20000" value={D.salary ?? ''} onChange={ch('salary')} />
          <button type="button" className="sal-eye" onClick={() => setPeek(!peek)} aria-label="Show or hide salary"><Icon n={peek ? 'eyeo' : 'eye'} /></button>
        </div>
        <label>Hours used for OT rate</label>
        <input type="number" min="1" max="24" step="0.25" inputMode="decimal" value={D.rh ?? ''} onChange={ch('rh')} />
        <p className="note" style={{ margin: '6px 0 0' }}>Hourly OT rate = salary ÷ 30 ÷ this number. Your duty time stays separate.</p>
        <div className="rate">{a > 0 && h > 0 ? <>Hourly OT rate: <b>{peek ? money(a / 30 / h) : '৳••••'}</b> <span className="note">(salary ÷ 30 ÷ {h} h)</span></> : 'Enter your salary to see the hourly OT rate.'}</div>
        <label style={{ marginTop: 12 }}>Expense &amp; Savings paycheck rule</label>
        <div className="seg dua-seg" style={{ margin: '6px 0 0' }}>
          <button type="button" className={set.payRule !== 'same' ? 'on' : ''} onClick={() => dispatch({ type: 'set', v: { payRule: 'hold1' } })}>1-Mo OT Hold</button>
          <button type="button" className={set.payRule === 'same' ? 'on' : ''} onClick={() => dispatch({ type: 'set', v: { payRule: 'same' } })}>Same Month</button>
        </div>
        <p className="note" style={{ margin: '6px 0 0' }}>{set.payRule !== 'same' ? 'In Dec, cash in hand = Nov Base + Oct OT (Nov OT held for Jan).' : 'In Dec, cash in hand = Dec Base + Dec OT.'}</p>
      </div>

      <div id="sec_hrs" className="card set-sec"><h3><Icon n="clock" /> Office hours</h3>
        <div className="row">
          <div><label>Start</label><input type="time" value={D.start || ''} onChange={ch('start')} /></div>
          <div><label>End</label><input type="time" value={D.end || ''} onChange={ch('end')} /></div>
        </div>
        <label>Standard hours per day</label>
        <input type="number" min="1" max="24" step="0.25" inputMode="decimal" value={D.std ?? ''} onChange={ch('std')} />
        <p className="note" style={{ margin: '6px 0 0' }}>Your fixed duty time. OT starts after this many hours.</p>
      </div>

      <div id="sec_wk" className="card set-sec"><h3><Icon n="cal" /> Weekly holiday</h3>
        <div className="chips">{DAYS.map((d, i) => <button key={d} className={'chip' + (+D.weekly === i ? ' on' : '')} onClick={() => pick('weekly', i)}>{d}</button>)}</div>
        <label>If you work on the weekly holiday</label>
        {[['A', 'All hours count as OT', 'Every hour worked on the weekly holiday is paid as overtime.'], ['B', 'Normal ' + (+D.std || 8.5) + '-hour rule', 'Only hours beyond the standard day count as OT.'], ['C', 'Track only', 'Hours are recorded but not added to payable OT.']].map(([k, t, s]) => (
          <button key={k} className={'opt' + (D.policy === k ? ' on' : '')} onClick={() => pick('policy', k)}><b>{t}</b><small>{s}</small></button>
        ))}
      </div>

      <div id="sec_late" className="card set-sec"><h3><Icon n="clock" /> Late Arrival</h3>
        <p className="note" style={{ margin: '6px 0 0' }}>On a normal day, if you work fewer than the standard hours, the missing time is counted as Late Arrival.</p>
        {LATE.map(([k, t, s]) => <button key={k} className={'opt' + (D.late === k ? ' on' : '')} onClick={() => pick('late', k)}><b>{t}</b><small>{s}</small></button>)}
      </div>

      <div id="sec_lv" className="card set-sec"><h3><Icon n="cal" /> Annual Leave Quota</h3>
        <label>Yearly leave quota (days)</label>
        <input type="number" min="0" max="365" step="1" inputMode="numeric" placeholder="e.g. 22" value={D.lvQuota ?? 22} onChange={ch('lvQuota')} />
        <p className="note" style={{ margin: '6px 0 0' }}>Used to calculate your remaining leave balance for the year. Set 0 to hide.</p>
      </div>
      <p className="note">Currency: BDT (৳) · Timezone: Asia/Dhaka. Changes apply to future calculations; past months keep their saved snapshot.</p>

      <div id="sec_dua" className="card set-sec"><h3>✦ Dua Popup</h3>
        <p className="note" style={{ margin: '6px 0 8px' }}>Morning dua popup timing:</p>
        <div className="seg dua-seg">{[['every', 'Every time'], ['daily', 'Once a day'], ['off', 'Off']].map(([k, l]) => <button key={k} className={set.duaMode === k ? 'on' : ''} onClick={() => dispatch({ type: 'set', v: { duaMode: k, ...(k !== 'daily' ? { duaDay: '' } : {}) } })}>{l}</button>)}</div>
        <div className="prof-acts" style={{ marginTop: 4 }}><button type="button" className="prof-btn" onClick={openDua}>Morning Dua</button><button type="button" className="prof-btn" onClick={openMasnoon}>Masnoon Library</button></div>
      </div>

      <LockCard S={S} dispatch={dispatch} flash={flash} />

      <div id="sec_bk" className="card set-sec"><h3><Icon n="att" /> Backup</h3>
        <p className="note" style={{ margin: '6px 0 10px' }}>Download a backup file or upload a saved file to restore your data.</p>
        <input ref={fileRef} type="file" accept=".json,application/json,text/plain,.txt" style={{ display: 'none' }} onChange={(e) => { upload(e.target.files[0]); e.target.value = ''; }} />
        <div className="bk-acts"><button onClick={download}>Download .json</button><button className="s" onClick={() => fileRef.current && fileRef.current.click()}>Upload .json</button></div>
      </div>

      <div id="sec_del" className="card set-sec" style={{ borderColor: 'var(--bad)' }}>
        <h3 style={{ color: 'var(--bad)' }}>Danger zone</h3>
        <p className="note" style={{ margin: '6px 0 10px' }}>Deletes all attendance records, salary and settings from this browser. This cannot be undone. Take a backup first.</p>
        <input placeholder="Type DELETE to confirm" autoComplete="off" value={del} onChange={(e) => setDel(e.target.value)} />
        <button className="d" style={{ marginTop: 8 }} onClick={delAll}>Delete all my data</button>
      </div>
      <div style={{ textAlign: 'center', margin: '22px 0 6px', fontSize: 12, color: 'var(--mut)', letterSpacing: '.3px' }}>
        <div style={{ width: 36, height: 3, borderRadius: 2, background: 'var(--bd)', margin: '0 auto 10px' }} />Developed by <b style={{ color: 'var(--pri)', fontWeight: 700 }}>Shakil</b>
      </div>
    </>
  );
}

function LockCard({ S, dispatch, flash }) {
  const [a, setA] = useState(''), [b, setB] = useState(''), [o, setO] = useState('');
  const f = { type: 'password', inputMode: 'numeric', maxLength: 4, autoComplete: 'off' };
  const on = async () => {
    if (!/^\d{4}$/.test(a)) return flash(['er', 'PIN must be exactly 4 digits.']);
    if (a !== b) return flash(['er', 'PINs do not match.']);
    try { const lock = await makeLock(a); dispatch({ type: 'patch', v: { lock } }); setA(''); setB(''); flash(['ok', 'App lock is on.']); }
    catch { flash(['er', 'App lock needs a secure (HTTPS) connection.']); }
  };
  const off = async () => {
    const r = await checkLock(S.lock, o).catch(() => ({ ok: false }));
    if (r.ok) { dispatch({ type: 'patch', v: { lock: null } }); setO(''); flash(['ok', 'App lock is off.']); } else flash(['er', 'Wrong PIN.']);
  };
  return S.lock ? (
    <div className="card"><h3><Icon n="lock" /> App lock · On</h3><label>Enter your PIN to turn it off</label>
      <input {...f} value={o} onChange={(e) => setO(e.target.value.replace(/\D/g, ''))} /><button className="d" style={{ marginTop: 10 }} onClick={off}>Turn off lock</button></div>
  ) : (
    <div className="card"><h3><Icon n="lock" /> App lock</h3>
      <p className="note" style={{ margin: '6px 0 0' }}>Ask for a 4-digit PIN when the app opens. This is a privacy lock for this device only.</p>
      <label>New PIN</label><input {...f} value={a} onChange={(e) => setA(e.target.value.replace(/\D/g, ''))} />
      <label>Confirm PIN</label><input {...f} value={b} onChange={(e) => setB(e.target.value.replace(/\D/g, ''))} />
      <button style={{ marginTop: 10 }} onClick={on}>Turn on lock</button></div>
  );
}
