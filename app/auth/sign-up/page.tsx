'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { signUpWithEmail, signInWithOAuth } from './actions';

export default function SignUpForm() {
  const [state, formAction, isPending] = useActionState(signUpWithEmail, null);

  return (
    <div className='flex min-h-screen w-full items-center justify-center p-4'>
      <form
        action={formAction}
        className='relative z-10 flex w-full max-w-md flex-col gap-6 rounded-2xl border border-white/15 bg-white/4 p-8 shadow-2xl backdrop-blur-xl sm:p-10'
      >
        <div className='text-center'>
          <span className='bg-linear-to-r from-indigo-400 to-purple-500 bg-clip-text text-3xl font-bold tracking-tight text-transparent'>
            togetherly
          </span>
          <h1 className='bg-linear-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent'>
            Create an account
          </h1>
          <p className='mt-2 text-sm text-slate-400'>
            Enter your details below to get started
          </p>
        </div>

        <div className='flex flex-col gap-4'>
          <div className='flex flex-col gap-1.5'>
            <label
              htmlFor='name'
              className='text-sm font-medium text-slate-200'
            >
              Full Name
            </label>
            <input
              id='name'
              name='name'
              type='text'
              required
              placeholder='John Doe'
              className='w-full rounded-xl border border-white/10 bg-white/6 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 transition-all duration-200 focus:border-indigo-400/50 focus:bg-white/9 focus:outline-none focus:ring-2 focus:ring-indigo-500/30'
            />
          </div>

          <div className='flex flex-col gap-1.5'>
            <label
              htmlFor='email'
              className='text-sm font-medium text-slate-200'
            >
              Email address
            </label>
            <input
              id='email'
              name='email'
              type='email'
              required
              placeholder='john@my-company.com'
              className='w-full rounded-xl border border-white/10 bg-white/6 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 transition-all duration-200 focus:border-indigo-400/50 focus:bg-white/9 focus:outline-none focus:ring-2 focus:ring-indigo-500/30'
            />
          </div>

          <div className='flex flex-col gap-1.5'>
            <label
              htmlFor='password'
              className='text-sm font-medium text-slate-200'
            >
              Password
            </label>
            <input
              id='password'
              name='password'
              type='password'
              required
              placeholder='••••••••'
              className='w-full rounded-xl border border-white/10 bg-white/6 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 transition-all duration-200 focus:border-indigo-400/50 focus:bg-white/9 focus:outline-none focus:ring-2 focus:ring-indigo-500/30'
            />
          </div>
        </div>

        {state?.error && (
          <div className='rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300 backdrop-blur-md'>
            {state.error}
          </div>
        )}

        <button
          type='submit'
          disabled={isPending}
          className='mt-1 flex w-full items-center justify-center rounded-xl bg-linear-to-r from-indigo-500 to-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all duration-200 hover:from-indigo-400 hover:to-purple-500 hover:shadow-indigo-500/40 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 disabled:cursor-not-allowed disabled:opacity-60'
        >
          {isPending ? 'Creating account...' : 'Create Account'}
        </button>

        {/* Divider */}
        <div className='relative flex items-center py-1'>
          <div className='grow border-t border-white/10' />
          <span className='mx-3 shrink-0 text-xs uppercase tracking-wider text-slate-400'>
            Or continue with
          </span>
          <div className='grow border-t border-white/10' />
        </div>

        {/* OAuth Providers */}
        <div className='grid grid-cols-2 gap-3'>
          <button
            type='button'
            onClick={() => signInWithOAuth('google')}
            className='flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition-all duration-200 hover:border-white/20 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-500/40'
          >
            <svg className='h-4 w-4' viewBox='0 0 24 24' aria-hidden='true'>
              <path
                fill='#4285F4'
                d='M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.54-1.14 2.85-2.4 3.72v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.22z'
              />
              <path
                fill='#34A853'
                d='M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z'
              />
              <path
                fill='#FBBC05'
                d='M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z'
              />
              <path
                fill='#EA4335'
                d='M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z'
              />
            </svg>
            Google
          </button>

          <button
            type='button'
            onClick={() => signInWithOAuth('vercel')}
            className='flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition-all duration-200 hover:border-white/20 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-indigo-500/40'
          >
            <svg
              className='h-4 w-4 fill-current'
              viewBox='0 0 24 24'
              aria-hidden='true'
            >
              <path d='M12 2L24 22H0L12 2z' />
            </svg>
            Vercel
          </button>
        </div>

        {/* Sign In Link */}
        <p className='text-center text-sm text-slate-400'>
          Already have an account?{' '}
          <Link
            href='/auth/sign-in'
            className='font-medium text-indigo-400 transition-colors hover:text-indigo-300'
          >
            Sign in
          </Link>
        </p>
        <span className='text-center text-xs text-slate-500'>
          powered by nicBits
        </span>
      </form>
    </div>
  );
}
