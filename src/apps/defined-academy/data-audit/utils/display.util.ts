/** Display helpers — keep analytical storage raw; humanize only for UI/insights. */

const ACRONYMS: Record<string, string> = {
  sfr: 'SFR',
  va: 'VA',
  fha: 'FHA',
  usda: 'USDA',
  nrds: 'NRDS',
  co: 'CO',
  ca: 'CA',
  ny: 'NY',
  tx: 'TX',
  fl: 'FL',
};

export function humanizeLabel(value: unknown): string {
  if (value == null) return '';
  const raw = String(value).trim();
  if (!raw) return '';
  return raw
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((word) => {
      const lower = word.toLowerCase();
      if (ACRONYMS[lower]) return ACRONYMS[lower];
      if (/^[A-Z0-9]+$/.test(word) && word.length <= 4) return word;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
}

export function humanizeLabels(values: string[]): string[] {
  return values.map(humanizeLabel).filter(Boolean);
}

export const FINDING_SEVERITY_GUIDE: Record<
  string,
  { label: string; meaning: string; examples: string }
> = {
  CRITICAL: {
    label: 'Critical',
    meaning:
      'Highest-priority data conflicts — for example a non-public profile returned by the public API, or duplicate source IDs.',
    examples: 'DA-001, DA-010',
  },
  HIGH: {
    label: 'High',
    meaning:
      'Serious consistency or exposure signals that usually need review soon (verification conflicts, duplicate slugs, internal notes, document refs, token-like fields).',
    examples: 'DA-002, DA-009, EXP-003, EXP-005, EXP-006',
  },
  MEDIUM: {
    label: 'Medium',
    meaning:
      'Meaningful quality or exposure issues that may affect directory UX or privacy posture (phone/email in bulk listings, completeness mismatches).',
    examples: 'DA-004, DA-007, DA-011, EXP-001, EXP-002, EXP-008',
  },
  LOW: {
    label: 'Low',
    meaning:
      'Smaller inconsistencies or informational conflicts (name field mismatches, mild completeness flags, optional internal IDs).',
    examples: 'DA-003, DA-005, DA-006, DA-013, EXP-007',
  },
  INFO: {
    label: 'Info',
    meaning:
      'Contextual observations such as schema drift, missing location at top level, or profiles that disappeared since the previous audit.',
    examples: 'DA-008, DA-014, DA-015',
  },
};

/** UI hint for dashboard charts — frontend may override for theme tokens. */
export const FINDING_SEVERITY_COLORS: Record<string, string> = {
  CRITICAL: '#B91C1C',
  HIGH: '#EA580C',
  MEDIUM: '#CA8A04',
  LOW: '#2563EB',
  INFO: '#64748B',
};
