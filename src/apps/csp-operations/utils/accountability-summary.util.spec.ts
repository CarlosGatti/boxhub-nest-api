import { buildAccountabilityTotals } from './accountability-summary.util';

describe('accountability-summary.util', () => {
  it('caps on/off ground to headcount', () => {
    const t = buildAccountabilityTotals({
      activeInmates: 10,
      onGroundTemp: 12,
      offGroundTemp: 5,
      unverifiedAssignments: 1,
    });
    expect(t.headcount).toBe(10);
    expect(t.onGround).toBe(10);
    expect(t.unverifiedCount).toBe(1);
  });
});