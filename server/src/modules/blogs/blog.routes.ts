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
import { BlogPostModel } from './blog.model.js';

const createBlogSchema = z.object({
  title: z.string().trim().min(2).max(200),
  slug: slugZodSchema,
  excerpt: z.string().trim().min(5).max(600),
  content: z.string().min(1),
  author: z.string().trim().min(2).max(120),
  category: z.string().trim().min(2).max(80),
  tags: z.array(z.string().trim().min(1).max(40)).max(20).default([]),
  coverImage: safeHttpUrlZodSchema.optional(),
  seo: seoZodSchema,
  status: publishStatusZodSchema,
});

const updateBlogSchema = createBlogSchema.partial();

export const blogsRouter = Router();

blogsRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query);
    const filter: Record<string, unknown> = { status: 'published' };
    if (typeof req.query.category === 'string' && req.query.category.trim()) {
      filter.category = req.query.category.trim();
    }

    const [items, total] = await Promise.all([
      BlogPostModel.find(filter).sort({ publishedAt: -1, createdAt: -1 }).skip(skip).limit(limit).lean(),
      BlogPostModel.countDocuments(filter),
    ]);

    sendSuccess(res, items, 200, buildPaginationMeta(page, limit, total));
  }),
);

blogsRouter.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const item = await BlogPostModel.findOne({ slug: req.params.slug, status: 'published' }).lean();
    if (!item) {
      throw new AppError(404, 'BLOG_NOT_FOUND', 'Blog post not found.');
    }
    sendSuccess(res, item);
  }),
);

blogsRouter.post(
  '/',
  requireAuth,
  requireRole('editor', 'admin'),
  asyncHandler(async (req, res) => {
    const input = createBlogSchema.parse(req.body);
    const created = await BlogPostModel.create({
      ...input,
      publishedAt: input.status === 'published' ? new Date() : undefined,
    });
    sendSuccess(res, created, 201);
  }),
);

blogsRouter.patch(
  '/:id',
  requireAuth,
  requireRole('editor', 'admin'),
  asyncHandler(async (req, res) => {
    const input = updateBlogSchema.parse(req.body);
    const updates: Record<string, unknown> = { ...input };
    if (input.status === 'published') {
      updates.publishedAt = new Date();
    }

    const updated = await BlogPostModel.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    }).lean();
    if (!updated) {
      throw new AppError(404, 'BLOG_NOT_FOUND', 'Blog post not found.');
    }
    sendSuccess(res, updated);
  }),
);

blogsRouter.delete(
  '/:id',
  requireAuth,
  requireRole('editor', 'admin'),
  asyncHandler(async (req, res) => {
    const deleted = await BlogPostModel.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      throw new AppError(404, 'BLOG_NOT_FOUND', 'Blog post not found.');
    }
    sendSuccess(res, { deleted: true, id: req.params.id });
  }),
);
