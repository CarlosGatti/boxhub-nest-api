import { civilDateKey, daysInMonth } from './csp-time.util';

export type CallOffSourceRow = {
  absenceId: string;
  assignmentId: string;
  employeeId: string;
  employeeNumber: string;
  displayName: string;
  badgeId: string | null;
  areaLabel: string | null;
  scheduleCode: string | null;
  daysOffPattern: string | null;
  absenceType: string;
  note: string | null;
  operationalDate: Date;
  covered: boolean;
  coverEmployeeId: string | null;
  coverDisplayName?: string | null;
  coverEmployeeNumber?: string | null;
  coverNote?: string | null;
};

export type CallOffDayBucket = {
  day: number;
  entries: CallOffTrackerEntry[];
};

export type CallOffTrackerEntry = {
  absenceId: string;
  assignmentId: string;
  employeeId: string;
  employeeNumber: string;
  displayName: string;
  badgeId: string | null;
  areaLabel: string | null;
  scheduleCode: string | null;
  daysOffPattern: string | null;
  monthlyTotal: number;
  absenceType: string;
  note: string | null;
  covered: boolean;
  coverEmployeeId: string | null;
  coverDisplayName?: string | null;
  coverEmployeeNumber?: string | null;
  coverNote?: string | null;
};

/** Day-of-month for Prisma `@db.Date` (UTC civil date, same as schedule month grid). */
export function operationalDayOfMonth(d: Date): number {
  return Number(civilDateKey(d).split('-')[2] ?? '0');
}

export function buildCallOffsTracker(
  year: number,
  month: number,
  _tz: string,
  rows: CallOffSourceRow[],
): CallOffDayBucket[] {
  const monthlyByEmployee = new Map<string, number>();
  for (const r of rows) {
    monthlyByEmployee.set(r.employeeId, (monthlyByEmployee.get(r.employeeId) ?? 0) + 1);
  }

  const dim = daysInMonth(year, month);
  const buckets = new Map<number, CallOffTrackerEntry[]>();

  for (const r of rows) {
    const day = operationalDayOfMonth(r.operationalDate);
    if (day < 1 || day > dim) {
      continue;
    }
    const entry: CallOffTrackerEntry = {
      absenceId: r.absenceId,
      assignmentId: r.assignmentId,
      employeeId: r.employeeId,
      employeeNumber: r.employeeNumber,
      displayName: r.displayName,
      badgeId: r.badgeId,
      areaLabel: r.areaLabel,
      scheduleCode: r.scheduleCode,
      daysOffPattern: r.daysOffPattern,
      monthlyTotal: monthlyByEmployee.get(r.employeeId) ?? 1,
      absenceType: r.absenceType,
      note: r.note,
      covered: r.covered,
      coverEmployeeId: r.coverEmployeeId,
      coverDisplayName: r.coverDisplayName ?? null,
      coverEmployeeNumber: r.coverEmployeeNumber ?? null,
      coverNote: r.coverNote ?? null,
    };
    const list = buckets.get(day) ?? [];
    list.push(entry);
    buckets.set(day, list);
  }

  return Array.from({ length: dim }, (_, i) => {
    const day = i + 1;
    const entries = buckets.get(day) ?? [];
    entries.sort((a, b) => a.employeeNumber.localeCompare(b.employeeNumber));
    return { day, entries };
  });
}

/** Convention in `CspScheduleAbsence.note`: `d/o:SM` → Excel “Days Off” column. */
export function daysOffPatternFromNote(note: string | null | undefined): string | null {
  if (!note?.trim()) {
    return null;
  }
  const match = note.match(/(?:^|\s)d\/o:([A-Za-z0-9]+)/i);
  return match?.[1]?.toUpperCase() ?? null;
}