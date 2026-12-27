import dayjs from 'dayjs';

/** Whole days from assignment start through end (inclusive of start day). */
export function assignmentDurationDays(
  startedAt: Date,
  endedAt: Date | null,
  asOf: Date = new Date(),
): number {
  const end = endedAt ?? asOf;
  const start = dayjs(startedAt).startOf('day');
  const finish = dayjs(end).startOf('day');
  if (finish.isBefore(start)) {
    return 0;
  }
  return finish.diff(start, 'day') + 1;
}