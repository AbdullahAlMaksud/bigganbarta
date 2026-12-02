import type { Metadata } from 'next';
import type { CSSProperties, ReactNode } from 'react';
import { Header } from '@/components/header';
import { SmoothScroll } from '@/components/smooth-scroll';
import { VisitNewsRefresh } from '@/components/visit-news-refresh';
import { ReaderSettingsProvider } from '@/components/reader-settings-provider';
import { fontVariables } from '@/lib/fonts';
import { defaultReaderSettings, readerStyle, themeBootstrap } from '@/lib/reader-settings';
import { isIndexable, siteDescription, siteName, siteTitle, siteUrl, socialImage } from '@/lib/site-config';
import 'lenis/dist/lenis.css';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  title: { default: siteTitle, template: '%s | ' + siteName },
  description: siteDescription,
  publisher: siteName,
  category: 'science',
  formatDetection: { telephone: false },
  openGraph: {
    type: 'website', siteName, title: siteName, description: siteDescription,
    locale: 'bn_BD', url: siteUrl, images: [socialImage],
  },
  twitter: { card: 'summary_large_image', title: siteName, description: siteDescription, images: [socialImage] },
  icons: {
    shortcut: '/favicon.ico?v=7',
    icon: [{ url: '/icon.png?v=7', sizes: '512x512', type: 'image/png' }],
    apple: [{ url: '/brand/apple-touch-icon.png?v=7', sizes: '180x180', type: 'image/png' }],
  },
  robots: {
    index: isIndexable, follow: true,
    googleBot: { index: isIndexable, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="bn" className={fontVariables} style={readerStyle(defaultReaderSettings) as CSSProperties} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeBootstrap }} /></head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-5 focus:top-3 focus:z-50 focus:border focus:border-foreground focus:bg-background focus:p-3">
          মূল অংশে যান
        </a>
        <ReaderSettingsProvider>
          <Header />
          <SmoothScroll />
          <VisitNewsRefresh />
          {children}
        </ReaderSettingsProvider>
      </body>
    </html>
  );
}
