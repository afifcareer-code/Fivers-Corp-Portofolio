import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { BusinessDetailPage } from '@/components/pages/BusinessDetailPage';
import { TRANSLATIONS } from '@/data/i18n';
import { BusinessSlug } from '@/types';
import { buildRouteMetadata } from '@/utils/seo';
import { getServerLanguage } from '@/utils/serverLanguage';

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
  const language = await getServerLanguage();
  const business = TRANSLATIONS[language].businesses.items.find(
    (item) => item.slug === id
  );

  if (!business) {
    return {};
  }

  return buildRouteMetadata({
    route: business.route,
    title: business.seo.title,
    description: business.seo.description,
    language,
    ogImagePath: business.image,
    ogImageAlt: business.imageAlt,
  });
}

export default async function Page({ params }: BusinessRouteParams) {
  const { id } = await params;
  const language = await getServerLanguage();
  const copy = TRANSLATIONS[language];
  const business = copy.businesses.items.find((item) => item.slug === id);

  if (!business) {
    notFound();
  }

  return (
    <>
      <JsonLd
        route={business.route}
        title={business.seo.title}
        description={business.seo.description}
        language={language}
        breadcrumbs={[
          { label: copy.nav.home, route: '/' },
          { label: copy.nav.businesses, route: '/businesses' },
          { label: business.title, route: business.route },
        ]}
        schemaKind="businessContext"
      />
      <BusinessDetailPage slug={business.slug as BusinessSlug} />
    </>
  );
}
