import NextAuth from 'next-auth';
import { authConfig } from './auth.config';

// Next.js 16 renamed "middleware" to "proxy". It runs before the page renders and
// sends signed-out visitors away from the protected routes in auth.config.ts.
export default NextAuth(authConfig).auth;

export const config = {
  // Skip the API, Next.js internals, and static image files.
  matcher: ['/((?!api|_next/static|_next/image|.*\\.(?:png|jpg|jpeg|svg|ico|webp)$).*)'],
};
