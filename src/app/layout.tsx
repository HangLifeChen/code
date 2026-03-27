import { DM_Sans } from 'next/font/google';
import type { Metadata } from 'next';
import { Animation } from '@/components/common';
import './globals.css';
import { Header } from '@/components/business/header';
import { Footer } from '@/components/business/footer';

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
});

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Nebulai',
  description: 'Nebul Ai',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {



  return (
    <html lang='en'>
      <body
        className={[
          'bg-black text-[16px] text-[#fff] flex flex-col font-normal dark',
          dmSans.className,
        ].join(' ')}
      >
        <Animation>
          <Header />
          {children}
          <Footer />
        </Animation>
      </body>
    </html>
  );
}
