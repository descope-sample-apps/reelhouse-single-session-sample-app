import { authMiddleware } from '@descope/nextjs-sdk/server';

// Next.js 16 renamed middleware.ts to proxy.ts. Same behavior.
export default authMiddleware({
  projectId: process.env.NEXT_PUBLIC_DESCOPE_PROJECT_ID,
  redirectUrl: '/sign-in',
  // API routes check the session themselves and answer with 401 instead of a redirect.
  publicRoutes: ['/', '/sign-in', '/api/*'],
  // Require a valid session token on protected pages. The refresh-token fallback only
  // checks the token's signature, so it would still let a revoked session through.
  skipRefreshTokenValidation: true,
});

export const config = {
  matcher: ['/((?!.+\\.[\\w]+$|_next).*)', '/', '/(api|trpc)(.*)'],
};
