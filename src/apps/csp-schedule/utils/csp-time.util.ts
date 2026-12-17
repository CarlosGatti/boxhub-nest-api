import dayjs from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);
dayjs.extend(timezone);

export const DEFAULT_CSP_TIMEZONE = 'America/Denver';

export function daysInMonth(year: number, month: number): number {
  return dayjs.tz(`${year}-${pad(month)}-01`, DEFAULT_CSP_TIMEZONE).daysInMonth();
}

export function pad(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

export function civilDaysBetween(from: Date, to: Date, tz: string): number {
  const a = dayjs(from).tz(tz).startOf('day');
  const b = dayjs(to).tz(tz).startOf('day');
  return b.diff(a, 'day');
}

export function operationalDateFromParts(
  year: number,
  month: number,
  day: number,
  tz: string,
): Date {
  return dayjs.tz(`${year}-${pad(month)}-${pad(day)}`, tz).startOf('day').toDate();
}

export function shiftBoundsUtc(
  operationalDate: Date,
  startTimeLocal: string,
  endTimeLocal: string,
  crossesMidnight: boolean,
  tz: string,
): { startsAt: Date; endsAt: Date } {
  const base = dayjs(operationalDate).tz(tz).format('YYYY-MM-DD');
  const startsAt = dayjs.tz(`${base} ${startTimeLocal}`, tz);
  let endsAt = dayjs.tz(`${base} ${endTimeLocal}`, tz);
  if (crossesMidnight || !endsAt.isAfter(startsAt)) {
    endsAt = endsAt.add(1, 'day');
  }
  return { startsAt: startsAt.toDate(), endsAt: endsAt.toDate() };
}

export function isValidLocalShiftTimes(
  operationalDate: Date,
  startTimeLocal: string,
  endTimeLocal: string,
  tz: string,
): { ok: boolean; reason?: string } {
  try {
    shiftBoundsUtc(operationalDate, startTimeLocal, endTimeLocal, false, tz);
    return { ok: true };
  } catch {
    return { ok: false, reason: 'INVALID_LOCAL_TIME' };
  }
}