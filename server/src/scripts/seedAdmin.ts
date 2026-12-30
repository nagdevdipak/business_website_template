import { z } from 'zod';
import { connectDatabase, disconnectDatabase } from '../config/db.js';
import { env } from '../config/env.js';
import { hashPassword } from '../modules/auth/password.js';
import { UserModel } from '../modules/users/user.model.js';

const seedSchema = z.object({
  ADMIN_NAME: z.string().trim().min(2, 'ADMIN_NAME is required'),
  ADMIN_EMAIL: z.string().trim().toLowerCase().email('Valid ADMIN_EMAIL is required'),
  ADMIN_PASSWORD: z
    .string()
    .min(12, 'ADMIN_PASSWORD must be at least 12 characters for administrator bootstrap'),
});

async function seedAdmin(): Promise<void> {
  const parsed = seedSchema.safeParse(process.env);
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ');
    throw new Error(`Cannot bootstrap admin account: ${issues}`);
  }

  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = parsed.data;

  await connectDatabase(env.MONGODB_URI);
  try {
    const existing = await UserModel.findOne({ email: ADMIN_EMAIL });
    if (existing) {
      if (existing.role !== 'admin') {
        throw new Error(
          `A non-admin user already exists with email ${ADMIN_EMAIL}. Refusing to elevate automatically.`,
        );
      }
      console.log(`Admin account already exists for ${ADMIN_EMAIL}. No changes made.`);
      return;
    }

    const passwordHash = await hashPassword(ADMIN_PASSWORD);
    await UserModel.create({
      name: ADMIN_NAME,
      email: ADMIN_EMAIL,
      passwordHash,
      role: 'admin',
      status: 'active',
    });

    console.log(`Initial administrator account created for ${ADMIN_EMAIL}.`);
  } finally {
    await disconnectDatabase();
  }
}

seedAdmin().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
