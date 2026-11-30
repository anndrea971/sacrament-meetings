import Link from 'next/link';
import { connection } from 'next/server';
import { auth } from '@/auth';

/** The "New meeting" button, shown only to a signed-in leader. */
export default async function NewMeetingLink() {
  await connection();
  const session = await auth();
  if (!session?.user) {
    return null;
  }
  return (
    <Link
      href="/meetings/new"
      className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-dark"
    >
      New meeting
    </Link>
  );
}
