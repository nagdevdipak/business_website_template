import { Router } from 'express';
import { z } from 'zod';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { AppError } from '../../middleware/errorHandler.js';
import { asyncHandler } from '../../shared/asyncHandler.js';
import {
  publishStatusZodSchema,
  safeHttpUrlZodSchema,
  seoZodSchema,
  slugZodSchema,
} from '../../shared/cmsSchemas.js';
import { buildPaginationMeta, parsePagination } from '../../shared/pagination.js';
import { sendSuccess } from '../../shared/response.js';
import { NewsPostModel } from './news.model.js';

const createNewsSchema = z.object({
  title: z.string().trim().min(2).max(200),
  slug: slugZodSchema,
  summary: z.string().trim().min(5).max(600),
  content: z.string().min(1),
  category: z.string().trim().min(2).max(80),
  coverImage: safeHttpUrlZodSchema.optional(),
  featured: z.boolean().default(false),
  seo: seoZodSchema,
  status: publishStatusZodSchema,
});

const updateNewsSchema = createNewsSchema.partial();

export const newsRouter = Router();

newsRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query);
    const filter: Record<string, unknown> = { status: 'published' };
    if (typeof req.query.category === 'string' && req.query.category.trim()) {
      filter.category = req.query.category.trim();
    }
    if (req.query.featured === 'true') {
      filter.featured = true;
    }

    const [items, total] = await Promise.all([
      NewsPostModel.find(filter).sort({ featured: -1, publishedAt: -1, createdAt: -1 }).skip(skip).limit(limit).lean(),
      NewsPostModel.countDocuments(filter),
    ]);

    sendSuccess(res, items, 200, buildPaginationMeta(page, limit, total));
  }),
);

newsRouter.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const item = await NewsPostModel.findOne({ slug: req.params.slug, status: 'published' }).lean();
    if (!item) {
      throw new AppError(404, 'NEWS_NOT_FOUND', 'News article not found.');
    }
    sendSuccess(res, item);
  }),
);

newsRouter.post(
  '/',
  requireAuth,
  requireRole('editor', 'admin'),
  asyncHandler(async (req, res) => {
    const input = createNewsSchema.parse(req.body);
    const created = await NewsPostModel.create({
      ...input,
      publishedAt: input.status === 'published' ? new Date() : undefined,
    });
    sendSuccess(res, created, 201);
  }),
);

newsRouter.patch(
  '/:id',
  requireAuth,
  requireRole('editor', 'admin'),
  asyncHandler(async (req, res) => {
    const input = updateNewsSchema.parse(req.body);
    const updates: Record<string, unknown> = { ...input };
    if (input.status === 'published') {
      updates.publishedAt = new Date();
    }

    const updated = await NewsPostModel.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    }).lean();
    if (!updated) {
      throw new AppError(404, 'NEWS_NOT_FOUND', 'News article not found.');
    }
    sendSuccess(res, updated);
  }),
);

newsRouter.delete(
  '/:id',
  requireAuth,
  requireRole('editor', 'admin'),
  asyncHandler(async (req, res) => {
    const deleted = await NewsPostModel.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      throw new AppError(404, 'NEWS_NOT_FOUND', 'News article not found.');
    }
    sendSuccess(res, { deleted: true, id: req.params.id });
  }),
);
