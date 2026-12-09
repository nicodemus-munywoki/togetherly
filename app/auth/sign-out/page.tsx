'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth/client';

export default function SignOutPage() {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function runSignOut() {
      try {
        const result = await authClient.signOut({
          fetchOptions: {
            onSuccess: () => {
              if (!active) return;
              router.replace('/');
              router.refresh();
            },
            onError: (ctx) => {
              if (!active) return;
              setErrorMessage(
                ctx.error?.message || 'Unable to complete sign-out.'
              );
            },
          },
        });

        if (result?.error && active) {
          setErrorMessage(result.error.message || 'Unable to complete sign-out.');
        }
      } catch (err) {
        if (!active) return;
        setErrorMessage(
          err instanceof Error
            ? err.message
            : 'Unexpected response while signing out.'
        );
      }
    }

    runSignOut();

    return () => {
      active = false;
    };
  }, [router]);

  return (
    <div className="flex flex-1 items-center justify-center py-12">
      <div className="max-w-sm rounded-xl border border-border bg-(--surface) px-6 py-5 text-center">
        {errorMessage ? (
          <>
            <p className="text-sm font-medium text-destructive">
              Sign-out failed
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {errorMessage}
            </p>
          </>
        ) : (
          <>
            <p className="text-sm font-medium text-foreground">Signing out...</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Clearing your session and returning home.
            </p>
          </>
        )}
      </div>
    </div>
  );
}