// app/middleware.js

import { NextResponse } from 'next/server';
import { BASE_URL } from '@/config';
import { checkToken } from '@/lib/api-clients/auth';
// import createIntlMiddleware from "next-intl/middleware";
// import { routing } from "./i18n/routing";

// Create the internationalization middleware
// const intlMiddleware = createIntlMiddleware(routing);

// Main middleware function
export async function middleware(req) {
  // Handle internationalization first
  // const intlResponse = await intlMiddleware(req);
  // if (intlResponse) return intlResponse;

  return NextResponse.next();

  // console.log("Auth Middleware triggered");
  const authToken = req.cookies.get('auth_token')?.value;
  const currentPath = req.nextUrl.pathname;

  console.log(authToken);

  // Public paths: accessible to everyone (with or without auth)
  const publicPaths = [
    '/',
    '/signup',
    '/login',
    '/forgot-password',
    '/reset-password',
    '/email-verification'
  ];

  // Private paths: accessible to authenticated users (for "user" role)
  const privatePaths = [
    '/dashboard',
    '/dashboard/account'
  ];

  // Auth pages that should redirect to dashboard if user is already logged in
  const authPages = ['/login', '/signup', '/forgot-password'];

  try {
    const response = NextResponse.next();
    response.headers.set('Access-Control-Allow-Credentials', 'true');
    response.headers.set('Access-Control-Allow-Origin', '*');

    // If there's an auth token, verify it
    if (authToken) {
      try {
        const res = await fetch(`${BASE_URL}/auth/me`, {
          headers: {
            'Cookie': `auth_token=${authToken}`,
          },
          credentials: 'include'
        });

        const user = await res.json();

        // If token is valid and user is on auth pages, redirect to dashboard
        if (user.data && authPages.includes(currentPath)) {
          return NextResponse.redirect(new URL('/dashboard', req.url));
        }
      } catch (error) {
        console.error('Token verification failed:', error);
        // If token verification fails, clear token and continue
      }
    } else {
      // only allow public paths
      if (!publicPaths.includes(currentPath)) {
        return NextResponse.redirect(new URL('/', req.url));
      }
    }

    // For all other routes, proceed with normal flow
    return NextResponse.next();

  } catch (error) {
    console.error('Error during API call:', error);
    return NextResponse.next();
  }
}

export const config = {
  matcher: [
    '/((?!api|public|_next/static|_next/image|favicon.ico|logo.*).*)',
  ]
};
