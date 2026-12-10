import { useEffect, useRef, useState } from 'react';
import { PAY_METHODS, activePayNo, drawPayCard, methodPatch, payTypes } from '../lib/paycard.js';

// Module-level so the inputs keep focus while typing (a component defined inside another remounts on every render).
function Field({ label, max, ph, initial, onSave }) {
  const [v, setV] = useState(initial || '');
  return <div><label>{label}</label><input value={v} maxLength={max} placeholder={ph} onChange={(e) => { setV(e.target.value); onSave(e.target.value.trim().slice(0, max)); }} /></div>;
}

export default function PayOverlay({ S, dispatch, flash, close, Msg }) {
  const set = S.set, cv = useRef(null), isBk = set.payMethod === 'Bank', cur = activePayNo(set), method = set.payMethod || 'bKash';
  useEffect(() => { if (cv.current) drawPayCard(cv.current, set); });
  const put = (v) => dispatch({ type: 'set', v });
  const tl = payTypes(method);
  const dl = () => { const a = document.createElement('a'); a.download = 'Payment_QR_Card.png'; a.href = cv.current.toDataURL('image/png'); a.click(); flash(['ok', 'Payment QR Card PNG downloaded.']); };
  const copy = async () => {
    if (!cur) return flash(['er', 'Enter account number first.']);
    try { await navigator.clipboard.writeText(cur); flash(['ok', 'Copied: ' + cur]); } catch { flash(['er', 'Could not copy automatically. Select the number and copy it: ' + cur]); }
  };
  const share = () => {
    const txt = method + ' (' + (set.payType || 'Personal') + '): ' + cur;
    const wa = () => window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank', 'noopener,noreferrer');
    if (navigator.share && cv.current.toBlob) cv.current.toBlob((blob) => {
      try { const f = new File([blob], 'Payment_QR_Card.png', { type: 'image/png' }); if (navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ title: 'Payment Info', text: txt, files: [f] }); return; } } catch { /* try text share */ }
      try { navigator.share({ title: 'Payment Info', text: txt }); return; } catch { /* fall back to WhatsApp */ }
      wa();
    }); else wa();
  };
  return (
    <div className="ov np"><div className="ovh"><button onClick={close}>‹ Back</button><b>Payment QR Card</b><span style={{ width: 56 }} /></div>
      <div className="ovb">{Msg}
        <div className="bdg-wrap"><canvas ref={cv} className="bdg-cv" style={{ maxWidth: 380 }} />
          <div className="id-acts" style={{ gridTemplateColumns: '1fr 1fr 1fr', maxWidth: 360 }}><button onClick={dl}>Download</button><button className="s" onClick={copy}>Copy No</button><button className="s" onClick={share}>Share</button></div>
          {isBk && <button type="button" className="s" style={{ maxWidth: 360, minHeight: 34, padding: '6px 10px', fontSize: 12 }} onClick={() => put({ payMask: !set.payMask })}>{set.payMask !== false ? '👁 Show Full Bank A/C on Card' : '🔒 Mask Bank A/C (•••• ' + (cur.slice(-4) || '0000') + ')'}</button>}
        </div>
        <div className="card" style={{ marginTop: 14 }}><h3>Payment Details</h3>
          <label>Method</label>
          <div className="seg dua-seg">{PAY_METHODS.map((m) => <button key={m} type="button" className={method === m ? 'on' : ''} onClick={() => put(methodPatch(set, m))}>{m}</button>)}</div>
          <div className="row">
            <div><label>Account Type</label><select value={set.payType || tl[0]} onChange={(e) => tl.includes(e.target.value) && put({ payType: e.target.value })}>{tl.map((t) => <option key={t}>{t}</option>)}</select></div>
            <Field label="Holder Name" max={40} ph="Your name" initial={set.name} onSave={(v) => put({ name: v })} />
          </div>
          <Field key={method} label={isBk ? 'Bank Account Number' : 'Mobile Number (' + method + ')'} max={40} ph={isBk ? 'e.g. 1234567890123' : 'e.g. 017XXXXXXXX'} initial={cur} onSave={(v) => put(isBk ? { payBankNum: v } : { payNum: v })} />
          {isBk && <div className="row"><Field label="Bank Name" max={50} ph="e.g. DBBL / BRAC" initial={set.payBank} onSave={(v) => put({ payBank: v })} /><Field label="Branch Name" max={50} ph="e.g. Uttara / Motijheel" initial={set.payBranch} onSave={(v) => put({ payBranch: v })} /></div>}
          <Field label="Note / Reference (optional)" max={50} ph="e.g. Send Money / Design Fee" initial={set.payNote} onSave={(v) => put({ payNote: v })} />
          <p className="note" style={{ margin: '8px 0 0' }}>QR encodes your {isBk ? 'bank details' : 'mobile number'} as plain text so any phone camera can scan &amp; copy it offline.</p>
        </div></div></div>
  );
}
