import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  const loginUrl = new URL('/login', req.url);
  loginUrl.searchParams.set('from', pathname);

  // If no token (not logged in), redirect to login for all matched routes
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
      !pathname.startsWith('/login') &&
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
     * - login page itself
     * - public assets (png, jpg)
     * - root / (homepage)
     * This ensures middleware runs on relevant pages like /hubs, /riskfree, etc.
     */
    '/((?!api|_next/static|_next/image|favicon.ico|login|.*\.png$|.*\.jpg$|.*\.jpeg$).*)',
    // Exclude the root path from the generic matcher if you want it always public,
    // or handle it specifically if it needs auth but different rules.
    // If you want to specifically EXCLUDE the homepage, you can't easily do it with just this regex if homepage is '/'
    // The logic inside the middleware now has `pathname !== '/'` to avoid applying agency logic to homepage.
  ],
}; 