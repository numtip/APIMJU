// lib/access-requests.ts
// Minimal access request management helper
import * as fs from 'fs/promises';
import * as path from 'path';

// ── Storage constants ──────────────────────────────────────────────────────
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB hard cap

// ── Field max lengths ──────────────────────────────────────────────────────
const FIELD_MAX: Record<string, number> = {
  name: 200,
  email: 254, // RFC 5321
  organization: 300,
  systemName: 200,
  url: 500,
  endpoints: 2000,
  purpose: 5000,
};

// ── Typed storage error ────────────────────────────────────────────────────
export class StorageError extends Error {
  constructor(
    public readonly reason: 'corrupt' | 'oversize',
    message: string
  ) {
    super(message);
    this.name = 'StorageError';
  }
}

export const VALID_STATUSES = ['submitted', 'under_review', 'approved', 'rejected'] as const;
export type RequestStatus = typeof VALID_STATUSES[number];

export interface AccessRequest {
  id: string;
  name: string;
  email: string;
  organization: string;
  systemName: string;
  url?: string;
  endpoints: string;
  sensitivity: string;
  purpose: string;
  status: RequestStatus;
  reviewerNote?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AccessRequestInput {
  name: string;
  email: string;
  organization: string;
  systemName: string;
  url?: string;
  endpoints: string;
  sensitivity: string;
  purpose: string;
}

const DATA_DIR = path.join(process.cwd(), 'data', 'dev');
const REQUESTS_FILE = path.join(DATA_DIR, 'access-requests.json');
const BACKUP_DIR = path.join(DATA_DIR, 'backups');

// Ensure data directory exists
async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch {
    // Directory might already exist
  }
}

// Load all requests — throws StorageError on corrupt/oversize, returns [] for missing file
async function loadRequests(): Promise<AccessRequest[]> {
  await ensureDataDir();
  try {
    const stat = await fs.stat(REQUESTS_FILE);
    if (stat.size > MAX_FILE_SIZE) {
      throw new StorageError('oversize', 'Storage file exceeds 5 MB limit');
    }
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw e; // StorageError or unexpected fs error
  }

  const raw = await fs.readFile(REQUESTS_FILE, 'utf-8');
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new StorageError('corrupt', 'Storage file contains invalid JSON');
  }
  if (!Array.isArray(parsed)) {
    throw new StorageError('corrupt', 'Storage file is not a valid JSON array');
  }
  return parsed as AccessRequest[];
}

// Atomic write with backup: write to .tmp then rename, backup first
async function saveRequests(requests: AccessRequest[]): Promise<void> {
  await ensureDataDir();

  // Backup existing file before overwriting (best-effort)
  try {
    const now = new Date();
    const d = now.toISOString().slice(0, 10).replace(/-/g, '');
    const t = now.toISOString().slice(11, 19).replace(/:/g, '');
    const stamp = `${d}-${t}`;
    await fs.mkdir(BACKUP_DIR, { recursive: true });
    await fs.copyFile(REQUESTS_FILE, path.join(BACKUP_DIR, `access-requests.${stamp}.json`));
  } catch {
    // No existing file to back up or backup dir issue — proceed anyway
  }

  // Atomic write: write temp file then rename into place
  const tmpFile = REQUESTS_FILE + '.tmp';
  await fs.writeFile(tmpFile, JSON.stringify(requests, null, 2), 'utf-8');
  await fs.rename(tmpFile, REQUESTS_FILE);
}

// Check storage health without throwing — used by health route
export async function checkStorageHealth(): Promise<{
  status: 'ok' | 'missing' | 'corrupt' | 'oversize';
  count?: number;
}> {
  try {
    const stat = await fs.stat(REQUESTS_FILE);
    if (stat.size > MAX_FILE_SIZE) return { status: 'oversize' };
    const raw = await fs.readFile(REQUESTS_FILE, 'utf-8');
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return { status: 'corrupt' };
    }
    if (!Array.isArray(parsed)) return { status: 'corrupt' };
    return { status: 'ok', count: (parsed as unknown[]).length };
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === 'ENOENT') return { status: 'missing' };
    return { status: 'corrupt' };
  }
}

// Generate request ID: MJU-API-YYYYMMDD-XXXX
function generateRequestId(): string {
  const now = new Date();
  const date = now.toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.random().toString(36).substring(2, 6).toUpperCase().padStart(4, '0');
  return `MJU-API-${date}-${random}`;
}

// Validate input — checks trimmed values; keeps error messages safe (no internal detail)
export function validateInput(input: AccessRequestInput): string[] {
  const errors: string[] = [];

  const name = input.name?.trim() ?? '';
  if (name.length < 2) {
    errors.push('Name must be at least 2 characters');
  } else if (name.length > FIELD_MAX.name) {
    errors.push(`Name must be ${FIELD_MAX.name} characters or fewer`);
  }

  const email = input.email?.trim().toLowerCase() ?? '';
  if (!email.includes('@') || email.length < 5) {
    errors.push('Valid email is required');
  } else if (email.length > FIELD_MAX.email) {
    errors.push(`Email must be ${FIELD_MAX.email} characters or fewer`);
  }

  const org = input.organization?.trim() ?? '';
  if (org.length < 2) {
    errors.push('Organization must be at least 2 characters');
  } else if (org.length > FIELD_MAX.organization) {
    errors.push(`Organization must be ${FIELD_MAX.organization} characters or fewer`);
  }

  const systemName = input.systemName?.trim() ?? '';
  if (systemName.length < 2) {
    errors.push('System name must be at least 2 characters');
  } else if (systemName.length > FIELD_MAX.systemName) {
    errors.push(`System name must be ${FIELD_MAX.systemName} characters or fewer`);
  }

  if (input.url) {
    const url = input.url.trim();
    if (url.length > FIELD_MAX.url) {
      errors.push(`URL must be ${FIELD_MAX.url} characters or fewer`);
    }
  }

  const endpoints = input.endpoints?.trim() ?? '';
  if (endpoints.length < 2) {
    errors.push('Endpoints specification is required');
  } else if (endpoints.length > FIELD_MAX.endpoints) {
    errors.push(`Endpoints must be ${FIELD_MAX.endpoints} characters or fewer`);
  }

  if (!input.sensitivity || !['Public', 'Internal', 'Personal', 'Sensitive'].includes(input.sensitivity)) {
    errors.push('Valid sensitivity level is required');
  }

  const purpose = input.purpose?.trim() ?? '';
  if (purpose.length < 10) {
    errors.push('Purpose must be at least 10 characters');
  } else if (purpose.length > FIELD_MAX.purpose) {
    errors.push(`Purpose must be ${FIELD_MAX.purpose} characters or fewer`);
  }

  return errors;
}

// Create new request
export async function createRequest(input: AccessRequestInput): Promise<{ request: AccessRequest; errors: string[] }> {
  const errors = validateInput(input);
  if (errors.length > 0) {
    return { request: null as any, errors };
  }

  const request: AccessRequest = {
    id: generateRequestId(),
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    organization: input.organization.trim(),
    systemName: input.systemName.trim(),
    url: input.url?.trim() || undefined,
    endpoints: input.endpoints.trim(),
    sensitivity: input.sensitivity,
    purpose: input.purpose.trim(),
    status: 'submitted',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const requests = await loadRequests();
  requests.push(request);
  await saveRequests(requests);

  return { request, errors: [] };
}

// Get request status by ID and email
export async function getRequestStatus(
  id: string,
  email: string
): Promise<{ request: AccessRequest | null; error?: string }> {
  const requests = await loadRequests();
  const request = requests.find((r) => r.id === id && r.email === email.toLowerCase());

  if (!request) {
    return { request: null, error: 'Request not found' };
  }

  return { request };
}

// Get all requests (for testing/debug only - not exposed in API)
export async function getAllRequests(): Promise<AccessRequest[]> {
  return loadRequests();
}

// List all requests (admin use only)
export async function listAccessRequests(): Promise<AccessRequest[]> {
  return loadRequests();
}

// Update request status (admin use only)
export async function updateAccessRequestStatus(
  id: string,
  status: RequestStatus
): Promise<{ request: AccessRequest | null; error?: string }> {
  const requests = await loadRequests();
  const idx = requests.findIndex((r) => r.id === id);
  if (idx === -1) {
    return { request: null, error: 'Request not found' };
  }
  requests[idx] = { ...requests[idx], status, updatedAt: new Date().toISOString() };
  await saveRequests(requests);
  return { request: requests[idx] };
}

// Add or replace reviewer note (admin use only)
export async function addAccessRequestNote(
  id: string,
  reviewerNote: string
): Promise<{ request: AccessRequest | null; error?: string }> {
  const requests = await loadRequests();
  const idx = requests.findIndex((r) => r.id === id);
  if (idx === -1) {
    return { request: null, error: 'Request not found' };
  }
  requests[idx] = {
    ...requests[idx],
    reviewerNote: reviewerNote.trim(),
    updatedAt: new Date().toISOString(),
  };
  await saveRequests(requests);
  return { request: requests[idx] };
}

// Statistics for dashboard
export async function getRequestStats() {
  const requests = await loadRequests();
  return {
    total: requests.length,
    submitted: requests.filter((r) => r.status === 'submitted').length,
    under_review: requests.filter((r) => r.status === 'under_review').length,
    approved: requests.filter((r) => r.status === 'approved').length,
    rejected: requests.filter((r) => r.status === 'rejected').length,
  };
}
