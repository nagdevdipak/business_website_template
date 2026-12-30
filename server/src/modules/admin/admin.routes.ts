import { Router } from 'express';
import { z } from 'zod';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { AppError } from '../../middleware/errorHandler.js';
import { asyncHandler } from '../../shared/asyncHandler.js';
import { safeHttpUrlZodSchema } from '../../shared/cmsSchemas.js';
import { buildPaginationMeta, parsePagination } from '../../shared/pagination.js';
import { sendSuccess } from '../../shared/response.js';
import { BlogPostModel } from '../blogs/blog.model.js';
import { BookModel } from '../books/book.model.js';
import { JobApplicationModel, JobModel } from '../careers/careers.model.js';
import { CoachingEnquiryModel } from '../coaching/coaching.model.js';
import { ContactEnquiryModel } from '../contact/contact.model.js';
import { EventModel } from '../events/event.model.js';
import { NewsPostModel } from '../news/news.model.js';
import { OrderModel } from '../orders/order.model.js';
import { PageModel } from '../pages/page.model.js';
import { TourEnquiryModel } from '../tours/tour.model.js';
import {
  toPublicUser,
  USER_ROLES,
  USER_STATUSES,
  UserModel,
} from '../users/user.model.js';
import { AuditLogModel, recordAuditLog } from './auditLog.model.js';
import { SiteSettingModel } from './siteSetting.model.js';

const updateUserSchema = z
  .object({
    role: z.enum(USER_ROLES).optional(),
    status: z.enum(USER_STATUSES).optional(),
  })
  .refine((data) => data.role !== undefined || data.status !== undefined, {
    message: 'Provide at least role or status to update.',
  });

const updateSettingsSchema = z.object({
  brandName: z.string().trim().min(2).max(160).optional(),
  tagline: z.string().trim().min(2).max(300).optional(),
  logoUrl: safeHttpUrlZodSchema.optional(),
  contactEmail: z.string().trim().email().optional(),
  contactPhone: z.string().trim().max(40).optional(),
  address: z.string().trim().max(400).optional(),
  officeHours: z.string().trim().max(160).optional(),
  socialLinks: z
    .array(z.object({ platform: z.string().trim().min(1), url: safeHttpUrlZodSchema }))
    .max(15)
    .optional(),
  legalLinks: z
    .array(
      z.object({
        label: z.string().trim().min(1),
        url: z
          .string()
          .trim()
          .min(1)
          .refine(
            (val) =>
              val.startsWith('/') && !val.startsWith('//')
                ? true
                : /^https?:\/\//i.test(val),
            'URL must be a relative path starting with / or an http(s) URL.',
          ),
      }),
    )
    .max(15)
    .optional(),
});

export const adminRouter = Router();

adminRouter.use(requireAuth, requireRole('admin'));

adminRouter.get(
  '/dashboard',
  asyncHandler(async (_req, res) => {
    const [
      pages,
      blogs,
      news,
      books,
      orders,
      events,
      coachingEnquiries,
      tourEnquiries,
      contactEnquiries,
      jobs,
      jobApplications,
      users,
    ] = await Promise.all([
      PageModel.countDocuments(),
      BlogPostModel.countDocuments(),
      NewsPostModel.countDocuments(),
      BookModel.countDocuments(),
      OrderModel.countDocuments(),
      EventModel.countDocuments(),
      CoachingEnquiryModel.countDocuments(),
      TourEnquiryModel.countDocuments(),
      ContactEnquiryModel.countDocuments(),
      JobModel.countDocuments(),
      JobApplicationModel.countDocuments(),
      UserModel.countDocuments(),
    ]);

    sendSuccess(res, {
      counts: {
        pages,
        blogs,
        news,
        books,
        orders,
        events,
        coachingEnquiries,
        tourEnquiries,
        contactEnquiries,
        jobs,
        jobApplications,
        users,
      },
    });
  }),
);

adminRouter.get(
  '/users',
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query);
    const filter: Record<string, unknown> = {};
    if (
      typeof req.query.role === 'string' &&
      (USER_ROLES as readonly string[]).includes(req.query.role)
    ) {
      filter.role = req.query.role;
    }

    const [items, total] = await Promise.all([
      UserModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      UserModel.countDocuments(filter),
    ]);

    sendSuccess(
      res,
      items.map((u) => toPublicUser(u)),
      200,
      buildPaginationMeta(page, limit, total),
    );
  }),
);

adminRouter.patch(
  '/users/:id',
  asyncHandler(async (req, res) => {
    const input = updateUserSchema.parse(req.body);

    if (
      req.params.id === req.user!.id &&
      (input.status === 'suspended' || (input.role !== undefined && input.role !== 'admin'))
    ) {
      throw new AppError(400, 'SELF_LOCKOUT', 'Administrators cannot suspend or demote themselves.');
    }

    const updated = await UserModel.findByIdAndUpdate(req.params.id, input, {
      new: true,
      runValidators: true,
    }).lean();
    if (!updated) {
      throw new AppError(404, 'USER_NOT_FOUND', 'User not found.');
    }

    await recordAuditLog({
      actorId: req.user!.id,
      actorRole: req.user!.role,
      action: 'USER_UPDATED',
      entityType: 'User',
      entityId: String(updated._id),
      metadata: input,
    });

    sendSuccess(res, toPublicUser(updated));
  }),
);

adminRouter.get(
  '/settings',
  asyncHandler(async (_req, res) => {
    const settings = await SiteSettingModel.findOne({ key: 'global' }).lean();
    sendSuccess(
      res,
      settings ?? {
        key: 'global',
        brandName: '[Organization Name Placeholder]',
        tagline: 'Replace with approved organization tagline.',
        socialLinks: [],
        legalLinks: [],
      },
    );
  }),
);

adminRouter.put(
  '/settings',
  asyncHandler(async (req, res) => {
    const input = updateSettingsSchema.parse(req.body);
    const updated = await SiteSettingModel.findOneAndUpdate(
      { key: 'global' },
      { $set: input, $setOnInsert: { key: 'global' } },
      { new: true, upsert: true, runValidators: true },
    ).lean();

    await recordAuditLog({
      actorId: req.user!.id,
      actorRole: req.user!.role,
      action: 'SETTINGS_UPDATED',
      entityType: 'SiteSetting',
      entityId: 'global',
      metadata: { updatedFields: Object.keys(input) },
    });

    sendSuccess(res, updated);
  }),
);

adminRouter.get(
  '/audit-logs',
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query);
    const [items, total] = await Promise.all([
      AuditLogModel.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      AuditLogModel.countDocuments(),
    ]);
    sendSuccess(res, items, 200, buildPaginationMeta(page, limit, total));
  }),
);
