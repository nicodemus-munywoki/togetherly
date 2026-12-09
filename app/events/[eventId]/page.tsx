import { Suspense } from 'react';
import { notFound, redirect } from 'next/navigation';
import { EventDetailsPageContent } from '@/components/event-detail-content';
import { getAuthSession } from '@/lib/auth/server';
import { Spinner } from '@/components/ui/spinner';

async function AuthenticatedEventDetails({
  paramsPromise,
}: {
  paramsPromise: Promise<{ eventId: string }>;
}) {
  const { eventId } = await paramsPromise;

  if (!eventId) {
    notFound();
  }

  const session = await getAuthSession();
  const userId = session?.data?.user?.id;

  if (!userId) {
    redirect('/sign-in');
  }

  return <EventDetailsPageContent userId={userId} eventId={eventId} />;
}

export default function EventDetailsPage({
  params,
}: {
  params: Promise<{ eventId: string }>;
}) {
  return (
    <Suspense fallback={<div className="flex h-screen items-center justify-center"><Spinner className= 'size-11' /></div>}>
      <AuthenticatedEventDetails paramsPromise={params} />
    </Suspense>
  );
}