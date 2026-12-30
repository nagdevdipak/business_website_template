import { randomUUID } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { env } from '../config/env.js';
import { SESSION_COOKIE_NAME } from './auth.js';
import { AppError } from './errorHandler.js';

const REQUEST_ID_PATTERN = /^[a-zA-Z0-9._-]{8,64}$/;
const DANGEROUS_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const UNSAFE_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);

function sanitizeValue(value: unknown, depth = 0): unknown {
  if (depth > 12 || value === null || typeof value !== 'object') {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map((item) => sanitizeValue(item, depth + 1));
  }

  const input = value as Record<string, unknown>;
  const cleaned: Record<string, unknown> = {};
  for (const [key, entry] of Object.entries(input)) {
    // Strip prototype-pollution keys and MongoDB operator/dot-path injection keys
    if (DANGEROUS_KEYS.has(key) || key.startsWith('$') || key.includes('.')) {
      continue;
    }
    cleaned[key] = sanitizeValue(entry, depth + 1);
  }
  return cleaned;
}

/**
 * Strips MongoDB operator keys (`$*`, dotted keys) and prototype-pollution keys
 * from parsed request payloads, query parameters, and route parameters.
 */
export function sanitizeRequest(req: Request, _res: Response, next: NextFunction): void {
  if (req.body && typeof req.body === 'object') {
    req.body = sanitizeValue(req.body);
  }
  if (req.query && typeof req.query === 'object') {
    req.query = sanitizeValue(req.query) as Request['query'];
  }
  if (req.params && typeof req.params === 'object') {
    req.params = sanitizeValue(req.params) as Request['params'];
  }
  next();
}

/**
 * Assigns a safe correlation ID to every request for audit and incident tracing.
 */
export function requestId(req: Request, res: Response, next: NextFunction): void {
  const incoming = req.header('x-request-id');
  const id = incoming && REQUEST_ID_PATTERN.test(incoming) ? incoming : randomUUID();
  res.setHeader('X-Request-Id', id);
  next();
}

/**
 * Prevents browsers and shared proxies from caching sensitive responses.
 */
export function noStore(_req: Request, res: Response, next: NextFunction): void {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.setHeader('Pragma', 'no-cache');
  next();
}

function extractOrigin(headerValue: string | undefined): string | null {
  if (!headerValue) return null;
  try {
    return new URL(headerValue).origin;
  } catch {
    return null;
  }
}

/**
 * Defense-in-depth CSRF protection for cookie-authenticated state-changing requests.
 * Verifies the Origin (or Referer origin) matches an allowed client origin.
 * Server-to-server payment webhooks are authenticated via HMAC signature instead.
 */
export function csrfOriginCheck(req: Request, _res: Response, next: NextFunction): void {
  if (!UNSAFE_METHODS.has(req.method)) {
    next();
    return;
  }

  if (req.path === '/api/v1/payments/webhook') {
    next();
    return;
  }

  const hasSessionCookie = Boolean(req.cookies?.[SESSION_COOKIE_NAME]);
  if (!hasSessionCookie) {
    next();
    return;
  }

  const requestOrigin = extractOrigin(req.header('origin')) ?? extractOrigin(req.header('referer'));
  if (!requestOrigin) {
    // In production, require Origin/Referer or a non-simple custom header on cookie-auth mutations.
    if (env.NODE_ENV === 'production' && !req.header('x-requested-with')) {
      next(new AppError(403, 'CSRF_ORIGIN_REQUIRED', 'Missing Origin header for authenticated request.'));
      return;
    }
    next();
    return;
  }

  if (!env.ALLOWED_ORIGINS.includes(requestOrigin)) {
    next(new AppError(403, 'CSRF_ORIGIN_MISMATCH', 'Cross-origin state-changing request denied.'));
    return;
  }

  next();
}
