import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db/connection';
import Officer from '@/models/Officer';
import { comparePassword } from '@/lib/auth/password';
import { generateToken, generateRefreshToken } from '@/lib/auth/jwt';
import { officerLoginSchema } from '@/lib/validation/schemas';
import { errorResponse, successResponse } from '@/lib/api/response';
import { getMockUser, compareMockPassword } from '@/lib/auth/mock-auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validation = officerLoginSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        errorResponse('Validation failed', validation.error.errors[0]?.message),
        { status: 400 }
      );
    }

    const { email, password } = validation.data;
    let officer: any = null;
    let usedMockAuth = false;

    // Try database connection first
    try {
      await dbConnect();
      officer = await Officer.findOne({ email });
      
      if (officer) {
        const isPasswordValid = await comparePassword(password, officer.password);
        if (!isPasswordValid) {
          return NextResponse.json(
            errorResponse('Invalid credentials'),
            { status: 401 }
          );
        }
      }
    } catch (dbError) {
      console.log('Database unavailable, falling back to mock auth');
    }

    // If database failed, try mock auth for development
    if (!officer) {
      const mockUser = getMockUser(email);
      if (!mockUser || mockUser.role !== 'officer') {
        return NextResponse.json(
          errorResponse('Invalid credentials'),
          { status: 401 }
        );
      }

      const isPasswordValid = compareMockPassword(password, mockUser.password);
      if (!isPasswordValid) {
        return NextResponse.json(
          errorResponse('Invalid credentials'),
          { status: 401 }
        );
      }

      usedMockAuth = true;
      officer = mockUser;
    }

    const token = generateToken({
      id: usedMockAuth ? officer.id : officer._id.toString(),
      role: 'officer',
      email: officer.email,
    });

    const refreshToken = generateRefreshToken({
      id: usedMockAuth ? officer.id : officer._id.toString(),
      role: 'officer',
      email: officer.email,
    });

    // Update last login (only if using real database)
    if (!usedMockAuth && officer.save) {
      officer.lastLogin = new Date();
      await officer.save();
    }

    const response = NextResponse.json(
      successResponse('Login successful', {
        token,
        refreshToken,
        officer: {
          id: officer._id,
          name: officer.name,
          email: officer.email,
          electionId: officer.electionId,
        },
      })
    );

    // Set httpOnly cookie
    response.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 15 * 60,
      path: '/',
    });

    response.cookies.set('refresh_token', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60,
      path: '/',
    });

    return response;
  } catch (error: unknown) {
    console.error('Officer login error:', error);
    return NextResponse.json(
      errorResponse('Server error', error instanceof Error ? error.message : 'Unknown error'),
      { status: 500 }
    );
  }
}
