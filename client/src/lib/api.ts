const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/+$/, '');
const API_BASE_URL = configuredBaseUrl || (import.meta.env.PROD ? '' : 'http://localhost:5000/api/v1');

export interface ApiSuccess<T> {
  success: true;
  data: T;
  meta?: Record<string, unknown>;
}

export interface ApiFailure {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

export interface HealthData {
  status: string;
  service: string;
  version: string;
  database: string;
  uptimeSeconds: number;
  timestamp: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'customer' | 'editor' | 'hr' | 'admin';
  status: 'active' | 'suspended';
  lastLoginAt?: string;
}

export interface DashboardCounts {
  pages: number;
  blogs: number;
  news: number;
  books: number;
  orders: number;
  events: number;
  coachingEnquiries: number;
  tourEnquiries: number;
  contactEnquiries: number;
  jobs: number;
  jobApplications: number;
  users: number;
}

async function parseApiResponse<T>(response: Response): Promise<ApiSuccess<T>> {
  let body: ApiSuccess<T> | ApiFailure | null = null;
  try {
    body = (await response.json()) as ApiSuccess<T> | ApiFailure;
  } catch {
    body = null;
  }
  if (!response.ok || !body || !body.success) {
    const message =
      body && !body.success ? body.error.message : `Request failed with ${response.status}`;
    throw new Error(message);
  }
  return body;
}

function getApiUrl(path: string): string {
  if (!API_BASE_URL) {
    throw new Error(
      'API service URL is not configured for production. Set VITE_API_BASE_URL at build time.',
    );
  }
  return `${API_BASE_URL}${path}`;
}

export async function apiGet<T>(path: string, signal?: AbortSignal): Promise<ApiSuccess<T>> {
  const response = await fetch(getApiUrl(path), {
    method: 'GET',
    credentials: 'include',
    headers: { Accept: 'application/json' },
    signal,
  });
  return parseApiResponse<T>(response);
}

export async function apiPost<T>(path: string, payload?: unknown): Promise<ApiSuccess<T>> {
  const response = await fetch(getApiUrl(path), {
    method: 'POST',
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Requested-With': 'fetch',
    },
    body: payload === undefined ? undefined : JSON.stringify(payload),
  });
  return parseApiResponse<T>(response);
}
