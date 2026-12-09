// app/actions/auth.ts
'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth/server';

export async function signOutAction(redirectTo = '/') {
  await auth.signOut();
  revalidatePath('/', 'layout');
  redirect(redirectTo);
}