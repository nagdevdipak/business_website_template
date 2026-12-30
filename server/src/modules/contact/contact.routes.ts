import { Router } from 'express';
import { z } from 'zod';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { AppError } from '../../middleware/errorHandler.js';
import { asyncHandler } from '../../shared/asyncHandler.js';
import { buildPaginationMeta, parsePagination } from '../../shared/pagination.js';
import { sendSuccess } from '../../shared/response.js';
import { CONTACT_STATUSES, ContactEnquiryModel } from './contact.model.js';

const createContactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().email(),
  phone: z.string().trim().max(30).optional(),
  subject: z.string().trim().min(2).max(200),
  message: z.string().trim().min(10).max(4000),
});

const updateStatusSchema = z.object({
  status: z.enum(CONTACT_STATUSES),
});

export const contactRouter = Router();

contactRouter.post(
  '/',
  asyncHandler(async (req, res) => {
    const input = createContactSchema.parse(req.body);
    const created = await ContactEnquiryModel.create({ ...input, status: 'new' });
    sendSuccess(res, { id: String(created._id), status: created.status }, 201);
  }),
);

contactRouter.get(
  '/',
  requireAuth,
  requireRole('admin'),
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query);
    const filter: Record<string, unknown> = {};
    if (
      typeof req.query.status === 'string' &&
      (CONTACT_STATUSES as readonly string[]).includes(req.query.status)
    ) {
      filter.status = req.query.status;
    }
    const [items, total] = await Promise.all([
      ContactEnquiryModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      ContactEnquiryModel.countDocuments(filter),
    ]);
    sendSuccess(res, items, 200, buildPaginationMeta(page, limit, total));
  }),
);

contactRouter.patch(
  '/:id',
  requireAuth,
  requireRole('admin'),
  asyncHandler(async (req, res) => {
    const { status } = updateStatusSchema.parse(req.body);
    const updated = await ContactEnquiryModel.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true },
    ).lean();
    if (!updated) {
      throw new AppError(404, 'CONTACT_NOT_FOUND', 'Contact enquiry not found.');
    }
    sendSuccess(res, updated);
  }),
);
