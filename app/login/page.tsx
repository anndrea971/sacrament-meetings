import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import LoginForm from '@/components/LoginForm';

export const metadata: Metadata = {
  title: 'Sign in',
  description: 'Sign in to plan, edit, or delete sacrament meeting programs.',
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <section aria-labelledby="login-heading" className="mx-auto max-w-sm py-8">
      <h1 id="login-heading" className="text-3xl font-semibold">
        Leader sign in
      </h1>
      <p className="mt-2 mb-6 text-muted">
        Only ward leaders can create, edit, or delete meetings. Everyone can still view and print the programs.
      </p>
      {/* useSearchParams needs a Suspense boundary */}
      <Suspense fallback={<p className="text-muted">Loading…</p>}>
        <LoginForm />
      </Suspense>
      <Link href="/meetings" className="mt-6 inline-block text-sm font-medium text-brand hover:underline">
        &larr; Back to all meetings
      </Link>
    </section>
  );
}
