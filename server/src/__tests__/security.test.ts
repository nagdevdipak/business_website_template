import express from 'express';
import cookieParser from 'cookie-parser';
import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';
import { createApp } from '../app.js';
import { loadEnv } from '../config/env.js';
import { SESSION_COOKIE_NAME } from '../middleware/auth.js';
import { csrfOriginCheck, sanitizeRequest } from '../middleware/security.js';
import { errorHandler } from '../middleware/errorHandler.js';
import { createSessionToken } from '../modules/auth/token.js';
import { safeHttpUrlZodSchema } from '../shared/cmsSchemas.js';
import { JobModel } from '../modules/careers/careers.model.js';

const TEST_SECRET = 'dev-only-session-secret-change-me';

function cookieFor(role: 'customer' | 'editor' | 'hr' | 'admin') {
  const token = createSessionToken(`user-${role}`, role, TEST_SECRET, 300);
  return `${SESSION_COOKIE_NAME}=${token}`;
}

describe('Network & Web Application Security Controls', () => {
  it('sets hardened security headers and correlation ID on responses', async () => {
    const app = createApp();
    const res = await request(app).get('/api/v1/health');

    expect(res.status).toBe(200);
    expect(res.headers['x-powered-by']).toBeUndefined();
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['x-frame-options']).toBe('DENY');
    expect(res.headers['referrer-policy']).toBe('no-referrer');
    expect(res.headers['cross-origin-resource-policy']).toBe('same-origin');
    expect(res.headers['content-security-policy']).toContain("default-src 'none'");
    expect(res.headers['content-security-policy']).toContain("frame-ancestors 'none'");
    expect(res.headers['x-request-id']).toMatch(/^[a-zA-Z0-9._-]{8,64}$/);
  });

  it('echoes a safe incoming X-Request-Id and replaces unsafe values', async () => {
    const app = createApp();
    const ok = await request(app).get('/api/v1/health').set('X-Request-Id', 'trace-12345678');
    expect(ok.headers['x-request-id']).toBe('trace-12345678');

    const bad = await request(app).get('/api/v1/health').set('X-Request-Id', 'bad<script>');
    expect(bad.headers['x-request-id']).not.toBe('bad<script>');
  });

  it('sets Cache-Control: no-store on sensitive endpoints', async () => {
    const app = createApp();
    const authRes = await request(app).get('/api/v1/auth/me');
    expect(authRes.headers['cache-control']).toContain('no-store');

    const adminRes = await request(app).get('/api/v1/admin/dashboard');
    expect(adminRes.headers['cache-control']).toContain('no-store');
  });

  it('strips MongoDB operator keys and prototype-pollution keys', async () => {
    const testApp = express();
    testApp.use(express.json());
    testApp.use(sanitizeRequest);
    testApp.post('/echo', (req, res) => {
      res.json({ body: req.body, query: req.query });
    });

    const payload = '{"email":{"$ne":null},"a.b":"dot","safe":"ok","__proto__":{"polluted":true}}';
    const res = await request(testApp)
      .post('/echo?role[$gt]=admin&page=1')
      .set('Content-Type', 'application/json')
      .send(payload);

    expect(res.status).toBe(200);
    expect(res.body.body).toEqual({ email: {}, safe: 'ok' });
    expect(({} as { polluted?: boolean }).polluted).toBeUndefined();
    expect(res.body.query.page).toBe('1');
    expect(JSON.stringify(res.body.query)).not.toContain('$gt');
  });

  it('blocks cross-origin state-changing requests with session cookie', async () => {
    const testApp = express();
    testApp.use(cookieParser());
    testApp.use(csrfOriginCheck);
    testApp.post('/mutate', (_req, res) => res.json({ ok: true }));
    testApp.use(errorHandler);

    const blocked = await request(testApp)
      .post('/mutate')
      .set('Cookie', cookieFor('admin'))
      .set('Origin', 'https://evil.example');
    expect(blocked.status).toBe(403);
    expect(blocked.body.error.code).toBe('CSRF_ORIGIN_MISMATCH');

    const allowed = await request(testApp)
      .post('/mutate')
      .set('Cookie', cookieFor('admin'))
      .set('Origin', 'http://localhost:5173');
    expect(allowed.status).toBe(200);
  });

  it('allows only http/https URLs in safeHttpUrlZodSchema', () => {
    expect(safeHttpUrlZodSchema.safeParse('https://example.com/image.png').success).toBe(true);
    expect(safeHttpUrlZodSchema.safeParse('http://localhost:5173/page').success).toBe(true);
    expect(safeHttpUrlZodSchema.safeParse('javascript:alert(1)').success).toBe(false);
    expect(safeHttpUrlZodSchema.safeParse('data:text/html,<script>alert(1)</script>').success).toBe(false);
  });

  it('rejects path traversal in careers application resumeKey', async () => {
    const app = createApp();
    vi.spyOn(JobModel, 'findOne').mockReturnValue({
      lean: vi.fn().mockResolvedValue({ _id: '507f1f77bcf86cd799439041', status: 'open' }),
    } as never);

    const res = await request(app).post('/api/v1/careers/applications').send({
      jobId: '507f1f77bcf86cd799439041',
      name: 'Applicant',
      email: 'applicant@example.com',
      phone: '9876543210',
      resumeKey: 'resumes/../../etc/passwd.pdf',
      consent: true,
    });
    expect(res.status).toBe(400);
  });

  it('requires distinct PAYMENT_WEBHOOK_SECRET in production', () => {
    expect(() =>
      loadEnv({
        NODE_ENV: 'production',
        SESSION_SECRET: 'a-very-strong-unique-production-secret-123456',
      }),
    ).toThrow(/PAYMENT_WEBHOOK_SECRET/i);

    expect(() =>
      loadEnv({
        NODE_ENV: 'production',
        SESSION_SECRET: 'a-very-strong-unique-production-secret-123456',
        PAYMENT_WEBHOOK_SECRET: 'a-very-strong-unique-production-secret-123456',
      }),
    ).toThrow(/distinct/i);
  });
});
