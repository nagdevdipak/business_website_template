import { Schema } from 'mongoose';
import { z } from 'zod';

export const PUBLISH_STATUSES = ['draft', 'published'] as const;
export type PublishStatus = (typeof PUBLISH_STATUSES)[number];

export interface SeoMetadata {
  metaTitle?: string;
  metaDescription?: string;
}

export const seoMongooseSchema = new Schema<SeoMetadata>(
  {
    metaTitle: { type: String, trim: true, maxlength: 160 },
    metaDescription: { type: String, trim: true, maxlength: 320 },
  },
  { _id: false },
);

export const seoZodSchema = z
  .object({
    metaTitle: z.string().trim().max(160).optional(),
    metaDescription: z.string().trim().max(320).optional(),
  })
  .optional();

export const slugZodSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(2)
  .max(160)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase alphanumeric with hyphens');

export const publishStatusZodSchema = z.enum(PUBLISH_STATUSES).default('draft');
