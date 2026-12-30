import { model, Schema, type Types } from 'mongoose';

export const EVENT_TYPES = ['webinar', 'event', 'workshop'] as const;
export const EVENT_STATUSES = ['draft', 'published', 'cancelled'] as const;
export const REGISTRATION_STATUSES = ['registered', 'cancelled', 'attended'] as const;

export interface IEvent {
  title: string;
  slug: string;
  description: string;
  eventType: (typeof EVENT_TYPES)[number];
  bannerUrl?: string;
  startsAt: Date;
  endsAt?: Date;
  timeZone: string;
  venue?: string;
  // Never exposed on public endpoints — shared only with confirmed registrants/staff.
  onlineLink?: string;
  capacity?: number;
  registrationDeadline?: Date;
  status: (typeof EVENT_STATUSES)[number];
  createdAt: Date;
  updatedAt: Date;
}

export interface IEventRegistration {
  eventId: Types.ObjectId;
  name: string;
  email: string;
  phone?: string;
  organization?: string;
  status: (typeof REGISTRATION_STATUSES)[number];
  createdAt: Date;
  updatedAt: Date;
}

const eventSchema = new Schema<IEvent>(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    description: { type: String, required: true },
    eventType: { type: String, enum: EVENT_TYPES, default: 'webinar', required: true, index: true },
    bannerUrl: { type: String, trim: true },
    startsAt: { type: Date, required: true, index: true },
    endsAt: { type: Date },
    timeZone: { type: String, required: true, trim: true, default: 'Asia/Kolkata' },
    venue: { type: String, trim: true, maxlength: 300 },
    onlineLink: { type: String, trim: true, select: false },
    capacity: { type: Number, min: 1 },
    registrationDeadline: { type: Date },
    status: { type: String, enum: EVENT_STATUSES, default: 'draft', required: true, index: true },
  },
  { timestamps: true, versionKey: false },
);

const eventRegistrationSchema = new Schema<IEventRegistration>(
  {
    eventId: { type: Schema.Types.ObjectId, ref: 'Event', required: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, lowercase: true, trim: true, index: true },
    phone: { type: String, trim: true, maxlength: 30 },
    organization: { type: String, trim: true, maxlength: 160 },
    status: { type: String, enum: REGISTRATION_STATUSES, default: 'registered', required: true },
  },
  { timestamps: true, versionKey: false },
);

eventRegistrationSchema.index({ eventId: 1, email: 1 }, { unique: true });

export const EventModel = model<IEvent>('Event', eventSchema);
export const EventRegistrationModel = model<IEventRegistration>(
  'EventRegistration',
  eventRegistrationSchema,
);
