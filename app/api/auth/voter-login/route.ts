import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db/connection';
import User from '@/models/User';
import { comparePassword } from '@/lib/auth/password';
import { generateToken, generateRefreshToken } from '@/lib/auth/jwt';
import { voterLoginSchema } from '@/lib/validation/schemas';
import { errorResponse, successResponse } from '@/lib/api/response';
import { getMockUser, compareMockPassword } from '@/lib/auth/mock-auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validation = voterLoginSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        errorResponse('Validation failed', validation.error.errors[0]?.message),
        { status: 400 }
      );
    }

    const { voterId, password } = validation.data;
    let user: any = null;
    let usedMockAuth = false;

    // Try database connection first
    try {
      await dbConnect();
      user = await User.findOne({ voterId });
      
      if (user) {
        if (user.status !== 'approved') {
          return NextResponse.json(
            errorResponse(
              `Cannot login. Your account status is: ${user.status}`,
              'Account not approved'
            ),
            { status: 403 }
          );
        }

        const isPasswordValid = await comparePassword(password, user.password);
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
    if (!user) {
      const mockUser = getMockUser(voterId);
      if (!mockUser || mockUser.role !== 'voter') {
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
      user = mockUser;
    }

    const token = generateToken({
      id: usedMockAuth ? user.id : user._id.toString(),
      role: 'voter',
      email: user.email,
    });

    const refreshToken = generateRefreshToken({
      id: usedMockAuth ? user.id : user._id.toString(),
      role: 'voter',
      email: user.email,
    });

    const response = NextResponse.json(
      successResponse('Login successful', {
        token,
        refreshToken,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          voterId: user.voterId,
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
    console.error('Voter login error:', error);
    return NextResponse.json(
      errorResponse('Server error', error instanceof Error ? error.message : 'Unknown error'),
      { status: 500 }
    );
  }
}
