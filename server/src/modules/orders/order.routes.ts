import { randomBytes } from 'node:crypto';
import { Router } from 'express';
import { z } from 'zod';
import { optionalAuth, requireAuth, requireRole } from '../../middleware/auth.js';
import { AppError } from '../../middleware/errorHandler.js';
import { asyncHandler } from '../../shared/asyncHandler.js';
import { buildPaginationMeta, parsePagination } from '../../shared/pagination.js';
import { sendSuccess } from '../../shared/response.js';
import { BookModel } from '../books/book.model.js';
import { createProviderOrder } from '../payments/payment.service.js';
import { ORDER_STATUSES, OrderModel, PAYMENT_STATUSES } from './order.model.js';

const createOrderSchema = z.object({
  customer: z.object({
    name: z.string().trim().min(2).max(120),
    email: z.string().trim().toLowerCase().email(),
    phone: z.string().trim().min(7).max(20),
  }),
  shippingAddress: z.object({
    line1: z.string().trim().min(3).max(200),
    line2: z.string().trim().max(200).optional(),
    city: z.string().trim().min(2).max(100),
    state: z.string().trim().min(2).max(100),
    postalCode: z.string().trim().min(3).max(20),
    country: z.string().trim().min(2).max(80).default('India'),
  }),
  items: z
    .array(
      z.object({
        bookId: z.string().trim().min(1),
        quantity: z.coerce.number().int().min(1).max(100),
      }),
    )
    .min(1)
    .max(25),
});

const updateOrderStatusSchema = z.object({
  orderStatus: z.enum(ORDER_STATUSES),
});

export const ordersRouter = Router();

ordersRouter.post(
  '/',
  optionalAuth,
  asyncHandler(async (req, res) => {
    const input = createOrderSchema.parse(req.body);

    const bookIds = [...new Set(input.items.map((i) => i.bookId))];
    const books = await BookModel.find({ _id: { $in: bookIds }, status: 'published' }).lean();
    const bookMap = new Map(books.map((b) => [String(b._id), b]));

    const requestedQtyByBook = new Map<string, number>();
    for (const item of input.items) {
      requestedQtyByBook.set(
        item.bookId,
        (requestedQtyByBook.get(item.bookId) ?? 0) + item.quantity,
      );
    }

    const snapshots = input.items.map((item) => {
      const book = bookMap.get(item.bookId);
      if (!book) {
        throw new AppError(404, 'BOOK_NOT_FOUND', `Book ${item.bookId} is not available.`);
      }
      const totalRequested = requestedQtyByBook.get(item.bookId) ?? item.quantity;
      if (book.stock < totalRequested) {
        throw new AppError(
          409,
          'INSUFFICIENT_STOCK',
          `Insufficient stock for "${book.title}". Available: ${book.stock}.`,
        );
      }
      const lineTotal = Number((book.price * item.quantity).toFixed(2));
      return {
        bookId: book._id,
        title: book.title,
        unitPrice: book.price,
        quantity: item.quantity,
        lineTotal,
      };
    });

    const subtotal = Number(snapshots.reduce((sum, i) => sum + i.lineTotal, 0).toFixed(2));
    const orderNumber = `ORD-${Date.now()}-${randomBytes(2).toString('hex').toUpperCase()}`;
    const paymentInit = createProviderOrder(orderNumber);

    const order = await OrderModel.create({
      orderNumber,
      userId: req.user?.id,
      customer: input.customer,
      shippingAddress: input.shippingAddress,
      items: snapshots,
      subtotal,
      currency: 'INR',
      paymentProvider: paymentInit.provider,
      providerOrderId: paymentInit.providerOrderId,
      paymentStatus: 'pending',
      orderStatus: 'placed',
    });

    sendSuccess(
      res,
      {
        order,
        payment: {
          provider: paymentInit.provider,
          providerOrderId: paymentInit.providerOrderId,
          mode: paymentInit.mode,
        },
      },
      201,
    );
  }),
);

ordersRouter.get(
  '/mine',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query);
    const filter = { userId: req.user!.id };
    const [items, total] = await Promise.all([
      OrderModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      OrderModel.countDocuments(filter),
    ]);
    sendSuccess(res, items, 200, buildPaginationMeta(page, limit, total));
  }),
);

ordersRouter.get(
  '/',
  requireAuth,
  requireRole('admin'),
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query);
    const filter: Record<string, unknown> = {};
    if (
      typeof req.query.paymentStatus === 'string' &&
      (PAYMENT_STATUSES as readonly string[]).includes(req.query.paymentStatus)
    ) {
      filter.paymentStatus = req.query.paymentStatus;
    }
    if (
      typeof req.query.orderStatus === 'string' &&
      (ORDER_STATUSES as readonly string[]).includes(req.query.orderStatus)
    ) {
      filter.orderStatus = req.query.orderStatus;
    }
    const [items, total] = await Promise.all([
      OrderModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      OrderModel.countDocuments(filter),
    ]);
    sendSuccess(res, items, 200, buildPaginationMeta(page, limit, total));
  }),
);

ordersRouter.patch(
  '/:id/status',
  requireAuth,
  requireRole('admin'),
  asyncHandler(async (req, res) => {
    const { orderStatus } = updateOrderStatusSchema.parse(req.body);
    const updated = await OrderModel.findByIdAndUpdate(
      req.params.id,
      { orderStatus },
      { new: true, runValidators: true },
    ).lean();
    if (!updated) {
      throw new AppError(404, 'ORDER_NOT_FOUND', 'Order not found.');
    }
    sendSuccess(res, updated);
  }),
);
