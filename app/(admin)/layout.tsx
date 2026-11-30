import { Suspense, type ReactNode } from 'react';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import { auth } from '@/auth';

/**
 * Second line of defense. The proxy already redirects signed-out visitors,
 * but every admin page also checks the session itself.
 */
async function RequireLeader({ children }: { children: ReactNode }) {
  await connection();
  const session = await auth();
  if (!session?.user) {
    redirect('/login');
  }
  return children;
}

export default function AdminLayout({ children }: LayoutProps<'/'>) {
  return (
    <div>
      <p className="mb-6 rounded-md bg-brand-light px-3 py-2 text-sm text-brand-dark print:hidden">
        Leader tools. Only signed-in leaders can change meetings.
      </p>
      <Suspense fallback={<p className="text-muted">Checking sign-in…</p>}>
        <RequireLeader>{children}</RequireLeader>
      </Suspense>
    </div>
  );
}
