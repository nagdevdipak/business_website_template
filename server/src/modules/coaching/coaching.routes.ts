import { Router } from 'express';
import { z } from 'zod';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { AppError } from '../../middleware/errorHandler.js';
import { asyncHandler } from '../../shared/asyncHandler.js';
import { buildPaginationMeta, parsePagination } from '../../shared/pagination.js';
import { sendSuccess } from '../../shared/response.js';
import { CoachingEnquiryModel, ENQUIRY_STATUSES } from './coaching.model.js';

const createEnquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().email(),
  phone: z.string().trim().min(7).max(30),
  service: z.string().trim().min(2).max(160),
  preferredSlot: z.string().trim().max(160).optional(),
  message: z.string().trim().min(10).max(2000),
});

const updateStatusSchema = z.object({
  status: z.enum(ENQUIRY_STATUSES),
});

export const coachingRouter = Router();

coachingRouter.post(
  '/enquiries',
  asyncHandler(async (req, res) => {
    const input = createEnquirySchema.parse(req.body);
    const created = await CoachingEnquiryModel.create({ ...input, status: 'new' });
    sendSuccess(res, created, 201);
  }),
);

coachingRouter.get(
  '/enquiries',
  requireAuth,
  requireRole('admin'),
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query);
    const filter: Record<string, unknown> = {};
    if (
      typeof req.query.status === 'string' &&
      (ENQUIRY_STATUSES as readonly string[]).includes(req.query.status)
    ) {
      filter.status = req.query.status;
    }
    const [items, total] = await Promise.all([
      CoachingEnquiryModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      CoachingEnquiryModel.countDocuments(filter),
    ]);
    sendSuccess(res, items, 200, buildPaginationMeta(page, limit, total));
  }),
);

coachingRouter.patch(
  '/enquiries/:id',
  requireAuth,
  requireRole('admin'),
  asyncHandler(async (req, res) => {
    const { status } = updateStatusSchema.parse(req.body);
    const updated = await CoachingEnquiryModel.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true },
    ).lean();
    if (!updated) {
      throw new AppError(404, 'ENQUIRY_NOT_FOUND', 'Coaching enquiry not found.');
    }
    sendSuccess(res, updated);
  }),
);
