import { Router } from 'express';
import { getDatabaseStatus } from '../../config/db.js';
import { sendSuccess } from '../../shared/response.js';

export const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  sendSuccess(res, {
    status: 'ok',
    service: 'business-ecosystem-api',
    version: 'v1',
    database: getDatabaseStatus(),
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});
