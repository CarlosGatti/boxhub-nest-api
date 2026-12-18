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

/** Prisma `@db.Date` values are UTC midnight civil dates — do not convert through the unit TZ. */
export function civilDateKey(d: Date): string {
  return dayjs.utc(d).format('YYYY-MM-DD');
}

export function civilDaysBetween(from: Date, to: Date, _tz: string): number {
  const a = dayjs.utc(from).startOf('day');
  const b = dayjs.utc(to).startOf('day');
  return b.diff(a, 'day');
}

export function operationalDateFromParts(
  year: number,
  month: number,
  day: number,
  _tz: string,
): Date {
  return dayjs.utc(`${year}-${pad(month)}-${pad(day)}`).startOf('day').toDate();
}

export function shiftBoundsUtc(
  operationalDate: Date,
  startTimeLocal: string,
  endTimeLocal: string,
  crossesMidnight: boolean,
  tz: string,
): { startsAt: Date; endsAt: Date } {
  const base = civilDateKey(operationalDate);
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