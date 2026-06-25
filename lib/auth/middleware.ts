import { NextRequest, NextResponse } from 'next/server';
import { verifyToken, TokenPayload, decodeToken } from './jwt';

export function getTokenFromRequest(request: NextRequest): string | null {
  const authHeader = request.headers.get('authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.slice(7);
}

export function getTokenFromCookie(request: NextRequest): string | null {
  const token = request.cookies.get('auth_token')?.value;
  return token || null;
}

export function verifyAuth(request: NextRequest): {
  valid: boolean;
  payload?: TokenPayload;
  error?: string;
} {
  const token = getTokenFromCookie(request) || getTokenFromRequest(request);

  if (!token) {
    return { valid: false, error: 'No token provided' };
  }

  try {
    const payload = verifyToken(token);
    return { valid: true, payload };
  } catch (error) {
    return { valid: false, error: 'Invalid token' };
  }
}

export function requireAuth(role?: 'admin' | 'officer' | 'voter') {
  return (request: NextRequest) => {
    const auth = verifyAuth(request);

    if (!auth.valid) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized', error: auth.error },
        { status: 401 }
      );
    }

    if (role && auth.payload?.role !== role) {
      return NextResponse.json(
        { success: false, message: 'Forbidden', error: 'Insufficient permissions' },
        { status: 403 }
      );
    }

    return null;
  };
}
