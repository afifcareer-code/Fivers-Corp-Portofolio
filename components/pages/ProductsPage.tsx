'use client';

import React, { useState } from 'react';
import { CTASection } from '@/components/CTASection';
import { Hero } from '@/components/Hero';
import { ProductCard } from '@/components/ProductCard';
import { useLanguage } from '@/context/LanguageContext';
import { FIVERS_IMAGES } from '@/data/fiversData';
import { TRANSLATIONS } from '@/data/i18n';
import { ProductSlug, ProductStatus } from '@/types';

type FilterOption = 'ALL' | ProductStatus;

const CARD_PREVIEWS: Partial<Record<ProductSlug, string>> = {
  veluna: '/images/products/veluna/desktop-1.webp',
  'financial-tracker': '/images/products/financial-tracker/desktop-1.webp',
  'fivers-digital-office': FIVERS_IMAGES.digitalOffice,
  linguaflow: '/images/products/linguaflow/desktop-1.webp',
  fiveclip: '/images/products/fiveclip/desktop-1.webp',
  'forex-agent': '/images/products/forex-agent/desktop-1.webp',
  'fivers-labs': '/images/products/fivers-labs/desktop-1.webp',
  fitmatch: '/images/products/fitmatch/desktop-1.webp',
  'fivers-social-intelligence': '/images/products/fivers-social-intelligence/desktop-1.webp',
  'fivers-corp-portfolio': '/images/products/fivers-corp-portfolio/desktop-1.webp',
  'afif-firmansyah-portfolio': '/images/products/afif-firmansyah-portfolio/desktop-1.webp',
};

export function ProductsPage() {
  const { language } = useLanguage();
  const copy = TRANSLATIONS[language];
  const [filter, setFilter] = useState<FilterOption>('ALL');

  const liveProducts = copy.products.items.filter((p) => p.status === 'LIVE');
  const devProducts = copy.products.items.filter(
    (p) => p.status === 'IN DEVELOPMENT'
  );
  const experimentProducts = copy.products.items.filter(
    (p) => p.status === 'EXPERIMENT'
  );

  const filterTabs: { label: string; value: FilterOption; count: number }[] = [
    { label: copy.products.filterAll, value: 'ALL', count: copy.products.items.length },
    { label: copy.products.filterLive, value: 'LIVE', count: liveProducts.length },
    { label: copy.products.filterDev, value: 'IN DEVELOPMENT', count: devProducts.length },
    { label: copy.products.filterExp, value: 'EXPERIMENT', count: experimentProducts.length },
  ];

  const showGroup = (status: ProductStatus) =>
    filter === 'ALL' || filter === status;

  return (
    <div>
      <Hero
        eyebrow={copy.products.eyebrow}
        title={copy.products.title}
        subtitle={copy.products.subtitle}
        compact
      />

      <section className="bg-band py-12 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
          {/* Interactive Segmented Filter Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-line">
            <div
              role="tablist"
              aria-label="Filter products by status"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-surface border border-line w-full sm:w-auto"
            >
              {filterTabs.map((tab) => {
                const active = filter === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.value)}
                    className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      active
                        ? 'bg-accent text-accent-ink shadow-xs'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        active ? 'opacity-80' : 'text-ink-subtle'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="text-xs font-mono text-ink-subtle tabular-nums">
              {filter === 'ALL'
                ? copy.products.countAll
                : `${
                    copy.products.items.filter((p) => p.status === filter).length
                  } ${copy.products.countFiltered}`}
            </p>
          </div>

          {/* LIVE */}
          {showGroup('LIVE') && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
                <h2 className="font-mono text-xs tracking-[0.1em] text-accent">
                  {copy.products.liveHeading}
                </h2>
                <span className="text-xs text-ink-subtle">
                  {copy.products.liveSub}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {liveProducts.slice(0, 3).map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    featured
                    previewImage={CARD_PREVIEWS[product.slug]}
                  />
                ))}
              </div>

              {liveProducts.length > 3 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {liveProducts.slice(3).map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      previewImage={CARD_PREVIEWS[product.slug]}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* IN DEVELOPMENT */}
          {showGroup('IN DEVELOPMENT') && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
                <h2 className="font-mono text-xs tracking-[0.1em] text-warn">
                  {copy.products.devHeading}
                </h2>
                <span className="text-xs text-ink-subtle">
                  {copy.products.devSub}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {devProducts.map((product) => (
                  <ProductCard key={product.id} product={product} featured />
                ))}
              </div>
            </div>
          )}

          {/* EXPERIMENTS */}
          {showGroup('EXPERIMENT') && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
                <h2 className="font-mono text-xs tracking-[0.1em] text-ink-muted">
                  {copy.products.expHeading}
                </h2>
                <span className="text-xs text-ink-subtle">
                  {copy.products.expSub}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {experimentProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    featured
                    previewImage={CARD_PREVIEWS[product.slug]}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <CTASection
        headline={copy.products.ctaHeadline}
        primaryLabel={copy.products.ctaPrimary}
        primaryTo="/contact"
        secondaryLabel={copy.products.ctaSecondary}
        secondaryTo="/businesses"
      />
    </div>
  );
}
