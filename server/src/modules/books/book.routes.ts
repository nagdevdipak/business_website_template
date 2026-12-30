import { Router } from 'express';
import { z } from 'zod';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { AppError } from '../../middleware/errorHandler.js';
import { asyncHandler } from '../../shared/asyncHandler.js';
import { publishStatusZodSchema, safeHttpUrlZodSchema, slugZodSchema } from '../../shared/cmsSchemas.js';
import { buildPaginationMeta, parsePagination } from '../../shared/pagination.js';
import { sendSuccess } from '../../shared/response.js';
import { BookModel } from './book.model.js';

const createBookSchema = z.object({
  title: z.string().trim().min(2).max(200),
  slug: slugZodSchema,
  author: z.string().trim().min(2).max(160).default('Dr. D. D. Dhongade Patil'),
  description: z.string().trim().min(5).max(4000),
  coverImage: safeHttpUrlZodSchema.optional(),
  category: z.string().trim().min(2).max(80),
  price: z.coerce.number().min(0),
  currency: z.string().trim().length(3).toUpperCase().default('INR'),
  stock: z.coerce.number().int().min(0).default(0),
  status: publishStatusZodSchema,
});

const updateBookSchema = createBookSchema.partial();

export const booksRouter = Router();

booksRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query);
    const filter: Record<string, unknown> = { status: 'published' };
    if (typeof req.query.category === 'string' && req.query.category.trim()) {
      filter.category = req.query.category.trim();
    }
    if (typeof req.query.q === 'string' && req.query.q.trim()) {
      const escaped = req.query.q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.title = { $regex: escaped, $options: 'i' };
    }

    const sortMap: Record<string, Record<string, 1 | -1>> = {
      price_asc: { price: 1 },
      price_desc: { price: -1 },
      newest: { createdAt: -1 },
    };
    const sortKey = typeof req.query.sort === 'string' ? req.query.sort : 'newest';
    const sort = sortMap[sortKey] ?? sortMap.newest;

    const [items, total] = await Promise.all([
      BookModel.find(filter).sort(sort).skip(skip).limit(limit).lean(),
      BookModel.countDocuments(filter),
    ]);

    sendSuccess(res, items, 200, buildPaginationMeta(page, limit, total));
  }),
);

booksRouter.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const book = await BookModel.findOne({ slug: req.params.slug, status: 'published' }).lean();
    if (!book) {
      throw new AppError(404, 'BOOK_NOT_FOUND', 'Book not found.');
    }
    sendSuccess(res, book);
  }),
);

booksRouter.post(
  '/',
  requireAuth,
  requireRole('admin'),
  asyncHandler(async (req, res) => {
    const input = createBookSchema.parse(req.body);
    const created = await BookModel.create(input);
    sendSuccess(res, created, 201);
  }),
);

booksRouter.patch(
  '/:id',
  requireAuth,
  requireRole('admin'),
  asyncHandler(async (req, res) => {
    const input = updateBookSchema.parse(req.body);
    const updated = await BookModel.findByIdAndUpdate(req.params.id, input, {
      new: true,
      runValidators: true,
    }).lean();
    if (!updated) {
      throw new AppError(404, 'BOOK_NOT_FOUND', 'Book not found.');
    }
    sendSuccess(res, updated);
  }),
);

booksRouter.delete(
  '/:id',
  requireAuth,
  requireRole('admin'),
  asyncHandler(async (req, res) => {
    const deleted = await BookModel.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      throw new AppError(404, 'BOOK_NOT_FOUND', 'Book not found.');
    }
    sendSuccess(res, { deleted: true, id: req.params.id });
  }),
);
