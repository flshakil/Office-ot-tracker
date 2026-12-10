import Icon from './Icon.jsx';
import { MON, DAYF } from '../lib/defaults.js';
import { calc, dow, hrs, m12, month, ymName } from '../lib/core.js';
import { snapFor } from '../lib/helpers.js';
import { openRec } from '../lib/actions.js';

export default function LogPop({ S, kind, setKind, ym, cur, pm, dispatch, close, edit }) {
  const m = month(S, ym), sn = snapFor(S, ym, cur), isOt = kind === 'ot', isMs = kind === 'miss', open = openRec(S);
  const inc = (r) => !!(r && r.status !== 'absent' && r.status !== 'leave' && r.start && !r.end && r !== open);
  const all = m.list.slice().reverse(), missRows = all.filter(inc);
  const rows = isMs ? missRows : all.filter((r) => { const c = calc(S.set, r); return isOt ? c.ot > 0 : c.short > 0; });
  const totH = isOt ? m.pot : m.short, cls = isMs ? 'ms' : isOt ? 'ot' : 'lt';
  return (
    <div className="ov np"><div className="ovh"><button onClick={close}>‹ Back</button><b>{isMs ? 'Missing Check-Out' : isOt ? 'OT Details' : 'Late Arrival Details'}</b><span style={{ width: 56 }} /></div>
      <div className="ovb">
        <div className="seg np">
          <button className={isOt ? 'on' : ''} onClick={() => setKind('ot')}>OT Days</button>
          <button className={!isOt && !isMs ? 'on' : ''} onClick={() => setKind('late')}>Late Arrival</button>
          <button className={isMs ? 'on' : ''} onClick={() => setKind('miss')}>No Out{missRows.length ? ' (' + missRows.length + ')' : ''}</button>
        </div>
        {isMs
          ? <div className="lp-hero ms"><small>{ymName(ym)} · Missing Check-Out</small><b>{missRows.length}</b><span className="lp-sub">{missRows.length ? 'Tap any date below to add check-out time' : 'All days have check-out times'}</span></div>
          : <div className={'lp-hero ' + cls}><small>{ymName(ym)} · {isOt ? 'Total OT' : 'Total Late Arrival'}</small><b>{hrs(totH)} h</b>
            <span className="lp-sub">{isOt ? <>{rows.length} OT day{rows.length === 1 ? '' : 's'} · {pm(m.pot * sn.rate)}{' '}
              <button type="button" className="eye-btn np" style={{ width: 26, height: 26, minHeight: 0, padding: 0, marginLeft: 3, borderRadius: 8, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'color-mix(in srgb,var(--ok) 15%,transparent)', color: 'var(--ok)', border: '1px solid color-mix(in srgb,var(--ok) 28%,transparent)' }}
                onClick={(e) => { e.stopPropagation(); dispatch({ type: 'set', v: { hideSal: !S.set.hideSal } }); }} aria-label="Show or hide OT earnings"><Icon n={S.set.hideSal ? 'eyeo' : 'eye'} /></button></> : <>{rows.length} late day{rows.length === 1 ? '' : 's'}</>}</span></div>}
        {!isMs && missRows.length > 0 && <div className="msg er" style={{ margin: '10px 0 0', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} onClick={() => setKind('miss')}><span>⚠ {missRows.length} day{missRows.length > 1 ? 's' : ''} missing check-out</span><b>View ›</b></div>}
        <div style={{ marginTop: 14 }}>
          {rows.length ? rows.map((r) => {
            const c = calc(S.set, r), v = isOt ? c.ot : c.short;
            const sub = isMs ? 'In: ' + m12(r.start) + ' · Out: Missing' : m12(r.start) + ' → ' + m12(r.end) + ' · ' + hrs(c.work) + ' h' + (isOt ? ' · ' + pm(v * sn.rate) : '');
            return (
              <div key={r.date} className={'lp-li ' + cls} onClick={() => edit(r.date)}>
                <div className={'lp-db ' + cls}><b>{+r.date.slice(8)}</b><small>{MON[+r.date.slice(5, 7) - 1]}</small></div>
                <div className="lt"><b>{DAYF[dow(r.date)]}</b><small>{sub}</small></div>
                <span className={'lp-pill ' + cls}>{isMs ? 'Add Out' : (isOt ? '+' : '−') + hrs(v) + ' h'}</span>
              </div>);
          }) : <div className="card note" style={{ textAlign: 'center', marginTop: 12 }}>{isMs ? 'No missing check-outs in ' + ymName(ym) + '.' : 'No ' + (isOt ? 'OT' : 'late arrival') + ' recorded in ' + ymName(ym) + '.'}</div>}
        </div></div></div>
  );
}
