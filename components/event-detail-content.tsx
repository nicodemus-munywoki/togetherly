import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { Button } from './ui/button';
import Link from 'next/link';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ContributionRow } from './contribution-row';
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from './ui/table';

function getProgressBadgeClass(progress: number) {
  if (progress >= 75) {
    return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300';
  }
  if (progress >= 40) {
    return 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';
  }
  return 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300';
}

function formatMemberName(firstName: string | null, lastName: string | null) {
  const fullName = [firstName, lastName].filter(Boolean).join(' ').trim();
  return fullName || 'Unnamed Member';
}

export async function EventDetailsPageContent({
  userId,
  eventId,
}: {
  userId: string;
  eventId: string;
}) {
  const [row, memberCount] = await Promise.all([
    prisma.event.findFirst({
      where: { id: eventId, ownerId: userId },
      select: {
        id: true,
        title: true,
        description: true,
        location: true,
        eventDate: true,
        contributions: {
          // most recently updated (topped-up / edited) rows first
          orderBy: { member: { lastName: 'asc' } },
          select: {
            id: true,
            amount: true,
            createdAt: true,
            updatedAt: true,
            member: {
              select: {
                firstName: true,
                lastName: true,
              },
            },
          },
        },
      },
    }),
    prisma.member.count(),
  ]);

  if (!row) {
    notFound();
  }

  const contributions = row.contributions.map((c) => ({
    id: c.id,
    memberName: formatMemberName(c.member.firstName, c.member.lastName),
    amount: Number(c.amount),
    createdAt: c.createdAt.toISOString(),
    updatedAt: c.updatedAt.toISOString(),
  }));

  const totalAmount = contributions.reduce((sum, c) => sum + c.amount, 0);

  const event = {
    id: row.id,
    title: row.title,
    description: row.description,
    location: row.location,
    eventDate: row.eventDate ? row.eventDate.toISOString() : null,
    contributions,
    contributionCount: contributions.length,
    totalAmount,
  };

  // Under the unique (eventId, contributorId) constraint, contributionCount
  // is exactly "how many members have contributed" → progress is contributors / members.
  const progress =
    memberCount > 0
      ? Math.min(100, Math.round((event.contributionCount / memberCount) * 100))
      : 0;

  return (
    <div className='flex flex-col gap-6'>
      {/* Header */}
      <div className='flex flex-wrap items-start justify-between gap-3'>
        <div className='space-y-2'>
          <h1 className='text-2xl font-semibold tracking-tight'>
            {event.title}
          </h1>
          <p>
            {event.eventDate
              ? new Date(event.eventDate).toLocaleDateString('en-CA')
              : 'No date specified'}
            {event.location ? ` ~ ${event.location}` : ''}
          </p>
          <p className='max-w-2xl text-sm text-muted-foreground'>
            {event.description && <span>{event.description}</span>}
          </p>
        </div>
        <Button variant='default'>
          <Link href='/dashboard'>Back</Link>
        </Button>
      </div>

      {/* Stats badges */}
      <div className='flex flex-wrap gap-2 text-xs'>
        <Badge variant='outline' className='bg-purple-300 text-slate-950'>
          {event.contributionCount} / {memberCount} Members
        </Badge>
        <Badge variant='outline' className='bg-green-100 text-green-800'>
          Total: Ksh {event.totalAmount.toFixed(2)}
        </Badge>
        <Badge variant='secondary' className={getProgressBadgeClass(progress)}>
          {progress}%
        </Badge>
      </div>

      {/* Contributions */}
      <Card>
        <CardHeader className='flex flex-row items-center justify-between'>
          <CardTitle>Contributions</CardTitle>
          {event.contributions.length > 0 && (
            <Button variant='default' size='sm'>
              <Link href={`/contribution/new?eventId=${event.id}`}>
                Add / Top up
              </Link>
            </Button>
          )}
        </CardHeader>
        <CardContent>
          
          {event.contributions.length === 0 ? (
            <div className='flex flex-col items-center justify-center gap-4 py-6 text-center'>
              <p className='text-sm text-muted-foreground'>
                No contributions recorded for this event yet.
              </p>
              <Button variant='default'>
                <Link href={`/contribution/new?eventId=${event.id}`}>
                  Add Contribution
                </Link>
              </Button>
            </div>
          ) : (
            <ul className='divide-y divide-border'>
               {event.contributions.map((contribution) => (
                <ContributionRow
                  key={contribution.id}
                  id={contribution.id}
                  memberName={contribution.memberName}
                  amount={contribution.amount}
                  updatedAt={contribution.updatedAt}
                />
              ))}
            </ul>
            // <Table>
            //   <TableHeader>
            //     <TableHead>S/No</TableHead>
            //     <TableHead>Member</TableHead>
            //     <TableHead>Amount</TableHead>
            //     <TableHead>Last Updated</TableHead>
            //   </TableHeader>
            //   <TableBody>
            //     {event.contributions.map((contribution, index) => (
            //       <TableRow key={contribution.id}>
            //         <TableCell>{index + 1}</TableCell>
            //         <TableCell>{contribution.memberName}</TableCell>
            //         <TableCell>Ksh {contribution.amount.toFixed(2)}</TableCell>
            //         <TableCell>
            //           {new Date(contribution.updatedAt).toLocaleDateString()}
            //         </TableCell>
            //       </TableRow>
            //     ))}
            //   </TableBody>
            // </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
