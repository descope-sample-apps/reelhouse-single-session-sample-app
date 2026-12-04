import type { Metadata } from 'next';
import { Instrument_Sans, Young_Serif } from 'next/font/google';
import { AuthProvider } from '@descope/nextjs-sdk';
import './globals.css';

const display = Young_Serif({ weight: '400', subsets: ['latin'], variable: '--font-display' });
const body = Instrument_Sans({ subsets: ['latin'], variable: '--font-body' });

export const metadata: Metadata = {
  title: 'Reelhouse',
  description: 'A sample streaming app that allows one active screen per account, built with Descope.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider projectId={process.env.NEXT_PUBLIC_DESCOPE_PROJECT_ID!}>
      <html lang="en" className={`${display.variable} ${body.variable}`}>
        <body>{children}</body>
      </html>
    </AuthProvider>
  );
}
