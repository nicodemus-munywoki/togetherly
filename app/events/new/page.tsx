import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { createEventAction } from '@/lib/actions/events';
import Link from 'next/link';

export default function NewEventPage() {
  return (
    <div className='mx-auto w-full max-w-2xl flex items-center justify-center'>
      <Card className='flex w-full max-w-md flex-col gap-6 rounded-2xl border border-white/15 bg-white/4 shadow-2xl backdrop-blur-xl sm:p-10'>
        <CardHeader>
          <CardTitle className='bg-linear-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent'>
            New Event
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form action={createEventAction}>
            <FieldGroup>
              <Field>
                <FieldLabel
                  htmlFor='title'
                  className='text-slate-800 dark:text-slate-200'
                >
                  Title
                </FieldLabel>
                <Input
                  id='title'
                  type='text'
                  name='title'
                  placeholder='Event Title'
                  className='w-full rounded-xl border border-white/10 bg-white/6 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 transition-all duration-200 focus:border-indigo-400/50 focus:bg-white/9 focus:outline-none focus:ring-2 focus:ring-indigo-500/30'
                />
              </Field>
              <Field>
                <FieldLabel
                  htmlFor='description'
                  className='text-slate-800 dark:text-slate-200'
                >
                  Description
                </FieldLabel>
                <Textarea
                  id='description'
                  name='description'
                  placeholder='Event Description'
                  className='w-full rounded-xl border border-white/10 bg-white/6 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 transition-all duration-200 focus:border-indigo-400/50 focus:bg-white/9 focus:outline-none focus:ring-2 focus:ring-indigo-500/30'
                />
              </Field>
              <Field>
                <FieldLabel
                  htmlFor='location'
                  className='text-slate-800 dark:text-slate-200'
                >
                  Location
                </FieldLabel>
                <Input
                  id='location'
                  type='text'
                  name='location'
                  placeholder='Event Location'
                  className='w-full rounded-xl border border-white/10 bg-white/6 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 transition-all duration-200 focus:border-indigo-400/50 focus:bg-white/9 focus:outline-none focus:ring-2 focus:ring-indigo-500/30'
                />
              </Field>
              <Field>
                <FieldLabel
                  htmlFor='eventDate'
                  className='text-slate-800 dark:text-slate-200'
                >
                  Date
                </FieldLabel>
                <Input
                  id='eventDate'
                  type='date'
                  name='eventDate'
                  className='w-full rounded-xl border border-white/10 bg-white/6 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 transition-all duration-200 focus:border-indigo-400/50 focus:bg-white/9 focus:outline-none focus:ring-2 focus:ring-indigo-500/30'
                />
              </Field>

              <div className='flex items-center gap-4'>
                <Button variant='default' type='submit'>
                  Create Event
                </Button>
                <Button variant='secondary' type='button'>
                  <Link href='/dashboard'>Cancel</Link>
                </Button>
              </div>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
