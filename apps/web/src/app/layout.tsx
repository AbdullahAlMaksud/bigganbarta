import type { Metadata } from 'next';
import { Hind_Siliguri, Noto_Serif_Bengali } from 'next/font/google';
import type { ReactNode } from 'react';
import { Header } from '@/components/header';
import './globals.css';

const hindSiliguri = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-bangla',
});
const editorial = Noto_Serif_Bengali({
  subsets: ['bengali', 'latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
  variable: '--font-editorial',
});

export const metadata: Metadata = {
  title: { default: 'বিজ্ঞানবার্তা', template: '%s | বিজ্ঞানবার্তা' },
  description: 'বিশ্বের বিজ্ঞানের খবরের সম্পূর্ণ বাংলা AI অনুবাদ ও মূল প্রতিবেদনের লিংক।',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="bn" className={hindSiliguri.variable + ' ' + editorial.variable}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-3 focus:z-10 focus:rounded focus:bg-white focus:p-3">
          মূল অংশে যান
        </a>
        <Header />
        {children}
      </body>
    </html>
  );
}
