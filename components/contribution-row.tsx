// components/contribution-row.tsx
'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import {
  updateContributionAction,
  deleteContributionAction,
} from '@/lib/actions/contributions';

type Props = {
  id: string;
  memberName: string;
  amount: number;
  updatedAt: string;
};

export function ContributionRow({ id, memberName, amount, updatedAt }: Props) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <li className='flex flex-col gap-2 py-3 text-sm sm:flex-row sm:items-center sm:justify-between'>
        <span className='font-medium'>{memberName}</span>
        <form
          action={updateContributionAction}
          onSubmit={() => setEditing(false)}
          className='flex items-center gap-2'
        >
          <input type='hidden' name='id' value={id} />
          <Input
            name='amount'
            type='number'
            step='0.01'
            min='0.01'
            defaultValue={amount.toFixed(2)}
            required
            className='h-8 w-32'
            autoFocus
          />
          <Button type='submit' size='sm' variant='default'>
            Save
          </Button>
          <Button
            type='button'
            size='sm'
            variant='secondary'
            onClick={() => setEditing(false)}
          >
            Cancel
          </Button>
        </form>
      </li>
    );
  }

  return (
    <li className='flex items-center justify-between py-3 text-sm'>
      <div className='flex flex-col'>
        <span className='font-medium'>{memberName}</span>
        <span className='text-xs text-muted-foreground'>
          Last update: {new Date(updatedAt).toLocaleDateString('en-CA')}
        </span>
      </div>

      <div className='flex items-center gap-2'>
        <span className='font-semibold tabular-nums'>
          Ksh {amount.toFixed(2)}
        </span>

        <Button
          type='button'
          size='sm'
          variant='secondary'
          onClick={() => setEditing(true)}
        >
          Edit
        </Button>

        <form
          action={deleteContributionAction}
          onSubmit={(e) => {
            if (
              !confirm(
                `Delete ${memberName}'s contribution of Ksh ${amount.toFixed(
                  2,
                )}? This cannot be undone.`,
              )
            ) {
              e.preventDefault();
            }
          }}
        >
          <input type='hidden' name='id' value={id} />
          <Button type='submit' size='sm' variant='destructive'>
            Delete
          </Button>
        </form>
      </div>
    </li>
  );
}