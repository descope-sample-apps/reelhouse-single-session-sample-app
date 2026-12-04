import Link from 'next/link';
import { Wordmark } from '@/components/Wordmark';

export default function Home() {
  return (
    <div className="page">
      <header className="topbar">
        <Wordmark />
        <Link href="/sign-in" className="button button-quiet">Sign in</Link>
      </header>

      <main className="hero">
        <h1 className="hero-title">One account, one screen.</h1>
        <p className="hero-lede">
          Reelhouse lets each account watch on one device at a time. Sign in somewhere new and
          the previous screen is signed out within a few minutes.
        </p>
        <Link href="/sign-in" className="button">Sign in to watch</Link>

        <section className="how" aria-labelledby="how-title">
          <h2 id="how-title">How the demo works</h2>
          <ol>
            <li>Sign in using a normal browser window.</li>
            <li>Sign in with the same email in a private window or another browser.</li>
            <li>Go back to the first window. It is signed out, with a note that the account was opened elsewhere.</li>
          </ol>
        </section>
      </main>
    </div>
  );
}
