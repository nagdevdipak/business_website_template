import { model, Schema } from 'mongoose';
import { PUBLISH_STATUSES, type PublishStatus } from '../../shared/cmsSchemas.js';

export const GALLERY_CATEGORIES = [
  'events',
  'awards',
  'business-events',
  'team',
  'media-coverage',
  'photos-videos',
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export interface IGalleryItem {
  category: GalleryCategory;
  title: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  caption: string;
  altText: string;
  eventDate?: Date;
  consentConfirmed: boolean;
  status: PublishStatus;
  createdAt: Date;
  updatedAt: Date;
}

const galleryItemSchema = new Schema<IGalleryItem>(
  {
    category: { type: String, enum: GALLERY_CATEGORIES, required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 200 },
    mediaUrl: { type: String, required: true, trim: true },
    mediaType: { type: String, enum: ['image', 'video'], default: 'image', required: true },
    caption: { type: String, required: true, trim: true, maxlength: 400 },
    altText: { type: String, required: true, trim: true, maxlength: 250 },
    eventDate: { type: Date },
    consentConfirmed: { type: Boolean, default: false, required: true },
    status: { type: String, enum: PUBLISH_STATUSES, default: 'draft', required: true, index: true },
  },
  { timestamps: true, versionKey: false },
);

export const GalleryItemModel = model<IGalleryItem>('GalleryItem', galleryItemSchema);
