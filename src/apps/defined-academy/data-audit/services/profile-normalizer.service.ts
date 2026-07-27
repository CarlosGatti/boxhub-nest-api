import { Injectable } from '@nestjs/common';
import { humanizeLabels } from '../utils/display.util';
import { parseLocationToken } from '../utils/geo.util';
import {
  getFieldValue,
  normalizePhoneDigits,
  toFlexibleNumber,
} from '../utils/field-value.util';
import { hashPayload } from '../utils/hash.util';
import { looksLikeEmail, looksLikePhone, looksLikeTokenField } from '../utils/masking.util';
import { resolveAvatarFromRaw } from '../utils/avatar.util';

const KNOWN_SLUGS = [
  'first_name',
  'last_name',
  'description',
  'state',
  'city',
  'agency_name',
  'agency_designation',
  'years_in_business',
  'years_in_area',
  'contracts_completed',
  'client_specialization',
  'price_point',
  'property_type',
  'loan_type',
  'special_interests',
  'realtor',
  'availability',
  'personal_tagline',
  'highest_education_level',
  'certification_entries',
  'documents',
  'phone_number',
  'office_number',
  'cell_number',
  'nrds',
] as const;

function asStringArray(value: unknown): string[] {
  if (value == null) return [];
  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (typeof item === 'string') return item;
        if (item && typeof item === 'object' && 'name' in item) {
          return String((item as { name?: unknown }).name ?? '');
        }
        return String(item);
      })
      .filter(Boolean);
  }
  if (typeof value === 'string' && value.trim()) return [value.trim()];
  return [];
}

function toNumber(value: unknown): number | null {
  return toFlexibleNumber(value);
}

export type NormalizedAuditProfile = {
  sourceProfileId: string;
  sourceUserId: string | null;
  slug: string | null;
  firstName: string | null;
  lastName: string | null;
  displayName: string | null;
  agentType: string | null;
  agencyName: string | null;
  yearsInBusiness: number | null;
  yearsInArea: number | null;
  contractsCompleted: number | null;
  states: string[];
  cities: string[];
  latitude: number | null;
  longitude: number | null;
  clientSpecializations: string[];
  propertyTypes: string[];
  pricePoints: string[];
  loanTypes: string[];
  certifications: string[];
  documentReferenceCount: number;
  isPublic: boolean | null;
  isVerified: boolean | null;
  isAvailable: boolean | null;
  isFeatured: boolean | null;
  subscriptionStatus: string | null;
  verificationStatus: string | null;
  isProfileComplete: boolean | null;
  profileCompleteness: number | null;
  hasEmail: boolean;
  hasPhone: boolean;
  hasVerificationNote: boolean;
  hasVerifiedBy: boolean;
  hasDocumentReferences: boolean;
  hasTokenLikeFields: boolean;
  sourceCreatedAt: Date | null;
  sourceUpdatedAt: Date | null;
  normalizedPayload: Record<string, unknown>;
  payloadHash: string;
  /** Internal analysis helpers (not persisted as columns) */
  _dynamicFirstName: string | null;
  _dynamicLastName: string | null;
  _dynamicPhone: string | null;
  _topPhone: string | null;
  _emailPresent: boolean;
  /** SHA-256 of lowercased email for duplicate detection — never store raw email. */
  _emailHash: string | null;
  _populatedFieldCount: number;
  _raw: Record<string, unknown>;
};

@Injectable()
export class ProfileNormalizerService {
  normalize(raw: Record<string, unknown>): NormalizedAuditProfile {
    const fieldValues = Array.isArray(raw.fieldValues) ? raw.fieldValues : [];
    const profile = { fieldValues } as { fieldValues: any[] };

    const dynamic: Record<string, unknown> = {};
    for (const slug of KNOWN_SLUGS) {
      const preferNumber = [
        'years_in_business',
        'years_in_area',
        'contracts_completed',
      ].includes(slug);
      dynamic[slug] = getFieldValue(profile, slug, { preferNumber });
    }

    const documents = dynamic.documents;
    let documentReferenceCount = 0;
    if (Array.isArray(documents)) {
      documentReferenceCount = documents.filter((doc) => {
        if (!doc || typeof doc !== 'object') return false;
        return Boolean((doc as { url?: unknown }).url);
      }).length;
    }

    const topEmail =
      (raw as any)?.user?.email ?? (raw as any)?.email ?? null;
    const topPhone = (raw as any)?.phone ?? null;
    const dynPhone =
      dynamic.phone_number ?? dynamic.cell_number ?? dynamic.office_number ?? null;

    const hasTokenLikeFields = Object.keys(raw).some((key) =>
      looksLikeTokenField(key),
    );

    const agentTypeName =
      (raw as any)?.agentType?.name ??
      (typeof (raw as any)?.agentType === 'string' ? (raw as any).agentType : null);

    const firstName = (raw.firstName as string) ?? null;
    const lastName = (raw.lastName as string) ?? null;
    const dynFirst = (dynamic.first_name as string) ?? null;
    const dynLast = (dynamic.last_name as string) ?? null;

    const populatedFieldCount = fieldValues.filter((entry) => {
      return (
        entry?.textValue != null ||
        entry?.numberValue != null ||
        entry?.booleanValue != null ||
        entry?.jsonValue != null ||
        entry?.dateValue != null
      );
    }).length;

    const { avatarPath, avatarUrl } = resolveAvatarFromRaw(raw);
    const latitude = toNumber(raw.latitude ?? raw.lat);
    const longitude = toNumber(raw.longitude ?? raw.lng ?? raw.lon);

    const rawCities = asStringArray(dynamic.city ?? raw.city);
    const cities = [
      ...new Set(
        rawCities
          .map((city) => parseLocationToken(city).displayLabel)
          .filter(Boolean),
      ),
    ];
    const rawStates = asStringArray(dynamic.state ?? raw.state);
    const states = [
      ...new Set(
        rawStates
          .map((state) => {
            const parsed = parseLocationToken(state);
            return parsed.stateCode
              ? parsed.stateCode.toUpperCase()
              : parsed.displayCity || humanizeLabels([state])[0];
          })
          .filter(Boolean),
      ),
    ];

    const yearsInBusiness = toNumber(
      dynamic.years_in_business ??
        raw.yearsInBusiness ??
        raw.years_in_business ??
        getFieldValue(profile, 'years_experience', { preferNumber: true }),
    );
    const yearsInArea = toNumber(
      dynamic.years_in_area ?? raw.yearsInArea ?? raw.years_in_area,
    );
    const contractsCompleted = toNumber(
      dynamic.contracts_completed ??
        raw.contractsCompleted ??
        raw.contracts_completed,
    );

    const normalizedPayload = {
      dynamic,
      agentTypeName,
      avatarPath,
      avatarUrl,
      isPublic: raw.isPublic ?? null,
      isVerified: raw.isVerified ?? null,
      isAvailable: raw.isAvailable ?? null,
      isFeatured: raw.isFeatured ?? null,
      subscriptionStatus: raw.subscriptionStatus ?? null,
      verificationStatus: raw.verificationStatus ?? null,
      isProfileComplete: raw.isProfileComplete ?? null,
      profileCompleteness: raw.profileCompleteness ?? null,
      hasVerificationNote: Boolean(raw.verificationNote),
      hasVerifiedBy: Boolean(raw.verifiedBy),
      latitude,
      longitude,
    };

    return {
      sourceProfileId: String(raw.id ?? raw.slug ?? hashFallback(raw)),
      sourceUserId: raw.userId != null ? String(raw.userId) : (raw as any)?.user?.id != null ? String((raw as any).user.id) : null,
      slug: (raw.slug as string) ?? null,
      firstName,
      lastName,
      displayName: [firstName, lastName].filter(Boolean).join(' ') || null,
      agentType: agentTypeName,
      agencyName: (dynamic.agency_name as string) ?? (raw.agencyName as string) ?? null,
      yearsInBusiness,
      yearsInArea,
      contractsCompleted,
      states,
      cities,
      latitude,
      longitude,
      clientSpecializations: humanizeLabels(
        asStringArray(dynamic.client_specialization),
      ),
      propertyTypes: humanizeLabels(asStringArray(dynamic.property_type)),
      pricePoints: humanizeLabels(asStringArray(dynamic.price_point)),
      loanTypes: humanizeLabels(asStringArray(dynamic.loan_type)),
      certifications: humanizeLabels(asStringArray(dynamic.certification_entries)),
      documentReferenceCount,
      isPublic: typeof raw.isPublic === 'boolean' ? raw.isPublic : null,
      isVerified: typeof raw.isVerified === 'boolean' ? raw.isVerified : null,
      isAvailable:
        typeof raw.isAvailable === 'boolean' ? raw.isAvailable : null,
      isFeatured:
        typeof raw.isFeatured === 'boolean' ? raw.isFeatured : null,
      subscriptionStatus:
        raw.subscriptionStatus != null
          ? String(raw.subscriptionStatus)
          : null,
      verificationStatus: (raw.verificationStatus as string) ?? null,
      isProfileComplete:
        typeof raw.isProfileComplete === 'boolean' ? raw.isProfileComplete : null,
      profileCompleteness: toNumber(raw.profileCompleteness),
      hasEmail: looksLikeEmail(topEmail) || Boolean(topEmail),
      hasPhone:
        looksLikePhone(topPhone) ||
        looksLikePhone(dynPhone) ||
        Boolean(normalizePhoneDigits(topPhone) || normalizePhoneDigits(dynPhone)),
      hasVerificationNote: Boolean(raw.verificationNote),
      hasVerifiedBy: Boolean(raw.verifiedBy),
      hasDocumentReferences: documentReferenceCount > 0,
      hasTokenLikeFields,
      sourceCreatedAt: raw.createdAt ? new Date(String(raw.createdAt)) : null,
      sourceUpdatedAt: raw.updatedAt ? new Date(String(raw.updatedAt)) : null,
      normalizedPayload,
      payloadHash: hashPayload(raw),
      _dynamicFirstName: dynFirst,
      _dynamicLastName: dynLast,
      _dynamicPhone: dynPhone != null ? String(dynPhone) : null,
      _topPhone: topPhone != null ? String(topPhone) : null,
      _emailPresent: Boolean(topEmail),
      _emailHash:
        typeof topEmail === 'string' && topEmail.trim()
          ? hashPayload(String(topEmail).trim().toLowerCase())
          : null,
      _populatedFieldCount: populatedFieldCount,
      _raw: raw,
    };
  }
}

function hashFallback(raw: Record<string, unknown>): string {
  return hashPayload(raw).slice(0, 16);
}
