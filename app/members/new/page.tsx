import { createMemberAction } from '@/lib/actions/members';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import Link from 'next/link';

const inputClass =
  'w-full rounded-xl border border-white/10 bg-white/6 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 transition-all duration-200 focus:border-indigo-400/50 focus:bg-white/9 focus:outline-none focus:ring-2 focus:ring-indigo-500/30';

export default function NewMemberPage() {
  return (
    <div className='mx-auto flex w-full max-w-2xl items-center justify-center'>
      <Card className='flex w-full max-w-md flex-col gap-6 rounded-2xl border border-white/15 bg-white/4 shadow-2xl backdrop-blur-xl sm:p-10'>
        <CardHeader>
          <CardTitle className='bg-linear-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent'>
            New Member
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form action={createMemberAction}>
            <FieldGroup>
              <Field>
                <FieldLabel
                  htmlFor='firstName'
                  className='text-slate-800 dark:text-slate-200'
                >
                  First Name
                </FieldLabel>
                <Input
                  id='firstName'
                  name='firstName'
                  type='text'
                  placeholder='Jane'
                  className={inputClass}
                />
              </Field>

              <Field>
                <FieldLabel
                  htmlFor='lastName'
                  className='text-slate-800 dark:text-slate-200'
                >
                  Last Name
                </FieldLabel>
                <Input
                  id='lastName'
                  name='lastName'
                  type='text'
                  placeholder='Doe'
                  className={inputClass}
                />
              </Field>

              <div className='flex items-center gap-4'>
                <Button variant='default' type='submit'>
                  Create Member
                </Button>
                <Button variant='secondary'>
                  <Link href='/members'>Cancel</Link>
                </Button>
              </div>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}