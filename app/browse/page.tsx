'use client';

import { useDescope, useUser } from '@descope/nextjs-sdk/client';
import { Wordmark } from '@/components/Wordmark';

const shows = [
  { title: 'Silicon Valley', meta: '2014, 6 seasons', note: 'A small startup, a compression algorithm and a lot of bad decisions.' },
  { title: 'Mr. Robot', meta: '2015, 4 seasons', note: 'A security engineer is pulled into a plan to wipe out the world’s debt.' },
  { title: 'Halt and Catch Fire', meta: '2014, 4 seasons', note: 'Four people chase the next big thing, from PCs to the early web.' },
  { title: 'The IT Crowd', meta: '2006, 4 series', note: 'Two support engineers in a basement. Have you tried turning it off and on again?' },
  { title: 'Black Mirror', meta: '2011, anthology', note: 'Standalone stories about what technology does to the people who use it.' },
  { title: 'Devs', meta: '2020, 8 episodes', note: 'A developer investigates her boyfriend’s death inside a secretive quantum lab.' },
];

export default function BrowsePage() {
  const sdk = useDescope();
  const { user } = useUser();

  // Finish the logout, then do a full page load to the home page. That load wins over the
  // guard's redirect, so a deliberate sign-out never shows the "signed in elsewhere" notice.
  const signOut = async () => {
    await sdk.logout();
    window.location.assign('/');
  };

  return (
    <div className="page">
      <header className="topbar">
        <Wordmark />
        <div className="account">
          <span className="account-email">{user?.email ?? user?.loginIds?.[0]}</span>
          <button type="button" className="button button-quiet" onClick={signOut}>Sign out</button>
        </div>
      </header>

      <main className="browse">
        <h1 className="section-title">Now showing</h1>
        <ul className="films">
          {shows.map((show) => (
            <li key={show.title} className="film">
              <h3>{show.title}</h3>
              <p className="film-meta">{show.meta}</p>
              <p>{show.note}</p>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
