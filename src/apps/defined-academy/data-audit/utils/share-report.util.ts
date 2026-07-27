/**
 * Build a stakeholder-safe frozen report from a completed audit run.
 * Includes profiles + exposure findings for executive review.
 * Never embeds raw email/phone/token values — only presence flags and scrubbed text.
 */

type DistItem = { label: string; count: number };

export type ShareProfileRow = {
  displayName: string | null;
  slug: string | null;
  agentType: string | null;
  agencyName: string | null;
  yearsInBusiness: number | null;
  yearsInArea: number | null;
  contractsCompleted: number | null;
  cities: string[];
  isVerified: boolean | null;
  isProfileComplete: boolean | null;
  hasEmail: boolean;
  hasPhone: boolean;
  hasDocumentReferences: boolean;
  documentReferenceCount: number;
  findingCount: number;
  highestSeverity: string | null;
  exposureFindingCount: number;
};

export type ShareFindingRow = {
  severity: string;
  category: string;
  ruleCode: string;
  title: string;
  description: string;
  recommendation: string | null;
  fieldPath: string | null;
  status: string;
  profileName: string | null;
  profileType: string | null;
};

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function asDistList(value: unknown): DistItem[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => {
      if (!item || typeof item !== 'object') return null;
      const row = item as { label?: unknown; count?: unknown };
      const label = String(row.label ?? '').trim();
      const count = Number(row.count);
      if (!label || !Number.isFinite(count)) return null;
      return { label, count };
    })
    .filter((item): item is DistItem => Boolean(item));
}

export function scrubShareText(value?: string | null): string | null {
  if (value == null) return null;
  const trimmed = String(value).trim();
  if (!trimmed) return null;
  return trimmed
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[email]')
    .replace(/\+?\d[\d\s().-]{7,}\d/g, '[phone]')
    .replace(
      /\b[a-f0-9]{32,}\b/gi,
      '[token]',
    );
}

const SEVERITY_RANK: Record<string, number> = {
  CRITICAL: 5,
  HIGH: 4,
  MEDIUM: 3,
  LOW: 2,
  INFO: 1,
};

export function pickHighestSeverity(values: string[]): string | null {
  let best: string | null = null;
  let bestRank = 0;
  for (const value of values) {
    const rank = SEVERITY_RANK[value] ?? 0;
    if (rank > bestRank) {
      best = value;
      bestRank = rank;
    }
  }
  return best;
}

export function buildShareReportPayload(input: {
  run: {
    id: number;
    completedAt: Date | null;
    profileCount: number;
    agentCount: number;
    lenderCount: number;
    discrepancyCount: number;
    exposureFindingCount: number;
    schemaFieldCount: number;
    overviewMetrics: unknown;
    contentInsights: unknown;
  };
  findingsBySeverity: DistItem[];
  findingsByCategory: DistItem[];
  profiles: ShareProfileRow[];
  exposureFindings: ShareFindingRow[];
  discrepancyFindings: ShareFindingRow[];
  /** Prefer freshly built map; falls back to overviewMetrics.distributions.geoMap */
  geoMap?: unknown;
}) {
  const metrics = asRecord(input.run.overviewMetrics);
  const distributions = asRecord(metrics.distributions);

  const safeDistributions = {
    agentTypes: asDistList(distributions.agentTypes),
    completeness: asDistList(distributions.completeness),
    specializations: asDistList(distributions.specializations),
    cities: asDistList(distributions.cities),
    experience: asDistList(distributions.experience),
    contracts: asDistList(distributions.contracts),
    propertyTypes: asDistList(distributions.propertyTypes),
    availability: asDistList(distributions.availability),
    verificationStatus: asDistList(distributions.verificationStatus),
    subscriptionStatus: asDistList(distributions.subscriptionStatus),
    findingsBySeverity: asDistList(distributions.findingsBySeverity),
    newRegistrationsByMonth: distributions.newRegistrationsByMonth ?? null,
    geoMap: input.geoMap ?? distributions.geoMap ?? null,
  };

  return {
    generatedAt: new Date().toISOString(),
    auditRunId: input.run.id,
    auditCompletedAt: input.run.completedAt?.toISOString() ?? null,
    headlineMetrics: {
      totalProfiles: Number(metrics.totalProfiles ?? input.run.profileCount) || 0,
      agents: Number(metrics.agents ?? input.run.agentCount) || 0,
      lenders: Number(metrics.lenders ?? input.run.lenderCount) || 0,
      available: Number(metrics.available ?? 0) || 0,
      unavailable: Number(metrics.unavailable ?? 0) || 0,
      verified: Number(metrics.verified ?? 0) || 0,
      incomplete: Number(metrics.incomplete ?? 0) || 0,
      profilesWithAvatar: Number(metrics.profilesWithAvatar ?? 0) || 0,
      featured: Number(metrics.featured ?? 0) || 0,
      emailExposedFlags: input.profiles.filter((p) => p.hasEmail).length,
      phoneExposedFlags: input.profiles.filter((p) => p.hasPhone).length,
      openQualityFindings:
        Number(metrics.openFindings ?? 0) ||
        input.run.discrepancyCount + input.run.exposureFindingCount,
      exposureFindings: input.exposureFindings.length,
      discrepancyFindings: input.discrepancyFindings.length,
      schemaFieldsReviewed: input.run.schemaFieldCount,
    },
    distributions: safeDistributions,
    findingsSummary: {
      note:
        'Shared reports include profile directories and exposure findings for executive review. Raw email, phone, and token values are never included — only presence flags and scrubbed descriptions.',
      bySeverity:
        input.findingsBySeverity.length > 0
          ? input.findingsBySeverity
          : safeDistributions.findingsBySeverity,
      byCategory: input.findingsByCategory,
      sourceScopeNote:
        typeof asRecord(metrics.sourceScope).note === 'string'
          ? String(asRecord(metrics.sourceScope).note)
          : 'Based on profiles returned by the public /agents listing.',
    },
    contentInsights: Array.isArray(input.run.contentInsights)
      ? input.run.contentInsights
      : [],
    profiles: input.profiles,
    exposureFindings: input.exposureFindings,
    discrepancyFindings: input.discrepancyFindings,
  };
}
