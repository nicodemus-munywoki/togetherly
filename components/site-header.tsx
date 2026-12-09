import Link from 'next/link';
import Image from 'next/image';
import { UserButton } from '@/components/auth/user/user-button';
import { getAuthSession } from '@/lib/auth/server'; // keep your existing import path

async function getActiveSession() {
  const { data: session } = await getAuthSession();
  return session?.user ?? null;
}

export function SiteHeaderFallback() {
  return (
    <header className="border-b border-border bg-(--surface)/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 animate-pulse rounded-full bg-(--surface-elevated)" />
          <div className="h-4 w-24 animate-pulse rounded bg-(--surface-elevated)" />
        </div>
        <div className="h-8 w-20 animate-pulse rounded-lg bg-(--surface-elevated)" />
      </div>
    </header>
  );
}

export async function SiteHeader() {
  const user = await getActiveSession();
  const isSignedIn = Boolean(user);

  if (!isSignedIn) {
    return (
      <header className="border-b border-border bg-(--surface)/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-semibold tracking-wide group"
          >
           <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-9 w-9 transition-transform duration-200 group-hover:scale-105"
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="12" fill="#0F172A" />
        <circle cx="15" cy="16" r="4.2" fill="#14B8A6" />
        <circle cx="25" cy="16" r="4.2" fill="#34D399" />
        <path
          d="M9.5 27.5C9.5 24.1863 12.1863 21.5 15.5 21.5H24.5C27.8137 21.5 30.5 24.1863 30.5 27.5V28.5H9.5V27.5Z"
          fill="#FFFFFF"
        />
        <circle cx="31" cy="31" r="4.5" fill="#14B8A6" stroke="#FFFFFF" strokeWidth="1.5" />
      </svg>
      <div className="flex flex-col">
        <span className="text-[19px] font-extrabold tracking-tight text-slate-100 leading-none">
          Togetherly
        </span>
        <span className="mt-1 text-[10px] font-bold tracking-[0.22em] text-teal-600 uppercase">
          CONTRIBUTIONS
        </span>
      </div>
          </Link>

          <Link
            href="/auth/sign-in"
            className="rounded-lg border border-border bg-(--surface-elevated) px-3.5 py-1.5 text-sm font-medium text-foreground transition hover:bg-(--surface)"
          >
            Sign in
          </Link>
        </div>
      </header>
    );
  }

  return (
    <header className="border-b border-border bg-(--surface)/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-sm font-semibold tracking-wide">
          <div className="flex items-center gap-2">
            <Image
              src="/jose.jpg"
              alt="Logo"
              width={45}
              height={45}
              className="rounded-full"
            />
            <span>The Josephine&apos;s</span>
          </div>
        </Link>
        <nav className="flex items-center gap-4">
          <Link href="/dashboard" className="text-sm text-muted-foreground">
            Dashboard
          </Link>
          <UserButton size="icon" />
        </nav>
      </div>
    </header>
  );
}