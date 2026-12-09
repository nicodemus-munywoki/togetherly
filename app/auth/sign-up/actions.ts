'use server';

import { auth } from '@/lib/auth/server';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

export async function signUpWithEmail(
  _prevState: { error: string } | null,
  formData: FormData
) {
  const email = formData.get('email') as string;

  if (!email) {
    return { error: 'Email address must be provided.' };
  }

  // Optionally restrict sign ups based on email address
  // if (!email.trim().endsWith("@my-company.com")) {
  //  return { error: 'Email must be from my-company.com' };
  // }

  const { error } = await auth.signUp.email({
    email,
    name: formData.get('name') as string,
    password: formData.get('password') as string,
  });

  if (error) {
    return { error: error.message || 'Failed to create account' };
  }

  redirect('/');
}

export async function signInWithOAuth(provider: 'google' | 'vercel') {
  const { data, error } = await auth.signIn.social({
    provider,
    callbackURL: '/',
    fetchOptions: {
      headers: await headers(),
    },
  });

  if (error || !data?.url) {
    redirect(`/sign-up?error=${encodeURIComponent(error?.message || `Failed to sign in with ${provider}`)}`);
  }

  redirect(data.url);
}