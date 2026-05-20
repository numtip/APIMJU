// lib/admin-auth.ts
// DEV-ONLY admin token check. Reads APIMJU_ADMIN_DEV_TOKEN from environment.
// Replace with real authentication (OAuth/RBAC) before any production use.
import { NextRequest } from 'next/server';

export interface AdminDenied {
  ok: false;
  status: number;
  error: string;
}

export function requireAdminToken(request: NextRequest): { ok: true } | AdminDenied {
  const expected = process.env.APIMJU_ADMIN_DEV_TOKEN?.trim();

  if (!expected || expected.length === 0) {
    // Env var not configured — block all access to avoid open admin endpoint
    return {
      ok: false,
      status: 503,
      error: 'Admin access not configured. Set APIMJU_ADMIN_DEV_TOKEN in your .env.local.',
    };
  }

  const provided = request.headers.get('x-admin-token');
  if (!provided || provided !== expected) {
    return { ok: false, status: 401, error: 'Invalid or missing admin token' };
  }

  return { ok: true };
}
