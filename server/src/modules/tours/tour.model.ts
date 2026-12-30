import { model, Schema, type Types } from 'mongoose';
import { PUBLISH_STATUSES, type PublishStatus } from '../../shared/cmsSchemas.js';

export const TOUR_ENQUIRY_STATUSES = ['new', 'contacted', 'quoted', 'closed'] as const;

export interface ITourPackage {
  title: string;
  slug: string;
  destination: string;
  duration: string;
  itinerary: string;
  inclusions: string[];
  exclusions: string[];
  priceLabel: string;
  images: string[];
  status: PublishStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface ITourEnquiry {
  packageId?: Types.ObjectId;
  packageTitle?: string;
  name: string;
  email: string;
  phone: string;
  travellers: number;
  message: string;
  status: (typeof TOUR_ENQUIRY_STATUSES)[number];
  createdAt: Date;
  updatedAt: Date;
}

const tourPackageSchema = new Schema<ITourPackage>(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    destination: { type: String, required: true, trim: true, maxlength: 160, index: true },
    duration: { type: String, required: true, trim: true, maxlength: 80 },
    itinerary: { type: String, required: true },
    inclusions: { type: [String], default: [] },
    exclusions: { type: [String], default: [] },
    priceLabel: { type: String, required: true, trim: true, maxlength: 100 },
    images: { type: [String], default: [] },
    status: { type: String, enum: PUBLISH_STATUSES, default: 'draft', required: true, index: true },
  },
  { timestamps: true, versionKey: false },
);

const tourEnquirySchema = new Schema<ITourEnquiry>(
  {
    packageId: { type: Schema.Types.ObjectId, ref: 'TourPackage', index: true },
    packageTitle: { type: String, trim: true, maxlength: 200 },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, lowercase: true, trim: true, index: true },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    travellers: { type: Number, required: true, min: 1, max: 100, default: 1 },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
    status: {
      type: String,
      enum: TOUR_ENQUIRY_STATUSES,
      default: 'new',
      required: true,
      index: true,
    },
  },
  { timestamps: true, versionKey: false },
);

export const TourPackageModel = model<ITourPackage>('TourPackage', tourPackageSchema);
export const TourEnquiryModel = model<ITourEnquiry>('TourEnquiry', tourEnquirySchema);
