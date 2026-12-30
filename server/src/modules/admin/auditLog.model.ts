import { model, Schema, type Types } from 'mongoose';
import type { UserRole } from '../users/user.model.js';

export interface IAuditLog {
  actorId: Types.ObjectId | string;
  actorRole: UserRole;
  action: string;
  entityType: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
  createdAt: Date;
}

const auditLogSchema = new Schema<IAuditLog>(
  {
    actorId: { type: Schema.Types.Mixed, required: true, index: true },
    actorRole: { type: String, required: true },
    action: { type: String, required: true, trim: true, index: true },
    entityType: { type: String, required: true, trim: true, index: true },
    entityId: { type: String, trim: true },
    metadata: { type: Schema.Types.Mixed },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    versionKey: false,
  },
);

export const AuditLogModel = model<IAuditLog>('AuditLog', auditLogSchema);

export async function recordAuditLog(entry: {
  actorId: string;
  actorRole: UserRole;
  action: string;
  entityType: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
}): Promise<void> {
  await AuditLogModel.create(entry);
}
