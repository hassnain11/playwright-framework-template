/**
 * Lightweight date helpers with no external dependencies.
 * Supported format tokens: YYYY, MM, DD, HH, mm, ss.
 */

const pad = (n: number, w = 2) => String(n).padStart(w, '0');

export function formatDate(date: Date, format = 'YYYY-MM-DD'): string {
  const map: Record<string, string> = {
    YYYY: String(date.getFullYear()),
    MM: pad(date.getMonth() + 1),
    DD: pad(date.getDate()),
    HH: pad(date.getHours()),
    mm: pad(date.getMinutes()),
    ss: pad(date.getSeconds()),
  };
  return format.replace(/YYYY|MM|DD|HH|mm|ss/g, (token) => map[token] ?? token);
}

export function today(format = 'YYYY-MM-DD'): string {
  return formatDate(new Date(), format);
}

export function tomorrow(format = 'YYYY-MM-DD'): string {
  return daysFromNow(1, format);
}

export function daysFromNow(n: number, format = 'YYYY-MM-DD'): string {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return formatDate(d, format);
}

export function toISODate(date: Date): string {
  return date.toISOString();
}
