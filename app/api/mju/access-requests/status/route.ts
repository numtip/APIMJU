// app/api/mju/access-requests/status/route.ts
// GET endpoint for checking request status
import { NextRequest, NextResponse } from 'next/server';
import { getRequestStatus, getRequestStats } from '@/lib/access-requests';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const requestId = searchParams.get('id');
    const email = searchParams.get('email');

    // If no parameters provided, return error
    if (!requestId || !email) {
      return NextResponse.json(
        { success: false, error: 'Request ID and email are required' },
        { status: 400 }
      );
    }

    // Look up request
    const { request: foundRequest, error } = await getRequestStatus(requestId, email);

    if (error || !foundRequest) {
      return NextResponse.json(
        { success: false, error: 'Request not found. Please check your request ID and email.' },
        { status: 404 }
      );
    }

    // Return safe response (no sensitive data)
    return NextResponse.json({
      success: true,
      requestId: foundRequest.id,
      email: foundRequest.email,
      systemName: foundRequest.systemName,
      status: foundRequest.status,
      createdAt: foundRequest.createdAt,
      updatedAt: foundRequest.updatedAt,
      statusDisplay: getStatusDisplay(foundRequest.status),
      message: getStatusMessage(foundRequest.status),
    });
  } catch (error) {
    console.error('Error checking request status:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

function getStatusDisplay(status: string): string {
  const displays: Record<string, string> = {
    submitted: 'Submitted',
    under_review: 'Under Review',
    approved: 'Approved',
    rejected: 'Rejected',
  };
  return displays[status] || status;
}

function getStatusMessage(status: string): string {
  const messages: Record<string, string> = {
    submitted: 'Your request has been submitted and is awaiting initial review.',
    under_review: 'Your request is being reviewed by our team. We will contact you soon.',
    approved: 'Your request has been approved! Check your email for API credentials and documentation.',
    rejected: 'Unfortunately, your request was not approved. Please contact support for more information.',
  };
  return messages[status] || 'Status unknown';
}

export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 });
}
