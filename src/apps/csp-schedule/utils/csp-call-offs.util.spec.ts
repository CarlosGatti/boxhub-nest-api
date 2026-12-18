import {
  buildCallOffsTracker,
  daysOffPatternFromNote,
  operationalDayOfMonth,
} from './csp-call-offs.util';
import { operationalDateFromParts } from './csp-time.util';

describe('csp-call-offs.util', () => {
  it('parses d/o from absence note', () => {
    expect(daysOffPatternFromNote('d/o:SM')).toBe('SM');
    expect(daysOffPatternFromNote('Call-off d/o:FS extra')).toBe('FS');
    expect(daysOffPatternFromNote(null)).toBeNull();
  });

  it('buckets absences by day and computes monthly total', () => {
    const tz = 'America/Denver';
    const day1 = operationalDateFromParts(2026, 12, 1, tz);
    const day3 = operationalDateFromParts(2026, 12, 3, tz);
    const rows = [
      {
        absenceId: 'a1',
        assignmentId: 'as1',
        employeeId: 'e1',
        employeeNumber: '24024',
        displayName: 'Garcia',
        badgeId: '37223',
        areaLabel: '1st SEC',
        scheduleCode: 'S',
        daysOffPattern: 'SS',
        absenceType: 'CALL_OFF',
        note: null,
        operationalDate: day1,
        covered: false,
        coverEmployeeId: null,
      },
      {
        absenceId: 'a2',
        assignmentId: 'as2',
        employeeId: 'e1',
        employeeNumber: '24024',
        displayName: 'Garcia',
        badgeId: '37223',
        areaLabel: '1st SEC',
        scheduleCode: 'FML',
        daysOffPattern: 'FS',
        absenceType: 'LEAVE',
        note: 'd/o:FS',
        operationalDate: day3,
        covered: true,
        coverEmployeeId: 'e2',
      },
    ];
    const days = buildCallOffsTracker(2026, 12, tz, rows);
    expect(days).toHaveLength(31);
    expect(days[0].entries).toHaveLength(1);
    expect(days[0].entries[0].monthlyTotal).toBe(2);
    expect(days[2].entries[0].covered).toBe(true);
    expect(operationalDayOfMonth(day1)).toBe(1);
  });
});