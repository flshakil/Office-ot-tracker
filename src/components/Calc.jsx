import { useState } from 'react';
import { hrs, money } from '../lib/core.js';

export default function Calc({ S, close }) {
  const [sal, setSal] = useState(String(S.set.salary > 0 ? S.set.salary : 20000)), [rh, setRh] = useState(String(S.set.rh || 8)), [ot, setOt] = useState('');
  const s = parseFloat(sal) || 0, h = parseFloat(rh) || 8, o = parseFloat(ot) || 0;
  const rt = s > 0 && h > 0 ? s / 30 / h : 0, oe = rt * o;
  return (
    <div className="ov"><div className="ovh"><button onClick={close}>‹ Back</button><b>OT &amp; Salary Calculator</b><span style={{ width: 56 }} /></div>
      <div className="ovb"><div className="card">
        <p className="note" style={{ margin: '0 0 8px' }}>Test any salary or extra OT hours instantly without changing your saved data.</p>
        <label>Monthly base salary (৳)</label><input type="number" min="0" step="100" inputMode="decimal" value={sal} onChange={(e) => setSal(e.target.value)} />
        <label>Hours used for OT rate</label><input type="number" min="1" max="24" step="0.5" inputMode="decimal" value={rh} onChange={(e) => setRh(e.target.value)} />
        <label>Extra OT hours</label><input type="number" min="0" step="0.5" inputMode="decimal" placeholder="e.g. 2" value={ot} onChange={(e) => setOt(e.target.value)} />
        <div className="calc-chips">{[1, 2, 3, 5, 10, 20, 30].map((x) => <button key={x} onClick={() => setOt(String(x))}>+{x}h</button>)}</div>
        <div className="calc-res">
          <div className="calc-res-r"><span>Hourly OT rate</span><b>{money(rt)} / h</b></div>
          <div className="calc-res-r"><span>OT earnings ({hrs(o)} h)</span><b>{money(oe)}</b></div>
          <div className="calc-res-r"><span>Estimated total salary</span><b style={{ fontSize: 20 }}>{money(s + oe)}</b></div>
        </div></div></div></div>
  );
}
