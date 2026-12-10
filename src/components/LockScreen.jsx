import { useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { checkLock } from '../lib/lock.js';

export default function LockScreen({ lock, onUnlock, onForgot }) {
  const [pin, setPin] = useState(''), [msg, setMsg] = useState(''), [busy, setBusy] = useState(false);
  const fails = useRef(0), until = useRef(0);
  const press = async (d) => {
    if (busy || pin.length >= 4) return;
    if (Date.now() < until.current) return setMsg('Too many tries. Wait ' + Math.ceil((until.current - Date.now()) / 1000) + 's.');
    const p = pin + d; setPin(p); setMsg('');
    if (p.length < 4) return;
    setBusy(true);
    const r = await checkLock(lock, p).catch(() => ({ ok: false }));
    setBusy(false); setPin('');
    if (r.ok) { fails.current = 0; onUnlock(r.upgrade); return; }
    fails.current++;
    if (fails.current >= 5) { until.current = Date.now() + 30000 * 2 ** Math.min(fails.current - 5, 5); setMsg('Too many tries. Wait 30s.'); }
    else setMsg('Wrong PIN. Try again.');
  };
  return (
    <div className="lk"><div className="lkc">
      <div className="bub" style={{ margin: '0 auto 10px', background: 'color-mix(in srgb,var(--pri) 16%,transparent)', color: 'var(--pri)' }}><Icon n="lock" /></div>
      <h2 style={{ margin: 0 }}>Enter PIN</h2>
      <p className="note" style={{ margin: '4px 0 0' }}>{msg || 'Office OT Tracker is locked'}</p>
      <div className="dots">{[0, 1, 2, 3].map((i) => <i key={i} className={i < pin.length ? 'f' : ''} />)}</div>
      <div className="pad">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <button key={n} onClick={() => press(n)}>{n}</button>)}
        <span /><button onClick={() => press(0)}>0</button><button aria-label="Delete" onClick={() => setPin(pin.slice(0, -1))}>⌫</button>
      </div>
      <button className="s" style={{ marginTop: 18, width: 'auto', minHeight: 36, padding: '6px 14px', fontSize: 13 }} onClick={onForgot}>Forgot PIN?</button>
    </div></div>
  );
}
