import { Router } from 'express';
import { z } from 'zod';
import { AppError } from '../../middleware/errorHandler.js';
import { asyncHandler } from '../../shared/asyncHandler.js';
import { sendSuccess } from '../../shared/response.js';
import { OrderModel } from '../orders/order.model.js';
import { verifyWebhookSignature } from './payment.service.js';

const webhookPayloadSchema = z.object({
  providerOrderId: z.string().min(1),
  providerPaymentId: z.string().min(1),
  status: z.enum(['paid', 'failed']),
});

export const paymentsRouter = Router();

paymentsRouter.post(
  '/webhook',
  asyncHandler(async (req, res) => {
    const signature = req.header('x-payment-signature') ?? '';
    const rawBody = req.rawBody ?? JSON.stringify(req.body ?? {});

    if (!verifyWebhookSignature(rawBody, signature)) {
      throw new AppError(401, 'INVALID_SIGNATURE', 'Webhook signature verification failed.');
    }

    const payload = webhookPayloadSchema.parse(req.body);
    const order = await OrderModel.findOne({ providerOrderId: payload.providerOrderId });
    if (!order) {
      throw new AppError(404, 'ORDER_NOT_FOUND', 'Order not found for payment webhook.');
    }

    // Idempotency: if already marked paid, acknowledge without re-applying state changes.
    if (order.paymentStatus === 'paid') {
      sendSuccess(res, { orderId: String(order._id), idempotent: true, paymentStatus: 'paid' });
      return;
    }

    order.providerPaymentId = payload.providerPaymentId;
    order.paymentStatus = payload.status;
    if (payload.status === 'paid' && order.orderStatus === 'placed') {
      order.orderStatus = 'confirmed';
    }
    await order.save();

    sendSuccess(res, {
      orderId: String(order._id),
      idempotent: false,
      paymentStatus: order.paymentStatus,
      orderStatus: order.orderStatus,
    });
  }),
);
