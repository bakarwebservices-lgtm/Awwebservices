import type { Metadata, Viewport } from 'next';
import React from 'react';
import Script from 'next/script';
import { Archivo } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyWhatsApp from '@/components/StickyWhatsApp';
import Motion from '@/components/Motion';
import Guard from '@/components/Guard';
import PageTrouble from '@/components/PageTrouble';
import '@/css/chat-widget.css';
import '@/css/site.css';

/* One variable family: the wide cut (wdth axis) for headings, the normal cut for text. */
const display = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--ff-display', display: 'swap' });
const body = Archivo({ subsets: ['latin'], variable: '--ff-body', display: 'swap' });

export const viewport: Viewport = {
  themeColor: '#F6F2EA',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://automazio.com'),
  title: {
    default: 'Automazio | Websites, e-commerce, marketing & automation',
    template: '%s | Automazio',
  },
  description:
    'Automazio is a Lahore digital agency: custom websites, e-commerce stores, Meta ads, business automation and virtual assistance, built for growth and fully owned by you.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://automazio.com',
    siteName: 'Automazio',
    title: 'Automazio | Websites, e-commerce, marketing & automation',
    description: 'Custom websites, online stores, Meta ads and automation, fully owned by you.',
    images: [{ url: '/images/og.png', width: 1200, height: 630, alt: 'Automazio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Automazio | Websites, e-commerce, marketing & automation',
    description: 'Custom websites, online stores, Meta ads and automation.',
    images: ['/images/og.png'],
  },
  icons: {
    icon: [{ url: '/favicon.ico' }, { url: '/icon.png', type: 'image/png' }],
    apple: [{ url: '/apple-icon.png' }],
    shortcut: '/favicon.ico',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-ZGX1HSL9P2" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-ZGX1HSL9P2');
          `}
        </Script>
        <a className="skip" href="#main">Skip to content</a>
        <Guard name="Header" keep="header"><Header /></Guard>
        <Guard name="Page" keep="#main" fallback={<main id="main"><PageTrouble /></main>}><main id="main">{children}</main></Guard>
        <Guard name="Footer" keep="footer"><Footer /></Guard>
        {/* components/ChatWidget.tsx is kept but not shown: its server is offline. Put it back here once it has a permanent one. */}
        <Guard name="StickyWhatsApp"><StickyWhatsApp /></Guard>
        <Guard name="Motion"><Motion /></Guard>
      </body>
    </html>
  );
}
