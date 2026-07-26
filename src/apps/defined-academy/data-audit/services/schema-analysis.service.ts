import { Injectable } from '@nestjs/common';
import { sanitizeForDisplay } from '../utils/masking.util';

export type SchemaFieldStat = {
  fieldPath: string;
  detectedTypes: string[];
  occurrenceCount: number;
  profileCoverage: number;
  classification: 'PUBLIC' | 'PERSONAL' | 'INTERNAL' | 'SENSITIVE' | 'SECURITY_RELEVANT' | 'UNKNOWN';
  expectedPublic: boolean | null;
  academyUseful: boolean | null;
  sampleValueMasked: string | null;
};

@Injectable()
export class SchemaAnalysisService {
  analyzeProfiles(profiles: Record<string, unknown>[]): SchemaFieldStat[] {
    const stats = new Map<
      string,
      { types: Set<string>; count: number; sample: unknown }
    >();

    for (const profile of profiles) {
      const paths = new Set<string>();
      walk(profile, '', paths, stats);
    }

    const total = Math.max(profiles.length, 1);
    const result: SchemaFieldStat[] = [];
    for (const [fieldPath, value] of stats) {
      result.push({
        fieldPath,
        detectedTypes: [...value.types].sort(),
        occurrenceCount: value.count,
        profileCoverage: Number(((value.count / total) * 100).toFixed(2)),
        classification: classifyPath(fieldPath),
        expectedPublic: null,
        academyUseful: null,
        sampleValueMasked:
          value.sample == null
            ? null
            : JSON.stringify(sanitizeForDisplay(value.sample, fieldPath)).slice(0, 180),
      });
    }
    return result.sort((a, b) => a.fieldPath.localeCompare(b.fieldPath));
  }
}

function walk(
  value: unknown,
  path: string,
  seenInProfile: Set<string>,
  stats: Map<string, { types: Set<string>; count: number; sample: unknown }>,
) {
  if (value == null) {
    record(path || '(root)', 'null', value, seenInProfile, stats);
    return;
  }
  if (Array.isArray(value)) {
    const arrayPath = path ? `${path}[]` : '[]';
    record(arrayPath, 'array', value.slice(0, 1), seenInProfile, stats);
    for (const item of value.slice(0, 25)) {
      walk(item, arrayPath, seenInProfile, stats);
    }
    return;
  }
  if (typeof value === 'object') {
    if (path) record(path, 'object', value, seenInProfile, stats);
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      const next = path ? `${path}.${k}` : k;
      walk(v, next, seenInProfile, stats);
    }
    return;
  }
  record(path || '(root)', typeof value, value, seenInProfile, stats);
}

function record(
  path: string,
  type: string,
  sample: unknown,
  seenInProfile: Set<string>,
  stats: Map<string, { types: Set<string>; count: number; sample: unknown }>,
) {
  if (!path) return;
  let entry = stats.get(path);
  if (!entry) {
    entry = { types: new Set(), count: 0, sample };
    stats.set(path, entry);
  }
  entry.types.add(type);
  if (!seenInProfile.has(path)) {
    seenInProfile.add(path);
    entry.count += 1;
    if (entry.sample == null) entry.sample = sample;
  }
}

function classifyPath(path: string): SchemaFieldStat['classification'] {
  if (/(email|phone|cell|mobile)/i.test(path)) return 'PERSONAL';
  if (/(verificationNote|verifiedBy)/i.test(path)) return 'INTERNAL';
  if (/(token|secret|password|credential|session)/i.test(path)) return 'SECURITY_RELEVANT';
  if (/(document|url|file)/i.test(path)) return 'SENSITIVE';
  if (/^(id|slug|firstName|lastName|avatar|headline|bio|city|state|isVerified)/.test(path)) {
    return 'PUBLIC';
  }
  return 'UNKNOWN';
}
