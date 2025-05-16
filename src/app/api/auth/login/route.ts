import { NextResponse } from 'next/server';
import { validateUser } from '@/lib/auth';
import { LoginCredentials } from '@/types/auth';

export async function POST(request: Request) {
  try {
    const credentials: LoginCredentials = await request.json();
    
    // Validate user credentials
    const user = await validateUser(credentials.email, credentials.password);
    
    if (!user) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Set session cookie
    const response = NextResponse.json(user);
    response.cookies.set('session', JSON.stringify(user), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 1 week
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 500 }
    );
  }
} 