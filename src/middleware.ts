import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken, type GetTokenParams } from 'next-auth/jwt';

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Define params for getToken, making it easier to add cookieName conditionally
  let tokenParams: GetTokenParams = {
    req,
    secret: process.env.NEXTAUTH_SECRET,
  };

  // For production environments like Vercel, NextAuth uses secure cookies
  // Vercel sets NODE_ENV to 'production' automatically
  if (process.env.NODE_ENV === 'production') {
    tokenParams = {
      ...tokenParams,
      // Common secure cookie name prefixes for NextAuth v4/v5.
      // Check your NextAuth version and docs if issues persist.
      // For Auth.js v5+, it might be `authjs.session-token` or `__Secure-authjs.session-token`
      // For older next-auth v4, it was often `__Secure-next-auth.session-token`
      // Assuming a common secure prefix. Adjust if you know your specific cookie name.
      cookieName: '__Secure-authjs.session-token', // Or `__Secure-next-auth.session-token` if using older next-auth
    };
  }

  const token = await getToken(tokenParams);

  const loginUrl = new URL('/login', req.url);
  loginUrl.searchParams.set('from', pathname);

  // Allow access to homepage and login page without a token
  if (pathname === '/' || pathname === '/login') {
    return NextResponse.next();
  }

  // If no token (not logged in) for other routes, redirect to login
  if (!token) {
    return NextResponse.redirect(loginUrl);
  }

  // User is logged in, now check roles based on path
  const userRole = token.role as string;

  // Admin Hub
  if (pathname.startsWith('/hubs')) {
    if (userRole !== 'admin') {
      return NextResponse.redirect(new URL('/', req.url)); // Redirect to home if not admin
    }
    return NextResponse.next();
  }

  // Agency-specific dynamic routes (e.g., /riskfree, /northregion)
  const agencyPathSegment = pathname.split('/')[1]; 

  // Check if it's likely an agency route (not /api, /_next, etc., and not /hubs)
  if (agencyPathSegment && 
      !pathname.startsWith('/api') && 
      !pathname.startsWith('/_next') && 
      !pathname.startsWith('/favicon.ico') &&
      !pathname.startsWith('/hubs') &&
      !pathname.endsWith('.png') && // Basic check for image assets in public
      !pathname.endsWith('.jpg') &&
      !pathname.endsWith('.jpeg') &&
      pathname !== '/') { // Exclude homepage itself from this agency logic block

    if (userRole === 'admin') {
        return NextResponse.next(); // Admin can access any agency page
    }
    if (userRole === 'agency_user') {
        const sessionAgencyNameNormalized = (token.agency as { name?: string })?.name?.toLowerCase().replace(/\s+/g, '');
        if (sessionAgencyNameNormalized === agencyPathSegment.toLowerCase()) {
            return NextResponse.next();
        }
        return NextResponse.redirect(new URL('/', req.url)); // Not their agency
    }
    // If not admin and not agency_user (or role is something else), redirect.
    return NextResponse.redirect(new URL('/', req.url));
  }
  
  return NextResponse.next(); // Allow other paths if not explicitly handled/redirected
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - login page itself (now handled explicitly above, but good to keep in regex for clarity)
     * - public assets (png, jpg)
     * - root / (homepage - now explicitly handled above, matcher will still cover it but logic prevents redirect)
     * This ensures middleware runs on relevant pages like /hubs, /riskfree, etc.
     */
    '/((?!api|_next/static|_next/image|favicon.ico|login|.*\.png$|.*\.jpg$|.*\.jpeg$).*)',
    // The homepage ('/') is matched by the above, but the logic `if (pathname === '/')` handles it.
  ],
}; 