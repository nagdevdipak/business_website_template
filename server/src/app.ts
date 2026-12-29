import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { env } from './config/env.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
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

export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.use(helmet());
  app.use(
    cors({
      origin: env.CLIENT_ORIGIN,
      credentials: true,
    }),
  );
  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000,
      max: 300,
      standardHeaders: true,
      legacyHeaders: false,
    }),
  );
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));
  app.use(cookieParser());

  app.use('/api/v1/health', healthRouter);
  app.use('/api/v1/auth', authRouter);
  app.use('/api/v1/pages', pagesRouter);
  app.use('/api/v1/blogs', blogsRouter);
  app.use('/api/v1/news', newsRouter);
  app.use('/api/v1/awards', awardsRouter);
  app.use('/api/v1/impact', impactRouter);
  app.use('/api/v1/gallery', galleryRouter);
  app.use('/api/v1/events', eventsRouter);
  app.use('/api/v1/books', booksRouter);
  app.use('/api/v1/orders', ordersRouter);
  app.use('/api/v1/payments', paymentsRouter);
  app.use('/api/v1/coaching', coachingRouter);
  app.use('/api/v1/tours', toursRouter);
  app.use('/api/v1/contact', contactRouter);
  app.use('/api/v1/careers', careersRouter);
  app.use('/api/v1/admin', adminRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
