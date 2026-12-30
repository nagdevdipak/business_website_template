import { model, Schema } from 'mongoose';
import {
  PUBLISH_STATUSES,
  seoMongooseSchema,
  type PublishStatus,
  type SeoMetadata,
} from '../../shared/cmsSchemas.js';

export interface INewsPost {
  title: string;
  slug: string;
  summary: string;
  content: string;
  category: string;
  coverImage?: string;
  featured: boolean;
  seo?: SeoMetadata;
  status: PublishStatus;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const newsPostSchema = new Schema<INewsPost>(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    summary: { type: String, required: true, trim: true, maxlength: 600 },
    content: { type: String, required: true },
    category: { type: String, required: true, trim: true, index: true },
    coverImage: { type: String, trim: true },
    featured: { type: Boolean, default: false, index: true },
    seo: { type: seoMongooseSchema },
    status: { type: String, enum: PUBLISH_STATUSES, default: 'draft', required: true, index: true },
    publishedAt: { type: Date, index: true },
  },
  { timestamps: true, versionKey: false },
);

export const NewsPostModel = model<INewsPost>('NewsPost', newsPostSchema);
