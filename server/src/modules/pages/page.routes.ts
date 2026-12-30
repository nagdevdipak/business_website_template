import { Router } from 'express';
import { z } from 'zod';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { AppError } from '../../middleware/errorHandler.js';
import { asyncHandler } from '../../shared/asyncHandler.js';
import {
  publishStatusZodSchema,
  seoZodSchema,
  slugZodSchema,
} from '../../shared/cmsSchemas.js';
import { buildPaginationMeta, parsePagination } from '../../shared/pagination.js';
import { sendSuccess } from '../../shared/response.js';
import { PageModel } from './page.model.js';

const createPageSchema = z.object({
  title: z.string().trim().min(2).max(200),
  slug: slugZodSchema,
  section: z.string().trim().min(2).max(100),
  summary: z.string().trim().max(500).optional(),
  content: z.string().min(1),
  seo: seoZodSchema,
  status: publishStatusZodSchema,
});

const updatePageSchema = createPageSchema.partial();

export const pagesRouter = Router();

pagesRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query);
    const filter: Record<string, unknown> = { status: 'published' };
    if (typeof req.query.section === 'string' && req.query.section.trim()) {
      filter.section = req.query.section.trim();
    }

    const [items, total] = await Promise.all([
      PageModel.find(filter).sort({ updatedAt: -1 }).skip(skip).limit(limit).lean(),
      PageModel.countDocuments(filter),
    ]);

    sendSuccess(res, items, 200, buildPaginationMeta(page, limit, total));
  }),
);

pagesRouter.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const item = await PageModel.findOne({ slug: req.params.slug, status: 'published' }).lean();
    if (!item) {
      throw new AppError(404, 'PAGE_NOT_FOUND', 'Page not found.');
    }
    sendSuccess(res, item);
  }),
);

pagesRouter.post(
  '/',
  requireAuth,
  requireRole('editor', 'admin'),
  asyncHandler(async (req, res) => {
    const input = createPageSchema.parse(req.body);
    const created = await PageModel.create({
      ...input,
      publishedAt: input.status === 'published' ? new Date() : undefined,
    });
    sendSuccess(res, created, 201);
  }),
);

pagesRouter.patch(
  '/:id',
  requireAuth,
  requireRole('editor', 'admin'),
  asyncHandler(async (req, res) => {
    const input = updatePageSchema.parse(req.body);
    const updates: Record<string, unknown> = { ...input };
    if (input.status === 'published') {
      updates.publishedAt = new Date();
    }

    const updated = await PageModel.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    }).lean();
    if (!updated) {
      throw new AppError(404, 'PAGE_NOT_FOUND', 'Page not found.');
    }
    sendSuccess(res, updated);
  }),
);

pagesRouter.delete(
  '/:id',
  requireAuth,
  requireRole('editor', 'admin'),
  asyncHandler(async (req, res) => {
    const deleted = await PageModel.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      throw new AppError(404, 'PAGE_NOT_FOUND', 'Page not found.');
    }
    sendSuccess(res, { deleted: true, id: req.params.id });
  }),
);
