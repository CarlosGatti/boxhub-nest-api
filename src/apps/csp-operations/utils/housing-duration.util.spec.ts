import { assignmentDurationDays } from './housing-duration.util';

describe('housing-duration.util', () => {
  it('counts inclusive days for closed assignment', () => {
    const days = assignmentDurationDays(
      new Date('2026-12-01'),
      new Date('2026-12-03'),
    );
    expect(days).toBe(3);
  });

  it('uses asOf when assignment is open', () => {
    const days = assignmentDurationDays(
      new Date('2026-12-01'),
      null,
      new Date('2026-12-02'),
    );
    expect(days).toBe(2);
  });
});