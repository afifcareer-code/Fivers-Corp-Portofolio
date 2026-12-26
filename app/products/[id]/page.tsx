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
import { getServerLanguage } from '@/utils/serverLanguage';

/** True when the image has been added to public/. */
function hasPublicFile(src: string): boolean {
  return fs.existsSync(
    path.join(process.cwd(), 'public', src.replace(/^\/+/, ''))
  );
}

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
  const language = await getServerLanguage();
  const product = TRANSLATIONS[language].products.items.find(
    (item) => item.slug === id
  );

  if (!product) {
    return {};
  }

  const isOffice = product.id === 'fivers-digital-office';
  const defaultProductSnapshot =
    product.snapshots.find(
      (item) => item.type === 'desktop' && hasPublicFile(item.src)
    )?.src ??
    FIVERS_IMAGES.heroShowcase;

  return buildRouteMetadata({
    route: product.route,
    title: product.seo.title,
    description: product.seo.description,
    language,
    ogImagePath: isOffice
      ? FIVERS_IMAGES.digitalOffice
      : defaultProductSnapshot,
    ogImageAlt: isOffice
      ? 'Fivers Digital Office studio workspace'
      : `${product.name} — Fivers Corp`,
  });
}

export default async function Page({ params }: ProductRouteParams) {
  const { id } = await params;
  const language = await getServerLanguage();
  const copy = TRANSLATIONS[language];
  const product = copy.products.items.find((item) => item.slug === id);

  if (!product) {
    notFound();
  }

  const schemaKind: SeoSchemaKind =
    product.status === 'LIVE' ? 'software' : 'creativeWork';

  const availableSnapshotSrcs = product.snapshots
    .map((item) => item.src)
    .filter(hasPublicFile);

  return (
    <>
      <JsonLd
        route={product.route}
        title={product.seo.title}
        description={product.seo.description}
        language={language}
        breadcrumbs={[
          { label: copy.nav.home, route: '/' },
          { label: copy.nav.products, route: '/products' },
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
