import React from 'react';
import type { Metadata } from 'next';
import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { ClientMetaSync } from '@/components/ClientMetaSync';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { Providers } from '@/components/Providers';
import { resolveSiteOrigin } from '@/utils/seo';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const siteOrigin = resolveSiteOrigin();
const defaultOgImage = siteOrigin
  ? `${siteOrigin}/images/hero_fivers_tech_core_1795655219553.jpg`
  : '/images/hero_fivers_tech_core_1795655219553.jpg';

const FAVICON_DATA_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%230D120F'/%3E%3Cpath d='M8 9h16v3.5H12v4.5h9v3.5h-9V25H8V9z' fill='%23F5F7F4'/%3E%3Crect x='20.5' y='17' width='3.5' height='3.5' fill='%23C5F03C'/%3E%3C/svg%3E";

export const metadata: Metadata = {
  ...(siteOrigin ? { metadataBase: new URL(siteOrigin) } : {}),
  title: 'Fivers Corp — Technology at the Core',
  description:
    'Fivers Corp explores applied AI, software, and digital products — building practical technology and real-world business value.',
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: FAVICON_DATA_URI, type: 'image/svg+xml' }],
  },
  openGraph: {
    siteName: 'Fivers Corp',
    type: 'website',
    title: 'Fivers Corp — Technology at the Core',
    description:
      'Fivers Corp explores applied AI, software, and digital products — building practical technology and real-world business value.',
    images: [
      {
        url: defaultOgImage,
        alt: 'Fivers Corp technology studio workspace representing Technology at the Core',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fivers Corp — Technology at the Core',
    description:
      'Fivers Corp explores applied AI, software, and digital products — building practical technology and real-world business value.',
    images: [defaultOgImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-[#0D120F] text-[#F5F7F4] antialiased selection:bg-[#C5F03C] selection:text-[#0D120F]">
        <Providers>
          <ClientMetaSync />
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
