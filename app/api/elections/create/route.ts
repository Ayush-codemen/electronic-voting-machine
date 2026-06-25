import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db/connection';
import Election from '@/models/Election';
import { requireAuth } from '@/lib/auth/middleware';
import { createElectionSchema } from '@/lib/validation/schemas';
import { errorResponse, successResponse } from '@/lib/api/response';

export async function POST(request: NextRequest) {
  const authError = requireAuth('admin')(request);
  if (authError) return authError;

  try {
    await dbConnect();

    const body = await request.json();
    const validation = createElectionSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        errorResponse('Validation failed', validation.error.errors[0]?.message),
        { status: 400 }
      );
    }

    const { title, description, startTime, endTime } = validation.data;

    const newElection = new Election({
      title,
      description,
      startTime: new Date(startTime),
      endTime: new Date(endTime),
      status: 'draft',
    });

    await newElection.save();

    return NextResponse.json(
      successResponse('Election created successfully', {
        election: {
          id: newElection._id,
          title: newElection.title,
          status: newElection.status,
        },
      }),
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error('Election creation error:', error);
    return NextResponse.json(
      errorResponse('Server error', error instanceof Error ? error.message : 'Unknown error'),
      { status: 500 }
    );
  }
}
