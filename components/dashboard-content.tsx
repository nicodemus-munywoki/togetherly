import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

function getProgressBadgeClass(progress: number) {
  if (progress >= 75) {
    return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300';
  }
  if (progress >= 40) {
    return 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';
  }
  return 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300';
}

export async function DashboardContent({ userId }: { userId: string }) {
  const [rows, memberCount] = await Promise.all([
    prisma.event.findMany({
      where: { ownerId: userId },
      orderBy: { eventDate: 'desc' },
      select: {
        id: true,
        title: true,
        eventDate: true,
        location: true,
        contributions: { select: { amount: true } },
      },
    }),
    prisma.member.count(),
  ]);

  const events = rows.map((e) => {
    const totalAmount = e.contributions.reduce(
      (sum, c) => sum + Number(c.amount),
      0,
    );

    // Per-event progress: this event's contributions / total members.
    // Clamp to 100 in case there are more contributions than members
    // (e.g. if the unique constraint is ever relaxed).
    const progress =
      memberCount > 0
        ? Math.min(
            100,
            Math.round((e.contributions.length / memberCount) * 100),
          )
        : 0;

    return {
      id: e.id,
      title: e.title,
      eventDate: e.eventDate ? e.eventDate.toISOString() : null,
      location: e.location,
      contributionCount: e.contributions.length,
      totalAmount,
      progress,
    };
  });

  return (
    <div className='flex flex-1 flex-col gap-6'>
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <div>
          <h1 className='text-2xl font-semibold tracking-tight'>Events</h1>
          <p className='text-sm text-muted-foreground'>
            Track and manage your events
          </p>
        </div>
        <div className='flex gap-2'>
          <Button variant='default'>
            <Link href='/events/new'>Create Event</Link>
          </Button>
          <Button variant='default'>
            <Link href='/members'>Members</Link>
          </Button>
        </div>
      </div>

      {events.length === 0 ? (
        <Card>
          <CardHeader>
            <h3 className='text-lg font-medium'>No Events</h3>
          </CardHeader>
          <CardContent>
            <p className='text-sm text-muted-foreground'>
              You have no events yet. Click Create Event to get started.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
          {events.map((event) => (
            <Card
              key={event.id}
              className='flex flex-col gap-2 rounded-lg border border-white/10 bg-white/4 p-4 shadow-md backdrop-blur-sm'
            >
              <CardHeader className='space-y-3'>
                <div className='flex items-start justify-between gap-2'>
                  <CardTitle className='bg-linear-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-xl font-bold tracking-tight text-transparent'>
                    {event.title}
                  </CardTitle>
                  <Button variant='default' size='sm'>
                    <Link href={`/events/${event.id}`}>View</Link>
                  </Button>
                </div>
                <div className='flex flex-wrap text-sm gap-2'>
                  <Badge
                    variant='outline'
                    className='bg-purple-300 text-slate-950'
                  >
                    {event.contributionCount} / {memberCount} Members
                  </Badge>
                  <Badge
                    variant='outline'
                    className='bg-green-100 text-green-800'
                  >
                    Total: Ksh {event.totalAmount.toFixed(2)}
                  </Badge>
                  <Badge
                    variant='secondary'
                    className={getProgressBadgeClass(event.progress)}
                  >
                    {event.progress}%
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className='text-sm text-muted-foreground'>
                  {event.eventDate &&
                    new Date(event.eventDate).toLocaleDateString()}
                  {event.location ? ` - ${event.location}` : ''}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}