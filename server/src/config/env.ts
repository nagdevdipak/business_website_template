import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config({ path: new URL('../../../.env', import.meta.url) });
dotenv.config();

const DEV_SESSION_SECRET = 'dev-only-session-secret-change-me';

const envSchema = z
  .object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().int().min(1).max(65535).default(5000),
    TRUST_PROXY: z.coerce.number().int().min(0).max(10).default(0),
    CLIENT_ORIGIN: z.string().url().default('http://localhost:5173'),
    EXTRA_ALLOWED_ORIGINS: z.string().default(''),
    MONGODB_URI: z.string().min(1).default('mongodb://127.0.0.1:27017/business_ecosystem'),
    SESSION_SECRET: z
      .string()
      .min(16, 'SESSION_SECRET must be at least 16 characters')
      .default(DEV_SESSION_SECRET),
    SESSION_TTL_HOURS: z.coerce.number().int().min(1).max(168).default(24),
    UPLOAD_PROVIDER: z.enum(['local', 's3']).default('local'),
    UPLOAD_MAX_SIZE_MB: z.coerce.number().int().min(1).max(50).default(10),
    UPLOAD_DIR: z.string().min(1).default('./uploads'),
    EMAIL_PROVIDER: z.string().default('console'),
    EMAIL_FROM: z.string().default('no-reply@example.com'),
    PAYMENT_PROVIDER: z.string().default('mock'),
    PAYMENT_WEBHOOK_SECRET: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.NODE_ENV === 'production') {
      if (data.SESSION_SECRET === DEV_SESSION_SECRET || data.SESSION_SECRET.length < 32) {
        ctx.addIssue({
          code: 'custom',
          path: ['SESSION_SECRET'],
          message: 'In production, SESSION_SECRET must be a unique secret of at least 32 characters.',
        });
      }
      if (!data.PAYMENT_WEBHOOK_SECRET || data.PAYMENT_WEBHOOK_SECRET.length < 32) {
        ctx.addIssue({
          code: 'custom',
          path: ['PAYMENT_WEBHOOK_SECRET'],
          message: 'In production, PAYMENT_WEBHOOK_SECRET must be set and at least 32 characters.',
        });
      } else if (data.PAYMENT_WEBHOOK_SECRET === data.SESSION_SECRET) {
        ctx.addIssue({
          code: 'custom',
          path: ['PAYMENT_WEBHOOK_SECRET'],
          message: 'In production, PAYMENT_WEBHOOK_SECRET must be distinct from SESSION_SECRET.',
        });
      }
    }
  })
  .transform((data) => {
    const extras = data.EXTRA_ALLOWED_ORIGINS.split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const origins = [data.CLIENT_ORIGIN, ...extras].map((rawOrigin) => new URL(rawOrigin).origin);
    return {
      ...data,
      ALLOWED_ORIGINS: [...new Set(origins)],
      RESOLVED_WEBHOOK_SECRET: data.PAYMENT_WEBHOOK_SECRET || data.SESSION_SECRET,
    };
  });

export type Env = z.infer<typeof envSchema>;

export function loadEnv(raw: NodeJS.ProcessEnv = process.env): Env {
  const parsed = envSchema.safeParse(raw);
  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join('; ');
    throw new Error(`Invalid environment configuration: ${details}`);
  }
  return parsed.data;
}

export const env = loadEnv();
