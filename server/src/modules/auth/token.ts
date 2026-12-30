import { createHmac, timingSafeEqual } from 'node:crypto';
import type { UserRole } from '../users/user.model.js';

export interface SessionPayload {
  sub: string;
  role: UserRole;
  iat: number;
  exp: number;
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input).toString('base64url');
}

function base64UrlDecode(input: string): string {
  return Buffer.from(input, 'base64url').toString('utf8');
}

function sign(data: string, secret: string): Buffer {
  return createHmac('sha256', secret).update(data).digest();
}

export function createSessionToken(
  userId: string,
  role: UserRole,
  secret: string,
  ttlSeconds: number,
  nowMs = Date.now(),
): string {
  const iat = Math.floor(nowMs / 1000);
  const exp = iat + ttlSeconds;
  const header = base64UrlEncode(JSON.stringify({ alg: 'HS256', typ: 'SES' }));
  const payload = base64UrlEncode(JSON.stringify({ sub: userId, role, iat, exp }));
  const signingInput = `${header}.${payload}`;
  const signature = base64UrlEncode(sign(signingInput, secret));
  return `${signingInput}.${signature}`;
}

export function verifySessionToken(
  token: string,
  secret: string,
  nowMs = Date.now(),
): SessionPayload | null {
  const parts = token.split('.');
  if (parts.length !== 3) return null;

  const [headerB64, payloadB64, signatureB64] = parts;
  if (!headerB64 || !payloadB64 || !signatureB64) return null;

  const expectedSig = sign(`${headerB64}.${payloadB64}`, secret);
  let actualSig: Buffer;
  try {
    actualSig = Buffer.from(signatureB64, 'base64url');
  } catch {
    return null;
  }

  if (actualSig.length !== expectedSig.length || !timingSafeEqual(actualSig, expectedSig)) {
    return null;
  }

  try {
    const parsed = JSON.parse(base64UrlDecode(payloadB64)) as Partial<SessionPayload>;
    if (
      typeof parsed.sub !== 'string' ||
      typeof parsed.role !== 'string' ||
      typeof parsed.iat !== 'number' ||
      typeof parsed.exp !== 'number'
    ) {
      return null;
    }

    const nowSec = Math.floor(nowMs / 1000);
    if (parsed.exp <= nowSec) {
      return null;
    }

    return parsed as SessionPayload;
  } catch {
    return null;
  }
}
