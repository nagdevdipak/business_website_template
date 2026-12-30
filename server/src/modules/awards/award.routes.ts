import { Router } from 'express';
import { z } from 'zod';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { AppError } from '../../middleware/errorHandler.js';
import { asyncHandler } from '../../shared/asyncHandler.js';
import { publishStatusZodSchema, safeHttpUrlZodSchema } from '../../shared/cmsSchemas.js';
import { buildPaginationMeta, parsePagination } from '../../shared/pagination.js';
import { sendSuccess } from '../../shared/response.js';
import { AwardModel } from './award.model.js';

const createAwardSchema = z.object({
  title: z.string().trim().min(2).max(200),
  issuer: z.string().trim().min(2).max(200),
  date: z.coerce.date(),
  description: z.string().trim().min(5).max(2000),
  mediaUrl: safeHttpUrlZodSchema.optional(),
  status: publishStatusZodSchema,
});

const updateAwardSchema = createAwardSchema.partial();

export const awardsRouter = Router();

awardsRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query);
    const filter = { status: 'published' as const };
    const [items, total] = await Promise.all([
      AwardModel.find(filter).sort({ date: -1 }).skip(skip).limit(limit).lean(),
      AwardModel.countDocuments(filter),
    ]);
    sendSuccess(res, items, 200, buildPaginationMeta(page, limit, total));
  }),
);

awardsRouter.post(
  '/',
  requireAuth,
  requireRole('editor', 'admin'),
  asyncHandler(async (req, res) => {
    const input = createAwardSchema.parse(req.body);
    const created = await AwardModel.create(input);
    sendSuccess(res, created, 201);
  }),
);

awardsRouter.patch(
  '/:id',
  requireAuth,
  requireRole('editor', 'admin'),
  asyncHandler(async (req, res) => {
    const input = updateAwardSchema.parse(req.body);
    const updated = await AwardModel.findByIdAndUpdate(req.params.id, input, {
      new: true,
      runValidators: true,
    }).lean();
    if (!updated) {
      throw new AppError(404, 'AWARD_NOT_FOUND', 'Award record not found.');
    }
    sendSuccess(res, updated);
  }),
);

awardsRouter.delete(
  '/:id',
  requireAuth,
  requireRole('editor', 'admin'),
  asyncHandler(async (req, res) => {
    const deleted = await AwardModel.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      throw new AppError(404, 'AWARD_NOT_FOUND', 'Award record not found.');
    }
    sendSuccess(res, { deleted: true, id: req.params.id });
  }),
);
