import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../app.js';
import { loadEnv } from '../config/env.js';

describe('API Foundation', () => {
  const app = createApp();

  it('GET /api/v1/health returns ok envelope', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe('ok');
    expect(res.body.data.version).toBe('v1');
    expect(typeof res.body.data.timestamp).toBe('string');
  });

  it('returns 404 JSON envelope for unknown routes', async () => {
    const res = await request(app).get('/api/v1/does-not-exist');
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('NOT_FOUND');
  });

  it('loadEnv rejects invalid PORT and short SESSION_SECRET', () => {
    expect(() => loadEnv({ PORT: 'not-a-port' })).toThrow(/Invalid environment configuration/);
    expect(() => loadEnv({ SESSION_SECRET: 'too-short' })).toThrow(
      /Invalid environment configuration/,
    );
  });
});
