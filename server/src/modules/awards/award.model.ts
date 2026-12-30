import { model, Schema } from 'mongoose';
import { PUBLISH_STATUSES, type PublishStatus } from '../../shared/cmsSchemas.js';

export interface IAward {
  title: string;
  issuer: string;
  date: Date;
  description: string;
  mediaUrl?: string;
  status: PublishStatus;
  createdAt: Date;
  updatedAt: Date;
}

const awardSchema = new Schema<IAward>(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    issuer: { type: String, required: true, trim: true, maxlength: 200 },
    date: { type: Date, required: true, index: true },
    description: { type: String, required: true, trim: true, maxlength: 2000 },
    mediaUrl: { type: String, trim: true },
    status: { type: String, enum: PUBLISH_STATUSES, default: 'draft', required: true, index: true },
  },
  { timestamps: true, versionKey: false },
);

export const AwardModel = model<IAward>('Award', awardSchema);
