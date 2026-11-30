import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import { auth } from '@/auth';
import DeleteMeetingButton from '@/components/DeleteMeetingButton';
import MeetingDetail from '@/components/MeetingDetail';
import PrintButton from '@/components/PrintButton';
import { MEETING_TYPE_LABELS } from '@/components/meeting-labels';
import { formatMeetingDate } from '@/lib/dates';
import { getMeetingById } from '@/lib/meetings-db';

// Each program gets its own title and description, built from the meeting's data.
export async function generateMetadata({ params }: PageProps<'/meetings/[id]'>): Promise<Metadata> {
  await connection();
  const { id } = await params;
  const meeting = /^\d+$/.test(id) ? await getMeetingById(Number(id)) : undefined;

  if (!meeting) {
    return { title: 'Meeting not found', robots: { index: false } };
  }

  const date = formatMeetingDate(meeting.date);
  const type = MEETING_TYPE_LABELS[meeting.meetingType];
  const title = `${type} meeting, ${date}`;
  const description = `Program for the ${type.toLowerCase()} sacrament meeting on ${date}. Presiding: ${meeting.presiding}. Conducting: ${meeting.conducting}.`;

  return {
    title,
    description,
    // Setting openGraph here replaces the site-wide one, so repeat the shared image.
    openGraph: {
      title,
      description,
      type: 'article',
      siteName: 'Sacrament Meeting Planner',
      images: [
        {
          url: '/opengraph-image.png',
          width: 1200,
          height: 630,
          alt: 'Sacrament Meeting Planner: plan, review, and print Sunday programs for your ward.',
        },
      ],
    },
  };
}

export default async function MeetingPage({ params }: PageProps<'/meetings/[id]'>) {
  await connection();
  const { id } = await params;

  // Same rule as the API route: ids are whole numbers.
  if (!/^\d+$/.test(id)) {
    notFound();
  }

  const meeting = await getMeetingById(Number(id));

  if (!meeting) {
    notFound();
  }

  // Edit and Delete are only for a signed-in leader. The server actions check again.
  const canManage = Boolean((await auth())?.user);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link href="/meetings" className="text-sm font-medium text-brand hover:underline">
          &larr; Back to all meetings
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          {canManage && (
            <>
              <Link
                href={`/meetings/${meeting.id}/edit`}
                className="rounded-md border border-brand px-3 py-1 text-sm font-medium text-brand hover:bg-brand-light"
              >
                Edit
              </Link>
              <DeleteMeetingButton id={meeting.id} label={formatMeetingDate(meeting.date)} />
            </>
          )}
          <PrintButton />
        </div>
      </div>
      <MeetingDetail meeting={meeting} />
    </div>
  );
}
