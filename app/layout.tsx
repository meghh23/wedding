import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif-loaded',
});

const sans = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-sans-loaded',
});

export const metadata: Metadata = {
  title: 'Megh & Diya — Wedding Invitation',
  description: 'You are cordially invited to celebrate the wedding of Megh & Diya — 07 July 2026, Hendon Town Hall.',
  openGraph: {
    title: 'Megh & Diya — Wedding Invitation',
    description: 'A cinematic wedding invitation — 07 July 2026',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
