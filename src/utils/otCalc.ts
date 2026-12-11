import type { AppSettings, AttendanceRecord, DayCalculation } from '../types/tracker';
import { dow, mins } from './time';

export function rate(salary: number, rh = 8.5): number {
  return salary > 0 && rh > 0 ? salary / 30 / rh : 0;
}

export function calcDay(r: AttendanceRecord | undefined, set: AppSettings): DayCalculation {
  const z: DayCalculation = { work: 0, ot: 0, reg: 0, sun: 0, oth: 0, short: 0 };
  if (!r || r.status === 'absent' || r.status === 'leave' || !r.start || !r.end) return z;
  const w = ((mins(r.end) - mins(r.start) + 1440) % 1440) / 60;
  const std = +set.std;
  if (r.status === 'eid3') {
    z.work = w;
    z.reg = w;
    return z;
  }
  const wk = r.status === 'weekly' || dow(r.date) === +set.weekly;
  z.work = w;
  let ot: number;
  if (wk) {
    z.sun = w;
    ot = set.policy === 'A' ? w : set.policy === 'B' ? Math.max(w - std, 0) : 0;
  } else {
    ot = Math.max(w - std, 0);
    if (r.status === 'custom') z.oth = w;
    else z.short = Math.max(std - w, 0);
  }
  z.ot = ot;
  z.reg = w - ot;
  return z;
}
