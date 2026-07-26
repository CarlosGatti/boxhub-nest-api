/** UI/API masking for personal and security-relevant values. Never display full tokens. */

export function maskEmail(value: string): string {
  const [local, domain] = value.split('@');
  if (!domain) return '••••••';
  const keep = Math.min(2, local.length);
  return `${local.slice(0, keep)}••••••@${domain}`;
}

export function maskPhone(value: string): string {
  const digits = value.replace(/\D/g, '');
  const last = digits.slice(-4);
  return `(***) ***-${last || '••••'}`;
}

export function maskUuid(value: string): string {
  const parts = value.split('-');
  if (parts.length < 5) return `${value.slice(0, 8)}-••••-••••-••••-${value.slice(-4)}`;
  return `${parts[0]}-••••-••••-••••-${parts[4]}`;
}

export function maskToken(value: string): string {
  if (value.length <= 8) return '••••••••';
  return `${value.slice(0, 4)}…${value.slice(-4)}`;
}

export function looksLikeEmail(value: unknown): value is string {
  return typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function looksLikeUuid(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)
  );
}

export function looksLikeTokenField(name: string): boolean {
  return /(token|secret|key|auth|session|password|credential|reset)/i.test(name);
}

export function looksLikePhone(value: unknown): value is string {
  if (typeof value !== 'string' && typeof value !== 'number') return false;
  const digits = String(value).replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function maskDocumentReference(): string {
  return 'Public document reference detected';
}

export function sanitizeForDisplay(value: unknown, keyHint = ''): unknown {
  if (value == null) return value;
  if (typeof value === 'string') {
    if (looksLikeEmail(value) || /email/i.test(keyHint)) return maskEmail(value);
    if (looksLikePhone(value) || /phone|cell|mobile/i.test(keyHint)) return maskPhone(value);
    if (looksLikeUuid(value)) return maskUuid(value);
    if (looksLikeTokenField(keyHint)) return maskToken(value);
    if (/^https?:\/\//i.test(value) && /document|file|url|href/i.test(keyHint)) {
      return maskDocumentReference();
    }
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item, i) => sanitizeForDisplay(item, `${keyHint}[${i}]`));
  }
  if (typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = sanitizeForDisplay(v, k);
    }
    return out;
  }
  return value;
}
