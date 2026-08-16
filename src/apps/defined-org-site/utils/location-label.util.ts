export function buildLocationLabel(params: {
  venue?: string | null;
  city?: string | null;
  stateCode?: string | null;
  stateName?: string | null;
}): string {
  const venue = params.venue?.trim();
  const city = params.city?.trim();
  const stateCode = params.stateCode?.trim()?.toUpperCase();
  const cityState = [city, stateCode].filter(Boolean).join(', ');

  if (venue && cityState) {
    return `${venue} · ${cityState}`;
  }
  if (cityState) {
    return cityState;
  }
  if (venue) {
    return venue;
  }
  if (stateCode) {
    return stateCode;
  }
  return params.stateName?.trim() ?? '';
}
