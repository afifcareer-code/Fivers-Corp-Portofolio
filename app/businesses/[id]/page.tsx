import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { BusinessDetailPage } from '@/components/pages/BusinessDetailPage';
import { TRANSLATIONS } from '@/data/i18n';
import { BusinessSlug } from '@/types';
import { buildRouteMetadata } from '@/utils/seo';

interface BusinessRouteParams {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return TRANSLATIONS.en.businesses.items.map((business) => ({
    id: business.slug,
  }));
}

export async function generateMetadata({
  params,
}: BusinessRouteParams): Promise<Metadata> {
  const { id } = await params;
  const business = TRANSLATIONS.en.businesses.items.find(
    (item) => item.slug === id
  );

  if (!business) {
    return {};
  }

  return buildRouteMetadata({
    route: business.route,
    title: business.seo.title,
    description: business.seo.description,
    ogImagePath: business.image,
    ogImageAlt: business.imageAlt,
  });
}

export default async function Page({ params }: BusinessRouteParams) {
  const { id } = await params;
  const business = TRANSLATIONS.en.businesses.items.find(
    (item) => item.slug === id
  );

  if (!business) {
    notFound();
  }

  return (
    <>
      <JsonLd
        route={business.route}
        title={business.seo.title}
        description={business.seo.description}
        language="en"
        breadcrumbs={[
          { label: TRANSLATIONS.en.nav.home, route: '/' },
          { label: TRANSLATIONS.en.nav.businesses, route: '/businesses' },
          { label: business.title, route: business.route },
        ]}
        schemaKind="businessContext"
      />
      <BusinessDetailPage slug={business.slug as BusinessSlug} />
    </>
  );
}
