import fs from 'fs';
import path from 'path';
import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { ProductDetailPage } from '@/components/pages/ProductDetailPage';
import { FIVERS_IMAGES } from '@/data/fiversData';
import { TRANSLATIONS } from '@/data/i18n';
import { ProductSlug } from '@/types';
import { buildRouteMetadata, SeoSchemaKind } from '@/utils/seo';

interface ProductRouteParams {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return TRANSLATIONS.en.products.items.map((product) => ({
    id: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductRouteParams): Promise<Metadata> {
  const { id } = await params;
  const product = TRANSLATIONS.en.products.items.find(
    (item) => item.slug === id
  );

  if (!product) {
    return {};
  }

  const isOffice = product.id === 'fivers-digital-office';

  return buildRouteMetadata({
    route: product.route,
    title: product.seo.title,
    description: product.seo.description,
    ogImagePath: isOffice
      ? FIVERS_IMAGES.digitalOffice
      : FIVERS_IMAGES.heroTechCore,
    ogImageAlt: isOffice
      ? 'Fivers Digital Office studio workspace'
      : `${product.name} — Fivers Corp`,
  });
}

export default async function Page({ params }: ProductRouteParams) {
  const { id } = await params;
  const product = TRANSLATIONS.en.products.items.find(
    (item) => item.slug === id
  );

  if (!product) {
    notFound();
  }

  const schemaKind: SeoSchemaKind =
    product.status === 'LIVE' ? 'software' : 'creativeWork';

  const availableSnapshotSrcs = product.snapshots
    .map((item) => item.src)
    .filter((src) => {
      const relative = src.replace(/^\/+/, '');
      return fs.existsSync(path.join(process.cwd(), 'public', relative));
    });

  return (
    <>
      <JsonLd
        route={product.route}
        title={product.seo.title}
        description={product.seo.description}
        language="en"
        breadcrumbs={[
          { label: TRANSLATIONS.en.nav.home, route: '/' },
          { label: TRANSLATIONS.en.nav.products, route: '/products' },
          { label: product.name, route: product.route },
        ]}
        schemaKind={schemaKind}
        entityName={product.name}
        entityCategory={product.category}
      />
      <ProductDetailPage
        slug={product.slug as ProductSlug}
        availableSnapshotSrcs={availableSnapshotSrcs}
      />
    </>
  );
}
