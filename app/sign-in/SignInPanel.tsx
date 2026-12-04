'use client';

import dynamic from 'next/dynamic';
import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useSession } from '@descope/nextjs-sdk/client';

// Descope components must render on the client only.
const Descope = dynamic(() => import('@descope/nextjs-sdk').then((m) => m.Descope), {
  ssr: false,
});

const FLOW_ID = process.env.NEXT_PUBLIC_DESCOPE_FLOW_ID || 'sign-up-or-in';

export function SignInPanel() {
  const router = useRouter();
  const params = useSearchParams();
  const { isAuthenticated, isSessionLoading } = useSession();
  const signedInElsewhere = params.get('reason') === 'signed-in-elsewhere';

  // Someone who still has a valid session doesn't need to sign in again.
  useEffect(() => {
    if (!isSessionLoading && isAuthenticated) router.replace('/browse');
  }, [isAuthenticated, isSessionLoading, router]);

  return (
    <>
      {signedInElsewhere && (
        <div className="notice" role="alert">
          <h2>This screen was signed out</h2>
          <p>
            Your account was opened on another device. Reelhouse allows one screen at a time,
            so sign in again to keep watching here. That will sign out the other device.
          </p>
        </div>
      )}

      <h1 className="sign-in-title">Sign in</h1>
      <div className="flow-frame">
        <Descope
          flowId={FLOW_ID}
          theme="dark"
          onSuccess={() => router.replace('/browse')}
          onError={(e) => console.error('Descope flow error', e)}
        />
      </div>
    </>
  );
}
