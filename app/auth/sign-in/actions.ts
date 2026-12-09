'use server';

import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth/server';

const DASHBOARD_URL = '/dashboard';

export async function signInWithEmail(
  _prevState: { error: string } | null,
  formData: FormData
) {
  const { error } = await auth.signIn.email({
    email: formData.get('email') as string,
    password: formData.get('password') as string,
  });

  if (error) {
    return { error: error.message || 'Failed to sign in. Try again' };
  }

  revalidatePath('/', 'layout');
  redirect(DASHBOARD_URL);
}

export async function signInWithOAuth(provider: 'google' | 'vercel') {
  const { data, error } = await auth.signIn.social({
    provider,
    callbackURL: DASHBOARD_URL,
    fetchOptions: {
      headers: await headers(),
    },
  });

  if (error || !data?.url) {
    redirect(
      `/auth/sign-in?error=${encodeURIComponent(
        error?.message || `Failed to sign in with ${provider}`
      )}`
    );
  }

  redirect(data.url);
}