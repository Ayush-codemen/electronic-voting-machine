import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db/connection';
import User from '@/models/User';
import { hashPassword } from '@/lib/auth/password';
import { voterRegisterSchema } from '@/lib/validation/schemas';
import { errorResponse, successResponse } from '@/lib/api/response';

export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    const body = await request.json();
    const validation = voterRegisterSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        errorResponse('Validation failed', validation.error.errors[0]?.message),
        { status: 400 }
      );
    }

    const { 
      name, 
      fathersName, 
      dateOfBirth, 
      gender, 
      aadhaarNumber, 
      voterId, 
      phone, 
      email, 
      address, 
      password 
    } = validation.data;

    // Check if voter already exists
    const existingUser = await User.findOne({
      $or: [
        { aadhaarNumber },
        { voterId },
        { email }
      ]
    });

    if (existingUser) {
      return NextResponse.json(
        errorResponse('Voter already exists with this credentials'),
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create new voter
    const newUser = new User({
      name,
      fathersName,
      dateOfBirth: new Date(dateOfBirth),
      gender,
      aadhaarNumber,
      voterId,
      phone,
      email,
      address,
      password: hashedPassword,
      status: 'pending',
    });

    await newUser.save();

    return NextResponse.json(
      successResponse('Registration successful. Please wait for admin approval.', {
        user: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          voterId: newUser.voterId,
          status: newUser.status,
        },
      }),
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error('Voter registration error:', error);
    return NextResponse.json(
      errorResponse('Server error', error instanceof Error ? error.message : 'Unknown error'),
      { status: 500 }
    );
  }
}
