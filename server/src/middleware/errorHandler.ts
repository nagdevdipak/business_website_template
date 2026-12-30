import type { NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import { ZodError } from 'zod';
import { env } from '../config/env.js';
import { sendError } from '../shared/response.js';

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly details?: unknown;

  constructor(statusCode: number, code: string, message: string, details?: unknown) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

export function notFoundHandler(_req: Request, res: Response): void {
  sendError(res, 404, 'NOT_FOUND', 'The requested resource was not found.');
}

function isDuplicateKeyError(err: unknown): err is { code: number; keyPattern?: Record<string, unknown> } {
  return (
    typeof err === 'object' &&
    err !== null &&
    'code' in err &&
    (err as { code: unknown }).code === 11000
  );
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof ZodError) {
    sendError(
      res,
      400,
      'VALIDATION_ERROR',
      'Request validation failed.',
      err.issues.map((issue) => ({ path: issue.path.join('.'), message: issue.message })),
    );
    return;
  }

  if (err instanceof AppError) {
    sendError(res, err.statusCode, err.code, err.message, err.details);
    return;
  }

  if (err instanceof mongoose.Error.CastError) {
    sendError(res, 400, 'INVALID_ID', `Invalid value for ${err.path}.`);
    return;
  }

  if (err instanceof mongoose.Error.ValidationError) {
    sendError(
      res,
      400,
      'VALIDATION_ERROR',
      'Database validation failed.',
      Object.values(err.errors).map((e) => ({ path: e.path, message: e.message })),
    );
    return;
  }

  if (isDuplicateKeyError(err)) {
    const field = err.keyPattern ? Object.keys(err.keyPattern)[0] : undefined;
    sendError(
      res,
      409,
      'DUPLICATE_RESOURCE',
      field ? `A record with this ${field} already exists.` : 'A record with these values already exists.',
    );
    return;
  }

  const isProd = env.NODE_ENV === 'production';
  const message =
    !isProd && err instanceof Error ? err.message : 'An unexpected internal server error occurred.';

  if (!isProd && err instanceof Error) {
    console.error('[error]', err.message);
  }

  sendError(res, 500, 'INTERNAL_ERROR', message);
}
