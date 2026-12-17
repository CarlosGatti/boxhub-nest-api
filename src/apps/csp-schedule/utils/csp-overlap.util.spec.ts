import { findOverlaps, rangesOverlap } from './csp-overlap.util';

describe('csp-overlap.util', () => {
  const d = (h: number) => new Date(`2026-12-01T${String(h).padStart(2, '0')}:00:00.000Z`);

  it('detects overlap on half-open intervals', () => {
    expect(
      rangesOverlap({ startsAt: d(6), endsAt: d(14) }, { startsAt: d(13), endsAt: d(21) }),
    ).toBe(true);
  });

  it('allows adjacent shifts when configured', () => {
    const existing = [{ id: 'a', startsAt: d(6), endsAt: d(14) }];
    const candidate = { id: 'b', startsAt: d(14), endsAt: d(22) };
    expect(findOverlaps(candidate, existing, { allowAdjacent: true })).toHaveLength(0);
    expect(findOverlaps(candidate, existing, { allowAdjacent: false })).toHaveLength(0);
  });
});