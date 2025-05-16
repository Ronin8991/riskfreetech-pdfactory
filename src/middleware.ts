import { withAuth } from "next-auth/middleware";
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { JWT } from 'next-auth/jwt';

// Define protected routes and their required roles
const protectedRoutes = {
  '/riskfree': ['admin', 'agency_user'],
  '/agency': ['agency_user'],
  '/admin': ['admin'],
};

export default withAuth(
  function middleware(req: NextRequest & { nextauth: { token: JWT | null } }) {
    const { pathname } = req.nextUrl;
    
    // Check if the route is protected
    const isProtectedRoute = Object.keys(protectedRoutes).some(route => 
      pathname.startsWith(route)
    );

    if (!isProtectedRoute) {
      return NextResponse.next();
    }

    // Get the token from the request
    const token = req.nextauth.token;

    if (!token) {
      const loginUrl = new URL('/login', req.url);
      loginUrl.searchParams.set('from', pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Check if user has required role for the route
    const requiredRoles = Object.entries(protectedRoutes).find(([route]) => 
      pathname.startsWith(route)
    )?.[1];

    if (requiredRoles && !requiredRoles.includes(token.role as string)) {
      return NextResponse.redirect(new URL('/', req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token
    },
  }
);

export const config = {
  matcher: [
    '/riskfree/:path*',
    '/agency/:path*',
    '/admin/:path*',
    '/hubs/:path*'
  ]
}; 