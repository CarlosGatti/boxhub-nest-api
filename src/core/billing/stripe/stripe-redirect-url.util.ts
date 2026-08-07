import { BadRequestException } from '@nestjs/common';

/**
 * Stripe Checkout only accepts http(s) redirect URLs — not custom schemes (qrack://).
 */
export function assertStripeRedirectUrl(url: string, fieldName: string): string {
  const trimmed = url?.trim();
  if (!trimmed) {
    throw new BadRequestException(`${fieldName} is required`);
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new BadRequestException(
      `${fieldName} is not a valid URL: ${trimmed}`,
    );
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new BadRequestException(
      `${fieldName} must use http:// or https:// for Stripe Checkout. ` +
        `Custom app schemes (e.g. qrack://) are rejected by Stripe. ` +
        `Use an https page that redirects into the app.`,
    );
  }

  return trimmed;
}
