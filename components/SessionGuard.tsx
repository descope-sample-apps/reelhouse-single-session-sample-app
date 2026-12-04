'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useDescope, useSession } from '@descope/nextjs-sdk/client';

/**
 * The only app code this feature needs.
 *
 * The Descope flow's "Revoke Other Sessions" step revokes this screen's refresh token when
 * the same account signs in elsewhere. The next refresh fails, the SDK clears the session,
 * and isAuthenticated flips to false. We catch that and explain what happened.
 */
export function SessionGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const sdk = useDescope();
  const { isAuthenticated, isSessionLoading } = useSession();
  const wasAuthenticated = useRef(false);

  // Signed in, then suddenly not: the session was revoked.
  useEffect(() => {
    if (isSessionLoading) return;
    if (isAuthenticated) wasAuthenticated.current = true;
    else router.replace(wasAuthenticated.current ? '/sign-in?reason=signed-in-elsewhere' : '/sign-in');
  }, [isAuthenticated, isSessionLoading, router]);

  // Refresh when the window regains focus, so an old screen finds out right away
  // instead of waiting for the SDK's own timer.
  useEffect(() => {
    const check = () => document.visibilityState === 'visible' && sdk.refresh();
    window.addEventListener('focus', check);
    document.addEventListener('visibilitychange', check);
    return () => {
      window.removeEventListener('focus', check);
      document.removeEventListener('visibilitychange', check);
    };
  }, [sdk]);

  return isAuthenticated ? <>{children}</> : <p className="loading">Checking this screen…</p>;
}
