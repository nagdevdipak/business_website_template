import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { env } from '../config/env.js';

export const ALLOWED_RESUME_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]);

export const ALLOWED_RESUME_EXTENSIONS = new Set(['.pdf', '.doc', '.docx']);

export interface FileMeta {
  originalName: string;
  mimeType: string;
  sizeBytes: number;
}

export function validateResumeFile(file: FileMeta, maxSizeMb = env.UPLOAD_MAX_SIZE_MB): {
  valid: boolean;
  reason?: string;
} {
  const maxBytes = maxSizeMb * 1024 * 1024;
  if (file.sizeBytes <= 0) {
    return { valid: false, reason: 'Uploaded file is empty.' };
  }
  if (file.sizeBytes > maxBytes) {
    return { valid: false, reason: `File size exceeds the ${maxSizeMb} MB limit.` };
  }

  const ext = path.extname(file.originalName).toLowerCase();
  if (!ALLOWED_RESUME_EXTENSIONS.has(ext)) {
    return { valid: false, reason: 'Only PDF, DOC, and DOCX resume files are allowed.' };
  }
  if (!ALLOWED_RESUME_MIME_TYPES.has(file.mimeType)) {
    return { valid: false, reason: 'Unsupported resume MIME type.' };
  }

  return { valid: true };
}

export function generateSafeStorageKey(prefix: string, originalName: string): string {
  const ext = path.extname(originalName).toLowerCase().replace(/[^a-z0-9.]/g, '');
  const cleanPrefix = prefix.replace(/[^a-z0-9/_-]/gi, '').replace(/^\/+|\/+$/g, '');
  return `${cleanPrefix}/${randomUUID()}${ext}`;
}
