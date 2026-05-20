// app/api/mju/admin/access-requests/route.ts
// DEV-ONLY: Admin route. Requires x-admin-token header matching APIMJU_ADMIN_DEV_TOKEN.
import { NextRequest, NextResponse } from 'next/server';
import { listAccessRequests } from '@/lib/access-requests';
import { requireAdminToken, AdminDenied } from '@/lib/admin-auth';
import { logAction, logError } from '@/lib/server-logger';

export async function GET(request: NextRequest) {
  const auth = requireAdminToken(request);
  if (!auth.ok) {
    const denied = auth as AdminDenied;
    logAction('admin.list.denied', { reason: denied.error });
    return NextResponse.json({ success: false, error: denied.error }, { status: denied.status });
  }

  try {
    const requests = await listAccessRequests();
    logAction('admin.list', { count: requests.length });
    return NextResponse.json({ success: true, requests });
  } catch (error) {
    logError('admin.list', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 });
}
