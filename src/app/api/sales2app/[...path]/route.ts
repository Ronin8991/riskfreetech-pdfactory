import { NextRequest, NextResponse } from 'next/server';

const SALES2APP_BASE_URL = 'https://app.sales2app.it/api/v1.0';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  try {
    const { searchParams } = new URL(request.url);
    const apiKey = searchParams.get('apiKey');
    const authToken = searchParams.get('authToken');

    if (!apiKey || !authToken) {
      return NextResponse.json(
        { error: 'API key and auth token are required' },
        { status: 400 }
      );
    }

    // Remove apiKey and authToken from search params before forwarding
    searchParams.delete('apiKey');
    searchParams.delete('authToken');

    // Await the params
    const resolvedParams = await params;
    
    // Reconstruct the path
    const path = resolvedParams.path.join('/');
    const queryString = searchParams.toString();
    const url = `${SALES2APP_BASE_URL}/${apiKey}/${authToken}/${path}${queryString ? '?' + queryString : ''}`;

    const response = await fetch(url);

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        { error: `Sales2App API error: ${response.status} ${response.statusText}`, details: errorText },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);

  } catch (error) {
    console.error('Sales2App proxy error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  try {
    const body = await request.json();
    const { apiKey, authToken, ...requestData } = body;

    if (!apiKey || !authToken) {
      return NextResponse.json(
        { error: 'API key and auth token are required' },
        { status: 400 }
      );
    }

    // Await the params
    const resolvedParams = await params;

    // Reconstruct the path
    const path = resolvedParams.path.join('/');
    const url = `${SALES2APP_BASE_URL}/${apiKey}/${authToken}/${path}`;

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestData)
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        { error: `Sales2App API error: ${response.status} ${response.statusText}`, details: errorText },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);

  } catch (error) {
    console.error('Sales2App proxy error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 