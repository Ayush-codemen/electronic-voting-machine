import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db/connection';
import Candidate from '@/models/Candidate';
import { errorResponse, successResponse } from '@/lib/api/response';

export async function GET(request: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const electionId = searchParams.get('electionId');

    const filter = electionId ? { electionId } : {};
    const candidates = await Candidate.find(filter).sort({ createdAt: -1 });

    return NextResponse.json(
      successResponse('Candidates fetched successfully', {
        candidates: candidates.map((c) => ({
          id: c._id,
          name: c.name,
          partyId: c.partyId,
          electionId: c.electionId,
          symbol: c.symbol,
          manifesto: c.manifesto,
          education: c.education,
          criminalCases: c.criminalCases,
          assets: c.assets,
          age: c.age,
          experience: c.experience,
          image: c.image,
        })),
      })
    );
  } catch (error: unknown) {
    console.error('Candidates fetch error:', error);
    return NextResponse.json(
      errorResponse('Server error', error instanceof Error ? error.message : 'Unknown error'),
      { status: 500 }
    );
  }
}
