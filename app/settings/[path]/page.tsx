import { Suspense } from 'react';
import { Settings } from '@/components/auth/settings/settings';
import { Spinner } from '@/components/ui/spinner';

async function SettingsContent({
  params,
}: {
  params: Promise<{ path: string }>;
}) {
  const { path } = await params;
  return <Settings path={path} />;
}

export default function SettingsPage({
  params,
}: {
  params: Promise<{ path: string }>;
}) {
  return (
    <main className="container p-4 md:p-6">
      <Suspense fallback={<div><Spinner /></div>}>
        <SettingsContent params={params} />
      </Suspense>
    </main>
  );
}