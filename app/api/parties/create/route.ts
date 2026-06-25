import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db/connection';
import Party from '@/models/Party';
import { requireAuth } from '@/lib/auth/middleware';
import { createPartySchema } from '@/lib/validation/schemas';
import { errorResponse, successResponse } from '@/lib/api/response';

export async function POST(request: NextRequest) {
  const authError = requireAuth('admin')(request);
  if (authError) return authError;

  try {
    await dbConnect();

    const body = await request.json();
    const validation = createPartySchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        errorResponse('Validation failed', validation.error.errors[0]?.message),
        { status: 400 }
      );
    }

    const { name, symbol, color } = validation.data;

    // Check if party already exists
    const existingParty = await Party.findOne({ name });
    if (existingParty) {
      return NextResponse.json(
        errorResponse('Party already exists'),
        { status: 409 }
      );
    }

    const newParty = new Party({
      name,
      symbol,
      color,
    });

    await newParty.save();

    return NextResponse.json(
      successResponse('Party created successfully', {
        party: {
          id: newParty._id,
          name: newParty.name,
          symbol: newParty.symbol,
          color: newParty.color,
        },
      }),
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error('Party creation error:', error);
    return NextResponse.json(
      errorResponse('Server error', error instanceof Error ? error.message : 'Unknown error'),
      { status: 500 }
    );
  }
}
