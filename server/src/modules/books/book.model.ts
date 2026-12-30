import { model, Schema } from 'mongoose';
import { PUBLISH_STATUSES, type PublishStatus } from '../../shared/cmsSchemas.js';

export interface IBook {
  title: string;
  slug: string;
  author: string;
  description: string;
  coverImage?: string;
  category: string;
  price: number;
  currency: string;
  stock: number;
  status: PublishStatus;
  createdAt: Date;
  updatedAt: Date;
}

const bookSchema = new Schema<IBook>(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    author: {
      type: String,
      required: true,
      trim: true,
      default: 'Dr. D. D. Dhongade Patil',
      maxlength: 160,
    },
    description: { type: String, required: true, trim: true, maxlength: 4000 },
    coverImage: { type: String, trim: true },
    category: { type: String, required: true, trim: true, index: true },
    price: { type: Number, required: true, min: 0 },
    currency: { type: String, required: true, default: 'INR', uppercase: true },
    stock: { type: Number, required: true, min: 0, default: 0 },
    status: { type: String, enum: PUBLISH_STATUSES, default: 'draft', required: true, index: true },
  },
  { timestamps: true, versionKey: false },
);

export const BookModel = model<IBook>('Book', bookSchema);
