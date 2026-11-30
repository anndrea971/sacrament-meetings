import Link from 'next/link';
import { connection } from 'next/server';
import { auth } from '@/auth';
import { signOutAction } from '@/lib/auth-actions';

/** "Sign in" link for visitors, name + "Sign out" button for a signed-in leader. */
export default async function AuthStatus() {
  // Reading the session depends on the visitor's cookies, so wait for a real request first.
  await connection();
  const session = await auth();

  if (!session?.user) {
    return (
      <Link
        href="/login"
        className="rounded-md border border-brand px-3 py-1 text-sm font-medium text-brand hover:bg-brand-light"
      >
        Sign in
      </Link>
    );
  }

  return (
    <form action={signOutAction} className="flex items-center gap-3">
      <span className="text-sm text-muted">
        Signed in as <strong className="font-semibold text-foreground">{session.user.name}</strong>
      </span>
      <button
        type="submit"
        className="rounded-md border border-brand px-3 py-1 text-sm font-medium text-brand hover:bg-brand-light"
      >
        Sign out
      </button>
    </form>
  );
}
