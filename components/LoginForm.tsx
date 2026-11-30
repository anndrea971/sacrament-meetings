'use client';

import { useActionState } from 'react';
import { useSearchParams } from 'next/navigation';
import { authenticate } from '@/lib/auth-actions';

export default function LoginForm() {
  const searchParams = useSearchParams();
  // Auth.js adds ?callbackUrl=... when it sends someone here from a protected page.
  const callbackUrl = searchParams.get('callbackUrl') ?? '';
  const [errorMessage, formAction, isPending] = useActionState(authenticate, undefined);

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="redirectTo" value={callbackUrl} />

      <div>
        <label htmlFor="email" className="block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          aria-describedby="login-error"
          className="mt-1 block w-full rounded-md border border-line bg-surface px-3 py-2 shadow-sm"
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          aria-describedby="login-error"
          className="mt-1 block w-full rounded-md border border-line bg-surface px-3 py-2 shadow-sm"
        />
      </div>

      <div id="login-error" aria-live="polite" className="min-h-6 text-sm font-medium text-red-700">
        {errorMessage && <p role="alert">{errorMessage}</p>}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-md bg-brand px-4 py-2 font-medium text-white hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  );
}
