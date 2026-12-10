import { useEffect, useRef, useState } from 'react';
import { mins, nowT, today } from '../lib/core.js';
import { BD_CITIES, nextNamaz } from '../lib/namaz.js';

const TZS = [{ id: 'bd', lbl: 'BD', tz: 'Asia/Dhaka', loc: true }, { id: 'eu', lbl: 'Europe', tz: 'Europe/Berlin', loc: false }, { id: 'us', lbl: 'USA', tz: 'America/New_York', loc: false }];
const fmtTZ = (tz) => { try { return new Date().toLocaleTimeString('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit', hour12: true }); } catch { return '--:--'; } };

export default function TzBar({ set, openNmz }) {
  const [, tick] = useState(0), ref = useRef(null);
  useEffect(() => { const id = setInterval(() => tick((n) => n + 1), 15000); return () => clearInterval(id); }, []);
  useEffect(() => {
    const on = () => { if (ref.current) ref.current.style.setProperty('--tzp', Math.min(40, (window.scrollY || 0) * 0.18) + 'px'); };
    window.addEventListener('scroll', on, { passive: true }); return () => window.removeEventListener('scroll', on);
  }, []);
  const nx = nextNamaz(set, today(set), mins(nowT(set))), ct = BD_CITIES[set.namazCity] || BD_CITIES.dhaka;
  const h = Math.floor(nx.left / 60), m = nx.left % 60, cd = (h > 0 ? h + 'h ' : '') + m + 'm';
  const sub = nx.cur ? 'Now: ' + nx.cur.n + ' till ' + nx.cur.end + ' · ' + ct.name : 'Next Namaz · ' + ct.name;
  return (
    <div id="tzbar" ref={ref} className="tz-wrap np">
      <div className="tz-shell"><div className="tz-bar">
        {TZS.map((z) => <div key={z.id} className={'tz-it' + (z.loc ? ' loc' : '')}><span className="tz-lbl">{z.loc && <i />}{z.lbl}</span><b className="tz-tm">{fmtTZ(z.tz)}</b></div>)}
      </div></div>
      <div className="nmz-bar" onClick={openNmz} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && openNmz()} role="button" tabIndex={0}>
        <div className="nmz-l"><div className="nmz-ic">🕌</div><div><small>{sub}</small><b>{nx.item.n} · {nx.item.str}</b></div></div>
        <div className="nmz-r"><span className="nmz-cd">in {cd}</span></div>
      </div>
    </div>
  );
}
