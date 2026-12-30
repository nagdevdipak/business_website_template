import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createApp } from '../app.js';
import { SESSION_COOKIE_NAME } from '../middleware/auth.js';
import { createSessionToken } from '../modules/auth/token.js';
import { BookModel } from '../modules/books/book.model.js';
import { CoachingEnquiryModel } from '../modules/coaching/coaching.model.js';
import { ContactEnquiryModel } from '../modules/contact/contact.model.js';
import { OrderModel } from '../modules/orders/order.model.js';
import { signWebhookPayload } from '../modules/payments/payment.service.js';
import { TourEnquiryModel } from '../modules/tours/tour.model.js';

const TEST_SECRET = 'dev-only-session-secret-change-me';

function cookieFor(role: 'customer' | 'editor' | 'hr' | 'admin') {
  const token = createSessionToken(`user-${role}`, role, TEST_SECRET, 300);
  return `${SESSION_COOKIE_NAME}=${token}`;
}

describe('Phase 6 Business Workflows API', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('POST /api/v1/orders computes authoritative totals from DB books and rejects insufficient stock', async () => {
    const app = createApp();
    const bookId = '507f1f77bcf86cd799439031';

    vi.spyOn(BookModel, 'find').mockReturnValue({
      lean: vi.fn().mockResolvedValue([
        { _id: bookId, title: 'Sample Book', price: 450, stock: 5, status: 'published' },
      ]),
    } as never);

    vi.spyOn(OrderModel, 'create').mockImplementation(async (doc) => {
      return { _id: 'ord-1', ...(doc as Record<string, unknown>) } as never;
    });

    const ok = await request(app)
      .post('/api/v1/orders')
      .send({
        customer: { name: 'Buyer', email: 'buyer@example.com', phone: '9876543210' },
        shippingAddress: {
          line1: '123 Main St',
          city: 'Pune',
          state: 'Maharashtra',
          postalCode: '411001',
        },
        items: [{ bookId, quantity: 2 }],
      });

    expect(ok.status).toBe(201);
    expect(ok.body.data.order.subtotal).toBe(900);
    expect(ok.body.data.order.paymentStatus).toBe('pending');
    expect(ok.body.data.payment.mode).toBe('sandbox');

    const overStock = await request(app)
      .post('/api/v1/orders')
      .send({
        customer: { name: 'Buyer', email: 'buyer@example.com', phone: '9876543210' },
        shippingAddress: {
          line1: '123 Main St',
          city: 'Pune',
          state: 'Maharashtra',
          postalCode: '411001',
        },
        items: [{ bookId, quantity: 9 }],
      });
    expect(overStock.status).toBe(409);
    expect(overStock.body.error.code).toBe('INSUFFICIENT_STOCK');

    const duplicateItemOverStock = await request(app)
      .post('/api/v1/orders')
      .send({
        customer: { name: 'Buyer', email: 'buyer@example.com', phone: '9876543210' },
        shippingAddress: {
          line1: '123 Main St',
          city: 'Pune',
          state: 'Maharashtra',
          postalCode: '411001',
        },
        items: [
          { bookId, quantity: 3 },
          { bookId, quantity: 3 },
        ],
      });
    expect(duplicateItemOverStock.status).toBe(409);
    expect(duplicateItemOverStock.body.error.code).toBe('INSUFFICIENT_STOCK');

    const authedOrder = await request(app)
      .post('/api/v1/orders')
      .set('Cookie', cookieFor('customer'))
      .send({
        customer: { name: 'Buyer', email: 'buyer@example.com', phone: '9876543210' },
        shippingAddress: {
          line1: '123 Main St',
          city: 'Pune',
          state: 'Maharashtra',
          postalCode: '411001',
        },
        items: [{ bookId, quantity: 1 }],
      });
    expect(authedOrder.status).toBe(201);
    expect(authedOrder.body.data.order.userId).toBe('user-customer');
  });

  it('POST /api/v1/payments/webhook verifies signature and is idempotent', async () => {
    const app = createApp();
    const payload = {
      providerOrderId: 'mock_ORD-123_abc',
      providerPaymentId: 'pay_999',
      status: 'paid' as const,
    };
    const raw = JSON.stringify(payload);
    const validSig = signWebhookPayload(raw, TEST_SECRET);

    const badSig = await request(app)
      .post('/api/v1/payments/webhook')
      .set('x-payment-signature', 'deadbeef')
      .send(payload);
    expect(badSig.status).toBe(401);

    const orderDoc = {
      _id: 'ord-1',
      providerOrderId: payload.providerOrderId,
      providerPaymentId: undefined as string | undefined,
      paymentStatus: 'pending',
      orderStatus: 'placed',
      save: vi.fn().mockResolvedValue(undefined),
    };

    vi.spyOn(OrderModel, 'findOne').mockResolvedValue(orderDoc as never);

    const first = await request(app)
      .post('/api/v1/payments/webhook')
      .set('x-payment-signature', validSig)
      .send(payload);
    expect(first.status).toBe(200);
    expect(first.body.data).toMatchObject({
      idempotent: false,
      paymentStatus: 'paid',
      orderStatus: 'confirmed',
    });

    const second = await request(app)
      .post('/api/v1/payments/webhook')
      .set('x-payment-signature', validSig)
      .send(payload);
    expect(second.status).toBe(200);
    expect(second.body.data).toMatchObject({
      idempotent: true,
      paymentStatus: 'paid',
    });

    const prettyRaw = JSON.stringify(payload, null, 2);
    const prettySig = signWebhookPayload(prettyRaw, TEST_SECRET);
    const prettyRes = await request(app)
      .post('/api/v1/payments/webhook')
      .set('Content-Type', 'application/json')
      .set('x-payment-signature', prettySig)
      .send(prettyRaw);
    expect(prettyRes.status).toBe(200);
    expect(prettyRes.body.data).toMatchObject({ idempotent: true, paymentStatus: 'paid' });
  });

  it('supports public enquiries and protects admin listing endpoints', async () => {
    const app = createApp();

    vi.spyOn(CoachingEnquiryModel, 'create').mockResolvedValue({ _id: 'c-1', status: 'new' } as never);
    const coachingRes = await request(app).post('/api/v1/coaching/enquiries').send({
      name: 'Visitor',
      email: 'visitor@example.com',
      phone: '9876543210',
      service: 'Executive Coaching',
      message: 'I would like to enquire about coaching sessions.',
    });
    expect(coachingRes.status).toBe(201);

    const coachingDeny = await request(app)
      .get('/api/v1/coaching/enquiries')
      .set('Cookie', cookieFor('editor'));
    expect(coachingDeny.status).toBe(403);

    vi.spyOn(TourEnquiryModel, 'create').mockResolvedValue({ _id: 't-1', status: 'new' } as never);
    const tourRes = await request(app).post('/api/v1/tours/enquiries').send({
      name: 'Traveller',
      email: 'traveller@example.com',
      phone: '9876543210',
      travellers: 2,
      message: 'Interested in upcoming international tour details.',
    });
    expect(tourRes.status).toBe(201);

    vi.spyOn(ContactEnquiryModel, 'create').mockResolvedValue({ _id: 'ct-1', status: 'new' } as never);
    const contactRes = await request(app).post('/api/v1/contact').send({
      name: 'Sender',
      email: 'sender@example.com',
      subject: 'General inquiry',
      message: 'Hello, reaching out via the contact endpoint.',
    });
    expect(contactRes.status).toBe(201);
  });
});
