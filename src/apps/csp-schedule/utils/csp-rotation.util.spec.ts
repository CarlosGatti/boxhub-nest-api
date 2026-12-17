import { civilDaysBetween, daysInMonth } from '../utils/csp-time.util';
import {
  previewMonthFromRotation,
  rotationIndexForDate,
} from './csp-rotation.util';

const TZ = 'America/Denver';

describe('csp-rotation.util', () => {
  const pattern = [
    { postCode: 'GATE-A', shiftCode: '1st' },
    { postCode: 'GATE-A', shiftCode: '2nd' },
  ];
  const anchor = new Date('2026-12-01T07:00:00.000Z');

  it('advances rotation from Dec 2026 to Jan 2027 by civil days', () => {
    const jan1 = new Date('2027-01-01T07:00:00.000Z');
    const diff = civilDaysBetween(anchor, jan1, TZ);
    expect(diff).toBe(31);
    expect(rotationIndexForDate(anchor, jan1, pattern.length, TZ)).toBe(1);
  });

  it('February 2027 has 28 days and Feb 2028 has 29', () => {
    expect(daysInMonth(2027, 2)).toBe(28);
    expect(daysInMonth(2028, 2)).toBe(29);
  });

  it('previewMonthFromRotation returns correct day count', () => {
    const preview = previewMonthFromRotation(2027, 2, anchor, pattern, TZ);
    expect(preview).toHaveLength(28);
  });
});