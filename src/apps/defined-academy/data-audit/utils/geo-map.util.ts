import { extractAvatarFromNormalizedPayload } from './avatar.util';
import { jitterCoordinates, resolveCityCoordinates } from './geo.util';

export type GeoMapPin = {
  id: string;
  lat: number;
  lng: number;
  city: string;
  displayName: string | null;
  agentType: string | null;
  avatarUrl: string | null;
  avatarPath: string | null;
  source: 'api' | 'lookup' | 'state_centroid';
};

export type GeoMapPayload = {
  pins: GeoMapPin[];
  totalProfiles: number;
  pinnedProfiles: number;
  withApiCoords: number;
  withCityLookup: number;
  unresolvedCount: number;
  topCities: Array<{ city: string; count: number }>;
  note: string;
};

type GeoMapProfileInput = {
  sourceProfileId: string;
  displayName: string | null;
  agentType: string | null;
  cities: string[];
  latitude?: number | null;
  longitude?: number | null;
  normalizedPayload?: unknown;
  avatarUrl?: string | null;
  avatarPath?: string | null;
};

/** Build demographic map pins from normalized or DB profile rows. */
export function buildGeoMapPayload(
  profiles: GeoMapProfileInput[],
): GeoMapPayload {
  const pins: GeoMapPin[] = [];
  const unresolved: string[] = [];
  let withApiCoords = 0;
  let withLookup = 0;

  profiles.forEach((profile, profileIndex) => {
    const fromPayload = extractAvatarFromNormalizedPayload(
      profile.normalizedPayload ?? null,
    );
    const avatarUrl = profile.avatarUrl ?? fromPayload.avatarUrl;
    const avatarPath = profile.avatarPath ?? fromPayload.avatarPath;

    if (
      typeof profile.latitude === 'number' &&
      typeof profile.longitude === 'number' &&
      Number.isFinite(profile.latitude) &&
      Number.isFinite(profile.longitude)
    ) {
      withApiCoords += 1;
      const jittered = jitterCoordinates(
        profile.latitude,
        profile.longitude,
        profile.sourceProfileId,
        0,
      );
      pins.push({
        id: profile.sourceProfileId,
        lat: jittered.lat,
        lng: jittered.lng,
        city: profile.cities[0] ?? 'Exact coordinates',
        displayName: profile.displayName,
        agentType: profile.agentType,
        avatarUrl,
        avatarPath,
        source: 'api',
      });
      return;
    }

    const primaryCity = profile.cities[0];
    if (!primaryCity) {
      unresolved.push(profile.displayName || profile.sourceProfileId);
      return;
    }

    const resolved = resolveCityCoordinates(primaryCity);
    if (!resolved) {
      unresolved.push(primaryCity);
      return;
    }

    withLookup += 1;
    const jittered = jitterCoordinates(
      resolved.lat,
      resolved.lng,
      profile.sourceProfileId,
      profileIndex,
    );
    pins.push({
      id: profile.sourceProfileId,
      lat: jittered.lat,
      lng: jittered.lng,
      city: resolved.label || primaryCity,
      displayName: profile.displayName,
      agentType: profile.agentType,
      avatarUrl,
      avatarPath,
      source: resolved.source === 'lookup' ? 'lookup' : 'state_centroid',
    });
  });

  const cityCounts = new Map<string, number>();
  for (const pin of pins) {
    cityCounts.set(pin.city, (cityCounts.get(pin.city) ?? 0) + 1);
  }

  return {
    pins,
    totalProfiles: profiles.length,
    pinnedProfiles: pins.length,
    withApiCoords,
    withCityLookup: withLookup,
    unresolvedCount: unresolved.length,
    topCities: [...cityCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([city, count]) => ({ city, count })),
    note:
      'Pins use public API coordinates when present; otherwise approximate city centers for known Colorado service areas. Multiple cities on one profile use the first listed city.',
  };
}
