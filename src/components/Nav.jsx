import Icon from './Icon.jsx';
const ITEMS = [['dash','Home','home'],['att','Attendance','att'],['cal','Calendar','cal'],['rep','Reports','rep'],['money','Wallet','wallet'],['set','Settings','set']];
export default function Nav({ view, go }) {
  return (
    <nav id="nav">
      {ITEMS.map(([k, label, ic]) => (
        <button key={k} className={view === k ? 'on' : ''} onClick={() => go(k)}><Icon n={ic} />{label}</button>
      ))}
    </nav>
  );
}
