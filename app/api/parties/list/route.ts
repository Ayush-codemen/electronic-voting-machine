import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db/connection';
import Party from '@/models/Party';
import { errorResponse, successResponse } from '@/lib/api/response';

export async function GET(request: NextRequest) {
  try {
    await dbConnect();

    const parties = await Party.find().sort({ createdAt: -1 });

    return NextResponse.json(
      successResponse('Parties fetched successfully', {
        parties: parties.map((p) => ({
          id: p._id,
          name: p.name,
          symbol: p.symbol,
          symbolImage: p.symbolImage,
          color: p.color,
        })),
      })
    );
  } catch (error: unknown) {
    console.error('Parties fetch error:', error);
    return NextResponse.json(
      errorResponse('Server error', error instanceof Error ? error.message : 'Unknown error'),
      { status: 500 }
    );
  }
}
