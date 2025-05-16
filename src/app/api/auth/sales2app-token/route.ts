import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { userId } = await request.json();

    // TODO: Replace with actual sales2app API integration
    // This is where you would make the API call to sales2app
    const mockToken = {
      token: 'mock-sales2app-token',
      expiresIn: 3600, // 1 hour
    };

    return NextResponse.json(mockToken);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to get sales2app token' },
      { status: 500 }
    );
  }
} 