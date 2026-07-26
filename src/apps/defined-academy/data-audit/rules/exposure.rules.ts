import type { NormalizedAuditProfile } from '../services/profile-normalizer.service';
import type { RuleFindingDraft } from './discrepancy.rules';
import { looksLikeTokenField } from '../utils/masking.util';

export const EXPECTED_PUBLIC_ALLOWLIST = new Set([
  'id',
  'slug',
  'firstName',
  'lastName',
  'avatar',
  'headline',
  'bio',
  'agentType',
  'agentType.name',
  'agencyName',
  'city',
  'state',
  'isVerified',
  'totalReviews',
  'averageRating',
]);

export function runExposureRules(
  profiles: NormalizedAuditProfile[],
): RuleFindingDraft[] {
  const findings: RuleFindingDraft[] = [];
  let emailCount = 0;
  let phoneCount = 0;
  let noteCount = 0;
  let verifiedByCount = 0;
  let docCount = 0;
  let tokenCount = 0;

  for (const profile of profiles) {
    if (profile.hasEmail || profile._emailPresent) {
      emailCount += 1;
      findings.push({
        ruleCode: 'EXP-001',
        category: 'PUBLIC_DATA_EXPOSURE',
        severity: 'MEDIUM',
        title: 'Email returned in public listing',
        description:
          'A public list/detail response included an email value. This may be personal data that requires review. Raw email is not displayed.',
        fieldPath: 'user.email',
        sourceProfileId: profile.sourceProfileId,
        recommendation:
          'Omit email from public list DTOs; return contact fields only from authenticated endpoints if needed.',
      });
    }
    if (profile.hasPhone) {
      phoneCount += 1;
      findings.push({
        ruleCode: 'EXP-002',
        category: 'PUBLIC_DATA_EXPOSURE',
        severity: 'MEDIUM',
        title: 'Phone returned in public listing',
        description:
          'A public response included phone-related fields. Raw phone values are not displayed.',
        fieldPath: 'phone',
        sourceProfileId: profile.sourceProfileId,
        recommendation:
          'Consider removing phone fields from bulk public responses.',
      });
    }
    if (profile.hasVerificationNote) {
      noteCount += 1;
      findings.push({
        ruleCode: 'EXP-003',
        category: 'PUBLIC_DATA_EXPOSURE',
        severity: 'HIGH',
        title: 'verificationNote returned publicly',
        description:
          'Public response includes verificationNote, which often looks like internal review metadata.',
        fieldPath: 'verificationNote',
        sourceProfileId: profile.sourceProfileId,
        recommendation: 'Remove verificationNote from public DTOs.',
      });
    }
    if (profile.hasVerifiedBy) {
      verifiedByCount += 1;
      findings.push({
        ruleCode: 'EXP-004',
        category: 'PUBLIC_DATA_EXPOSURE',
        severity: 'MEDIUM',
        title: 'verifiedBy returned publicly',
        description:
          'Public response includes verifiedBy, which may expose internal staff identifiers.',
        fieldPath: 'verifiedBy',
        sourceProfileId: profile.sourceProfileId,
        recommendation: 'Avoid exposing internal staff identifiers publicly.',
      });
    }
    if (profile.hasDocumentReferences) {
      docCount += 1;
      findings.push({
        ruleCode: 'EXP-005',
        category: 'PUBLIC_DATA_EXPOSURE',
        severity: 'HIGH',
        title: 'Document reference included in public response',
        description:
          'A public response included a document reference. This tool does not open or download the document.',
        fieldPath: 'documents',
        sourceProfileId: profile.sourceProfileId,
        recommendation:
          'Use signed, expiring file URLs and avoid returning document URLs in bulk listings.',
      });
    }
    if (profile.hasTokenLikeFields) {
      tokenCount += 1;
      const tokenKeys = Object.keys(profile._raw).filter((k) => looksLikeTokenField(k));
      findings.push({
        ruleCode: 'EXP-006',
        category: 'POTENTIAL_SECURITY_EXPOSURE',
        severity: 'HIGH',
        title: 'Token-like field name present in public payload',
        description:
          'A field name suggesting token/secret/credential content was present. Full values are never displayed. This does not prove exploitability.',
        fieldPath: tokenKeys[0] ?? 'token*',
        sourceProfileId: profile.sourceProfileId,
        recommendation: 'Remove token-like fields from public serialization.',
      });
    }
    if (profile.sourceUserId) {
      findings.push({
        ruleCode: 'EXP-007',
        category: 'PUBLIC_DATA_EXPOSURE',
        severity: 'LOW',
        title: 'Internal user id returned in public payload',
        description:
          'A user/staff id appears in the public response and may be unnecessary for directory UI.',
        fieldPath: 'userId',
        sourceProfileId: profile.sourceProfileId,
        recommendation: 'Return only public identifiers required by the UI.',
      });
    }
  }

  // Aggregate EXP-008 style finding
  if (profiles.length > 0) {
    findings.push({
      ruleCode: 'EXP-008',
      category: 'PUBLIC_DATA_EXPOSURE',
      severity: 'MEDIUM',
      title: 'Public listing may return more fields than a directory card requires',
      description: `Across ${profiles.length} profiles, exposure signals observed — email:${emailCount}, phone:${phoneCount}, verificationNote:${noteCount}, verifiedBy:${verifiedByCount}, documents:${docCount}, token-like:${tokenCount}. Compare against the expected public allowlist.`,
      recommendation:
        'Separate list DTO and profile detail DTO; prefer explicit allowlists over full object serialization.',
    });
  }

  return findings;
}
