import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db/connection';
import Vote from '@/models/Vote';
import Candidate from '@/models/Candidate';
import Election from '@/models/Election';
import { errorResponse, successResponse } from '@/lib/api/response';

export async function GET(request: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const electionId = searchParams.get('electionId');

    if (!electionId) {
      return NextResponse.json(
        errorResponse('Election ID is required'),
        { status: 400 }
      );
    }

    // Get election details
    const election = await Election.findById(electionId);
    if (!election) {
      return NextResponse.json(
        errorResponse('Election not found'),
        { status: 404 }
      );
    }

    // Get all votes for this election
    const votes = await Vote.find({ electionId });

    // Get all candidates for this election
    const candidates = await Candidate.find({ electionId });

    // Calculate vote counts
    const candidateVotes: Record<string, number> = {};
    candidates.forEach((candidate) => {
      candidateVotes[candidate._id.toString()] = 0;
    });

    votes.forEach((vote) => {
      const candidateId = vote.candidateId.toString();
      if (candidateId in candidateVotes) {
        candidateVotes[candidateId] += 1;
      }
    });

    // Build results with candidate details
    const results = candidates.map((candidate) => ({
      candidateId: candidate._id,
      name: candidate.name,
      partyId: candidate.partyId,
      symbol: candidate.symbol,
      votes: candidateVotes[candidate._id.toString()],
      percentage: election.totalVotes > 0 
        ? ((candidateVotes[candidate._id.toString()] / election.totalVotes) * 100).toFixed(2)
        : 0,
    }));

    // Sort by votes descending
    results.sort((a, b) => b.votes - a.votes);

    return NextResponse.json(
      successResponse('Results fetched successfully', {
        election: {
          id: election._id,
          title: election.title,
          status: election.status,
          totalVotes: election.totalVotes,
          invalidVotes: election.invalidVotes,
        },
        results,
        winner: results.length > 0 ? results[0] : null,
      })
    );
  } catch (error: unknown) {
    console.error('Results fetch error:', error);
    return NextResponse.json(
      errorResponse('Server error', error instanceof Error ? error.message : 'Unknown error'),
      { status: 500 }
    );
  }
}
