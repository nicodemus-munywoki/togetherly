import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { createContributionAction } from '@/lib/actions/contributions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import Link from 'next/link';

const inputClass =
  'w-full rounded-xl border border-white/10 bg-white/6 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 transition-all duration-200 focus:border-indigo-400/50 focus:bg-white/9 focus:outline-none focus:ring-2 focus:ring-indigo-500/30';

export default function NewContributionPage({
  searchParams,
}: {
  searchParams: Promise<{ eventId?: string }>;
}) {
  return (
    <Suspense fallback={<FormSkeleton />}>
      <NewContributionForm searchParams={searchParams} />
    </Suspense>
  );
}

async function NewContributionForm({
  searchParams,
}: {
  searchParams: Promise<{ eventId?: string }>;
}) {
  const { eventId } = await searchParams;
  if (!eventId) notFound();

  const [event, members] = await Promise.all([
    prisma.event.findUnique({
      where: { id: eventId },
      select: { id: true, title: true },
    }),
    prisma.member.findMany({
      orderBy: [{ firstName: 'asc' }, { lastName: 'asc' }],
      select: { id: true, firstName: true, lastName: true },
    }),
  ]);

  if (!event) notFound();

  return (
    <div className='mx-auto flex w-full max-w-2xl items-center justify-center'>
      <Card className='flex w-full max-w-md flex-col gap-6 rounded-2xl border border-white/15 bg-white/4 shadow-2xl backdrop-blur-xl sm:p-10'>
        <CardHeader>
          <CardTitle className='bg-linear-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent'>
            New Contribution
          </CardTitle>
          <p className='text-sm text-muted-foreground'>
            for <span className='font-medium text-white'>{event.title}</span>
          </p>
        </CardHeader>

        <CardContent>
          <form action={createContributionAction}>
            {/* eventId comes from the URL — hidden, not user-editable */}
            <input type='hidden' name='eventId' value={event.id} />

            <FieldGroup>
              <Field>
                <div className='flex items-center justify-between'>
                  <FieldLabel
                    htmlFor='contributorId'
                    className='text-slate-800 dark:text-slate-200'
                  >
                    Contributor
                  </FieldLabel>
                  <Link
                    href='/members/new'
                    className='text-xs text-indigo-400 hover:underline'
                  >
                    + Add new member
                  </Link>
                </div>
                <select
                  id='contributorId'
                  name='contributorId'
                  required
                  defaultValue=''
                  className={inputClass}
                >
                  <option value='' disabled>
                    Select a member
                  </option>
                  {members.map((m) => (
                    <option key={m.id} value={m.id} className='text-slate-900'>
                      {[m.firstName, m.lastName].filter(Boolean).join(' ') ||
                        'Unnamed Member'}
                    </option>
                  ))}
                </select>
              </Field>

              <Field>
                <FieldLabel
                  htmlFor='amount'
                  className='text-slate-800 dark:text-slate-200'
                >
                  Amount (Ksh)
                </FieldLabel>
                <Input
                  id='amount'
                  type='number'
                  name='amount'
                  step='0.01'
                  min='0.01'
                  placeholder='0.00'
                  required
                  className={inputClass}
                />
              </Field>

              <div className='flex items-center gap-4'>
                <Button variant='default' type='submit'>
                  Add Contribution
                </Button>
                <Button variant='secondary'>
                  <Link href={`/events/${event.id}`}>Cancel</Link>
                </Button>
              </div>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

function FormSkeleton() {
  return (
    <div className='mx-auto flex w-full max-w-2xl items-center justify-center'>
      <Card className='flex w-full max-w-md flex-col gap-6 rounded-2xl border border-white/15 bg-white/4 shadow-2xl backdrop-blur-xl sm:p-10'>
        <CardHeader>
          <CardTitle className='bg-linear-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent'>
            New Contribution
          </CardTitle>
          <div className='h-4 w-40 animate-pulse rounded bg-white/10' />
        </CardHeader>
        <CardContent>
          <div className='space-y-4'>
            <div className='h-10 animate-pulse rounded-xl bg-white/10' />
            <div className='h-10 animate-pulse rounded-xl bg-white/10' />
            <div className='h-10 w-40 animate-pulse rounded-xl bg-white/10' />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}