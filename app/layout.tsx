import React from 'react';
import type { Metadata } from 'next';
import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { BackToTop } from '@/components/BackToTop';
import { ClientMetaSync } from '@/components/ClientMetaSync';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { Providers } from '@/components/Providers';
import { FIVERS_IMAGES } from '@/data/fiversData';
import { TRANSLATIONS } from '@/data/i18n';
import { resolveSiteOrigin } from '@/utils/seo';
import { getServerLanguage } from '@/utils/serverLanguage';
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
  ? `${siteOrigin}${FIVERS_IMAGES.heroShowcase}`
  : FIVERS_IMAGES.heroShowcase;

const FAVICON_DATA_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%230D120F'/%3E%3Cpath d='M8 9h16v3.5H12v4.5h9v3.5h-9V25H8V9z' fill='%23F5F7F4'/%3E%3Crect x='20.5' y='17' width='3.5' height='3.5' fill='%23C5F03C'/%3E%3C/svg%3E";

export async function generateMetadata(): Promise<Metadata> {
  const language = await getServerLanguage();
  const copy = TRANSLATIONS[language];
  const homeSeo = copy.seo['/'];

  return {
    ...(siteOrigin ? { metadataBase: new URL(siteOrigin) } : {}),
    title: homeSeo.title,
    description: homeSeo.description,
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
      locale: language === 'id' ? 'id_ID' : 'en_US',
      title: homeSeo.title,
      description: homeSeo.description,
      images: [
        {
          url: defaultOgImage,
          alt: copy.home.heroImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: homeSeo.title,
      description: homeSeo.description,
      images: [defaultOgImage],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialLanguage = await getServerLanguage();

  return (
    <html
      lang={initialLanguage}
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col bg-[#0D120F] text-[#F5F7F4] antialiased selection:bg-[#C5F03C] selection:text-[#0D120F]">
        <Providers initialLanguage={initialLanguage}>
          <ClientMetaSync />
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <BackToTop />
        </Providers>
      </body>
    </html>
  );
}
