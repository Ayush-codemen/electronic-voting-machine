import { NextRequest, NextResponse } from 'next/server';
import { verifyRefreshToken, generateToken } from '@/lib/auth/jwt';
import { errorResponse, successResponse } from '@/lib/api/response';

export async function POST(request: NextRequest) {
  try {
    const refreshToken = request.cookies.get('refresh_token')?.value;

    if (!refreshToken) {
      return NextResponse.json(
        errorResponse('Refresh token not found'),
        { status: 401 }
      );
    }

    const payload = verifyRefreshToken(refreshToken);

    const newToken = generateToken({
      id: payload.id,
      role: payload.role,
      email: payload.email,
    });

    const response = NextResponse.json(
      successResponse('Token refreshed', { token: newToken })
    );

    response.cookies.set('auth_token', newToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 15 * 60,
      path: '/',
    });

    return response;
  } catch (error: unknown) {
    console.error('Token refresh error:', error);
    return NextResponse.json(
      errorResponse('Invalid refresh token'),
      { status: 401 }
    );
  }
}
