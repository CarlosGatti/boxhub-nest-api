import { civilDaysBetween, daysInMonth, operationalDateFromParts } from './csp-time.util';

export type RotationPatternEntry = {
  postCode: string;
  shiftCode: string;
  scheduleCode?: string;
};

export type RotationPreviewDay = {
  year: number;
  month: number;
  day: number;
  patternIndex: number;
  entry: RotationPatternEntry;
};

export function rotationIndexForDate(
  anchorDate: Date,
  targetDate: Date,
  patternLength: number,
  tz: string,
): number {
  if (patternLength <= 0) {
    return 0;
  }
  const diff = civilDaysBetween(anchorDate, targetDate, tz);
  const mod = ((diff % patternLength) + patternLength) % patternLength;
  return mod;
}

export function previewMonthFromRotation(
  year: number,
  month: number,
  anchorDate: Date,
  pattern: RotationPatternEntry[],
  tz: string,
): RotationPreviewDay[] {
  const dim = daysInMonth(year, month);
  const out: RotationPreviewDay[] = [];
  for (let day = 1; day <= dim; day++) {
    const opDate = operationalDateFromParts(year, month, day, tz);
    const patternIndex = rotationIndexForDate(
      anchorDate,
      opDate,
      pattern.length,
      tz,
    );
    out.push({
      year,
      month,
      day,
      patternIndex,
      entry: pattern[patternIndex],
    });
  }
  return out;
}