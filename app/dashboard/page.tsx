// app/dashboard/page.tsx (or a new component file)
import { DashboardContent } from '@/components/dashboard-content';
import { Spinner } from '@/components/ui/spinner';
import { getAuthSession } from '@/lib/auth/server';
import { Suspense } from 'react';

async function DashboardSession() {
  const { data: session } = await getAuthSession();

  if (!session?.user) {
    return <div>Not authenticated</div>;
  }

  return <DashboardContent userId={session.user.id} />;
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="flex h-screen items-center justify-center">
          <Spinner className="size-11" />
        </div>}>
      <DashboardSession />
    </Suspense>
  );
}