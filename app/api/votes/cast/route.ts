import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db/connection';
import Vote from '@/models/Vote';
import User from '@/models/User';
import Election from '@/models/Election';
import { verifyAuth } from '@/lib/auth/middleware';
import { generateVoterIdHash, generateReceiptId } from '@/lib/encryption/voter';
import { castVoteSchema } from '@/lib/validation/schemas';
import { errorResponse, successResponse } from '@/lib/api/response';

export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    const auth = verifyAuth(request);
    if (!auth.valid) {
      return NextResponse.json(
        errorResponse('Unauthorized'),
        { status: 401 }
      );
    }

    const body = await request.json();
    const validation = castVoteSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        errorResponse('Validation failed', validation.error.errors[0]?.message),
        { status: 400 }
      );
    }

    const { candidateId, electionId } = validation.data;

    // Get user details
    const user = await User.findById(auth.payload?.id);
    if (!user) {
      return NextResponse.json(
        errorResponse('User not found'),
        { status: 404 }
      );
    }

    if (user.status !== 'approved') {
      return NextResponse.json(
        errorResponse('Your account is not approved for voting'),
        { status: 403 }
      );
    }

    // Check election exists and is active
    const election = await Election.findById(electionId);
    if (!election) {
      return NextResponse.json(
        errorResponse('Election not found'),
        { status: 404 }
      );
    }

    const now = new Date();
    if (now < election.startTime || now > election.endTime) {
      return NextResponse.json(
        errorResponse('Voting is not currently active for this election'),
        { status: 400 }
      );
    }

    // Check if voter has already voted
    const voterHash = generateVoterIdHash(user.voterId);
    const existingVote = await Vote.findOne({
      voterIdHash: voterHash,
      electionId,
    });

    if (existingVote) {
      return NextResponse.json(
        errorResponse('You have already voted in this election'),
        { status: 400 }
      );
    }

    // Generate receipt ID
    const receiptId = generateReceiptId();

    // Create vote
    const newVote = new Vote({
      voterIdHash: voterHash,
      candidateId,
      electionId,
      receiptId,
      timestamp: new Date(),
    });

    await newVote.save();

    // Update election vote count
    election.totalVotes += 1;
    await election.save();

    // Mark user as voted
    user.status = 'voted';
    user.lastVotedElectionId = electionId;
    await user.save();

    return NextResponse.json(
      successResponse('Vote cast successfully', {
        receiptId,
        timestamp: new Date(),
        message: 'Your vote has been registered. Please save this receipt for your records.',
      }),
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error('Vote casting error:', error);
    return NextResponse.json(
      errorResponse('Server error', error instanceof Error ? error.message : 'Unknown error'),
      { status: 500 }
    );
  }
}
