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

  // // Public paths: accessible to everyone (with or without auth)
  // const publicPaths = [
  //   '/',
  //   '/signup',
  //   '/login',
  //   '/forgot-password',
  //   '/preise-faq',
  //   '/kontakt',
  //   '/logo',
  //   '/reset-password',
  //   '/email-verification',
  //   '/privacy-policy',
  //   '/terms-and-conditions',
  //   '/impressum',
  //   '/cancel',
  //   '/dpa',
  //   '/success'
  // ];

  // // Private paths: accessible to authenticated users (for "user" role)
  // const privatePaths = [
  //   '/dashboard',
  //   '/dashboard/search',
  //   '/code-verification',
  //   '/dashboard/checkout',
  //   '/dashboard/cv-upload',
  //   '/dashboard/chatbot'
  // ];

  // // Admin paths: accessible only to authenticated users with the admin role
  // const adminPaths = [
  //   '/admin',
  //   '/admin/billing',
  //   '/admin/support',
  //   '/admin/users'
  // ];

  // try {
  //   const response = NextResponse.next();
  //   response.headers.set('Access-Control-Allow-Credentials', 'true');
  //   response.headers.set('Access-Control-Allow-Origin', 'https://example.com');

  //   // If currentPath is public, allow access immediately.
  //   if (publicPaths.includes(currentPath)) {
  //     return NextResponse.next();
  //   }

  //   // If no token and the path is not public, redirect to /login.
  //   if (!authToken) {
  //     return NextResponse.redirect(new URL('/login', req.url));
  //   }

  //   // Verify the token.
  //   const res = await checkToken(authToken);

  //   if (!res.error) {
  //     const userRole = res.data.user.role || "user";

  //     // For admin users: allow any route (public, private, admin).
  //     if (userRole === 'admin') {
  //       return NextResponse.next();
  //     }

  //     // For non-admin (user role): block access to admin paths.
  //     if (userRole === 'user') {
  //       if (adminPaths.includes(currentPath)) {
  //         return NextResponse.redirect(new URL('/dashboard', req.url));
  //       }
  //       // Allow access to private (or any other) paths.
  //       return NextResponse.next();
  //     }
  //   } else {
  //     return NextResponse.redirect(new URL('/login', req.url));
  //   }
  // } catch (error) {
  //   console.error('Error during API call:', error);
  //   if (currentPath !== '/') {
  //     return NextResponse.redirect(new URL('/', req.url));
  //   }
  // }

  // return NextResponse.next();
  // } catch (error) {
  // console.error('Error in middleware:', error);
  // return NextResponse.redirect(new URL('/', req.url));
  // }
}

export const config = {
  matcher: [
    // Locale routes
    // '/',
    // // '/(de|en)/:path*',
    // // Auth routes
    '/((?!api|public|_next/static|_next/image|favicon.ico|logo.*).*)',
    // // '/fa',
    // '/dashboard',
    // '/signup',
    // '/admin'
  ]
};
