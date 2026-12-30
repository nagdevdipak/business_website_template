import { Router } from 'express';
import { z } from 'zod';
import { requireAuth, requireRole } from '../../middleware/auth.js';
import { AppError } from '../../middleware/errorHandler.js';
import { asyncHandler } from '../../shared/asyncHandler.js';
import { slugZodSchema } from '../../shared/cmsSchemas.js';
import { buildPaginationMeta, parsePagination } from '../../shared/pagination.js';
import { sendSuccess } from '../../shared/response.js';
import {
  APPLICATION_STATUSES,
  DEPARTMENT_STATUSES,
  DepartmentModel,
  EMPLOYMENT_TYPES,
  JOB_STATUSES,
  JobApplicationModel,
  JobModel,
  WORK_MODES,
} from './careers.model.js';

const departmentSchema = z.object({
  name: z.string().trim().min(2).max(120),
  slug: slugZodSchema,
  description: z.string().trim().min(5).max(1000),
  status: z.enum(DEPARTMENT_STATUSES).default('active'),
});

const jobSchema = z.object({
  title: z.string().trim().min(2).max(200),
  slug: slugZodSchema,
  departmentId: z.string().trim().min(1),
  location: z.string().trim().min(2).max(160),
  workMode: z.enum(WORK_MODES).default('onsite'),
  employmentType: z.enum(EMPLOYMENT_TYPES).default('full-time'),
  description: z.string().min(10),
  responsibilities: z.array(z.string().trim().min(1)).default([]),
  qualifications: z.array(z.string().trim().min(1)).default([]),
  experience: z.string().trim().max(100).optional(),
  deadline: z.coerce.date().optional(),
  status: z.enum(JOB_STATUSES).default('draft'),
});

const applySchema = z.object({
  jobId: z.string().trim().min(1),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().email(),
  phone: z.string().trim().min(7).max(30),
  coverNote: z.string().trim().max(2000).optional(),
  resumeKey: z
    .string()
    .trim()
    .min(3)
    .max(300)
    .regex(
      /^resumes\/[a-zA-Z0-9_-]+\.(pdf|doc|docx)$/i,
      'Invalid resume storage key.',
    ),
  consent: z.literal(true, {
    message: 'Consent to process your application data is required.',
  }),
});

const updateApplicationStatusSchema = z.object({
  status: z.enum(APPLICATION_STATUSES),
});

export const careersRouter = Router();

// Departments
careersRouter.get(
  '/departments',
  asyncHandler(async (_req, res) => {
    const items = await DepartmentModel.find({ status: 'active' }).sort({ name: 1 }).lean();
    sendSuccess(res, items);
  }),
);

careersRouter.post(
  '/departments',
  requireAuth,
  requireRole('hr', 'admin'),
  asyncHandler(async (req, res) => {
    const input = departmentSchema.parse(req.body);
    const created = await DepartmentModel.create(input);
    sendSuccess(res, created, 201);
  }),
);

careersRouter.patch(
  '/departments/:id',
  requireAuth,
  requireRole('hr', 'admin'),
  asyncHandler(async (req, res) => {
    const input = departmentSchema.partial().parse(req.body);
    const updated = await DepartmentModel.findByIdAndUpdate(req.params.id, input, {
      new: true,
      runValidators: true,
    }).lean();
    if (!updated) {
      throw new AppError(404, 'DEPARTMENT_NOT_FOUND', 'Department not found.');
    }
    sendSuccess(res, updated);
  }),
);

// Jobs
careersRouter.get(
  '/jobs',
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query);
    const filter: Record<string, unknown> = { status: 'open' };
    if (typeof req.query.departmentId === 'string' && req.query.departmentId.trim()) {
      filter.departmentId = req.query.departmentId.trim();
    }
    if (
      typeof req.query.workMode === 'string' &&
      (WORK_MODES as readonly string[]).includes(req.query.workMode)
    ) {
      filter.workMode = req.query.workMode;
    }

    const [items, total] = await Promise.all([
      JobModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      JobModel.countDocuments(filter),
    ]);
    sendSuccess(res, items, 200, buildPaginationMeta(page, limit, total));
  }),
);

careersRouter.get(
  '/jobs/:slug',
  asyncHandler(async (req, res) => {
    const item = await JobModel.findOne({ slug: req.params.slug, status: 'open' }).lean();
    if (!item) {
      throw new AppError(404, 'JOB_NOT_FOUND', 'Job opening not found.');
    }
    sendSuccess(res, item);
  }),
);

careersRouter.post(
  '/jobs',
  requireAuth,
  requireRole('hr', 'admin'),
  asyncHandler(async (req, res) => {
    const input = jobSchema.parse(req.body);
    const created = await JobModel.create(input);
    sendSuccess(res, created, 201);
  }),
);

careersRouter.patch(
  '/jobs/:id',
  requireAuth,
  requireRole('hr', 'admin'),
  asyncHandler(async (req, res) => {
    const input = jobSchema.partial().parse(req.body);
    const updated = await JobModel.findByIdAndUpdate(req.params.id, input, {
      new: true,
      runValidators: true,
    }).lean();
    if (!updated) {
      throw new AppError(404, 'JOB_NOT_FOUND', 'Job opening not found.');
    }
    sendSuccess(res, updated);
  }),
);

careersRouter.delete(
  '/jobs/:id',
  requireAuth,
  requireRole('hr', 'admin'),
  asyncHandler(async (req, res) => {
    const deleted = await JobModel.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      throw new AppError(404, 'JOB_NOT_FOUND', 'Job opening not found.');
    }
    sendSuccess(res, { deleted: true, id: req.params.id });
  }),
);

// Applications
careersRouter.post(
  '/applications',
  asyncHandler(async (req, res) => {
    const input = applySchema.parse(req.body);
    const job = await JobModel.findOne({ _id: input.jobId, status: 'open' }).lean();
    if (!job) {
      throw new AppError(404, 'JOB_NOT_FOUND', 'Job opening is not open for applications.');
    }
    if (job.deadline && job.deadline.getTime() < Date.now()) {
      throw new AppError(400, 'APPLICATION_CLOSED', 'The application deadline for this role has passed.');
    }

    const application = await JobApplicationModel.create({
      ...input,
      status: 'submitted',
    });

    sendSuccess(res, { id: String(application._id), status: application.status }, 201);
  }),
);

careersRouter.get(
  '/applications',
  requireAuth,
  requireRole('hr', 'admin'),
  asyncHandler(async (req, res) => {
    const { page, limit, skip } = parsePagination(req.query);
    const filter: Record<string, unknown> = {};
    if (typeof req.query.jobId === 'string' && req.query.jobId.trim()) {
      filter.jobId = req.query.jobId.trim();
    }
    if (
      typeof req.query.status === 'string' &&
      (APPLICATION_STATUSES as readonly string[]).includes(req.query.status.trim())
    ) {
      filter.status = req.query.status.trim();
    }

    const [items, total] = await Promise.all([
      JobApplicationModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      JobApplicationModel.countDocuments(filter),
    ]);
    sendSuccess(res, items, 200, buildPaginationMeta(page, limit, total));
  }),
);

careersRouter.patch(
  '/applications/:id',
  requireAuth,
  requireRole('hr', 'admin'),
  asyncHandler(async (req, res) => {
    const { status } = updateApplicationStatusSchema.parse(req.body);
    const updated = await JobApplicationModel.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true },
    ).lean();
    if (!updated) {
      throw new AppError(404, 'APPLICATION_NOT_FOUND', 'Job application not found.');
    }
    sendSuccess(res, updated);
  }),
);
