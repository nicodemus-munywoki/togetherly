// proxy.ts
import { NextRequest, NextResponse } from 'next/server';

const PROTECTED_ROUTES = ['/dashboard'];

function isServerActionPost(request: NextRequest) {
  if (request.method !== 'POST') return false;
  const h = request.headers;
  return Boolean(h.get('Next-Action') ?? h.get('next-action'));
}

function isProtectedPath(pathname: string) {
  return PROTECTED_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );
}

export default async function proxy(request: NextRequest) {
  if (isServerActionPost(request)) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  if (!isProtectedPath(pathname)) {
    return NextResponse.next();
  }

  const { auth } = await import('@/lib/auth/server');
  return auth.middleware({ loginUrl: '/auth/sign-in' })(request);
}