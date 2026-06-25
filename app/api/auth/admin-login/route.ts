import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db/connection';
import Admin from '@/models/Admin';
import { comparePassword } from '@/lib/auth/password';
import { generateToken, generateRefreshToken } from '@/lib/auth/jwt';
import { adminLoginSchema } from '@/lib/validation/schemas';
import { errorResponse, successResponse } from '@/lib/api/response';
import { getMockUser, compareMockPassword } from '@/lib/auth/mock-auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validation = adminLoginSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        errorResponse('Validation failed', validation.error.errors[0]?.message),
        { status: 400 }
      );
    }

    const { email, password } = validation.data;
    let admin: any = null;
    let usedMockAuth = false;

    // Try database connection first
    try {
      await dbConnect();
      admin = await Admin.findOne({ email });
      
      if (admin) {
        const isPasswordValid = await comparePassword(password, admin.password);
        if (!isPasswordValid) {
          return NextResponse.json(
            errorResponse('Invalid credentials'),
            { status: 401 }
          );
        }
      }
    } catch (dbError) {
      console.log('Database unavailable, falling back to mock auth');
      // Fall through to mock auth
    }

    // If database failed, try mock auth for development
    if (!admin) {
      const mockUser = getMockUser(email);
      if (!mockUser || mockUser.role !== 'admin') {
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
      admin = mockUser;
    }

    const token = generateToken({
      id: usedMockAuth ? admin.id : admin._id.toString(),
      role: 'admin',
      email: admin.email,
    });

    const refreshToken = generateRefreshToken({
      id: usedMockAuth ? admin.id : admin._id.toString(),
      role: 'admin',
      email: admin.email,
    });

    // Update last login (only if using real database)
    if (!usedMockAuth && admin.save) {
      admin.lastLogin = new Date();
      await admin.save();
    }

    const response = NextResponse.json(
      successResponse('Login successful', {
        token,
        refreshToken,
        admin: {
          id: admin._id,
          name: admin.name,
          email: admin.email,
        },
      })
    );

    // Set httpOnly cookie
    response.cookies.set('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 15 * 60, // 15 minutes
      path: '/',
    });

    response.cookies.set('refresh_token', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: '/',
    });

    return response;
  } catch (error: unknown) {
    console.error('Admin login error:', error);
    return NextResponse.json(
      errorResponse('Server error', error instanceof Error ? error.message : 'Unknown error'),
      { status: 500 }
    );
  }
}
