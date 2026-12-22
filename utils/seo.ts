import type { Metadata } from 'next';
import { Language } from '@/context/LanguageContext';
import { AppRoute } from '@/types';
import { SeoBreadcrumb, SeoSchemaKind } from './seoSchema';

export type { SeoBreadcrumb, SeoSchemaKind };

export const PUBLIC_ROUTES: AppRoute[] = [
  '/',
  '/company',
  '/technology',
  '/products',
  '/products/veluna',
  '/products/financial-tracker',
  '/products/fivers-digital-office',
  '/products/linguaflow',
  '/products/fiveclip',
  '/products/forex-agent',
  '/products/fivers-labs',
  '/products/fitmatch',
  '/products/fivers-social-intelligence',
  '/products/fivers-corp-portfolio',
  '/products/afif-firmansyah-portfolio',
  '/businesses',
  '/businesses/agriculture',
  '/businesses/layer-poultry',
  '/contact',
];

export const DEFAULT_SITE_URL = 'https://www.fiverscorp.site';

export function resolveSiteOrigin(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL || '';
  if (configured && /^https?:\/\//i.test(configured.trim())) {
    return configured.trim().replace(/\/+$/, '');
  }
  return DEFAULT_SITE_URL;
}

export function resolveSitemapOrigin(): string {
  return resolveSiteOrigin();
}

export interface BuildRouteMetadataOptions {
  route: AppRoute;
  title: string;
  description: string;
  language?: Language;
  ogImagePath?: string;
  ogImageAlt?: string;
}

export function buildRouteMetadata({
  route,
  title,
  description,
  language = 'en',
  ogImagePath = '/images/products/financial-tracker/desktop-1.webp',
  ogImageAlt,
}: BuildRouteMetadataOptions): Metadata {
  const origin = resolveSiteOrigin();
  const normalizedPath = route === '/' ? '/' : route;
  const canonicalUrl = origin ? `${origin}${normalizedPath}` : normalizedPath;
  const ogImageUrl = origin ? `${origin}${ogImagePath}` : ogImagePath;
  const resolvedAlt =
    ogImageAlt ??
    (language === 'id'
      ? 'Antarmuka desktop Financial Tracker, aplikasi web buatan Fivers Corp'
      : 'Desktop interface of Financial Tracker built by Fivers Corp');

  return {
    title,
    description,
    robots: {
      index: true,
      follow: true,
    },
    alternates: origin
      ? {
          canonical: canonicalUrl,
        }
      : undefined,
    openGraph: {
      siteName: 'Fivers Corp',
      type: 'website',
      title,
      description,
      url: canonicalUrl,
      locale: language === 'id' ? 'id_ID' : 'en_US',
      images: [
        {
          url: ogImageUrl,
          alt: resolvedAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
  };
}
