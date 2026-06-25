import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db/connection';
import User from '@/models/User';
import { errorResponse, successResponse } from '@/lib/api/response';

export async function GET(request: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = 50;

    const skip = (page - 1) * limit;
    const filter = status ? { status } : {};

    const [users, total] = await Promise.all([
      User.find(filter).skip(skip).limit(limit).sort({ createdAt: -1 }),
      User.countDocuments(filter),
    ]);

    return NextResponse.json(
      successResponse('Users fetched successfully', {
        users: users.map((u) => ({
          id: u._id,
          name: u.name,
          email: u.email,
          voterId: u.voterId,
          aadhaarNumber: u.aadhaarNumber,
          phone: u.phone,
          status: u.status,
          createdAt: u.createdAt,
        })),
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      })
    );
  } catch (error: unknown) {
    console.error('Users fetch error:', error);
    return NextResponse.json(
      errorResponse('Server error', error instanceof Error ? error.message : 'Unknown error'),
      { status: 500 }
    );
  }
}
