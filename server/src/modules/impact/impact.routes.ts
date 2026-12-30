import { Router } from 'express';
import { z } from 'zod';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { AppError } from '../../middleware/errorHandler.js';
import { asyncHandler } from '../../shared/asyncHandler.js';
import { publishStatusZodSchema, safeHttpUrlZodSchema } from '../../shared/cmsSchemas.js';
import { buildPaginationMeta, parsePagination } from '../../shared/pagination.js';
import { sendSuccess } from '../../shared/response.js';
import { IMPACT_CATEGORIES, ImpactItemModel } from './impact.model.js';

const createImpactSchema = z.object({
  category: z.enum(IMPACT_CATEGORIES),
  title: z.string().trim().min(2).max(200),
  description: z.string().trim().min(5).max(3000),
  metrics: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(120),
        value: z.string().trim().min(1).max(80),
        verified: z.boolean().default(false),
      }),
    )
    .max(20)
    .default([]),
  mediaUrl: safeHttpUrlZodSchema.optional(),
  status: publishStatusZodSchema,
});

const updateImpactSchema = createImpactSchema.partial();

export const impactRouter = Router();

impactRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query);
    const filter: Record<string, unknown> = { status: 'published' };
    if (
      typeof req.query.category === 'string' &&
      (IMPACT_CATEGORIES as readonly string[]).includes(req.query.category)
    ) {
      filter.category = req.query.category;
    }

    const [items, total] = await Promise.all([
      ImpactItemModel.find(filter).sort({ updatedAt: -1 }).skip(skip).limit(limit).lean(),
      ImpactItemModel.countDocuments(filter),
    ]);

    sendSuccess(res, items, 200, buildPaginationMeta(page, limit, total));
  }),
);

impactRouter.post(
  '/',
  requireAuth,
  requireRole('editor', 'admin'),
  asyncHandler(async (req, res) => {
    const input = createImpactSchema.parse(req.body);
    const created = await ImpactItemModel.create(input);
    sendSuccess(res, created, 201);
  }),
);

impactRouter.patch(
  '/:id',
  requireAuth,
  requireRole('editor', 'admin'),
  asyncHandler(async (req, res) => {
    const input = updateImpactSchema.parse(req.body);
    const updated = await ImpactItemModel.findByIdAndUpdate(req.params.id, input, {
      new: true,
      runValidators: true,
    }).lean();
    if (!updated) {
      throw new AppError(404, 'IMPACT_NOT_FOUND', 'Impact record not found.');
    }
    sendSuccess(res, updated);
  }),
);

impactRouter.delete(
  '/:id',
  requireAuth,
  requireRole('editor', 'admin'),
  asyncHandler(async (req, res) => {
    const deleted = await ImpactItemModel.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      throw new AppError(404, 'IMPACT_NOT_FOUND', 'Impact record not found.');
    }
    sendSuccess(res, { deleted: true, id: req.params.id });
  }),
);
