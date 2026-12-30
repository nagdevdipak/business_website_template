import { Router } from 'express';
import { z } from 'zod';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { AppError } from '../../middleware/errorHandler.js';
import { asyncHandler } from '../../shared/asyncHandler.js';
import { publishStatusZodSchema, safeHttpUrlZodSchema, slugZodSchema } from '../../shared/cmsSchemas.js';
import { buildPaginationMeta, parsePagination } from '../../shared/pagination.js';
import { sendSuccess } from '../../shared/response.js';
import { TOUR_ENQUIRY_STATUSES, TourEnquiryModel, TourPackageModel } from './tour.model.js';

const createTourSchema = z.object({
  title: z.string().trim().min(2).max(200),
  slug: slugZodSchema,
  destination: z.string().trim().min(2).max(160),
  duration: z.string().trim().min(2).max(80),
  itinerary: z.string().min(5),
  inclusions: z.array(z.string().trim().min(1)).default([]),
  exclusions: z.array(z.string().trim().min(1)).default([]),
  priceLabel: z.string().trim().min(1).max(100),
  images: z.array(safeHttpUrlZodSchema).default([]),
  status: publishStatusZodSchema,
});

const updateTourSchema = createTourSchema.partial();

const createTourEnquirySchema = z.object({
  packageId: z.string().trim().optional(),
  packageTitle: z.string().trim().max(200).optional(),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().email(),
  phone: z.string().trim().min(7).max(30),
  travellers: z.coerce.number().int().min(1).max(100).default(1),
  message: z.string().trim().min(10).max(2000),
});

const updateEnquiryStatusSchema = z.object({
  status: z.enum(TOUR_ENQUIRY_STATUSES),
});

export const toursRouter = Router();

toursRouter.post(
  '/enquiries',
  asyncHandler(async (req, res) => {
    const input = createTourEnquirySchema.parse(req.body);
    const created = await TourEnquiryModel.create({ ...input, status: 'new' });
    sendSuccess(res, created, 201);
  }),
);

toursRouter.get(
  '/enquiries',
  requireAuth,
  requireRole('admin'),
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query);
    const filter: Record<string, unknown> = {};
    if (
      typeof req.query.status === 'string' &&
      (TOUR_ENQUIRY_STATUSES as readonly string[]).includes(req.query.status)
    ) {
      filter.status = req.query.status;
    }
    const [items, total] = await Promise.all([
      TourEnquiryModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      TourEnquiryModel.countDocuments(filter),
    ]);
    sendSuccess(res, items, 200, buildPaginationMeta(page, limit, total));
  }),
);

toursRouter.patch(
  '/enquiries/:id',
  requireAuth,
  requireRole('admin'),
  asyncHandler(async (req, res) => {
    const { status } = updateEnquiryStatusSchema.parse(req.body);
    const updated = await TourEnquiryModel.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true },
    ).lean();
    if (!updated) {
      throw new AppError(404, 'ENQUIRY_NOT_FOUND', 'Tour enquiry not found.');
    }
    sendSuccess(res, updated);
  }),
);

toursRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query);
    const filter: Record<string, unknown> = { status: 'published' };
    if (typeof req.query.destination === 'string' && req.query.destination.trim()) {
      filter.destination = req.query.destination.trim();
    }
    const [items, total] = await Promise.all([
      TourPackageModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      TourPackageModel.countDocuments(filter),
    ]);
    sendSuccess(res, items, 200, buildPaginationMeta(page, limit, total));
  }),
);

toursRouter.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const item = await TourPackageModel.findOne({ slug: req.params.slug, status: 'published' }).lean();
    if (!item) {
      throw new AppError(404, 'TOUR_NOT_FOUND', 'Tour package not found.');
    }
    sendSuccess(res, item);
  }),
);

toursRouter.post(
  '/',
  requireAuth,
  requireRole('admin'),
  asyncHandler(async (req, res) => {
    const input = createTourSchema.parse(req.body);
    const created = await TourPackageModel.create(input);
    sendSuccess(res, created, 201);
  }),
);

toursRouter.patch(
  '/:id',
  requireAuth,
  requireRole('admin'),
  asyncHandler(async (req, res) => {
    const input = updateTourSchema.parse(req.body);
    const updated = await TourPackageModel.findByIdAndUpdate(req.params.id, input, {
      new: true,
      runValidators: true,
    }).lean();
    if (!updated) {
      throw new AppError(404, 'TOUR_NOT_FOUND', 'Tour package not found.');
    }
    sendSuccess(res, updated);
  }),
);

toursRouter.delete(
  '/:id',
  requireAuth,
  requireRole('admin'),
  asyncHandler(async (req, res) => {
    const deleted = await TourPackageModel.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      throw new AppError(404, 'TOUR_NOT_FOUND', 'Tour package not found.');
    }
    sendSuccess(res, { deleted: true, id: req.params.id });
  }),
);
