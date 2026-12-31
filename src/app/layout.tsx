import type { Metadata } from 'next';
import { Space_Grotesk, DM_Sans, JetBrains_Mono } from 'next/font/google';
import '@/styles/globals.css';
import { Sidebar } from '@/components/Sidebar';
import { Footer } from '@/components/Footer';
import { profileData } from '@/data/profile';

const display = Space_Grotesk({
  subsets: ['latin'],
  weight: ['600'],
  variable: '--font-display',
  display: 'swap',
});

const sans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-mono',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  title: `${profileData.name} | Portfolio`,
  description: `${profileData.role} — ${profileData.programme} at ${profileData.university}.`,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen flex flex-col lg:flex-row bg-canvas text-ink-800 antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-surface focus:px-4 focus:py-2 focus:border focus:border-line-strong focus:text-ink-950"
        >
          Skip to content
        </a>
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0 [container-type:inline-size]">
          <main
            id="main"
            className="flex-1 w-full max-w-[1080px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12 min-w-0"
          >
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
