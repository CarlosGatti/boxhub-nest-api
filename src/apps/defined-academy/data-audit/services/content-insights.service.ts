import { Injectable } from '@nestjs/common';
import type { NormalizedAuditProfile } from './profile-normalizer.service';

export type ContentInsight = {
  title: string;
  observation: string;
  affectedCount: number;
  percentage: number;
  fieldsUsed: string[];
  recommendation: string;
  confidence: 'LOW' | 'MEDIUM' | 'HIGH';
};

@Injectable()
export class ContentInsightsService {
  build(profiles: NormalizedAuditProfile[]): ContentInsight[] {
    const insights: ContentInsight[] = [];
    const n = profiles.length;
    if (!n) return insights;

    const years = profiles
      .map((p) => p.yearsInBusiness)
      .filter((v): v is number => typeof v === 'number');
    const early = years.filter((y) => y >= 0 && y <= 3).length;
    pushRangeInsight(insights, early, years.length, {
      title: 'Early-career professionals',
      observation: `${early} of ${years.length} profiles with years-in-business data report 0–3 years.`,
      fieldsUsed: ['years_in_business'],
      recommendation:
        'Prioritize foundational content covering lead generation, first consultations, CRM use, transaction basics, and follow-up.',
    });

    const contracts = profiles
      .map((p) => p.contractsCompleted)
      .filter((v): v is number => typeof v === 'number');
    const lowVolume = contracts.filter((c) => c >= 0 && c <= 5).length;
    pushRangeInsight(insights, lowVolume, contracts.length, {
      title: 'Low annual contract volume',
      observation: `${lowVolume} of ${contracts.length} profiles with contract data report 0–5 contracts.`,
      fieldsUsed: ['contracts_completed'],
      recommendation:
        'Consider content focused on pipeline management, conversion, referral systems, and consistent prospecting.',
    });

    const incomplete = profiles.filter((p) => p.isProfileComplete === false).length;
    pushRangeInsight(insights, incomplete, n, {
      title: 'Incomplete public profiles',
      observation: `${incomplete} of ${n} profiles are marked incomplete.`,
      fieldsUsed: ['isProfileComplete'],
      recommendation:
        'Create an Academy module focused on profile optimization and professional positioning.',
    });

    const topSpecs = topCounts(profiles.flatMap((p) => p.clientSpecializations));
    if (topSpecs[0]) {
      const [name, count] = topSpecs[0];
      pushRangeInsight(insights, count, n, {
        title: `Common specialization: ${name}`,
        observation: `${count} profiles list “${name}” among client specializations.`,
        fieldsUsed: ['client_specialization'],
        recommendation: recommendationForSpec(name),
      });
    }

    return insights;
  }
}

function pushRangeInsight(
  list: ContentInsight[],
  affected: number,
  sample: number,
  base: Omit<ContentInsight, 'affectedCount' | 'percentage' | 'confidence'>,
) {
  if (sample <= 0 || affected <= 0) return;
  list.push({
    ...base,
    affectedCount: affected,
    percentage: Number(((affected / sample) * 100).toFixed(1)),
    confidence: sample < 10 ? 'LOW' : sample < 30 ? 'MEDIUM' : 'HIGH',
  });
}

function topCounts(values: string[]): Array<[string, number]> {
  const map = new Map<string, number>();
  for (const value of values) {
    const key = value.trim();
    if (!key) continue;
    map.set(key, (map.get(key) ?? 0) + 1);
  }
  return [...map.entries()].sort((a, b) => b[1] - a[1]);
}

function recommendationForSpec(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes('first-time') || lower.includes('first time')) {
    return 'Prioritize first-time buyer education, expectation setting, financing fundamentals, and communication workflows.';
  }
  if (lower.includes('va') || lower.includes('military')) {
    return 'Create content covering VA buyer journeys, military relocation, lender coordination, and common VA transaction misconceptions.';
  }
  return 'Use this specialization cluster to guide upcoming Academy pathway content.';
}
