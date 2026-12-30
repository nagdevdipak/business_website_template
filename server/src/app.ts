import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { env } from './config/env.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import {
  csrfOriginCheck,
  noStore,
  requestId,
  sanitizeRequest,
} from './middleware/security.js';
import { adminRouter } from './modules/admin/admin.routes.js';
import { authRouter } from './modules/auth/auth.routes.js';
import { awardsRouter } from './modules/awards/award.routes.js';
import { blogsRouter } from './modules/blogs/blog.routes.js';
import { booksRouter } from './modules/books/book.routes.js';
import { careersRouter } from './modules/careers/careers.routes.js';
import { coachingRouter } from './modules/coaching/coaching.routes.js';
import { contactRouter } from './modules/contact/contact.routes.js';
import { eventsRouter } from './modules/events/event.routes.js';
import { galleryRouter } from './modules/gallery/gallery.routes.js';
import { healthRouter } from './modules/health/health.routes.js';
import { impactRouter } from './modules/impact/impact.routes.js';
import { newsRouter } from './modules/news/news.routes.js';
import { ordersRouter } from './modules/orders/order.routes.js';
import { pagesRouter } from './modules/pages/page.routes.js';
import { paymentsRouter } from './modules/payments/payment.routes.js';
import { toursRouter } from './modules/tours/tour.routes.js';

function createRateLimiter(windowMs: number, max: number, message: string) {
  return rateLimit({
    windowMs,
    max: env.NODE_ENV === 'test' ? 1000 : max,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      error: {
        code: 'TOO_MANY_REQUESTS',
        message,
      },
    },
  });
}

export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  if (env.TRUST_PROXY > 0) {
    app.set('trust proxy', env.TRUST_PROXY);
  }

  app.use(requestId);
  app.use(
    helmet({
      contentSecurityPolicy: {
        useDefaults: false,
        directives: {
          defaultSrc: ["'none'"],
          frameAncestors: ["'none'"],
          baseUri: ["'none'"],
          formAction: ["'none'"],
        },
      },
      crossOriginResourcePolicy: { policy: 'same-origin' },
      crossOriginOpenerPolicy: { policy: 'same-origin' },
      referrerPolicy: { policy: 'no-referrer' },
      xFrameOptions: { action: 'deny' },
      hsts:
        env.NODE_ENV === 'production'
          ? { maxAge: 31536000, includeSubDomains: true, preload: true }
          : false,
    }),
  );

  app.use(
    cors({
      origin(origin, callback) {
        // Allow server-to-server / same-origin requests with no Origin header.
        if (!origin || env.ALLOWED_ORIGINS.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(null, false);
      },
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Accept', 'X-Requested-With', 'X-Payment-Signature'],
      maxAge: 600,
    }),
  );

  const globalLimiter = createRateLimiter(
    15 * 60 * 1000,
    300,
    'Too many requests. Please try again later.',
  );
  const publicWriteLimiter = createRateLimiter(
    15 * 60 * 1000,
    30,
    'Too many submissions. Please try again later.',
  );
  const webhookLimiter = createRateLimiter(
    60 * 1000,
    120,
    'Too many webhook requests. Please try again later.',
  );

  app.use('/api/v1/health', healthRouter);
  app.use(globalLimiter);
  app.use(
    express.json({
      limit: '1mb',
      verify: (req, _res, buf) => {
        (req as express.Request).rawBody = buf.toString('utf8');
      },
    }),
  );
  app.use(express.urlencoded({ extended: true, limit: '1mb', parameterLimit: 100 }));
  app.use(cookieParser());
  app.use(sanitizeRequest);
  app.use(csrfOriginCheck);

  app.use('/api/v1/auth', noStore, authRouter);
  app.use('/api/v1/pages', pagesRouter);
  app.use('/api/v1/blogs', blogsRouter);
  app.use('/api/v1/news', newsRouter);
  app.use('/api/v1/awards', awardsRouter);
  app.use('/api/v1/impact', impactRouter);
  app.use('/api/v1/gallery', galleryRouter);
  app.post('/api/v1/events/:id/register', publicWriteLimiter);
  app.use('/api/v1/events', eventsRouter);
  app.use('/api/v1/books', booksRouter);
  app.post('/api/v1/orders', publicWriteLimiter);
  app.use('/api/v1/orders', noStore, ordersRouter);
  app.use('/api/v1/payments', webhookLimiter, noStore, paymentsRouter);
  app.post('/api/v1/coaching/enquiries', publicWriteLimiter);
  app.use('/api/v1/coaching', noStore, coachingRouter);
  app.post('/api/v1/tours/enquiries', publicWriteLimiter);
  app.use('/api/v1/tours', toursRouter);
  app.post('/api/v1/contact', publicWriteLimiter);
  app.use('/api/v1/contact', noStore, contactRouter);
  app.post('/api/v1/careers/applications', publicWriteLimiter);
  app.use('/api/v1/careers/applications', noStore);
  app.use('/api/v1/careers', careersRouter);
  app.use('/api/v1/admin', noStore, adminRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
