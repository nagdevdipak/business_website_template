import type { NextFunction, Request, Response } from 'express';
import { env } from '../config/env.js';
import { verifySessionToken } from '../modules/auth/token.js';
import { USER_ROLES, type UserRole } from '../modules/users/user.model.js';
import { AppError } from './errorHandler.js';

export const SESSION_COOKIE_NAME = 'be_session';

export interface AuthUser {
  id: string;
  role: UserRole;
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: AuthUser;
      rawBody?: string;
    }
  }
}

export function getSessionCookieOptions(maxAgeMs = env.SESSION_TTL_HOURS * 60 * 60 * 1000) {
  return {
    httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    path: '/',
    maxAge: maxAgeMs,
  };
}

export function optionalAuth(req: Request, _res: Response, next: NextFunction): void {
  const token = req.cookies?.[SESSION_COOKIE_NAME];
  if (typeof token === 'string' && token) {
    const payload = verifySessionToken(token, env.SESSION_SECRET);
    if (payload && USER_ROLES.includes(payload.role)) {
      req.user = { id: payload.sub, role: payload.role };
    }
  }
  next();
}

export function requireAuth(req: Request, _res: Response, next: NextFunction): void {
  const token = req.cookies?.[SESSION_COOKIE_NAME];
  if (typeof token !== 'string' || !token) {
    next(new AppError(401, 'UNAUTHORIZED', 'Authentication is required.'));
    return;
  }

  const payload = verifySessionToken(token, env.SESSION_SECRET);
  if (!payload || !USER_ROLES.includes(payload.role)) {
    next(new AppError(401, 'UNAUTHORIZED', 'Invalid or expired session.'));
    return;
  }

  req.user = { id: payload.sub, role: payload.role };
  next();
}

export function requireRole(...allowedRoles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      next(new AppError(401, 'UNAUTHORIZED', 'Authentication is required.'));
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      next(new AppError(403, 'FORBIDDEN', 'You do not have permission to perform this action.'));
      return;
    }

    next();
  };
}
