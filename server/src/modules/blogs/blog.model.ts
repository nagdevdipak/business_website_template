import { model, Schema } from 'mongoose';
import {
  PUBLISH_STATUSES,
  seoMongooseSchema,
  type PublishStatus,
  type SeoMetadata,
} from '../../shared/cmsSchemas.js';

export interface IBlogPost {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  tags: string[];
  coverImage?: string;
  seo?: SeoMetadata;
  status: PublishStatus;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const blogPostSchema = new Schema<IBlogPost>(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    excerpt: { type: String, required: true, trim: true, maxlength: 600 },
    content: { type: String, required: true },
    author: { type: String, required: true, trim: true, maxlength: 120 },
    category: { type: String, required: true, trim: true, index: true },
    tags: { type: [String], default: [] },
    coverImage: { type: String, trim: true },
    seo: { type: seoMongooseSchema },
    status: { type: String, enum: PUBLISH_STATUSES, default: 'draft', required: true, index: true },
    publishedAt: { type: Date, index: true },
  },
  { timestamps: true, versionKey: false },
);

export const BlogPostModel = model<IBlogPost>('BlogPost', blogPostSchema);
