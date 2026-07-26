export type FieldValueEntry = {
  textValue?: string | null;
  numberValue?: number | null;
  booleanValue?: boolean | null;
  jsonValue?: unknown;
  dateValue?: string | Date | null;
  field?: { slug?: string | null; name?: string | null; fieldType?: string | null } | null;
};

export function getFieldValue(
  profile: { fieldValues?: FieldValueEntry[] | null },
  slug: string,
  options?: { preferNumber?: boolean },
): unknown {
  const entries = profile.fieldValues ?? [];
  const slugs = slugAliases(slug);
  const match = entries.find((entry) =>
    slugs.includes(String(entry.field?.slug ?? '').toLowerCase()),
  );
  if (!match) return null;
  if (options?.preferNumber && match.numberValue != null) return match.numberValue;
  if (match.textValue != null && match.textValue !== '') return match.textValue;
  if (match.numberValue != null) return match.numberValue;
  if (match.booleanValue != null) return match.booleanValue;
  if (match.jsonValue != null) return match.jsonValue;
  if (match.dateValue != null) return match.dateValue;
  return null;
}

function slugAliases(slug: string): string[] {
  const base = slug.toLowerCase();
  const dashed = base.replace(/_/g, '-');
  const underscored = base.replace(/-/g, '_');
  const camel = underscored.replace(/_([a-z])/g, (_, c: string) => c.toUpperCase());
  return [...new Set([base, dashed, underscored, camel])];
}

/** Coerce API field values that may be "5", "5+", "5 years", or { value: 5 }. */
export function toFlexibleNumber(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'boolean') return null;
  if (value && typeof value === 'object') {
    const obj = value as Record<string, unknown>;
    if ('value' in obj) return toFlexibleNumber(obj.value);
    if ('numberValue' in obj) return toFlexibleNumber(obj.numberValue);
    if ('min' in obj) return toFlexibleNumber(obj.min);
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return null;
    const direct = Number(trimmed);
    if (!Number.isNaN(direct)) return direct;
    const match = trimmed.match(/-?\d+(\.\d+)?/);
    if (match) {
      const parsed = Number(match[0]);
      return Number.isFinite(parsed) ? parsed : null;
    }
  }
  return null;
}

export function normalizeComparableString(value: unknown): string {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

export function normalizePhoneDigits(value: unknown): string {
  return String(value ?? '').replace(/\D/g, '');
}
