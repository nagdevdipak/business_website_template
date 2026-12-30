import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../app.js';
import { SESSION_COOKIE_NAME } from '../middleware/auth.js';
import { createSessionToken } from '../modules/auth/token.js';
import { BlogPostModel } from '../modules/blogs/blog.model.js';
import { EventModel, EventRegistrationModel } from '../modules/events/event.model.js';

const TEST_SECRET = 'dev-only-session-secret-change-me';

function cookieFor(role: 'customer' | 'editor' | 'hr' | 'admin') {
  const token = createSessionToken(`user-${role}`, role, TEST_SECRET, 300);
  return `${SESSION_COOKIE_NAME}=${token}`;
}

function mockQueryChain<T>(result: T) {
  return {
    select: vi.fn().mockReturnThis(),
    sort: vi.fn().mockReturnThis(),
    skip: vi.fn().mockReturnThis(),
    limit: vi.fn().mockReturnThis(),
    lean: vi.fn().mockResolvedValue(result),
  };
}

describe('Phase 5 CMS & Events API', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('GET /api/v1/blogs returns published posts with pagination metadata', async () => {
    const app = createApp();
    const posts = [{ _id: '1', title: 'Published Post', slug: 'published-post', status: 'published' }];

    const findSpy = vi.spyOn(BlogPostModel, 'find').mockReturnValue(mockQueryChain(posts) as never);
    vi.spyOn(BlogPostModel, 'countDocuments').mockResolvedValue(1 as never);

    const res = await request(app).get('/api/v1/blogs?page=1&limit=10');

    expect(res.status).toBe(200);
    expect(findSpy).toHaveBeenCalledWith({ status: 'published' });
    expect(res.body.data).toEqual(posts);
    expect(res.body.meta).toEqual({ page: 1, limit: 10, total: 1, totalPages: 1 });
  });

  it('POST /api/v1/blogs enforces auth and editor/admin role', async () => {
    const app = createApp();
    const payload = {
      title: 'Test Blog',
      slug: 'test-blog',
      excerpt: 'Short excerpt text',
      content: 'Full article body',
      author: 'Editorial Team',
      category: 'Insights',
      status: 'draft',
    };

    const unauth = await request(app).post('/api/v1/blogs').send(payload);
    expect(unauth.status).toBe(401);

    const forbidden = await request(app)
      .post('/api/v1/blogs')
      .set('Cookie', cookieFor('customer'))
      .send(payload);
    expect(forbidden.status).toBe(403);

    vi.spyOn(BlogPostModel, 'create').mockResolvedValue({ _id: 'blog-1', ...payload } as never);

    const created = await request(app)
      .post('/api/v1/blogs')
      .set('Cookie', cookieFor('editor'))
      .send(payload);
    expect(created.status).toBe(201);
    expect(created.body.data.slug).toBe('test-blog');
  });

  it('GET /api/v1/events excludes private onlineLink field from public query', async () => {
    const app = createApp();
    const chain = mockQueryChain([{ _id: 'ev-1', title: 'Live Webinar', slug: 'live-webinar' }]);

    vi.spyOn(EventModel, 'find').mockReturnValue(chain as never);
    vi.spyOn(EventModel, 'countDocuments').mockResolvedValue(1 as never);

    const res = await request(app).get('/api/v1/events');

    expect(res.status).toBe(200);
    expect(chain.select).toHaveBeenCalledWith('-onlineLink');
  });

  it('POST /api/v1/events/:id/register registers an attendee and blocks duplicates', async () => {
    const app = createApp();
    const eventId = '507f1f77bcf86cd799439021';

    vi.spyOn(EventModel, 'findOne').mockReturnValue({
      lean: vi.fn().mockResolvedValue({ _id: eventId, status: 'published', capacity: 50 }),
    } as never);
    vi.spyOn(EventRegistrationModel, 'countDocuments').mockResolvedValue(5 as never);
    vi.spyOn(EventRegistrationModel, 'findOne').mockReturnValue({
      lean: vi.fn().mockResolvedValue(null),
    } as never);
    vi.spyOn(EventRegistrationModel, 'create').mockResolvedValue({
      _id: 'reg-1',
      eventId,
      name: 'Attendee One',
      email: 'attendee@example.com',
      status: 'registered',
    } as never);

    const ok = await request(app).post(`/api/v1/events/${eventId}/register`).send({
      name: 'Attendee One',
      email: 'attendee@example.com',
    });
    expect(ok.status).toBe(201);
    expect(ok.body.data.status).toBe('registered');

    vi.spyOn(EventRegistrationModel, 'findOne').mockReturnValue({
      lean: vi.fn().mockResolvedValue({ _id: 'reg-1' }),
    } as never);

    const dup = await request(app).post(`/api/v1/events/${eventId}/register`).send({
      name: 'Attendee One',
      email: 'attendee@example.com',
    });
    expect(dup.status).toBe(409);
    expect(dup.body.error.code).toBe('ALREADY_REGISTERED');
  });

  it('GET /api/v1/events/:id/registrations requires editor or admin role', async () => {
    const app = createApp();
    const eventId = '507f1f77bcf86cd799439021';

    const denied = await request(app)
      .get(`/api/v1/events/${eventId}/registrations`)
      .set('Cookie', cookieFor('customer'));
    expect(denied.status).toBe(403);

    vi.spyOn(EventRegistrationModel, 'find').mockReturnValue(mockQueryChain([]) as never);
    vi.spyOn(EventRegistrationModel, 'countDocuments').mockResolvedValue(0 as never);

    const allowed = await request(app)
      .get(`/api/v1/events/${eventId}/registrations`)
      .set('Cookie', cookieFor('admin'));
    expect(allowed.status).toBe(200);
    expect(allowed.body.data).toEqual([]);
  });
});
