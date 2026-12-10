import { DAYS } from '../lib/defaults.js';
import { calc, dow, hrs, m12 } from '../lib/core.js';
import { stl, isIncomplete } from '../lib/helpers.js';

export default function RecTable({ list, S, rt, notes, print }) {
  const set = S.set;
  return (
    <>
      <table>
        <thead><tr><th>Date</th><th>Day</th><th>Status</th><th>Start</th><th>End</th><th>Work h</th><th>OT h</th><th>OT ৳</th>{notes && <th>Note</th>}</tr></thead>
        <tbody>
          {list.map((r) => {
            const c = calc(set, r);
            return (
              <tr key={r.date} className={c.ot > 0 ? 'ot' : r.status === 'leave' ? 'lv' : ''}>
                <td>{r.date}</td><td>{DAYS[dow(r.date)]}</td>
                <td>{stl(r.status)}{isIncomplete(r, null) ? ' ⚠ no check-out' : ''}</td>
                <td>{m12(r.start)}</td><td>{m12(r.end)}</td><td>{hrs(c.work)}</td>
                <td className={c.ot > 0 ? 'otv' : ''}>{hrs(c.ot)}</td>
                <td className={c.ot > 0 ? 'otv' : ''}>{set.hideSal && !print ? '•••' : (Math.round(c.ot * rt * 100) / 100).toFixed(2)}</td>
                {notes && <td style={{ maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.notes}</td>}
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className="lg"><span><i style={{ background: '#117a45' }} />OT day</span><span><i style={{ background: '#d9730d' }} />Leave</span></div>
    </>
  );
}
