export function today(tz = 'Asia/Dhaka'): string {
  const parts: Record<string, string> = {};
  new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
    .formatToParts(new Date())
    .forEach((p) => {
      parts[p.type] = p.value;
    });
  return `${parts.year}-${parts.month}-${parts.day}`;
}

export function dow(dateStr: string): number {
  return new Date(`${dateStr}T00:00:00Z`).getUTCDay();
}

export function mins(timeStr: string): number {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
}

/** 60-minute HH.MM formatter preserved verbatim from original HTML app */
export function hrs(hours: number): string {
  const tm = Math.round((hours || 0) * 60);
  const hh = Math.floor(tm / 60);
  const mm = tm % 60;
  return `${hh}.${mm < 10 ? '0' : ''}${mm}`;
}

export function m12(timeStr: string): string {
  if (!timeStr) return '—';
  const [hh, mm] = timeStr.split(':').map(Number);
  const ap = hh >= 12 ? 'PM' : 'AM';
  const h12 = hh % 12 || 12;
  return `${h12}:${mm < 10 ? '0' : ''}${mm} ${ap}`;
}
