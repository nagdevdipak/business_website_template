import { model, Schema } from 'mongoose';

export const CONTACT_STATUSES = ['new', 'in_progress', 'resolved', 'archived'] as const;

export interface IContactEnquiry {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: (typeof CONTACT_STATUSES)[number];
  createdAt: Date;
  updatedAt: Date;
}

const contactEnquirySchema = new Schema<IContactEnquiry>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, lowercase: true, trim: true, index: true },
    phone: { type: String, trim: true, maxlength: 30 },
    subject: { type: String, required: true, trim: true, maxlength: 200 },
    message: { type: String, required: true, trim: true, maxlength: 4000 },
    status: { type: String, enum: CONTACT_STATUSES, default: 'new', required: true, index: true },
  },
  { timestamps: true, versionKey: false },
);

export const ContactEnquiryModel = model<IContactEnquiry>('ContactEnquiry', contactEnquirySchema);
