import { NextRequest, NextResponse } from 'next/server';

const SALES2APP_BASE_URL = 'https://app.sales2app.it/api/v1.0';

export async function POST(request: NextRequest) {
  try {
    const { authToken, apiKey } = await request.json();

    if (!apiKey || !authToken) {
      return NextResponse.json(
        { error: 'API key and auth token are required' },
        { status: 400 }
      );
    }

    const response = await fetch(`${SALES2APP_BASE_URL}/${apiKey}/${authToken}/account/logout`);

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        { error: `Sales2App API error: ${response.status} ${response.statusText}`, details: errorText },
        { status: response.status }
      );
    }

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('Sales2App logout proxy error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 