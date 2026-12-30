import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../app.js';
import { SESSION_COOKIE_NAME } from '../middleware/auth.js';
import { AuditLogModel } from '../modules/admin/auditLog.model.js';
import { SiteSettingModel } from '../modules/admin/siteSetting.model.js';
import { createSessionToken } from '../modules/auth/token.js';
import { BlogPostModel } from '../modules/blogs/blog.model.js';
import { BookModel } from '../modules/books/book.model.js';
import { JobApplicationModel, JobModel } from '../modules/careers/careers.model.js';
import { CoachingEnquiryModel } from '../modules/coaching/coaching.model.js';
import { ContactEnquiryModel } from '../modules/contact/contact.model.js';
import { EventModel } from '../modules/events/event.model.js';
import { NewsPostModel } from '../modules/news/news.model.js';
import { OrderModel } from '../modules/orders/order.model.js';
import { PageModel } from '../modules/pages/page.model.js';
import { TourEnquiryModel } from '../modules/tours/tour.model.js';
import { UserModel } from '../modules/users/user.model.js';

const TEST_SECRET = 'dev-only-session-secret-change-me';

function cookieFor(role: 'customer' | 'editor' | 'hr' | 'admin', id = `user-${role}`) {
  const token = createSessionToken(id, role, TEST_SECRET, 300);
  return `${SESSION_COOKIE_NAME}=${token}`;
}

describe('Phase 8 Admin API & Audit Log', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('rejects non-admin users on /api/v1/admin/dashboard', async () => {
    const app = createApp();
    expect((await request(app).get('/api/v1/admin/dashboard')).status).toBe(401);
    expect(
      (await request(app).get('/api/v1/admin/dashboard').set('Cookie', cookieFor('editor'))).status,
    ).toBe(403);
    expect(
      (await request(app).get('/api/v1/admin/dashboard').set('Cookie', cookieFor('hr'))).status,
    ).toBe(403);
  });

  it('returns real collection counts on GET /api/v1/admin/dashboard', async () => {
    const app = createApp();
    vi.spyOn(PageModel, 'countDocuments').mockResolvedValue(4 as never);
    vi.spyOn(BlogPostModel, 'countDocuments').mockResolvedValue(2 as never);
    vi.spyOn(NewsPostModel, 'countDocuments').mockResolvedValue(3 as never);
    vi.spyOn(BookModel, 'countDocuments').mockResolvedValue(5 as never);
    vi.spyOn(OrderModel, 'countDocuments').mockResolvedValue(1 as never);
    vi.spyOn(EventModel, 'countDocuments').mockResolvedValue(2 as never);
    vi.spyOn(CoachingEnquiryModel, 'countDocuments').mockResolvedValue(0 as never);
    vi.spyOn(TourEnquiryModel, 'countDocuments').mockResolvedValue(1 as never);
    vi.spyOn(ContactEnquiryModel, 'countDocuments').mockResolvedValue(6 as never);
    vi.spyOn(JobModel, 'countDocuments').mockResolvedValue(2 as never);
    vi.spyOn(JobApplicationModel, 'countDocuments').mockResolvedValue(7 as never);
    vi.spyOn(UserModel, 'countDocuments').mockResolvedValue(9 as never);

    const res = await request(app)
      .get('/api/v1/admin/dashboard')
      .set('Cookie', cookieFor('admin'));

    expect(res.status).toBe(200);
    expect(res.body.data.counts).toEqual({
      pages: 4,
      blogs: 2,
      news: 3,
      books: 5,
      orders: 1,
      events: 2,
      coachingEnquiries: 0,
      tourEnquiries: 1,
      contactEnquiries: 6,
      jobs: 2,
      jobApplications: 7,
      users: 9,
    });
  });

  it('PATCH /api/v1/admin/users/:id prevents self-lockout and writes audit log', async () => {
    const app = createApp();
    const adminId = '507f1f77bcf86cd799439099';

    const selfSuspend = await request(app)
      .patch(`/api/v1/admin/users/${adminId}`)
      .set('Cookie', cookieFor('admin', adminId))
      .send({ status: 'suspended' });
    expect(selfSuspend.status).toBe(400);
    expect(selfSuspend.body.error.code).toBe('SELF_LOCKOUT');

    vi.spyOn(UserModel, 'findByIdAndUpdate').mockReturnValue({
      lean: vi.fn().mockResolvedValue({
        _id: adminId,
        name: 'Admin User',
        email: 'admin@example.com',
        role: 'admin',
        status: 'active',
      }),
    } as never);
    const selfAuditSpy = vi.spyOn(AuditLogModel, 'create').mockResolvedValue({} as never);
    const selfKeepActive = await request(app)
      .patch(`/api/v1/admin/users/${adminId}`)
      .set('Cookie', cookieFor('admin', adminId))
      .send({ status: 'active' });
    expect(selfKeepActive.status).toBe(200);
    expect(selfAuditSpy).toHaveBeenCalled();

    vi.spyOn(UserModel, 'findByIdAndUpdate').mockReturnValue({
      lean: vi.fn().mockResolvedValue({
        _id: 'user-2',
        name: 'Editor User',
        email: 'editor@example.com',
        role: 'editor',
        status: 'active',
      }),
    } as never);
    const auditSpy = vi.spyOn(AuditLogModel, 'create').mockResolvedValue({} as never);

    const res = await request(app)
      .patch('/api/v1/admin/users/user-2')
      .set('Cookie', cookieFor('admin', adminId))
      .send({ role: 'editor', status: 'active' });

    expect(res.status).toBe(200);
    expect(res.body.data.role).toBe('editor');
    expect(auditSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        action: 'USER_UPDATED',
        entityType: 'User',
        entityId: 'user-2',
      }),
    );
  });

  it('PUT /api/v1/admin/settings updates settings and records audit log', async () => {
    const app = createApp();
    vi.spyOn(SiteSettingModel, 'findOneAndUpdate').mockReturnValue({
      lean: vi.fn().mockResolvedValue({
        key: 'global',
        brandName: 'Approved Org Name',
        tagline: 'Approved Tagline',
        socialLinks: [],
        legalLinks: [],
      }),
    } as never);
    const auditSpy = vi.spyOn(AuditLogModel, 'create').mockResolvedValue({} as never);

    const res = await request(app)
      .put('/api/v1/admin/settings')
      .set('Cookie', cookieFor('admin'))
      .send({ brandName: 'Approved Org Name', tagline: 'Approved Tagline' });

    expect(res.status).toBe(200);
    expect(res.body.data.brandName).toBe('Approved Org Name');
    expect(auditSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        action: 'SETTINGS_UPDATED',
        entityType: 'SiteSetting',
      }),
    );

    const badLegalLink = await request(app)
      .put('/api/v1/admin/settings')
      .set('Cookie', cookieFor('admin'))
      .send({ legalLinks: [{ label: 'Terms', url: 'javascript:alert(1)' }] });
    expect(badLegalLink.status).toBe(400);
  });
});
