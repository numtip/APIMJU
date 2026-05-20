// app/api/mju/access-requests/route.ts
// POST endpoint for submitting access requests
import { NextRequest, NextResponse } from 'next/server';
import { createRequest, AccessRequestInput } from '@/lib/access-requests';
import { checkRateLimit } from '@/lib/rate-limiter';
import { logAction, logError } from '@/lib/server-logger';

export async function POST(request: NextRequest) {
  // Derive IP — use first x-forwarded-for entry, fall back to x-real-ip
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    request.headers.get('x-real-ip') ??
    'unknown';

  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    const retryAfterSec = rate.retryAfterMs ? Math.ceil(rate.retryAfterMs / 1000) : 600;
    logAction('access-request.rate-limited', { ip });
    return NextResponse.json(
      {
        success: false,
        error: 'Too many submissions. Please wait before trying again.',
      },
      {
        status: 429,
        headers: { 'Retry-After': String(retryAfterSec) },
      }
    );
  }

  try {
    const body = await request.json();

    // Extract and validate fields
    const input: AccessRequestInput = {
      name: body.name,
      email: body.email,
      organization: body.organization || body.department,
      systemName: body.system || body.systemName,
      url: body.url,
      endpoints: body.endpoints,
      sensitivity: body.sensitivity,
      purpose: body.purpose,
    };

    const { request: createdRequest, errors } = await createRequest(input);

    if (errors.length > 0) {
      logAction('access-request.validation-failed', { ip, errorCount: errors.length });
      return NextResponse.json({ success: false, errors }, { status: 400 });
    }

    logAction('access-request.submitted', {
      requestId: createdRequest.id,
      // Log only opaque identifiers, not full email
      emailDomain: createdRequest.email.split('@')[1] ?? 'unknown',
    });

    // Return safe response (no sensitive data)
    return NextResponse.json(
      {
        success: true,
        requestId: createdRequest.id,
        email: createdRequest.email,
        status: createdRequest.status,
        message: 'Your request has been submitted successfully. We will review it and contact you within 2 business days.',
      },
      { status: 201 }
    );
  } catch (error) {
    logError('access-request.submit', error, { ip });
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 });
}
