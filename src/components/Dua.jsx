import { useEffect, useRef, useState } from 'react';
import { MAS_DUAS, QARI_AUD } from '../lib/duas.js';
import { BISMILLAH, DUA_BUBBLES, MORNING, MORNING_STEPS } from '../lib/morning.js';

const LBL = '🔊 তিলাওয়াত';
/** One audio at a time. States: idle / loading / playing (same labels as the original). */
function useQari() {
  const [st, setSt] = useState({ key: null, phase: 'idle' }), [err, setErr] = useState(''), el = useRef(null), keyRef = useRef(null);
  const stop = (keepErr) => { keyRef.current = null; if (el.current) { try { el.current.pause(); el.current.currentTime = 0; } catch { /* ignore */ } el.current = null; } setSt({ key: null, phase: 'idle' }); if (!keepErr) setErr(''); };
  useEffect(() => {
    const onCsp = (e) => { if (String(e.violatedDirective || '').startsWith('media-src')) { stop(true); setErr('The audio was blocked by this site\'s security policy (media-src). Please tell the site owner.'); } };
    document.addEventListener('securitypolicyviolation', onCsp);
    return () => { document.removeEventListener('securitypolicyviolation', onCsp); stop(true); };
  }, []);
  const play = (url, key) => {
    if (keyRef.current === key) return stop();
    stop(); if (!url || !/^https:\/\//.test(url)) return;
    keyRef.current = key; setSt({ key, phase: 'loading' });
    const a = new Audio(url); el.current = a;
    a.onplaying = () => { if (keyRef.current === key) setSt({ key, phase: 'playing' }); };
    a.onended = () => { if (keyRef.current === key) stop(); };
    // The original app showed nothing when the audio failed; here the reason is shown on screen.
    a.onerror = () => { if (keyRef.current === key) { const code = a.error && a.error.code; stop(true); setErr('Tilawat could not be loaded' + (code ? ' (error ' + code + ')' : '') + '. Check your internet connection; if it keeps failing, the audio server may be down or blocked on this network.'); } };
    const p = a.play();
    if (p && p.catch) p.catch((e) => { if (keyRef.current === key) { stop(true); setErr(e && e.name === 'NotAllowedError' ? 'Your browser blocked the audio. Tap the button again.' : 'The audio could not be played.'); } });
  };
  return { st, play, stop, err };
}
const AudBtn = ({ q, k, url }) => {
  const on = q.st.key === k, label = !on ? LBL : q.st.phase === 'loading' ? '⏳ লোড হচ্ছে...' : '⏹ থামান';
  return <button type="button" className={'aud-btn' + (on ? ' on' : '')} onClick={() => q.play(url, k)}>{label}</button>;
};

export function MorningDua({ step, setStep, finish, toLibrary }) {
  const q = useQari(), [open, setOpen] = useState({}), ref = useRef(null);
  useEffect(() => { if (ref.current) ref.current.scrollTop = 0; }, [step]);
  const done = () => { q.stop(); finish(); };
  const cards = MORNING_STEPS[step - 1].map((i) => ({ ...MORNING[i], i }));
  return (
    <div className="dua-ov" id="dua_ov" ref={ref}>
      <div className="onb-bbl" aria-hidden="true" dangerouslySetInnerHTML={{ __html: DUA_BUBBLES }} />
      <div className="dua-c">
        <div className="dua-top"><span className="dua-step">ধাপ {['১', '২', '৩'][step - 1]} / ৩</span>
          <div className="dua-dots">{[1, 2, 3].map((n) => <i key={n} className={step === n ? 'on' : ''} />)}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><button className="dua-skip dua-lib" onClick={() => { q.stop(); toLibrary(); }}>সব দোয়া</button><button className="dua-skip" onClick={done}>Skip</button></div></div>
        {q.err && <div className="msg er" role="alert">{q.err}</div>}
        {step === 1 && <div className="dua-bis" dir="rtl" lang="ar">{BISMILLAH}</div>}
        {cards.map((c) => (
          <div className="dua-card" key={c.i}>
            {c.i === 3
              ? <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}><h3 className="dua-ttl" style={{ margin: 0 }}>{c.title}</h3><AudBtn q={q} k="md_4" url={QARI_AUD[4]} /></div>
              : <h3 className="dua-ttl">{c.title}</h3>}
            <p className="dua-bn" style={{ margin: '4px 0' }}><b>আরবি</b></p>
            <div className="dua-ar" dir="rtl" lang="ar">{c.ar}</div>
            <p className="dua-bn"><b>উচ্চারণ:</b> {c.uc}</p>
            <div className={'dua-mn' + (open[c.i] ? ' open' : '')} role="button" tabIndex={0} onClick={() => setOpen({ ...open, [c.i]: !open[c.i] })} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setOpen({ ...open, [c.i]: !open[c.i] })}>
              <div className="mn-t"><b>অর্থ:</b> {c.mean}</div><span className="mn-h" /></div>
          </div>
        ))}
        <div className="dua-act">
          {step > 1 && <button className="dua-sec" onClick={() => setStep(step - 1)}>← Back</button>}
          {step < 3 ? <button className="dua-pri" onClick={() => setStep(step + 1)}>Next →</button> : <button className="dua-pri" onClick={done}>Finish ✓</button>}
        </div>
      </div>
    </div>
  );
}

const CATS = ['All', 'Morning', 'Namaz', 'Daily', 'Travel', 'Hardship', 'Important Surah'];
export function MasnoonLibrary({ close }) {
  const q = useQari(), [cat, setCat] = useState('All'), [page, setPage] = useState(1), [exp, setExp] = useState({}), body = useRef(null);
  const list = MAS_DUAS.filter((d) => cat === 'All' || d.c === cat), per = 10, tot = Math.max(1, Math.ceil(list.length / per)), pg = Math.min(Math.max(page, 1), tot);
  const slice = list.slice((pg - 1) * per, pg * per);
  const jump = (fn) => { q.stop(); fn(); if (body.current) body.current.scrollTop = 0; };
  const pager = (n) => tot > 1 ? <div className="mas-pg" style={n ? { margin: '0 0 10px' } : undefined}>{Array.from({ length: tot }, (_, i) => i + 1).map((p) => <button key={p} type="button" className={pg === p ? 'on' : ''} onClick={() => jump(() => setPage(p))}>{p}</button>)}</div> : null;
  return (
    <div className="ov np"><div className="ovh"><button onClick={() => { q.stop(); close(); }}>‹ Back</button><b>Masnoon Dua &amp; Surah ({list.length})</b><span style={{ width: 56 }} /></div>
      <div className="ovb" ref={body}>
        <div className="qjp" style={{ padding: '0 0 10px' }}>{CATS.map((c) => <button key={c} className={cat === c ? 'on' : ''} onClick={() => jump(() => { setCat(c); setPage(1); })}>{c}</button>)}</div>
        {q.err && <div className="msg er" role="alert">{q.err}</div>}
        {pager(true)}
        {slice.map((d) => (
          <div className="card" style={{ marginBottom: 10 }} key={d.id}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}><b>{d.t}</b><span className="adj-tag a" style={{ flex: 'none' }}>{d.c}</span></div>
            <div className="mas-ar" dir="rtl" lang="ar">{d.ar}</div>
            <p className="mas-uc"><b>উচ্চারণ:</b> {d.uc}</p>
            <div className="mas-acts">
              {QARI_AUD[d.id] && <AudBtn q={q} k={'m_' + d.id} url={QARI_AUD[d.id]} />}
              <button type="button" className="s" style={{ width: 'auto', minHeight: 34, padding: '6px 10px', fontSize: 12 }} onClick={() => setExp({ ...exp, [d.id]: !exp[d.id] })}>{exp[d.id] ? 'অর্থ লুকাও ▴' : 'অর্থ দেখো ▾'}</button>
            </div>
            <div className="mas-or" style={{ display: exp[d.id] ? 'block' : 'none' }}><b>অর্থ:</b> {d.or}</div>
          </div>
        ))}
        {pager(false)}
      </div></div>
  );
}
