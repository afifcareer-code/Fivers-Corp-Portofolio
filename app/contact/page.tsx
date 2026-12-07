import React from 'react';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { ContactPage } from '@/components/pages/ContactPage';
import { getLocalizedStaticRouteSeo } from '@/data/seoRoutes';
import { buildRouteMetadata } from '@/utils/seo';
import { getServerLanguage } from '@/utils/serverLanguage';

export async function generateMetadata(): Promise<Metadata> {
  const language = await getServerLanguage();
  const routeSeo = getLocalizedStaticRouteSeo('/contact', language);

  return buildRouteMetadata({
    route: routeSeo.route,
    title: routeSeo.title,
    description: routeSeo.description,
    language,
    ogImagePath: routeSeo.ogImagePath,
    ogImageAlt: routeSeo.ogImageAlt,
  });
}

export default async function Page() {
  const language = await getServerLanguage();
  const routeSeo = getLocalizedStaticRouteSeo('/contact', language);

  return (
    <>
      <JsonLd
        route={routeSeo.route}
        title={routeSeo.title}
        description={routeSeo.description}
        language={language}
        breadcrumbs={routeSeo.breadcrumbs}
        schemaKind={routeSeo.schemaKind}
      />
      <ContactPage />
    </>
  );
}
