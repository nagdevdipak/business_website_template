import { Router, type NextFunction, type Request, type Response } from 'express';
import rateLimit from 'express-rate-limit';
import { env } from '../../config/env.js';
import {
  getSessionCookieOptions,
  requireAuth,
  SESSION_COOKIE_NAME,
} from '../../middleware/auth.js';
import { AppError } from '../../middleware/errorHandler.js';
import { sendSuccess } from '../../shared/response.js';
import { toPublicUser, UserModel } from '../users/user.model.js';
import { loginSchema, registerSchema } from './auth.validation.js';
import { hashPassword, verifyPassword } from './password.js';
import { createSessionToken } from './token.js';

export const authRouter = Router();

const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: env.NODE_ENV === 'test' ? 1000 : 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: 'TOO_MANY_REQUESTS',
      message: 'Too many authentication attempts. Please try again later.',
    },
  },
});

function asyncHandler(fn: (req: Request, res: Response, next: NextFunction) => Promise<void>) {
  return (req: Request, res: Response, next: NextFunction) => {
    fn(req, res, next).catch(next);
  };
}

function issueSessionCookie(res: Response, userId: string, role: Parameters<typeof createSessionToken>[1]) {
  const ttlSeconds = env.SESSION_TTL_HOURS * 60 * 60;
  const token = createSessionToken(userId, role, env.SESSION_SECRET, ttlSeconds);
  res.cookie(SESSION_COOKIE_NAME, token, getSessionCookieOptions(ttlSeconds * 1000));
}

// Public registration ALWAYS assigns the lowest-privilege 'customer' role.
// Admin/editor/HR accounts must be provisioned by an administrator or seedAdmin script.
authRouter.post(
  '/register',
  authRateLimiter,
  asyncHandler(async (req, res) => {
    const input = registerSchema.parse(req.body);

    const existing = await UserModel.findOne({ email: input.email }).lean();
    if (existing) {
      throw new AppError(409, 'EMAIL_EXISTS', 'An account with this email already exists.');
    }

    const passwordHash = await hashPassword(input.password);
    const user = await UserModel.create({
      name: input.name,
      email: input.email,
      passwordHash,
      role: 'customer',
      status: 'active',
    });

    issueSessionCookie(res, String(user._id), user.role);
    sendSuccess(res, { user: toPublicUser(user) }, 201);
  }),
);

authRouter.post(
  '/login',
  authRateLimiter,
  asyncHandler(async (req, res) => {
    const input = loginSchema.parse(req.body);

    const user = await UserModel.findOne({ email: input.email }).select('+passwordHash');
    if (!user) {
      throw new AppError(401, 'INVALID_CREDENTIALS', 'Invalid email or password.');
    }

    if (user.status !== 'active') {
      throw new AppError(403, 'ACCOUNT_SUSPENDED', 'This account is currently suspended.');
    }

    const passwordMatches = await verifyPassword(input.password, user.passwordHash);
    if (!passwordMatches) {
      throw new AppError(401, 'INVALID_CREDENTIALS', 'Invalid email or password.');
    }

    user.lastLoginAt = new Date();
    await user.save();

    issueSessionCookie(res, String(user._id), user.role);
    sendSuccess(res, { user: toPublicUser(user) });
  }),
);

authRouter.post('/logout', (_req, res) => {
  res.clearCookie(SESSION_COOKIE_NAME, {
    httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  });
  sendSuccess(res, { loggedOut: true });
});

authRouter.get(
  '/me',
  requireAuth,
  asyncHandler(async (req, res) => {
    const user = await UserModel.findById(req.user!.id);
    if (!user || user.status !== 'active') {
      throw new AppError(401, 'UNAUTHORIZED', 'Account not found or inactive.');
    }
    sendSuccess(res, { user: toPublicUser(user) });
  }),
);
