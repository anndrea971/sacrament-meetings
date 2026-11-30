import type { NextAuthConfig } from 'next-auth';

/**
 * Routes only a signed-in leader may open:
 *   /meetings/new            (create form)
 *   /meetings/<id>/edit      (edit form)
 * Everything else (home, meeting list, meeting programs) stays public.
 */
const PROTECTED_PATHS = [/^\/meetings\/new\/?$/, /^\/meetings\/[^/]+\/edit\/?$/];

export function isProtectedPath(pathname: string): boolean {
  return PROTECTED_PATHS.some((pattern) => pattern.test(pathname));
}

// This file runs in the proxy, so it must not import bcrypt or the database.
export const authConfig = {
  pages: {
    signIn: '/login',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = Boolean(auth?.user);

      if (isProtectedPath(nextUrl.pathname)) {
        return isLoggedIn; // false sends the visitor to /login
      }

      // A signed-in leader has no reason to see the login form again.
      if (isLoggedIn && nextUrl.pathname === '/login') {
        return Response.redirect(new URL('/meetings', nextUrl));
      }

      return true;
    },
  },
  providers: [], // added in auth.ts
} satisfies NextAuthConfig;
