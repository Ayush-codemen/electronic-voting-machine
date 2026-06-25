import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db/connection';
import User from '@/models/User';
import { requireAuth } from '@/lib/auth/middleware';
import { errorResponse, successResponse } from '@/lib/api/response';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authError = requireAuth('admin')(request);
  if (authError) return authError;

  try {
    await dbConnect();

    const { id } = await params;
    const body = await request.json();
    const { status } = body;

    if (!['approved', 'rejected'].includes(status)) {
      return NextResponse.json(
        errorResponse('Invalid status'),
        { status: 400 }
      );
    }

    const user = await User.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!user) {
      return NextResponse.json(
        errorResponse('User not found'),
        { status: 404 }
      );
    }

    return NextResponse.json(
      successResponse(`User ${status} successfully`, {
        user: {
          id: user._id,
          name: user.name,
          status: user.status,
        },
      })
    );
  } catch (error: unknown) {
    console.error('User approval error:', error);
    return NextResponse.json(
      errorResponse('Server error', error instanceof Error ? error.message : 'Unknown error'),
      { status: 500 }
    );
  }
}
