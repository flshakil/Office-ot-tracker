export type AttendanceStatus = 'present' | 'eid3' | 'leave' | 'weekly' | 'custom' | 'absent';
export type WeeklyPolicy = 'A' | 'B' | 'C';
export type ThemeMode = 'light' | 'dark';
export type LanguageCode = 'en' | 'bn';

export interface AttendanceRecord {
  date: string;
  status: AttendanceStatus;
  start: string;
  end: string;
  notes?: string;
  auto?: boolean;
}

export interface AppSettings {
  salary: number;
  start: string;
  end: string;
  std: number;
  rh: number;
  weekly: number;
  policy: WeeklyPolicy;
  late: 'none' | 'minute' | 'half';
  name: string;
  tz: string;
  lang: LanguageCode;
  theme: ThemeMode;
  hideSal: boolean;
  lvQuota: number;
  otGoal: number;
  payday: number;
  payRule: 'hold1' | 'same';
  duaMode: 'every' | 'daily' | 'off';
  duaDay?: string;
  gmail?: string;
  onb?: string;
  idTpl?: 'classic' | 'pro' | 'modern';
  idBlood?: string;
  qrPhone?: string;
  qrEmail?: string;
}

export interface DayCalculation {
  work: number;
  ot: number;
  reg: number;
  sun: number;
  oth: number;
  short: number;
}

export interface LiveOTResult {
  ot: number;
  work: number;
  has: boolean;
  rec: AttendanceRecord | null;
}

export interface MonthSummary {
  list: AttendanceRecord[];
  adj: number;
  short: number;
  pot: number;
  present: number;
  work: number;
  reg: number;
  ot: number;
  abs: number;
  leave: number;
  sun: number;
  oth: number;
  eid: number;
  eidPay: number;
  otDays: number;
  lateDays: number;
}

export interface AppState {
  set: AppSettings;
  rec: Record<string, AttendanceRecord>;
  snap: Record<string, { sal: number; rate: number }>;
  demo: boolean;
  adj: Array<Record<string, unknown>>;
  hol: Array<Record<string, unknown>>;
  pre: Array<Record<string, unknown>>;
  skip: string[];
  loans: Array<Record<string, unknown>>;
  lends: Array<Record<string, unknown>>;
  exp: Array<Record<string, unknown>>;
  salRx: Record<string, unknown>;
  blood: Array<Record<string, unknown>>;
  lock: { h: string } | null;
}
