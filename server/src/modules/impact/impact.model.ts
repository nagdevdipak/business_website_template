import { model, Schema } from 'mongoose';
import { PUBLISH_STATUSES, type PublishStatus } from '../../shared/cmsSchemas.js';

export const IMPACT_CATEGORIES = [
  'employment',
  'entrepreneurship',
  'financial-literacy',
  'skill-development',
  'technology',
  'social-contribution',
] as const;

export type ImpactCategory = (typeof IMPACT_CATEGORIES)[number];

export interface IImpactMetric {
  label: string;
  value: string;
  verified: boolean;
}

export interface IImpactItem {
  category: ImpactCategory;
  title: string;
  description: string;
  metrics: IImpactMetric[];
  mediaUrl?: string;
  status: PublishStatus;
  createdAt: Date;
  updatedAt: Date;
}

const impactMetricSchema = new Schema<IImpactMetric>(
  {
    label: { type: String, required: true, trim: true, maxlength: 120 },
    value: { type: String, required: true, trim: true, maxlength: 80 },
    verified: { type: Boolean, default: false },
  },
  { _id: false },
);

const impactItemSchema = new Schema<IImpactItem>(
  {
    category: { type: String, enum: IMPACT_CATEGORIES, required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, required: true, trim: true, maxlength: 3000 },
    metrics: { type: [impactMetricSchema], default: [] },
    mediaUrl: { type: String, trim: true },
    status: { type: String, enum: PUBLISH_STATUSES, default: 'draft', required: true, index: true },
  },
  { timestamps: true, versionKey: false },
);

export const ImpactItemModel = model<IImpactItem>('ImpactItem', impactItemSchema);
