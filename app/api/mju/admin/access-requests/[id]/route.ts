// app/api/mju/admin/access-requests/[id]/route.ts
// DEV-ONLY: Admin patch route. Requires x-admin-token header matching APIMJU_ADMIN_DEV_TOKEN.
import { NextRequest, NextResponse } from 'next/server';
import {
  updateAccessRequestStatus,
  addAccessRequestNote,
  VALID_STATUSES,
  RequestStatus,
} from '@/lib/access-requests';
import { requireAdminToken, AdminDenied } from '@/lib/admin-auth';
import { logAction, logError } from '@/lib/server-logger';

interface Params {
  params: { id: string };
}

export async function PATCH(request: NextRequest, { params }: Params) {
  const auth = requireAdminToken(request);
  if (!auth.ok) {
    const denied = auth as AdminDenied;
    logAction('admin.patch.denied', { reason: denied.error });
    return NextResponse.json({ success: false, error: denied.error }, { status: denied.status });
  }

  try {
    const { id } = params;

    if (!id || typeof id !== 'string' || id.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'Request ID is required' },
        { status: 400 }
      );
    }

    let body: { status?: string; reviewerNote?: string };
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, error: 'Invalid JSON body' },
        { status: 400 }
      );
    }

    const { status, reviewerNote } = body;

    // At least one field must be provided
    if (status === undefined && reviewerNote === undefined) {
      return NextResponse.json(
        { success: false, error: 'Provide status or reviewerNote to update' },
        { status: 400 }
      );
    }

    // Validate status if provided
    if (status !== undefined) {
      if (!VALID_STATUSES.includes(status as RequestStatus)) {
        return NextResponse.json(
          {
            success: false,
            error: `Invalid status. Must be one of: ${VALID_STATUSES.join(', ')}`,
          },
          { status: 400 }
        );
      }
    }

    // Validate note length if provided
    if (reviewerNote !== undefined && typeof reviewerNote !== 'string') {
      return NextResponse.json(
        { success: false, error: 'reviewerNote must be a string' },
        { status: 400 }
      );
    }
    if (reviewerNote !== undefined && reviewerNote.length > 2000) {
      return NextResponse.json(
        { success: false, error: 'reviewerNote must be 2000 characters or fewer' },
        { status: 400 }
      );
    }

    let updated = null;

    // Apply status update first
    if (status !== undefined) {
      const result = await updateAccessRequestStatus(id.trim(), status as RequestStatus);
      if (result.error || !result.request) {
        return NextResponse.json(
          { success: false, error: result.error || 'Request not found' },
          { status: 404 }
        );
      }
      updated = result.request;
    }

    // Apply note update
    if (reviewerNote !== undefined) {
      const result = await addAccessRequestNote(id.trim(), reviewerNote);
      if (result.error || !result.request) {
        return NextResponse.json(
          { success: false, error: result.error || 'Request not found' },
          { status: 404 }
        );
      }
      updated = result.request;
    }

    logAction('admin.patch', { requestId: id.trim(), statusSet: status, noteSet: reviewerNote !== undefined });
    return NextResponse.json({ success: true, request: updated });
  } catch (error) {
    logError('admin.patch', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 });
}
