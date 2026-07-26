import {
  normalizeComparableString,
  normalizePhoneDigits,
} from '../utils/field-value.util';
import { looksLikeEmail, looksLikePhone, looksLikeUuid } from '../utils/masking.util';
import type { NormalizedAuditProfile } from '../services/profile-normalizer.service';

export type RuleFindingDraft = {
  ruleCode: string;
  category:
    | 'DATA_CONFLICT'
    | 'MISSING_DATA'
    | 'DUPLICATE'
    | 'INVALID_FORMAT'
    | 'VISIBILITY_MISMATCH'
    | 'SCHEMA_DRIFT'
    | 'PUBLIC_DATA_EXPOSURE'
    | 'POTENTIAL_SECURITY_EXPOSURE';
  severity: 'INFO' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  title: string;
  description: string;
  fieldPath?: string;
  expectedValue?: unknown;
  actualValue?: unknown;
  recommendation?: string;
  sourceProfileId?: string;
};

export function runDiscrepancyRules(
  profiles: NormalizedAuditProfile[],
  options?: { previousSchemaPaths?: string[] },
): RuleFindingDraft[] {
  const findings: RuleFindingDraft[] = [];
  const slugMap = new Map<string, string[]>();
  const idMap = new Map<string, number>();
  const phoneMap = new Map<string, string[]>();
  const emailHashMap = new Map<string, string[]>();

  for (const profile of profiles) {
    idMap.set(profile.sourceProfileId, (idMap.get(profile.sourceProfileId) ?? 0) + 1);
    if (profile.slug) {
      const list = slugMap.get(profile.slug) ?? [];
      list.push(profile.sourceProfileId);
      slugMap.set(profile.slug, list);
    }
    const phone = normalizePhoneDigits(profile._topPhone || profile._dynamicPhone);
    if (phone.length >= 10) {
      const list = phoneMap.get(phone) ?? [];
      list.push(profile.sourceProfileId);
      phoneMap.set(phone, list);
    }
    if (profile._emailHash) {
      const list = emailHashMap.get(profile._emailHash) ?? [];
      list.push(profile.sourceProfileId);
      emailHashMap.set(profile._emailHash, list);
    }

    if (profile.isPublic === false) {
      findings.push({
        ruleCode: 'DA-001',
        category: 'VISIBILITY_MISMATCH',
        severity: 'CRITICAL',
        title: 'Public endpoint returned a non-public profile',
        description:
          'A profile returned by the configured public API has isPublic=false. This visibility mismatch requires review.',
        fieldPath: 'isPublic',
        expectedValue: true,
        actualValue: false,
        sourceProfileId: profile.sourceProfileId,
        recommendation: 'Confirm public list filtering and DTO allowlists.',
      });
    }

    if (
      profile.isVerified === true &&
      profile.verificationStatus &&
      profile.verificationStatus !== 'APPROVED'
    ) {
      findings.push({
        ruleCode: 'DA-002',
        category: 'DATA_CONFLICT',
        severity: 'HIGH',
        title: 'Verified flag conflicts with verification status',
        description: `isVerified is true but verificationStatus is ${profile.verificationStatus}.`,
        fieldPath: 'verificationStatus',
        sourceProfileId: profile.sourceProfileId,
      });
    }

    if (profile.isProfileComplete === false && profile._populatedFieldCount >= 8) {
      findings.push({
        ruleCode: 'DA-003',
        category: 'DATA_CONFLICT',
        severity: 'LOW',
        title: 'Profile marked incomplete despite many populated fields',
        description:
          'isProfileComplete is false while many fieldValues appear populated. Completeness may follow business-specific rules.',
        fieldPath: 'isProfileComplete',
        sourceProfileId: profile.sourceProfileId,
      });
    }

    if ((profile.profileCompleteness ?? 0) === 0 && profile._populatedFieldCount >= 5) {
      findings.push({
        ruleCode: 'DA-004',
        category: 'DATA_CONFLICT',
        severity: 'MEDIUM',
        title: 'Zero completeness with populated fields',
        description: 'profileCompleteness is 0 while fieldValues contain data.',
        fieldPath: 'profileCompleteness',
        sourceProfileId: profile.sourceProfileId,
      });
    }

    if (
      profile.firstName &&
      profile._dynamicFirstName &&
      normalizeComparableString(profile.firstName) !==
        normalizeComparableString(profile._dynamicFirstName)
    ) {
      findings.push({
        ruleCode: 'DA-005',
        category: 'DATA_CONFLICT',
        severity: 'LOW',
        title: 'Top-level firstName differs from dynamic first_name',
        description: 'Name fields conflict after normalization.',
        fieldPath: 'firstName',
        sourceProfileId: profile.sourceProfileId,
      });
    }
    if (
      profile.lastName &&
      profile._dynamicLastName &&
      normalizeComparableString(profile.lastName) !==
        normalizeComparableString(profile._dynamicLastName)
    ) {
      findings.push({
        ruleCode: 'DA-006',
        category: 'DATA_CONFLICT',
        severity: 'LOW',
        title: 'Top-level lastName differs from dynamic last_name',
        description: 'Name fields conflict after normalization.',
        fieldPath: 'lastName',
        sourceProfileId: profile.sourceProfileId,
      });
    }

    const top = normalizePhoneDigits(profile._topPhone);
    const dyn = normalizePhoneDigits(profile._dynamicPhone);
    if (top && dyn && top !== dyn) {
      findings.push({
        ruleCode: 'DA-007',
        category: 'DATA_CONFLICT',
        severity: 'MEDIUM',
        title: 'Top-level phone differs from dynamic phone fields',
        description:
          'Phone values conflict after digit normalization. Raw values are not shown.',
        fieldPath: 'phone',
        sourceProfileId: profile.sourceProfileId,
      });
    }

    if ((!profile.states.length || !profile.cities.length) && getDynStateCity(profile)) {
      findings.push({
        ruleCode: 'DA-008',
        category: 'MISSING_DATA',
        severity: 'INFO',
        title: 'Top-level location empty while dynamic fields are populated',
        description: 'State/city appear in dynamic fields but not at the top level.',
        fieldPath: 'state/city',
        sourceProfileId: profile.sourceProfileId,
      });
    }

    // DA-013 malformed values (sample top-level fields only; never fail import)
    const malformed = detectMalformed(profile);
    for (const item of malformed) {
      findings.push({
        ruleCode: 'DA-013',
        category: 'INVALID_FORMAT',
        severity: 'LOW',
        title: 'Malformed value detected',
        description: item,
        sourceProfileId: profile.sourceProfileId,
      });
    }
  }

  for (const [slug, ids] of slugMap) {
    if (ids.length > 1) {
      findings.push({
        ruleCode: 'DA-009',
        category: 'DUPLICATE',
        severity: 'HIGH',
        title: 'Duplicate slug detected',
        description: `Slug "${slug}" appears on ${ids.length} profiles.`,
        fieldPath: 'slug',
        actualValue: { count: ids.length },
      });
    }
  }

  for (const [id, count] of idMap) {
    if (count > 1) {
      findings.push({
        ruleCode: 'DA-010',
        category: 'DUPLICATE',
        severity: 'CRITICAL',
        title: 'Duplicate source profile ID detected',
        description: `Source profile id appeared ${count} times in the public listing.`,
        fieldPath: 'id',
        actualValue: { count },
        sourceProfileId: id,
      });
    }
  }

  for (const [, ids] of emailHashMap) {
    if (ids.length > 1) {
      findings.push({
        ruleCode: 'DA-011',
        category: 'DUPLICATE',
        severity: 'MEDIUM',
        title: 'Duplicate email detected across profiles',
        description: `${ids.length} profiles share the same email hash. Raw email values are not displayed.`,
        fieldPath: 'email',
        actualValue: { count: ids.length },
      });
    }
  }

  for (const [, ids] of phoneMap) {
    if (ids.length > 1) {
      findings.push({
        ruleCode: 'DA-012',
        category: 'DUPLICATE',
        severity: 'MEDIUM',
        title: 'Duplicate normalized phone detected',
        description: `${ids.length} profiles share a normalized phone value. Raw phone values are not displayed.`,
        fieldPath: 'phone',
        actualValue: { count: ids.length },
      });
    }
  }

  const previousPaths = options?.previousSchemaPaths ?? [];
  if (previousPaths.length > 0) {
    findings.push({
      ruleCode: 'DA-014',
      category: 'SCHEMA_DRIFT',
      severity: 'INFO',
      title: 'Schema compared with previous completed audit',
      description:
        'Schema drift is analyzed during schema persistence. This marker confirms a previous schema baseline was available.',
      fieldPath: 'schema',
      actualValue: { previousFieldCount: previousPaths.length },
    });
  }

  return findings;
}

function getDynStateCity(profile: NormalizedAuditProfile): boolean {
  const dyn = profile.normalizedPayload?.dynamic as Record<string, unknown> | undefined;
  return Boolean(dyn?.state || dyn?.city);
}

function detectMalformed(profile: NormalizedAuditProfile): string[] {
  const messages: string[] = [];
  const raw = profile._raw;
  const email = (raw as { user?: { email?: unknown }; email?: unknown })?.user
    ?.email ?? (raw as { email?: unknown }).email;
  if (
    email != null &&
    typeof email === 'string' &&
    email.includes('@') &&
    !looksLikeEmail(email)
  ) {
    messages.push('Email-like value failed format validation.');
  }
  const topPhone = profile._topPhone;
  if (typeof topPhone === 'string' && topPhone.length > 0 && !looksLikePhone(topPhone)) {
    const digits = normalizePhoneDigits(topPhone);
    if (digits.length > 0 && (digits.length < 10 || digits.length > 15)) {
      messages.push('Phone-like value has unexpected digit length.');
    }
  }
  const id = raw.id;
  if (typeof id === 'string' && id.includes('-') && id.length > 20 && !looksLikeUuid(id)) {
    messages.push('ID value looks UUID-like but failed format validation.');
  }
  return messages;
}
