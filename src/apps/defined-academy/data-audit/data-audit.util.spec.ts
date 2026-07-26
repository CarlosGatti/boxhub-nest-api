import { getFieldValue } from './utils/field-value.util';
import {
  maskEmail,
  maskPhone,
  maskToken,
  sanitizeForDisplay,
} from './utils/masking.util';
import {
  isLastPage,
  unwrapList,
} from './services/request-public-api.service';
import { ProfileNormalizerService } from './services/profile-normalizer.service';
import { SchemaAnalysisService } from './services/schema-analysis.service';
import { ContentInsightsService } from './services/content-insights.service';
import { runDiscrepancyRules } from './rules/discrepancy.rules';
import { runExposureRules } from './rules/exposure.rules';
import {
  fictionalPublicProfiles,
  flatListPayload,
  nestedListPayload,
} from './fixtures/fictional-profiles.fixture';

describe('Data Audit Lab utilities', () => {
  it('extracts dynamic field values by slug', () => {
    const profile = {
      fieldValues: [
        { textValue: null, numberValue: 4, field: { slug: 'years_in_business' } },
      ],
    };
    expect(getFieldValue(profile, 'years_in_business')).toBe(4);
    expect(getFieldValue(profile, 'missing')).toBeNull();
  });

  it('masks email, phone, and tokens', () => {
    expect(maskEmail('michelle@example.com')).toBe('mi••••••@example.com');
    expect(maskPhone('7194641278')).toContain('1278');
    expect(maskToken('abcd1234efgh5678')).toBe('abcd…5678');
  });

  it('parses flexible year values and prefers numberValue', () => {
    const { toFlexibleNumber, getFieldValue } = require('./utils/field-value.util');
    expect(toFlexibleNumber('5 years')).toBe(5);
    expect(toFlexibleNumber('5+')).toBe(5);
    expect(
      getFieldValue(
        {
          fieldValues: [
            {
              textValue: 'approx',
              numberValue: 8,
              field: { slug: 'years_in_business' },
            },
          ],
        },
        'years_in_business',
        { preferNumber: true },
      ),
    ).toBe(8);
  });

  it('humanizes snake_case labels for display', () => {
    const { humanizeLabel } = require('./utils/display.util');
    expect(humanizeLabel('first_time_buyer')).toBe('First Time Buyer');
    expect(humanizeLabel('sfr')).toBe('SFR');
  });

  it('sanitizes document URLs for display', () => {
    const sanitized = sanitizeForDisplay(
      { documents: [{ url: 'https://example.com/a.pdf' }] },
      '',
    ) as { documents: Array<{ url: string }> };
    expect(sanitized.documents[0].url).toBe('Public document reference detected');
  });

  it('unwraps nested and flat list payloads', () => {
    expect(unwrapList(nestedListPayload)).toHaveLength(2);
    expect(unwrapList(flatListPayload)).toHaveLength(2);
    expect(unwrapList({ success: true })).toEqual([]);
  });

  it('terminates pagination on short pages and meta', () => {
    expect(isLastPage({}, 1, 50, 10)).toBe(true);
    expect(isLastPage({ meta: { totalPages: 2 } }, 2, 50, 50)).toBe(true);
    expect(isLastPage({ meta: { hasNextPage: false } }, 1, 50, 50)).toBe(true);
    expect(isLastPage({}, 1, 50, 50)).toBe(false);
  });

  it('resolves relative avatar paths when media base URL is configured', () => {
    const {
      pickAvatarPath,
      resolveAvatarUrl,
      resolveAvatarFromRaw,
      extractAvatarFromNormalizedPayload,
    } = require('./utils/avatar.util');

    const raw = {
      avatar: 'production/agents/uuid/avatar.jpg',
    };
    expect(pickAvatarPath(raw)).toBe('production/agents/uuid/avatar.jpg');
    expect(resolveAvatarUrl('production/agents/uuid/avatar.jpg', 'https://cdn.example.com')).toBe(
      'https://cdn.example.com/production/agents/uuid/avatar.jpg',
    );
    expect(
      resolveAvatarFromRaw({
        avatarUrl: 'https://cdn.example.com/existing.jpg',
      }).avatarUrl,
    ).toBe('https://cdn.example.com/existing.jpg');

    process.env.REQUEST_PUBLIC_MEDIA_BASE_URL = 'https://cdn.example.com';
    expect(resolveAvatarFromRaw(raw).avatarUrl).toBe(
      'https://cdn.example.com/production/agents/uuid/avatar.jpg',
    );
    delete process.env.REQUEST_PUBLIC_MEDIA_BASE_URL;

    expect(
      extractAvatarFromNormalizedPayload({
        avatarPath: 'production/agents/uuid/avatar.jpg',
        avatarUrl: null,
      }),
    ).toEqual({ avatarPath: 'production/agents/uuid/avatar.jpg', avatarUrl: null });
  });
});

describe('Profile normalization and rules', () => {
  const normalizer = new ProfileNormalizerService();
  const profiles = fictionalPublicProfiles.map((raw) =>
    normalizer.normalize(raw as Record<string, unknown>),
  );

  it('normalizes known fields without failing on sparse records', () => {
    const agent = profiles.find((p) => p.sourceProfileId === 'agent-1001');
    expect(agent?.agencyName).toBe('Peak Realty');
    expect(agent?.yearsInBusiness).toBe(5);
    expect(agent?.clientSpecializations).toContain('First Time Buyers');
  });

  it('detects visibility mismatch and name conflicts', () => {
    const findings = runDiscrepancyRules(profiles);
    expect(findings.some((f) => f.ruleCode === 'DA-001')).toBe(true);
    expect(findings.some((f) => f.ruleCode === 'DA-005')).toBe(true);
    expect(findings.some((f) => f.ruleCode === 'DA-006')).toBe(true);
  });

  it('detects verification note and document exposure without opening URLs', () => {
    const findings = runExposureRules(profiles);
    expect(findings.some((f) => f.ruleCode === 'EXP-003')).toBe(true);
    expect(findings.some((f) => f.ruleCode === 'EXP-005')).toBe(true);
    expect(findings.some((f) => f.ruleCode === 'EXP-006')).toBe(true);
  });

  it('builds schema paths with array generics', () => {
    const schema = new SchemaAnalysisService().analyzeProfiles(
      fictionalPublicProfiles as Record<string, unknown>[],
    );
    expect(schema.some((f) => f.fieldPath.includes('fieldValues[]'))).toBe(true);
    expect(schema.some((f) => f.fieldPath === 'user.email')).toBe(true);
  });

  it('builds content insights without personal identifiers', () => {
    const insights = new ContentInsightsService().build(profiles);
    const blob = JSON.stringify(insights);
    expect(blob).not.toMatch(/@example\.com/);
    expect(blob).not.toMatch(/719555/);
    expect(insights.length).toBeGreaterThan(0);
  });
});
