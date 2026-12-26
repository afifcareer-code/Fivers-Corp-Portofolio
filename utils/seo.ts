import type { Metadata } from 'next';
import { Language } from '@/context/LanguageContext';
import { AppRoute } from '@/types';
import { localizePath } from './locale';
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

/** Absolute URL of a page in one language. */
export function pageUrl(origin: string, route: AppRoute, language: Language): string {
  return `${origin}${localizePath(route, language)}`;
}

/** hreflang links: each page names its twin in the other language. */
export function alternateLanguages(origin: string, route: AppRoute) {
  return {
    en: pageUrl(origin, route, 'en'),
    id: pageUrl(origin, route, 'id'),
    'x-default': pageUrl(origin, route, 'en'),
  };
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
  const canonicalUrl = pageUrl(origin, route, language);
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
    alternates: {
      canonical: canonicalUrl,
      languages: alternateLanguages(origin, route),
    },
    openGraph: {
      siteName: 'Fivers Corp',
      type: 'website',
      title,
      description,
      url: canonicalUrl,
      locale: language === 'id' ? 'id_ID' : 'en_US',
      alternateLocale: [language === 'id' ? 'en_US' : 'id_ID'],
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
