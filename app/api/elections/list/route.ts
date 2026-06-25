import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db/connection';
import Election from '@/models/Election';
import { errorResponse, successResponse } from '@/lib/api/response';

export async function GET(request: NextRequest) {
  try {
    await dbConnect();

    const elections = await Election.find().sort({ createdAt: -1 }).limit(100);

    return NextResponse.json(
      successResponse('Elections fetched successfully', {
        elections: elections.map((e) => ({
          id: e._id,
          title: e.title,
          description: e.description,
          startTime: e.startTime,
          endTime: e.endTime,
          status: e.status,
          totalVotes: e.totalVotes,
          invalidVotes: e.invalidVotes,
        })),
      })
    );
  } catch (error: unknown) {
    console.error('Elections fetch error:', error);
    return NextResponse.json(
      errorResponse('Server error', error instanceof Error ? error.message : 'Unknown error'),
      { status: 500 }
    );
  }
}
