export type TimeRange = { startsAt: Date; endsAt: Date; id?: string };

/** Half-open interval overlap: [start, end) */
export function rangesOverlap(a: TimeRange, b: TimeRange): boolean {
  return a.startsAt < b.endsAt && b.startsAt < a.endsAt;
}

export function findOverlaps(
  candidate: TimeRange,
  existing: TimeRange[],
  options?: { allowAdjacent?: boolean },
): TimeRange[] {
  const allowAdjacent = options?.allowAdjacent ?? false;
  return existing.filter((e) => {
    if (e.id && candidate.id && e.id === candidate.id) {
      return false;
    }
    if (!rangesOverlap(candidate, e)) {
      return false;
    }
    if (allowAdjacent) {
      const touches =
        candidate.endsAt.getTime() === e.startsAt.getTime() ||
        e.endsAt.getTime() === candidate.startsAt.getTime();
      if (touches) {
        return false;
      }
    }
    return true;
  });
}