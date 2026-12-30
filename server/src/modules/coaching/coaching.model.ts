import { model, Schema } from 'mongoose';

export const ENQUIRY_STATUSES = ['new', 'contacted', 'scheduled', 'closed'] as const;

export interface ICoachingEnquiry {
  name: string;
  email: string;
  phone: string;
  service: string;
  preferredSlot?: string;
  message: string;
  status: (typeof ENQUIRY_STATUSES)[number];
  createdAt: Date;
  updatedAt: Date;
}

const coachingEnquirySchema = new Schema<ICoachingEnquiry>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, lowercase: true, trim: true, index: true },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    service: { type: String, required: true, trim: true, maxlength: 160 },
    preferredSlot: { type: String, trim: true, maxlength: 160 },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    status: { type: String, enum: ENQUIRY_STATUSES, default: 'new', required: true, index: true },
  },
  { timestamps: true, versionKey: false },
);

export const CoachingEnquiryModel = model<ICoachingEnquiry>(
  'CoachingEnquiry',
  coachingEnquirySchema,
);
