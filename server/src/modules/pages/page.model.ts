import { model, Schema } from 'mongoose';
import {
  PUBLISH_STATUSES,
  seoMongooseSchema,
  type PublishStatus,
  type SeoMetadata,
} from '../../shared/cmsSchemas.js';

export interface IPage {
  title: string;
  slug: string;
  section: string;
  summary?: string;
  content: string;
  seo?: SeoMetadata;
  status: PublishStatus;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const pageSchema = new Schema<IPage>(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    section: { type: String, required: true, trim: true, index: true },
    summary: { type: String, trim: true, maxlength: 500 },
    content: { type: String, required: true },
    seo: { type: seoMongooseSchema },
    status: { type: String, enum: PUBLISH_STATUSES, default: 'draft', required: true, index: true },
    publishedAt: { type: Date },
  },
  { timestamps: true, versionKey: false },
);

export const PageModel = model<IPage>('Page', pageSchema);
