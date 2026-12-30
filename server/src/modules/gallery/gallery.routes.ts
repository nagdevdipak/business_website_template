import { Router } from 'express';
import { z } from 'zod';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { AppError } from '../../middleware/errorHandler.js';
import { asyncHandler } from '../../shared/asyncHandler.js';
import { publishStatusZodSchema, safeHttpUrlZodSchema } from '../../shared/cmsSchemas.js';
import { buildPaginationMeta, parsePagination } from '../../shared/pagination.js';
import { sendSuccess } from '../../shared/response.js';
import { GALLERY_CATEGORIES, GalleryItemModel } from './gallery.model.js';

const createGallerySchema = z.object({
  category: z.enum(GALLERY_CATEGORIES),
  title: z.string().trim().min(2).max(200),
  mediaUrl: safeHttpUrlZodSchema,
  mediaType: z.enum(['image', 'video']).default('image'),
  caption: z.string().trim().min(1).max(400),
  altText: z.string().trim().min(2).max(250),
  eventDate: z.coerce.date().optional(),
  consentConfirmed: z.boolean().default(false),
  status: publishStatusZodSchema,
});

const updateGallerySchema = createGallerySchema.partial();

export const galleryRouter = Router();

galleryRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query);
    const filter: Record<string, unknown> = { status: 'published' };
    if (
      typeof req.query.category === 'string' &&
      (GALLERY_CATEGORIES as readonly string[]).includes(req.query.category)
    ) {
      filter.category = req.query.category;
    }

    const [items, total] = await Promise.all([
      GalleryItemModel.find(filter).sort({ eventDate: -1, createdAt: -1 }).skip(skip).limit(limit).lean(),
      GalleryItemModel.countDocuments(filter),
    ]);

    sendSuccess(res, items, 200, buildPaginationMeta(page, limit, total));
  }),
);

galleryRouter.post(
  '/',
  requireAuth,
  requireRole('editor', 'admin'),
  asyncHandler(async (req, res) => {
    const input = createGallerySchema.parse(req.body);
    const created = await GalleryItemModel.create(input);
    sendSuccess(res, created, 201);
  }),
);

galleryRouter.patch(
  '/:id',
  requireAuth,
  requireRole('editor', 'admin'),
  asyncHandler(async (req, res) => {
    const input = updateGallerySchema.parse(req.body);
    const updated = await GalleryItemModel.findByIdAndUpdate(req.params.id, input, {
      new: true,
      runValidators: true,
    }).lean();
    if (!updated) {
      throw new AppError(404, 'GALLERY_ITEM_NOT_FOUND', 'Gallery item not found.');
    }
    sendSuccess(res, updated);
  }),
);

galleryRouter.delete(
  '/:id',
  requireAuth,
  requireRole('editor', 'admin'),
  asyncHandler(async (req, res) => {
    const deleted = await GalleryItemModel.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      throw new AppError(404, 'GALLERY_ITEM_NOT_FOUND', 'Gallery item not found.');
    }
    sendSuccess(res, { deleted: true, id: req.params.id });
  }),
);
