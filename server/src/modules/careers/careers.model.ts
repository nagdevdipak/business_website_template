import { model, Schema, type Types } from 'mongoose';

export const DEPARTMENT_STATUSES = ['active', 'inactive'] as const;
export const WORK_MODES = ['onsite', 'hybrid', 'remote'] as const;
export const EMPLOYMENT_TYPES = ['full-time', 'part-time', 'contract', 'internship'] as const;
export const JOB_STATUSES = ['draft', 'open', 'closed'] as const;
export const APPLICATION_STATUSES = [
  'submitted',
  'shortlisted',
  'interview',
  'rejected',
  'hired',
] as const;

export interface IDepartment {
  name: string;
  slug: string;
  description: string;
  status: (typeof DEPARTMENT_STATUSES)[number];
  createdAt: Date;
  updatedAt: Date;
}

export interface IJob {
  title: string;
  slug: string;
  departmentId: Types.ObjectId;
  location: string;
  workMode: (typeof WORK_MODES)[number];
  employmentType: (typeof EMPLOYMENT_TYPES)[number];
  description: string;
  responsibilities: string[];
  qualifications: string[];
  experience?: string;
  deadline?: Date;
  status: (typeof JOB_STATUSES)[number];
  createdAt: Date;
  updatedAt: Date;
}

export interface IJobApplication {
  jobId: Types.ObjectId;
  name: string;
  email: string;
  phone: string;
  coverNote?: string;
  resumeKey: string;
  consent: boolean;
  status: (typeof APPLICATION_STATUSES)[number];
  createdAt: Date;
  updatedAt: Date;
}

const departmentSchema = new Schema<IDepartment>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    description: { type: String, required: true, trim: true, maxlength: 1000 },
    status: { type: String, enum: DEPARTMENT_STATUSES, default: 'active', required: true, index: true },
  },
  { timestamps: true, versionKey: false },
);

const jobSchema = new Schema<IJob>(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    departmentId: { type: Schema.Types.ObjectId, ref: 'Department', required: true, index: true },
    location: { type: String, required: true, trim: true, maxlength: 160 },
    workMode: { type: String, enum: WORK_MODES, default: 'onsite', required: true },
    employmentType: { type: String, enum: EMPLOYMENT_TYPES, default: 'full-time', required: true },
    description: { type: String, required: true },
    responsibilities: { type: [String], default: [] },
    qualifications: { type: [String], default: [] },
    experience: { type: String, trim: true, maxlength: 100 },
    deadline: { type: Date },
    status: { type: String, enum: JOB_STATUSES, default: 'draft', required: true, index: true },
  },
  { timestamps: true, versionKey: false },
);

const jobApplicationSchema = new Schema<IJobApplication>(
  {
    jobId: { type: Schema.Types.ObjectId, ref: 'Job', required: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, lowercase: true, trim: true, index: true },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    coverNote: { type: String, trim: true, maxlength: 2000 },
    resumeKey: { type: String, required: true, trim: true, maxlength: 300 },
    consent: { type: Boolean, required: true },
    status: {
      type: String,
      enum: APPLICATION_STATUSES,
      default: 'submitted',
      required: true,
      index: true,
    },
  },
  { timestamps: true, versionKey: false },
);

export const DepartmentModel = model<IDepartment>('Department', departmentSchema);
export const JobModel = model<IJob>('Job', jobSchema);
export const JobApplicationModel = model<IJobApplication>('JobApplication', jobApplicationSchema);
