import { useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { DAYS } from '../lib/defaults.js';
import { dow } from '../lib/core.js';
import { createImporter } from '../lib/importer.js';
import { importFiles } from '../lib/importIO.js';
import { holName } from '../lib/actions.js';
import { trs } from '../lib/bengali.js';

export const IMP0 = { busy: false, pct: 0, stat: '', err: '', ym: '', rows: [], over: true, paste: false, raw: '', src: '' };
const OPTS = [['present', 'Present'], ['leave', 'Leave'], ['weekly', 'Weekly'], ['custom', 'Holiday']];

export default function ImportCard({ S, imp, setImp, calYM, api, onApplied }) {
  const f1 = useRef(null), f2 = useRef(null), [drag, setDrag] = useState(false), [paste, setPaste] = useState('');
  const bn = S.set.lang === 'bn', tr = (t) => (bn ? trs(t) : t);
  const cfg = () => ({ weekly: +S.set.weekly, calYM, holName: (d) => holName(S, d) });

  const run = async (fileList, append) => {
    const files = Array.from(fileList || []); if (!files.length || imp.busy) return;
    const base = append ? imp : IMP0, names = files.map((f) => f.name);
    const src = append ? (imp.src ? imp.src + ' + ' : '') + (files.length > 1 ? files.length + ' files' : names[0]) : files.length > 1 ? files.length + ' files' : names[0];
    setImp({ ...base, busy: true, pct: 5, err: '', stat: files.length > 1 ? 'Preparing ' + files.length + ' files…' : 'Reading file…', src, rows: append ? imp.rows : [], raw: append ? imp.raw : '', paste: false });
    const out = await importFiles(files, { cfg: cfg(), existing: append ? imp.rows : null, hintYM: append && imp.ym ? imp.ym : '', onProgress: (pct, stat) => setImp((p) => ({ ...p, pct, stat })) });
    setImp((p) => ({ ...p, busy: false, pct: 100, rows: out.rows, ym: out.ym, err: out.err, raw: (p.raw ? p.raw + '\n---\n' : '') + out.raw }));
  };
  const detect = () => {
    if (!paste.trim()) return api.flash(['er', 'Paste attendance rows first.']);
    const im = createImporter(cfg()), out = paste.indexOf('\t') > -1 || paste.indexOf(',') > -1 ? im.parseCSV(paste) : im.parseText(paste);
    setImp({ ...imp, rows: out.rows, ym: out.ym, err: out.err, raw: paste, src: 'Pasted text' });
  };
  const edit = (i, k, v) => setImp({ ...imp, rows: imp.rows.map((r, j) => (j === i ? { ...r, [k]: v, ...(k === 'status' && v === 'leave' ? { start: '', end: '' } : {}) } : r)) });
  const setYM = (ym) => {
    if (!ym) return; const dim = new Date(Date.UTC(+ym.slice(0, 4), +ym.slice(5), 0)).getUTCDate();
    setImp({ ...imp, ym, rows: imp.rows.map((r) => ({ ...r, date: ym + '-' + String(Math.min(+r.date.slice(8), dim)).padStart(2, '0') })) });
  };
  const apply = () => { const m = api.importApply(imp.rows, imp.over, imp.ym); if (m) { setImp(IMP0); onApplied(m); } };

  const onDrop = (e) => { e.preventDefault(); setDrag(false); if (e.dataTransfer.files.length) run(e.dataTransfer.files, false); };
  const accept = '.xlsx,.csv,.tsv,.txt,image/*';
  const drop = (
    <div className="card"><h3><Icon n="upf" /> Auto Import</h3>
      <p className="note" style={{ margin: '6px 0 12px' }}>Upload a full-month attendance Excel/CSV file or screenshot. Month, dates, in-time and out-time are detected automatically.</p>
      <input ref={f1} type="file" accept={accept} multiple style={{ display: 'none' }} onChange={(e) => { run(e.target.files, false); e.target.value = ''; }} />
      <input ref={f2} type="file" accept={accept} multiple style={{ display: 'none' }} onChange={(e) => { run(e.target.files, true); e.target.value = ''; }} />
      <div className={'imp-drop' + (drag ? ' drag' : '')} role="button" tabIndex={0} onClick={() => f1.current && f1.current.click()} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && f1.current && f1.current.click()} onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={onDrop}>
        <div className="imp-ic"><Icon n="upf" /></div><b style={{ display: 'block', fontSize: 15 }}>Tap to upload Excel or Screenshots</b>
        <span className="note">Select one or multiple images at once, or drag and drop</span>
        <div className="imp-tags"><span>.XLSX</span><span>.CSV</span><span>Multiple PNG / JPG</span></div></div>
      {imp.busy && <div className="imp-prog"><div className="note" style={{ fontWeight: 600 }}>{tr(imp.stat)}</div><div className="imp-bar"><i style={{ width: imp.pct + '%' }} /></div></div>}
      {imp.err && <div className="msg er">{imp.err}</div>}
      <button className="s" style={{ marginTop: 10 }} onClick={() => setImp({ ...imp, paste: !imp.paste })}>{imp.paste ? 'Hide paste box' : 'Or paste copied table / text'}</button>
      {imp.paste && <div style={{ marginTop: 8 }}><textarea rows="5" maxLength={200000} placeholder="Paste rows from Excel, Sheets, or WhatsApp (e.g. 2026-11-01  07:00  17:30)" value={paste} onChange={(e) => setPaste(e.target.value)} /><button style={{ marginTop: 8 }} onClick={detect}>Detect rows</button></div>}
    </div>
  );
  if (!imp.rows.length) return drop;
  const cnt = imp.rows.filter((r) => r.on).length;
  return (
    <>{drop}
      <div className="card">
        <div className="imp-sum"><h3><Icon n="ok" /> Detected Preview</h3><span className="imp-badge">{cnt} / {imp.rows.length} days</span></div>
        {imp.src ? <p className="note" style={{ margin: '0 0 8px' }}>Source: {imp.src}</p> : null}
        <label>Detected month</label><input type="month" value={imp.ym} onChange={(e) => setYM(e.target.value)} />
        <label className="imp-chk"><input type="checkbox" checked={imp.over} onChange={(e) => setImp({ ...imp, over: e.target.checked })} />Overwrite existing dates</label>
        <div className="tw"><table className="imp-tbl"><tbody><tr><th /><th>Date</th><th>Status</th><th>In</th><th>Out</th></tr>
          {imp.rows.map((r, i) => (
            <tr key={r.date}>
              <td><input type="checkbox" checked={!!r.on} onChange={(e) => edit(i, 'on', e.target.checked)} /></td>
              <td><b>{r.date.slice(8)}</b> <span className="note">{DAYS[dow(r.date)]}</span></td>
              <td><select value={r.status} onChange={(e) => edit(i, 'status', e.target.value)}>{OPTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></td>
              <td><input type="time" value={r.start} onChange={(e) => edit(i, 'start', e.target.value)} /></td>
              <td><input type="time" value={r.end} onChange={(e) => edit(i, 'end', e.target.value)} /></td>
            </tr>))}</tbody></table></div>
        <button className="s" style={{ marginTop: 10 }} onClick={() => f2.current && f2.current.click()}>+ Add more screenshots</button>
        <div className="row" style={{ marginTop: 8 }}><button className="s" onClick={() => setImp(IMP0)}>Clear</button><button onClick={apply}>Update Attendance ({cnt})</button></div>
      </div>
    </>
  );
}
