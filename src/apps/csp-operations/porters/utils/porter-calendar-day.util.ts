/** ISO weekday 1=Monday … 7=Sunday; optional exception overrides base workdays. */
export function isPorterWorkday(
  isoWeekday: number,
  configuredWorkdays: number[],
  exceptionType?: string | null,
): boolean {
  let isWorkday = configuredWorkdays.includes(isoWeekday);
  if (!exceptionType) {
    return isWorkday;
  }
  if (
    exceptionType === 'HOLIDAY' ||
    exceptionType === 'NON_WORKDAY' ||
    exceptionType === 'CANCELLED_WORKDAY'
  ) {
    return false;
  }
  if (exceptionType === 'EXTRA_WORKDAY') {
    return true;
  }
  return isWorkday;
}