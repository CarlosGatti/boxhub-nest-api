import { isPorterWorkday } from './porter-calendar-day.util';

describe('isPorterWorkday', () => {
  const monFri = [1, 2, 3, 4, 5];

  it('uses configured weekdays when no exception', () => {
    expect(isPorterWorkday(3, monFri)).toBe(true);
    expect(isPorterWorkday(6, monFri)).toBe(false);
  });

  it('honors holiday and extra workday exceptions', () => {
    expect(isPorterWorkday(3, monFri, 'HOLIDAY')).toBe(false);
    expect(isPorterWorkday(6, monFri, 'EXTRA_WORKDAY')).toBe(true);
  });
});