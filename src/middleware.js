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
    '/email-verification',
    '/dashboard',
    '/dashboard/account',
    '/google'
  ];

  // Private paths: accessible to authenticated users (for "user" role)
  const privatePaths = [
    '/dashboard',
    '/dashboard/account'
  ];

  try {
    const response = NextResponse.next();
    response.headers.set('Access-Control-Allow-Credentials', 'true');
    response.headers.set('Access-Control-Allow-Origin', '*');

    // If currentPath is public, allow access immediately.
    if (publicPaths.includes(currentPath)) {
      return NextResponse.next();
    }

    // if authtoken is not present, redirect to login
    if (authToken) {
      const res = await fetch(`${BASE_URL}/api/auth/me`, {
        //add cookie auth_token to the request
        headers: {
          'Cookie': `auth_token=${authToken}`,
        },
        credentials: 'include'
      });

      const user = await res.json();
      console.log(user);

      if (!user.data) {
        return NextResponse.redirect(new URL('/login', req.url));
      }

      return NextResponse.next();
    }

    return NextResponse.redirect(new URL('/login', req.url));
  } catch (error) {
    console.error('Error during API call:', error);
    if (currentPath !== '/') {
      return NextResponse.redirect(new URL('/', req.url));
    }
    return NextResponse.next();
  }
}

export const config = {
  matcher: [
    '/((?!api|public|_next/static|_next/image|favicon.ico|logo.*).*)',
  ]
};
