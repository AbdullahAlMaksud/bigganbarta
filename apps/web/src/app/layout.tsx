import type { Metadata } from 'next';
import { Hind_Siliguri, Noto_Serif_Bengali } from 'next/font/google';
import type { ReactNode } from 'react';
import { Header } from '@/components/header';
import { SmoothScroll } from '@/components/smooth-scroll';
import { isIndexable, siteDescription, siteName, siteUrl, socialImage } from '@/lib/site-config';
import 'lenis/dist/lenis.css';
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
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  title: { default: 'বিজ্ঞানবার্তা — বিশ্বের বিজ্ঞান, সহজ বাংলায়', template: '%s | বিজ্ঞানবার্তা' },
  description: siteDescription,
  publisher: siteName,
  category: 'science',
  openGraph: {
    type: 'website', siteName, title: siteName, description: siteDescription,
    locale: 'bn_BD', url: siteUrl, images: [socialImage],
  },
  twitter: { card: 'summary_large_image', title: siteName, description: siteDescription, images: [socialImage] },
  icons: {
    icon: [{ url: '/brand/logo-mark.svg', type: 'image/svg+xml' }, { url: '/brand/icon-32.png', sizes: '32x32', type: 'image/png' }],
    apple: [{ url: '/brand/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  robots: {
    index: isIndexable, follow: true,
    googleBot: { index: isIndexable, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="bn" className={hindSiliguri.variable + ' ' + editorial.variable}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-5 focus:top-3 focus:z-50 focus:border focus:border-black focus:bg-white focus:p-3">
          মূল অংশে যান
        </a>
        <Header />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
