import { Router } from 'express';
import { z } from 'zod';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { AppError } from '../../middleware/errorHandler.js';
import { asyncHandler } from '../../shared/asyncHandler.js';
import { safeHttpUrlZodSchema, slugZodSchema } from '../../shared/cmsSchemas.js';
import { buildPaginationMeta, parsePagination } from '../../shared/pagination.js';
import { sendSuccess } from '../../shared/response.js';
import { EVENT_STATUSES, EVENT_TYPES, EventModel, EventRegistrationModel } from './event.model.js';

const createEventSchema = z.object({
  title: z.string().trim().min(2).max(200),
  slug: slugZodSchema,
  description: z.string().min(5),
  eventType: z.enum(EVENT_TYPES).default('webinar'),
  bannerUrl: safeHttpUrlZodSchema.optional(),
  startsAt: z.coerce.date(),
  endsAt: z.coerce.date().optional(),
  timeZone: z.string().trim().min(2).max(60).default('Asia/Kolkata'),
  venue: z.string().trim().max(300).optional(),
  onlineLink: safeHttpUrlZodSchema.optional(),
  capacity: z.coerce.number().int().min(1).optional(),
  registrationDeadline: z.coerce.date().optional(),
  status: z.enum(EVENT_STATUSES).default('draft'),
});

const updateEventSchema = createEventSchema.partial();

const registerSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().email(),
  phone: z.string().trim().max(30).optional(),
  organization: z.string().trim().max(160).optional(),
});

export const eventsRouter = Router();

eventsRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query);
    const filter: Record<string, unknown> = { status: 'published' };
    if (
      typeof req.query.eventType === 'string' &&
      (EVENT_TYPES as readonly string[]).includes(req.query.eventType)
    ) {
      filter.eventType = req.query.eventType;
    }

    const [items, total] = await Promise.all([
      EventModel.find(filter)
        .select('-onlineLink')
        .sort({ startsAt: 1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      EventModel.countDocuments(filter),
    ]);

    sendSuccess(res, items, 200, buildPaginationMeta(page, limit, total));
  }),
);

eventsRouter.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const item = await EventModel.findOne({ slug: req.params.slug, status: 'published' })
      .select('-onlineLink')
      .lean();
    if (!item) {
      throw new AppError(404, 'EVENT_NOT_FOUND', 'Event not found.');
    }
    sendSuccess(res, item);
  }),
);

eventsRouter.post(
  '/',
  requireAuth,
  requireRole('editor', 'admin'),
  asyncHandler(async (req, res) => {
    const input = createEventSchema.parse(req.body);
    const created = await EventModel.create(input);
    sendSuccess(res, created, 201);
  }),
);

eventsRouter.patch(
  '/:id',
  requireAuth,
  requireRole('editor', 'admin'),
  asyncHandler(async (req, res) => {
    const input = updateEventSchema.parse(req.body);
    const updated = await EventModel.findByIdAndUpdate(req.params.id, input, {
      new: true,
      runValidators: true,
    }).lean();
    if (!updated) {
      throw new AppError(404, 'EVENT_NOT_FOUND', 'Event not found.');
    }
    sendSuccess(res, updated);
  }),
);

eventsRouter.delete(
  '/:id',
  requireAuth,
  requireRole('editor', 'admin'),
  asyncHandler(async (req, res) => {
    const deleted = await EventModel.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      throw new AppError(404, 'EVENT_NOT_FOUND', 'Event not found.');
    }
    sendSuccess(res, { deleted: true, id: req.params.id });
  }),
);

eventsRouter.post(
  '/:id/register',
  asyncHandler(async (req, res) => {
    const input = registerSchema.parse(req.body);
    const event = await EventModel.findOne({ _id: req.params.id, status: 'published' }).lean();
    if (!event) {
      throw new AppError(404, 'EVENT_NOT_FOUND', 'Event not found or not open for registration.');
    }

    if (event.registrationDeadline && event.registrationDeadline.getTime() < Date.now()) {
      throw new AppError(400, 'REGISTRATION_CLOSED', 'Registration deadline has passed.');
    }

    if (typeof event.capacity === 'number') {
      const registeredCount = await EventRegistrationModel.countDocuments({
        eventId: event._id,
        status: 'registered',
      });
      if (registeredCount >= event.capacity) {
        throw new AppError(409, 'EVENT_FULL', 'This event has reached full capacity.');
      }
    }

    const existing = await EventRegistrationModel.findOne({
      eventId: event._id,
      email: input.email,
    }).lean();
    if (existing) {
      throw new AppError(409, 'ALREADY_REGISTERED', 'This email is already registered for this event.');
    }

    const registration = await EventRegistrationModel.create({
      eventId: event._id,
      ...input,
      status: 'registered',
    });

    sendSuccess(res, registration, 201);
  }),
);

eventsRouter.get(
  '/:id/registrations',
  requireAuth,
  requireRole('editor', 'admin'),
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query);
    const filter = { eventId: req.params.id };
    const [items, total] = await Promise.all([
      EventRegistrationModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      EventRegistrationModel.countDocuments(filter),
    ]);
    sendSuccess(res, items, 200, buildPaginationMeta(page, limit, total));
  }),
);
