import { model, Schema } from 'mongoose';

export interface ISiteSetting {
  key: string;
  brandName: string;
  tagline: string;
  logoUrl?: string;
  contactEmail?: string;
  contactPhone?: string;
  address?: string;
  officeHours?: string;
  socialLinks: {
    platform: string;
    url: string;
  }[];
  legalLinks: {
    label: string;
    url: string;
  }[];
  updatedAt: Date;
}

const siteSettingSchema = new Schema<ISiteSetting>(
  {
    key: { type: String, required: true, unique: true, default: 'global' },
    brandName: { type: String, required: true, trim: true, default: '[Organization Name Placeholder]' },
    tagline: {
      type: String,
      required: true,
      trim: true,
      default: 'Replace with approved organization tagline.',
    },
    logoUrl: { type: String, trim: true },
    contactEmail: { type: String, trim: true },
    contactPhone: { type: String, trim: true },
    address: { type: String, trim: true },
    officeHours: { type: String, trim: true },
    socialLinks: {
      type: [
        new Schema(
          {
            platform: { type: String, required: true, trim: true },
            url: { type: String, required: true, trim: true },
          },
          { _id: false },
        ),
      ],
      default: [],
    },
    legalLinks: {
      type: [
        new Schema(
          {
            label: { type: String, required: true, trim: true },
            url: { type: String, required: true, trim: true },
          },
          { _id: false },
        ),
      ],
      default: [],
    },
  },
  { timestamps: true, versionKey: false },
);

export const SiteSettingModel = model<ISiteSetting>('SiteSetting', siteSettingSchema);
