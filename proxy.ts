import { auth } from '@/lib/auth/server'; // adjust to your createNeonAuth export

export default auth.middleware({
  loginUrl: '/auth/sign-in',
  publicRoutes: ['/'], // Blocks '/' as well as every other '/*' route without a session
});

export const config = {
  matcher: [
    // Runs on all routes except Next.js internals and static assets
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};