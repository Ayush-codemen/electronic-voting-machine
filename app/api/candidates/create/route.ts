import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db/connection';
import Candidate from '@/models/Candidate';
import { requireAuth } from '@/lib/auth/middleware';
import { createCandidateSchema } from '@/lib/validation/schemas';
import { errorResponse, successResponse } from '@/lib/api/response';

export async function POST(request: NextRequest) {
  const authError = requireAuth('admin')(request);
  if (authError) return authError;

  try {
    await dbConnect();

    const body = await request.json();
    const validation = createCandidateSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        errorResponse('Validation failed', validation.error.errors[0]?.message),
        { status: 400 }
      );
    }

    const { 
      name, 
      partyId, 
      electionId, 
      symbol, 
      manifesto, 
      education, 
      criminalCases, 
      assets, 
      age, 
      experience 
    } = validation.data;

    const newCandidate = new Candidate({
      name,
      partyId,
      electionId,
      symbol,
      manifesto,
      education,
      criminalCases,
      assets,
      age,
      experience,
    });

    await newCandidate.save();

    return NextResponse.json(
      successResponse('Candidate created successfully', {
        candidate: {
          id: newCandidate._id,
          name: newCandidate.name,
          partyId: newCandidate.partyId,
          electionId: newCandidate.electionId,
        },
      }),
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error('Candidate creation error:', error);
    return NextResponse.json(
      errorResponse('Server error', error instanceof Error ? error.message : 'Unknown error'),
      { status: 500 }
    );
  }
}
