import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { env } from '../../config/env.js';

export interface ProviderOrderResult {
  provider: string;
  providerOrderId: string;
  mode: 'sandbox' | 'live';
}

export function createProviderOrder(orderNumber: string): ProviderOrderResult {
  const provider = env.PAYMENT_PROVIDER;
  const suffix = randomBytes(6).toString('hex');
  return {
    provider,
    providerOrderId: `${provider}_${orderNumber}_${suffix}`,
    mode: 'sandbox',
  };
}

export function signWebhookPayload(rawPayload: string, secret = env.RESOLVED_WEBHOOK_SECRET): string {
  return createHmac('sha256', secret).update(rawPayload).digest('hex');
}

export function verifyWebhookSignature(
  rawPayload: string,
  providedSignature: string,
  secret = env.RESOLVED_WEBHOOK_SECRET,
): boolean {
  if (!providedSignature) return false;
  const expected = Buffer.from(signWebhookPayload(rawPayload, secret), 'hex');
  let actual: Buffer;
  try {
    actual = Buffer.from(providedSignature, 'hex');
  } catch {
    return false;
  }
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
