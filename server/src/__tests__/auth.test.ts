import express from 'express';
import cookieParser from 'cookie-parser';
import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../app.js';
import { loadEnv } from '../config/env.js';
import { requireAuth, requireRole, SESSION_COOKIE_NAME } from '../middleware/auth.js';
import { errorHandler } from '../middleware/errorHandler.js';
import { hashPassword, verifyPassword } from '../modules/auth/password.js';
import { createSessionToken, verifySessionToken } from '../modules/auth/token.js';
import { UserModel, type UserRole, type UserStatus } from '../modules/users/user.model.js';

interface FakeUser {
  _id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  status: UserStatus;
  lastLoginAt?: Date;
  save: () => Promise<FakeUser>;
}

const TEST_SECRET = 'dev-only-session-secret-change-me';

describe('Phase 4 Authentication & RBAC', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('rejects dev default SESSION_SECRET in production', () => {
    expect(() =>
      loadEnv({
        NODE_ENV: 'production',
        SESSION_SECRET: 'dev-only-session-secret-change-me',
      }),
    ).toThrow(/SESSION_SECRET/i);

    expect(() =>
      loadEnv({
        NODE_ENV: 'production',
        SESSION_SECRET: 'short-secret-12345',
      }),
    ).toThrow(/at least 32 characters/i);

    const valid = loadEnv({
      NODE_ENV: 'production',
      SESSION_SECRET: 'a-very-strong-unique-production-secret-123456',
      PAYMENT_WEBHOOK_SECRET: 'a-distinct-production-webhook-secret-987654',
    });
    expect(valid.NODE_ENV).toBe('production');
  });

  it('hashes and verifies passwords with bcrypt', async () => {
    const hash = await hashPassword('StrongPass!123');
    expect(hash).not.toBe('StrongPass!123');
    expect(await verifyPassword('StrongPass!123', hash)).toBe(true);
    expect(await verifyPassword('WrongPass!123', hash)).toBe(false);
  });

  it('signs, verifies, rejects tampered, and rejects expired session tokens', () => {
    const now = Date.now();
    const token = createSessionToken('user-1', 'editor', TEST_SECRET, 60, now);

    const decoded = verifySessionToken(token, TEST_SECRET, now + 1000);
    expect(decoded).toMatchObject({ sub: 'user-1', role: 'editor' });

    const tampered = `${token.slice(0, -1)}${token.endsWith('a') ? 'b' : 'a'}`;
    expect(verifySessionToken(tampered, TEST_SECRET, now + 1000)).toBeNull();
    expect(verifySessionToken(token, 'different-secret-1234567890', now + 1000)).toBeNull();
    expect(verifySessionToken(token, TEST_SECRET, now + 61_000)).toBeNull();
  });

  it('POST /api/v1/auth/register always creates a customer role and sets HttpOnly cookie', async () => {
    const app = createApp();
    let createdPayload: Record<string, unknown> | undefined;

    vi.spyOn(UserModel, 'findOne').mockReturnValue({
      lean: vi.fn().mockResolvedValue(null),
    } as never);

    vi.spyOn(UserModel, 'create').mockImplementation(async (doc) => {
      createdPayload = doc as Record<string, unknown>;
      return {
        _id: '507f1f77bcf86cd799439011',
        name: (doc as { name: string }).name,
        email: (doc as { email: string }).email,
        role: (doc as { role: UserRole }).role,
        status: (doc as { status: UserStatus }).status,
      } as never;
    });

    const res = await request(app).post('/api/v1/auth/register').send({
      name: 'New Visitor',
      email: 'visitor@example.com',
      password: 'Password123!',
      role: 'admin',
    });

    expect(res.status).toBe(201);
    expect(createdPayload?.role).toBe('customer');
    expect(res.body.data.user.role).toBe('customer');
    expect(res.body.data.user.passwordHash).toBeUndefined();

    const setCookie = res.headers['set-cookie'];
    expect(Array.isArray(setCookie) ? setCookie.join(';') : String(setCookie)).toMatch(/HttpOnly/i);
  });

  it('POST /api/v1/auth/login validates credentials and blocks suspended users', async () => {
    const app = createApp();
    const passwordHash = await hashPassword('CorrectHorseBattery!');

    const makeUser = (status: UserStatus): FakeUser => ({
      _id: '507f1f77bcf86cd799439012',
      name: 'Test User',
      email: 'user@example.com',
      passwordHash,
      role: 'editor',
      status,
      save: async function () {
        return this;
      },
    });

    vi.spyOn(UserModel, 'findOne').mockReturnValue({
      select: vi.fn().mockResolvedValue(makeUser('active')),
    } as never);

    const badPass = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'user@example.com', password: 'wrong' });
    expect(badPass.status).toBe(401);

    const ok = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'user@example.com', password: 'CorrectHorseBattery!' });
    expect(ok.status).toBe(200);
    expect(ok.body.data.user).toMatchObject({ email: 'user@example.com', role: 'editor' });
    expect(ok.body.data.user.passwordHash).toBeUndefined();

    vi.spyOn(UserModel, 'findOne').mockReturnValue({
      select: vi.fn().mockResolvedValue(makeUser('suspended')),
    } as never);

    const suspended = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'user@example.com', password: 'CorrectHorseBattery!' });
    expect(suspended.status).toBe(403);
    expect(suspended.body.error.code).toBe('ACCOUNT_SUSPENDED');
  });

  it('GET /api/v1/auth/me requires valid session cookie and logout clears it', async () => {
    const app = createApp();

    const unauth = await request(app).get('/api/v1/auth/me');
    expect(unauth.status).toBe(401);

    vi.spyOn(UserModel, 'findById').mockResolvedValue({
      _id: '507f1f77bcf86cd799439013',
      name: 'Admin User',
      email: 'admin@example.com',
      role: 'admin',
      status: 'active',
    } as never);

    const token = createSessionToken('507f1f77bcf86cd799439013', 'admin', TEST_SECRET, 300);
    const me = await request(app)
      .get('/api/v1/auth/me')
      .set('Cookie', `${SESSION_COOKIE_NAME}=${token}`);

    expect(me.status).toBe(200);
    expect(me.body.data.user).toMatchObject({ email: 'admin@example.com', role: 'admin' });

    const logout = await request(app).post('/api/v1/auth/logout');
    expect(logout.status).toBe(200);
    expect(String(logout.headers['set-cookie'])).toMatch(/be_session=;/);
  });

  it('requireRole enforces RBAC server-side', async () => {
    const app = express();
    app.use(cookieParser());
    app.get('/admin-only', requireAuth, requireRole('admin'), (_req, res) => {
      res.json({ ok: true });
    });
    app.use(errorHandler);

    const editorToken = createSessionToken('u-editor', 'editor', TEST_SECRET, 300);
    const adminToken = createSessionToken('u-admin', 'admin', TEST_SECRET, 300);

    const denied = await request(app)
      .get('/admin-only')
      .set('Cookie', `${SESSION_COOKIE_NAME}=${editorToken}`);
    expect(denied.status).toBe(403);
    expect(denied.body.error.code).toBe('FORBIDDEN');

    const allowed = await request(app)
      .get('/admin-only')
      .set('Cookie', `${SESSION_COOKIE_NAME}=${adminToken}`);
    expect(allowed.status).toBe(200);
    expect(allowed.body).toEqual({ ok: true });
  });
});
