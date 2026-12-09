import Link from 'next/link';
import { ArrowRight, Lock, ShieldCheck, Users } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col justify-between gap-12 py-6 sm:py-10">
      {/* Hero */}
      <section className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-(--surface) px-3.5 py-1 text-xs font-medium text-muted-foreground">
          <ShieldCheck className="h-3.5 w-3.5 text-accent" />
          <span>Members-Only Contributions Ledger</span>
        </div>

        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Organize family contributions with{' '}
          <span className="text-accent">clear accountability.</span>
        </h1>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
          The Josephine&apos;s keeps pledges, payments, and balances in one
          place. Ledger records stay private and are only visible to signed-in
          members.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition hover:bg-(--accent-strong)"
          >
            <span>Open Dashboard</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="#how-it-works"
            className="inline-flex items-center justify-center rounded-lg border border-border bg-(--surface) px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-(--surface-elevated)"
          >
            How Access Works
          </Link>
        </div>

        {/* Privacy Notice (No data exposed) */}
        <div className="mt-10 w-full max-w-xl rounded-2xl border border-border bg-(--surface)/90 p-5 text-left">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-(--surface-elevated) text-accent">
              <Lock className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                No public ledger data is displayed here
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Contributor names, pledge amounts, and payment history are
                loaded only after authentication via Neon Managed Auth and
                session verification on the server.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Simple 3-Card Overview */}
      <section
        id="how-it-works"
        className="mx-auto grid w-full max-w-5xl gap-4 sm:grid-cols-3"
      >
        <div className="rounded-xl border border-border bg-(--surface) p-5">
          <Lock className="h-4 w-4 text-accent" />
          <h2 className="mt-3 text-sm font-semibold text-foreground">
            Session-Gated Records
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            Unauthenticated visitors never see member balances or contribution
            rows.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-(--surface) p-5">
          <Users className="h-4 w-4 text-accent" />
          <h2 className="mt-3 text-sm font-semibold text-foreground">
            Pledges &amp; Payments
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            Track committed pledges alongside confirmed payments inside the
            dashboard once signed in.
          </p>
        </div>

        <div className="rounded-xl border border-border bg-(--surface) p-5">
          <ShieldCheck className="h-4 w-4 text-accent" />
          <h2 className="mt-3 text-sm font-semibold text-foreground">
            Neon Postgres Backed
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            Stored directly in Neon Postgres with consistent totals and clear
            history.
          </p>
        </div>
      </section>
    </div>
  );
}