import { useState } from 'react';
import Icon from './Icon.jsx';
import GoogleG from './GoogleG.jsx';

const BBL = '<span style="left:6%;width:34px;height:34px;--d:11s;--dl:-2s"></span><span style="left:16%;width:58px;height:58px;--d:15s;--dl:-7s"></span><span style="left:28%;width:22px;height:22px;--d:9s;--dl:-4s"></span><span style="left:41%;width:46px;height:46px;--d:13s;--dl:-9s"></span><span style="left:54%;width:26px;height:26px;--d:10s;--dl:-1s"></span><span style="left:66%;width:64px;height:64px;--d:16s;--dl:-6s"></span><span style="left:77%;width:30px;height:30px;--d:12s;--dl:-10s"></span><span style="left:87%;width:48px;height:48px;--d:14s;--dl:-3s"></span><span style="left:22%;width:18px;height:18px;--d:8.5s;--dl:-5s"></span><span style="left:72%;width:20px;height:20px;--d:9.5s;--dl:-8s"></span>';
const EMAIL = /^[^\s@]{1,64}@[^\s@]+\.[^\s@]{2,}$/;

/** NOTE: "Login with Gmail" here only stores an e-mail label on this device (same as the original app). It is not real Google sign-in. */
export default function Onboarding({ S, finish, setGmail, logoutGmail }) {
  const [name, setName] = useState(S.set.name || ''), [salary, setSalary] = useState(S.set.salary > 0 ? String(S.set.salary) : '');
  const [err, setErr] = useState(''), [gOpen, setGOpen] = useState(false), [gm, setGm] = useState(S.set.gmail || ''), [gn, setGn] = useState('');
  const gmail = S.set.gmail;
  const start = () => {
    const n = name.trim(), sal = parseFloat(salary);
    if (!n) return setErr('Enter your name.');
    if (isNaN(sal) || sal <= 0) return setErr('Enter a salary greater than 0.');
    finish(n, sal, true);
  };
  const skip = () => { const sal = parseFloat(salary); finish(name.trim(), isNaN(sal) ? 0 : sal, false); };
  const gGo = () => {
    const em = gm.trim().toLowerCase();
    if (!EMAIL.test(em)) return setErr('Enter a valid Gmail address.');
    const nm = (gn.trim() || name.trim() || em.split('@')[0]).slice(0, 40);
    setName(nm); setGOpen(false); setErr(''); setGmail(em, nm);
    const sal = parseFloat(salary); if (!isNaN(sal) && sal > 0) finish(nm, sal, true, em);
  };
  return (
    <div className="onb">
      <div className="onb-bbl" aria-hidden="true" dangerouslySetInnerHTML={{ __html: BBL }} />
      <div className="onbc"><div className="onbh"><Icon n="user" /></div>
        <h2 style={{ textAlign: 'center', margin: 0 }}>Welcome</h2>
        <p className="note" style={{ textAlign: 'center', margin: '6px 0 14px' }}>Tell us a little so your reports and pay estimate are right.</p>
        {err && <div className="msg er" role="alert">{err}</div>}
        {gmail && <div className="g-acc" style={{ margin: '0 0 12px' }}><span>✓ Signed in: <b>{gmail}</b></span><button type="button" className="g-out" onClick={logoutGmail}>Logout</button></div>}
        {!gmail && (gOpen
          ? <div className="g-pop"><div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}><GoogleG /><b>Sign in with Google</b></div>
              <label>Gmail address</label><input type="email" autoComplete="email" placeholder="yourname@gmail.com" value={gm} onChange={(e) => setGm(e.target.value)} />
              <label>Display name (optional)</label><input maxLength={40} placeholder="e.g. Shakil Ahmed" value={gn || name} onChange={(e) => setGn(e.target.value)} />
              <div className="row" style={{ marginTop: 10 }}><button className="s" onClick={() => { setGOpen(false); setErr(''); }}>Cancel</button><button onClick={gGo}>Continue</button></div></div>
          : <button type="button" className="g-btn" onClick={() => { setErr(''); setGOpen(true); }}><span className="g-ic"><GoogleG /></span><span>Login with Gmail</span></button>)}
        {!gmail && <div className="or-div">or</div>}
        <div className="card"><label>Your name</label><input maxLength={40} autoComplete="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
          <label>Monthly base salary (৳)</label><input type="number" min="0" step="0.01" inputMode="decimal" placeholder="e.g. 20000" value={salary} onChange={(e) => setSalary(e.target.value)} /></div>
        <button onClick={start}>Start</button>
        <button className="s" style={{ marginTop: 10 }} onClick={skip}>Skip for now</button>
        <p className="note" style={{ textAlign: 'center', marginTop: 12 }}>You can change all of this later in Settings.</p>
        <div className="onb-ft" style={{ textAlign: 'center', margin: '26px 0 6px', fontSize: 12, color: 'var(--mut)', letterSpacing: '.3px' }}><div style={{ width: 36, height: 3, borderRadius: 2, background: 'var(--bd)', margin: '0 auto 10px' }} />Developed by <b style={{ color: 'var(--pri)', fontWeight: 700 }}>Shakil</b></div>
      </div>
    </div>
  );
}
