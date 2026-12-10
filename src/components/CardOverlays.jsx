import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { createIdPainter } from '../lib/idpaint.js';
import { paintQRCard } from '../lib/qrpaint.js';

const Head = ({ title, close }) => <div className="ovh"><button onClick={close}>‹ Back</button><b>{title}</b><span style={{ width: 56 }} /></div>;

/** Text input that keeps what you type (incl. spaces) but saves the trimmed, length-limited value, like the original. */
function Field({ label, value, max, onSave, ph, type }) {
  const [v, setV] = useState(value || '');
  return (<><label>{label}</label><input type={type || 'text'} value={v} maxLength={max} placeholder={ph} onChange={(e) => { setV(e.target.value); onSave(e.target.value.trim().slice(0, max)); }} /></>);
}
const dlPng = (cv, name) => { const a = document.createElement('a'); a.download = name; a.href = cv.toDataURL('image/png'); a.click(); };

export function IdCardOverlay({ S, dispatch, flash, close, openBlood }) {
  const set = S.set, cv = useRef(null), flip = useRef(false), cache = useRef(null);
  const [side, setSide] = useState('front');
  const sv = (k, max) => (val) => dispatch({ type: 'set', v: { [k]: val.slice(0, max) } });
  const tpl = set.idTpl || 'classic';

  useEffect(() => {
    if (!cv.current) return undefined;
    let dead = false; const p = createIdPainter(cv.current, S);
    if (side === 'back') { p.back(); return undefined; }
    if (!set.idPhoto) { p.front(null); return undefined; }
    if (cache.current && cache.current._src === set.idPhoto) { p.front(cache.current); return undefined; }
    const img = new Image();
    img.onload = () => { if (dead) return; img._src = set.idPhoto; cache.current = img; createIdPainter(cv.current, S).front(img); };
    img.src = set.idPhoto;
    return () => { dead = true; };
  });

  const doFlip = () => {
    if (flip.current || !cv.current) return; flip.current = true; const c = cv.current;
    c.style.transition = 'transform .22s cubic-bezier(.4,0,1,1)'; c.style.transform = 'rotateY(90deg) scale(0.96)';
    setTimeout(() => {
      setSide((s) => (s === 'front' ? 'back' : 'front'));
      setTimeout(() => {
        c.style.transition = 'none'; c.style.transform = 'rotateY(-90deg) scale(0.96)'; void c.offsetWidth;
        c.style.transition = 'transform .26s cubic-bezier(0,0,.2,1)'; c.style.transform = 'rotateY(0deg) scale(1)';
        setTimeout(() => { flip.current = false; }, 270);
      }, 30);
    }, 220);
  };
  const onPhoto = (file) => {
    if (!file) return;
    if (!/^image\//.test(file.type) || file.size > 15 * 1024 * 1024) return flash(['er', 'Choose an image file under 15 MB.']);
    const rd = new FileReader();
    rd.onerror = () => flash(['er', 'Could not read the photo.']);
    rd.onload = (e) => {
      const img = new Image();
      img.onerror = () => flash(['er', 'This image could not be opened.']);
      img.onload = () => {
        const c = document.createElement('canvas'), sz = 360; c.width = sz; c.height = sz;
        const minS = Math.min(img.width, img.height), sx = (img.width - minS) / 2, sy = (img.height - minS) / 2;
        c.getContext('2d').drawImage(img, sx, sy, minS, minS, 0, 0, sz, sz);
        cache.current = null; dispatch({ type: 'set', v: { idPhoto: c.toDataURL('image/jpeg', 0.85) } }); flash(['ok', 'Photo added to ID Card.']);
      };
      img.src = String(e.target.result);
    };
    rd.readAsDataURL(file);
  };
  const fileRef = useRef(null);
  return (
    <div className="ov np"><Head title="Office ID Card" close={close} />
      <div className="ovb">
        <div className="seg dua-seg" style={{ maxWidth: 320, margin: '0 auto 8px' }}>
          {[['classic', 'Template 1'], ['pro', 'Template 2'], ['modern', 'Template 3']].map(([k, l]) => <button key={k} className={tpl === k ? 'on' : ''} onClick={() => dispatch({ type: 'set', v: { idTpl: k } })}>{l}</button>)}
        </div>
        <div className="bdg-wrap">
          <div className="id-stage"><span className="id-side-tag">{side === 'back' ? 'Back' : 'Front'}</span>
            <button type="button" className="id-flip-btn" onClick={doFlip} aria-label="Flip ID Card" title="Flip Front / Back"><Icon n={side === 'back' ? 'eyeo' : 'eye'} /></button>
            <canvas ref={cv} className="bdg-cv" style={{ maxWidth: 320 }} /></div>
          <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => { onPhoto(e.target.files[0]); e.target.value = ''; }} />
          <div className="id-acts" style={{ gridTemplateColumns: set.idPhoto ? '1fr 1fr' : '1fr' }}>
            <button className="s" onClick={() => fileRef.current && fileRef.current.click()}>📷 {set.idPhoto ? 'Change Photo' : 'Upload Photo'}</button>
            {set.idPhoto && <button className="d" onClick={() => { cache.current = null; dispatch({ type: 'set', v: { idPhoto: '' } }); }}>Remove</button>}
          </div>
          <div className="id-acts"><button onClick={() => { dlPng(cv.current, side === 'back' ? 'Office_ID_Back.png' : 'Office_ID_Front.png'); flash(['ok', 'Office ID Card PNG downloaded.']); }}>Download PNG</button>
            <button className="s" onClick={() => { close(); openBlood(); }}>🩸 Blood Log</button></div>
        </div>
        <div className="card" style={{ marginTop: 14 }}><h3>ID Card Details</h3>
          <Field label="Full Name" value={set.name} max={40} ph="Your name" onSave={sv('name', 40)} />
          <div className="row"><div><Field label="ID Number" value={set.idNo} max={25} ph="e.g. EMP-1024" onSave={sv('idNo', 25)} /></div>
            <div><label>Blood Group</label><select value={set.idBlood} onChange={(e) => dispatch({ type: 'set', v: { idBlood: e.target.value } })}>{['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map((b) => <option key={b}>{b}</option>)}</select></div></div>
          <Field label="Designation / Role" value={set.qrRole} max={50} ph="e.g. Executive / Officer" onSave={sv('qrRole', 50)} />
          <div className="row"><div><Field label="Company / Office" value={set.qrOrg} max={50} ph="e.g. ABC Ltd." onSave={sv('qrOrg', 50)} /></div><div><Field label="Department" value={set.idDept} max={30} ph="e.g. Graphics" onSave={sv('idDept', 30)} /></div></div>
          <div className="row"><div><Field label="Phone / Emergency" value={set.qrPhone} max={30} ph="+880 1..." onSave={sv('qrPhone', 30)} /></div><div><Field label="Email" value={set.qrEmail} max={60} ph="you@email.com" onSave={sv('qrEmail', 60)} /></div></div>
          <Field label="Address (Back Side)" value={set.idAddr} max={80} ph="e.g. Dhaka, Bangladesh" onSave={sv('idAddr', 80)} />
        </div></div></div>
  );
}

export function QrOverlay({ S, dispatch, flash, close }) {
  const set = S.set, cv = useRef(null), sv = (k, max) => (val) => dispatch({ type: 'set', v: { [k]: val.slice(0, max) } });
  useEffect(() => { if (cv.current) paintQRCard(cv.current, S); });
  return (
    <div className="ov np"><Head title="Offline QR Info Card" close={close} />
      <div className="ovb">
        <div className="bdg-wrap"><canvas ref={cv} className="bdg-cv" />
          <div className="row" style={{ width: '100%', maxWidth: 380 }}><button onClick={() => { dlPng(cv.current, 'My_QR_Card.png'); flash(['ok', 'QR Card PNG downloaded.']); }}>Download QR PNG</button></div></div>
        <div className="card" style={{ marginTop: 14 }}><h3>Card Details</h3>
          <Field label="Name" value={set.name} max={40} ph="Your name" onSave={sv('name', 40)} />
          <Field label="Designation / Role" value={set.qrRole} max={50} ph="e.g. Executive / Engineer" onSave={sv('qrRole', 50)} />
          <Field label="Company / Office" value={set.qrOrg} max={50} ph="e.g. ABC Ltd." onSave={sv('qrOrg', 50)} />
          <div className="row"><div><Field label="Phone" value={set.qrPhone} max={30} ph="+880 1..." onSave={sv('qrPhone', 30)} /></div><div><Field label="Email" value={set.qrEmail} max={60} ph="you@email.com" onSave={sv('qrEmail', 60)} /></div></div>
        </div></div></div>
  );
}
