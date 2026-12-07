import type { Metadata } from 'next';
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
  '/businesses',
  '/businesses/agriculture',
  '/businesses/layer-poultry',
  '/contact',
];

export function resolveSiteOrigin(): string {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL || process.env.APP_URL || '';
  if (configured && /^https?:\/\//i.test(configured.trim())) {
    return configured.trim().replace(/\/+$/, '');
  }
  return '';
}

export interface BuildRouteMetadataOptions {
  route: AppRoute;
  title: string;
  description: string;
  ogImagePath?: string;
  ogImageAlt?: string;
}

export function buildRouteMetadata({
  route,
  title,
  description,
  ogImagePath = '/images/hero_fivers_tech_core_1795655219553.jpg',
  ogImageAlt = 'Fivers Corp technology studio workspace representing Technology at the Core',
}: BuildRouteMetadataOptions): Metadata {
  const origin = resolveSiteOrigin();
  const normalizedPath = route === '/' ? '/' : route;
  const canonicalUrl = origin ? `${origin}${normalizedPath}` : normalizedPath;
  const ogImageUrl = origin ? `${origin}${ogImagePath}` : ogImagePath;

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
      locale: 'en_US',
      images: [
        {
          url: ogImageUrl,
          alt: ogImageAlt,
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
