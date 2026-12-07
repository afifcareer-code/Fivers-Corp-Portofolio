import React from 'react';
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { TechnologyPage } from '@/components/pages/TechnologyPage';
import { STATIC_SEO_ROUTES } from '@/data/seoRoutes';
import { buildRouteMetadata } from '@/utils/seo';

const routeSeo = STATIC_SEO_ROUTES.find((entry) => entry.route === '/technology')!;

export const metadata: Metadata = buildRouteMetadata({
  route: routeSeo.route,
  title: routeSeo.title,
  description: routeSeo.description,
  ogImagePath: routeSeo.ogImagePath,
  ogImageAlt: routeSeo.ogImageAlt,
});

export default function Page() {
  return (
    <>
      <JsonLd
        route={routeSeo.route}
        title={routeSeo.title}
        description={routeSeo.description}
        language="en"
        breadcrumbs={routeSeo.breadcrumbs}
        schemaKind={routeSeo.schemaKind}
      />
      <TechnologyPage />
    </>
  );
}
