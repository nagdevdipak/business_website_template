import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../app.js';
import { SESSION_COOKIE_NAME } from '../middleware/auth.js';
import { createSessionToken } from '../modules/auth/token.js';
import { JobApplicationModel, JobModel } from '../modules/careers/careers.model.js';
import { generateSafeStorageKey, validateResumeFile } from '../shared/upload.js';

const TEST_SECRET = 'dev-only-session-secret-change-me';

function cookieFor(role: 'customer' | 'editor' | 'hr' | 'admin') {
  const token = createSessionToken(`user-${role}`, role, TEST_SECRET, 300);
  return `${SESSION_COOKIE_NAME}=${token}`;
}

function mockQueryChain<T>(result: T) {
  return {
    sort: vi.fn().mockReturnThis(),
    skip: vi.fn().mockReturnThis(),
    limit: vi.fn().mockReturnThis(),
    lean: vi.fn().mockResolvedValue(result),
  };
}

describe('Phase 7 Careers & Recruitment API', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('validates resume file metadata and generates safe storage keys', () => {
    expect(
      validateResumeFile({
        originalName: 'cv.pdf',
        mimeType: 'application/pdf',
        sizeBytes: 250_000,
      }),
    ).toEqual({ valid: true });

    expect(
      validateResumeFile({
        originalName: 'script.exe',
        mimeType: 'application/x-msdownload',
        sizeBytes: 5000,
      }).valid,
    ).toBe(false);

    expect(
      validateResumeFile(
        {
          originalName: 'big.pdf',
          mimeType: 'application/pdf',
          sizeBytes: 15 * 1024 * 1024,
        },
        10,
      ).valid,
    ).toBe(false);

    const key = generateSafeStorageKey('resumes', '../../My Resume.PDF');
    expect(key).toMatch(/^resumes\/[0-9a-f-]{36}\.pdf$/);
    expect(key).not.toContain('..');
  });

  it('GET /api/v1/careers/jobs lists only open jobs', async () => {
    const app = createApp();
    const findSpy = vi
      .spyOn(JobModel, 'find')
      .mockReturnValue(mockQueryChain([{ _id: 'j-1', title: 'Analyst', status: 'open' }]) as never);
    vi.spyOn(JobModel, 'countDocuments').mockResolvedValue(1 as never);

    const res = await request(app).get('/api/v1/careers/jobs');
    expect(res.status).toBe(200);
    expect(findSpy).toHaveBeenCalledWith({ status: 'open' });
  });

  it('POST /api/v1/careers/applications requires consent and open job', async () => {
    const app = createApp();
    const jobId = '507f1f77bcf86cd799439041';

    const noConsent = await request(app).post('/api/v1/careers/applications').send({
      jobId,
      name: 'Applicant',
      email: 'applicant@example.com',
      phone: '9876543210',
      resumeKey: 'resumes/test-cv.pdf',
      consent: false,
    });
    expect(noConsent.status).toBe(400);

    vi.spyOn(JobModel, 'findOne').mockReturnValue({
      lean: vi.fn().mockResolvedValue({ _id: jobId, status: 'open' }),
    } as never);
    vi.spyOn(JobApplicationModel, 'create').mockResolvedValue({
      _id: 'app-1',
      status: 'submitted',
    } as never);

    const ok = await request(app).post('/api/v1/careers/applications').send({
      jobId,
      name: 'Applicant',
      email: 'applicant@example.com',
      phone: '9876543210',
      resumeKey: 'resumes/test-cv.pdf',
      consent: true,
    });
    expect(ok.status).toBe(201);
    expect(ok.body.data.status).toBe('submitted');
  });

  it('GET /api/v1/careers/applications restricts access to hr and admin roles', async () => {
    const app = createApp();

    const denied = await request(app)
      .get('/api/v1/careers/applications')
      .set('Cookie', cookieFor('editor'));
    expect(denied.status).toBe(403);

    vi.spyOn(JobApplicationModel, 'find').mockReturnValue(mockQueryChain([]) as never);
    vi.spyOn(JobApplicationModel, 'countDocuments').mockResolvedValue(0 as never);

    const allowedHr = await request(app)
      .get('/api/v1/careers/applications')
      .set('Cookie', cookieFor('hr'));
    expect(allowedHr.status).toBe(200);
  });
});
