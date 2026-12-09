// app/members/page.tsx
import { Suspense } from 'react';
import { prisma } from '@/lib/prisma';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function MembersPage() {
  return (
    <div className='flex flex-col gap-6'>
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <div>
          <h1 className='text-2xl font-semibold tracking-tight'>Members</h1>
          <p className='text-sm text-muted-foreground'>
            Showing members and their contributions counts.
          </p>
        </div>
        <div className='flex gap-2'>
          <Button variant='default'>
            <Link href='/members/new'>Add Member</Link>
          </Button>
          <Button variant='default'>
            <Link href='/dashboard'>Back</Link>
          </Button>
        </div>
      </div>

      <Suspense fallback={<MembersListSkeleton />}>
        <MembersList />
      </Suspense>
    </div>
  );
}

async function MembersList() {
  const members = await prisma.member.findMany({
    orderBy: [{ firstName: 'asc' }],
    select: {
      id: true,
      firstName: true,
      lastName: true,
      _count: { select: { contributions: true } },
    },
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>{members.length} Members</CardTitle>
      </CardHeader>
      <CardContent>
        {members.length === 0 ? (
          <p className='py-6 text-center text-sm text-muted-foreground'>
            No members yet.
          </p>
        ) : (
          <ul className='divide-y divide-border'>
            {members.map((m) => (
              <li
                key={m.id}
                className='flex items-center justify-between py-3 text-sm'
              >
                <span className='font-medium'>
                  {[m.firstName, m.lastName].filter(Boolean).join(' ') ||
                    'Unnamed Member'}
                </span>
                <span className='text-xs text-muted-foreground'>
                  {m._count.contributions} contribution
                  {m._count.contributions === 1 ? '' : 's'}
                </span>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

function MembersListSkeleton() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Loading members…</CardTitle>
      </CardHeader>
      <CardContent>
        <div className='space-y-3'>
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className='h-9 animate-pulse rounded-md bg-muted'
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}