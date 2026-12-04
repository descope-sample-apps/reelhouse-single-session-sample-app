import { Suspense } from 'react';
import { Wordmark } from '@/components/Wordmark';
import { SignInPanel } from './SignInPanel';

export default function SignInPage() {
  return (
    <div className="page">
      <header className="topbar">
        <Wordmark />
      </header>
      <main className="sign-in">
        <Suspense>
          <SignInPanel />
        </Suspense>
      </main>
    </div>
  );
}
