/**
 * Approximate coordinates for RE-Quest service areas.
 * Used when the public API does not return latitude/longitude.
 * Keys are normalized: lowercase city name without state prefix.
 */

export type GeoPoint = { lat: number; lng: number; label: string };

/** Colorado Front Range / southern CO — primary RE-Quest footprint. */
const CITY_COORDS: Record<string, { lat: number; lng: number }> = {
  'colorado springs': { lat: 38.8339, lng: -104.8214 },
  denver: { lat: 39.7392, lng: -104.9903 },
  aurora: { lat: 39.7294, lng: -104.8319 },
  'lakewood': { lat: 39.7047, lng: -105.0814 },
  arvada: { lat: 39.8028, lng: -105.0875 },
  westminster: { lat: 39.8367, lng: -105.0372 },
  thornton: { lat: 39.8681, lng: -104.9719 },
  centennial: { lat: 39.5807, lng: -104.8772 },
  boulder: { lat: 40.015, lng: -105.2705 },
  'fort collins': { lat: 40.5853, lng: -105.0844 },
  pueblo: { lat: 38.2544, lng: -104.6091 },
  'pueblo west': { lat: 38.35, lng: -104.7228 },
  fountain: { lat: 38.6822, lng: -104.7008 },
  monument: { lat: 39.0917, lng: -104.8728 },
  'palmer lake': { lat: 39.1222, lng: -104.9175 },
  peyton: { lat: 39.0328, lng: -104.483 },
  calhan: { lat: 39.0356, lng: -104.2972 },
  'manitou springs': { lat: 38.8597, lng: -104.9175 },
  'woodland park': { lat: 38.9939, lng: -105.0569 },
  'security widefield': { lat: 38.7475, lng: -104.7347 },
  'fort carson': { lat: 38.7375, lng: -104.7886 },
  'air force academy': { lat: 38.9983, lng: -104.8614 },
  'black forest': { lat: 39.0131, lng: -104.7008 },
  'castle rock': { lat: 39.3722, lng: -104.8561 },
  parker: { lat: 39.5186, lng: -104.7614 },
  littleton: { lat: 39.6133, lng: -105.0166 },
  golden: { lat: 39.7555, lng: -105.2211 },
  'cherry creek': { lat: 39.7167, lng: -104.95 },
  'cherry hills village': { lat: 39.6417, lng: -104.9594 },
  'fort morgan': { lat: 40.2503, lng: -103.8 },
  greeley: { lat: 40.4233, lng: -104.7091 },
  'colorado city': { lat: 37.9453, lng: -104.8436 },
  canon: { lat: 38.4411, lng: -105.2422 },
  "cañon city": { lat: 38.4411, lng: -105.2422 },
  'canon city': { lat: 38.4411, lng: -105.2422 },
  salida: { lat: 38.5347, lng: -105.9989 },
  'cripple creek': { lat: 38.7467, lng: -105.1783 },
  divide: { lat: 38.9417, lng: -105.1572 },
  elbert: { lat: 39.22, lng: -104.537 },
  elizabeth: { lat: 39.3603, lng: -104.5969 },
  ellicott: { lat: 38.8389, lng: -104.3875 },
  florissant: { lat: 38.9458, lng: -105.2894 },
  gleneagle: { lat: 39.045, lng: -104.822 },
  'green mountain falls': { lat: 38.9347, lng: -105.0178 },
  guffey: { lat: 38.7583, lng: -105.5167 },
  hartsel: { lat: 39.0214, lng: -105.7978 },
  limon: { lat: 39.2639, lng: -103.6922 },
  hugo: { lat: 39.1361, lng: -103.4697 },
  matheson: { lat: 39.2083, lng: -103.9833 },
  ramah: { lat: 39.1217, lng: -104.1656 },
  simla: { lat: 39.1417, lng: -104.083 },
  genoa: { lat: 39.2783, lng: -103.498 },
  penrose: { lat: 38.425, lng: -105.0228 },
  'perry park': { lat: 39.2567, lng: -104.987 },
  'the pinery': { lat: 39.445, lng: -104.745 },
  victor: { lat: 38.71, lng: -105.14 },
  woodmoor: { lat: 39.1067, lng: -104.888 },
  cascade: { lat: 38.8967, lng: -104.971 },
  'chipita park': { lat: 38.9206, lng: -104.9806 },
  goldfield: { lat: 38.718, lng: -105.12 },
};

const STATE_CENTROIDS: Record<string, { lat: number; lng: number }> = {
  co: { lat: 39.0, lng: -105.5 },
  ne: { lat: 41.5, lng: -99.8 },
  wy: { lat: 43.0, lng: -107.5 },
  nm: { lat: 34.5, lng: -106.0 },
  ks: { lat: 38.5, lng: -98.0 },
  ut: { lat: 39.3, lng: -111.7 },
  sd: { lat: 44.5, lng: -100.2 },
};

/**
 * Parse RE-Quest location slugs like `co_colorado_springs` or human labels.
 */
export function parseLocationToken(raw: string): {
  stateCode: string | null;
  cityKey: string;
  displayCity: string;
  displayLabel: string;
} {
  const value = String(raw ?? '').trim();
  if (!value) {
    return {
      stateCode: null,
      cityKey: '',
      displayCity: '',
      displayLabel: '',
    };
  }

  const slugMatch = value.match(/^([a-z]{2})_(.+)$/i);
  if (slugMatch) {
    const stateCode = slugMatch[1].toLowerCase();
    const cityPart = slugMatch[2].replace(/_/g, ' ').trim();
    const displayCity = titleCase(cityPart);
    return {
      stateCode,
      cityKey: cityPart.toLowerCase(),
      displayCity,
      displayLabel: `${displayCity}, ${stateCode.toUpperCase()}`,
    };
  }

  const commaMatch = value.match(/^(.+?),\s*([A-Za-z]{2})$/);
  if (commaMatch) {
    const cityPart = commaMatch[1].trim();
    const stateCode = commaMatch[2].toLowerCase();
    return {
      stateCode,
      cityKey: cityPart.toLowerCase(),
      displayCity: titleCase(cityPart),
      displayLabel: `${titleCase(cityPart)}, ${stateCode.toUpperCase()}`,
    };
  }

  const cleaned = value.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
  return {
    stateCode: null,
    cityKey: cleaned.toLowerCase(),
    displayCity: titleCase(cleaned),
    displayLabel: titleCase(cleaned),
  };
}

export function resolveCityCoordinates(
  rawCity: string,
): (GeoPoint & { source: 'lookup' | 'state_centroid' }) | null {
  const parsed = parseLocationToken(rawCity);
  if (!parsed.cityKey) return null;

  const exact = CITY_COORDS[parsed.cityKey];
  if (exact) {
    return {
      lat: exact.lat,
      lng: exact.lng,
      label: parsed.displayLabel,
      source: 'lookup',
    };
  }

  // Strip leading "co " if humanize produced "Co Colorado Springs"
  const withoutStatePrefix = parsed.cityKey.replace(/^[a-z]{2}\s+/, '');
  const alt = CITY_COORDS[withoutStatePrefix];
  if (alt) {
    return {
      lat: alt.lat,
      lng: alt.lng,
      label: parsed.displayLabel,
      source: 'lookup',
    };
  }

  if (parsed.stateCode && STATE_CENTROIDS[parsed.stateCode]) {
    const c = STATE_CENTROIDS[parsed.stateCode];
    return {
      lat: c.lat,
      lng: c.lng,
      label: parsed.displayLabel || parsed.stateCode.toUpperCase(),
      source: 'state_centroid',
    };
  }

  return null;
}

function titleCase(value: string): string {
  return value
    .split(' ')
    .filter(Boolean)
    .map((word) => {
      if (word.toLowerCase() === 'afb') return 'AFB';
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(' ');
}

/** Deterministic micro-jitter so stacked pins remain clickable. */
export function jitterCoordinates(
  lat: number,
  lng: number,
  seed: string,
  index: number,
): { lat: number; lng: number } {
  let hash = 0;
  const key = `${seed}:${index}`;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  const angle = (hash % 360) * (Math.PI / 180);
  const radius = 0.012 + (hash % 7) * 0.003;
  return {
    lat: lat + Math.sin(angle) * radius,
    lng: lng + Math.cos(angle) * radius,
  };
}
