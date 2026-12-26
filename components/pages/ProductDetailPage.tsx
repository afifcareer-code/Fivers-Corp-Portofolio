'use client';

import React from 'react';
import { LocaleLink as Link } from '@/components/LocaleLink';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTASection } from '@/components/CTASection';
import { MediaFrame } from '@/components/MediaFrame';
import { PRODUCT_ICON_MAP, ProductCard } from '@/components/ProductCard';
import { ProductSnapshot } from '@/components/ProductSnapshot';
import { StatusBadge } from '@/components/StatusBadge';
import { useLanguage } from '@/context/LanguageContext';
import { FIVERS_IMAGES } from '@/data/fiversData';
import { TRANSLATIONS } from '@/data/i18n';
import { ProductItem, ProductSlug } from '@/types';

const CAPABILITY_STEP_ICONS = [Layers, SlidersHorizontal, ShieldCheck];

interface ProductDetailPageProps {
  slug: ProductSlug;
  availableSnapshotSrcs?: string[];
}

export function ProductDetailPage({
  slug,
  availableSnapshotSrcs,
}: ProductDetailPageProps) {
  const { language } = useLanguage();
  const copy = TRANSLATIONS[language];

  const product =
    copy.products.items.find((item) => item.slug === slug) ?? copy.products.items[0];
  const relatedProducts: ProductItem[] = product.relatedIds
    .map((id) => copy.products.items.find((item) => item.id === id))
    .filter((item): item is ProductItem => Boolean(item));

  const Icon = PRODUCT_ICON_MAP[product.icon];
  const isLive = product.status === 'LIVE';
  const showOfficeVisual = product.id === 'fivers-digital-office';

  return (
    <div>
      {/* 1. Product Hero & Breadcrumbs */}
      <section className="relative border-b border-line bg-canvas overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 editorial-grid-bg opacity-50 [mask-image:radial-gradient(ellipse_60%_55%_at_80%_20%,black,transparent)]"
        />
        <div className="pointer-events-none absolute inset-0 hero-radial" aria-hidden="true" />

        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24">
          <Breadcrumbs
            items={[
              { label: copy.nav.home, to: '/' },
              { label: copy.nav.products, to: '/products' },
              { label: product.name },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mt-2">
            <div className={`${showOfficeVisual ? 'lg:col-span-7' : 'lg:col-span-8'} space-y-6`}>
              <div className="flex flex-wrap items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-md flex items-center justify-center shrink-0 ${
                    isLive
                      ? 'bg-accent-soft text-accent'
                      : 'bg-band text-ink-muted'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <StatusBadge status={product.status} />

                <span className="font-mono text-xs tracking-[0.08em] text-ink-subtle">
                  {product.category}
                </span>

                {product.hosting && (
                  <span className="font-mono text-xs tracking-[0.06em] text-ink-subtle">
                    · {product.hosting}
                  </span>
                )}
              </div>

              <div className="space-y-3">
                <p className="text-sm font-medium text-accent">
                  {product.subtitle}
                </p>
                <h1 className="text-[clamp(2.1rem,4.6vw,3.6rem)] font-semibold text-ink leading-[1.06] tracking-[-0.03em]">
                  {product.name}
                </h1>
                {product.disclaimer && (
                  <p className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.04em] text-warn border-b border-warn/50 pb-0.5">
                    <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{copy.products.notInvestmentAdviceBadge}</span>
                  </p>
                )}
                <p className="text-base sm:text-xl text-ink/90 leading-relaxed max-w-2xl">
                  {product.positioning}
                </p>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-2xl">
                  {product.description}
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                {product.url && (
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-md text-sm font-semibold whitespace-nowrap shrink-0"
                  >
                    <span>{product.visitLabel || copy.common.visitProduct}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}

                <Link
                  href="/contact"
                  className={`group inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-md text-sm font-semibold whitespace-nowrap shrink-0 ${
                    product.url ? 'btn-secondary' : 'btn-primary'
                  }`}
                >
                  <span>
                    {copy.common.inquireAbout} {product.name}
                  </span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>

                <Link
                  href="/products"
                  className="btn-secondary inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-md text-sm font-medium whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{copy.common.backToProducts}</span>
                </Link>
              </div>
            </div>

            {showOfficeVisual ? (
              <div className="lg:col-span-5">
                <div className="surface-card rounded-lg overflow-hidden">
                  <div className="aspect-[16/10] w-full">
                    <MediaFrame
                      src={FIVERS_IMAGES.digitalOffice}
                      alt="Ruang kerja arsitektur perangkat lunak Fivers Digital Office"
                      fallbackLabel="Fivers Digital Office"
                      sizes="(max-width: 1024px) 100vw, 500px"
                      priority
                      className="w-full h-full"
                    />
                  </div>
                  <div className="px-5 py-3 border-t border-line flex items-center justify-between text-xs font-mono text-ink-subtle">
                    <span>{product.focusArea}</span>
                    <span className="text-accent">{product.status}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="lg:col-span-4">
                <div className="surface-card rounded-lg p-6 sm:p-7 space-y-5">
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] tracking-[0.1em] text-ink-subtle uppercase">
                      {copy.common.focusAreas}
                    </p>
                    <p className="text-sm font-medium text-ink">
                      {product.focusArea}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-line space-y-1.5">
                    <p className="font-mono text-[11px] tracking-[0.1em] text-ink-subtle uppercase">
                      {copy.productDetail.availabilityLabel}
                    </p>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {product.statusDetail.availability}
                    </p>
                  </div>

                  <ul className="pt-4 border-t border-line space-y-2.5">
                    {product.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-ink/90"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Product Snapshot Gallery (bg-band), shown once screenshots exist in public/images/products */}
      {availableSnapshotSrcs?.length !== 0 && (
        <ProductSnapshot
          productName={product.name}
          slug={product.slug}
          status={product.status}
          productUrl={product.url}
          snapshots={product.snapshots}
          availableSrcs={availableSnapshotSrcs}
        />
      )}

      {/* 2. Product Overview — Open Hairline Grid (bg-canvas) */}
      <section className="border-b border-line bg-canvas py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          <div className="space-y-2.5 max-w-2xl">
            <p className="font-mono text-xs tracking-[0.14em] text-accent uppercase">
              {copy.productDetail.overviewEyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
              {copy.productDetail.overviewTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-line">
            <div className="py-7 md:pr-10 md:border-r border-b border-line space-y-2.5">
              <h3 className="font-mono text-xs tracking-[0.1em] text-accent uppercase">
                {copy.productDetail.whatItIs}
              </h3>
              <p className="text-sm sm:text-base text-ink/90 leading-relaxed">
                {product.overview.whatItIs}
              </p>
            </div>

            <div className="py-7 md:pl-10 border-b border-line space-y-2.5">
              <h3 className="font-mono text-xs tracking-[0.1em] text-accent uppercase">
                {copy.productDetail.problemAddressed}
              </h3>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {product.overview.problemAddressed}
              </p>
            </div>

            <div className="py-7 md:pr-10 md:border-r border-b md:border-b-0 border-line space-y-2.5">
              <h3 className="font-mono text-xs tracking-[0.1em] text-accent uppercase">
                {copy.productDetail.intendedFor}
              </h3>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {product.overview.intendedFor}
              </p>
            </div>

            <div className="py-7 md:pl-10 space-y-2.5">
              <h3 className="font-mono text-xs tracking-[0.1em] text-accent uppercase">
                {copy.productDetail.whyItExists}
              </h3>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {product.overview.whyItExists}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Capabilities & Features (bg-band) */}
      <section className="border-b border-line bg-band py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          <div className="space-y-2.5 max-w-2xl">
            <p className="font-mono text-xs tracking-[0.14em] text-accent uppercase">
              {copy.productDetail.capabilitiesEyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
              {copy.productDetail.capabilitiesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {product.capabilities.map((cap, idx) => {
              const CapIcon =
                CAPABILITY_STEP_ICONS[idx % CAPABILITY_STEP_ICONS.length];
              return (
                <article
                  key={cap.title}
                  className="animate-enter surface-card surface-card-accent rounded-lg p-7 sm:p-8 space-y-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-9 h-9 rounded-md bg-accent-soft text-accent flex items-center justify-center shrink-0">
                      <CapIcon className="w-4 h-4" />
                    </span>
                    <span className="font-mono text-xs text-ink-subtle tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-ink tracking-tight leading-snug">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {cap.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Product Status, Availability & Technology Approach (bg-canvas) */}
      <section className="border-b border-line bg-canvas py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Status & Availability */}
          <div className="lg:col-span-6 surface-card rounded-lg p-7 sm:p-9 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
                {copy.productDetail.statusEyebrow}
              </p>
              <StatusBadge status={product.status} />
            </div>

            <h2 className="text-xl sm:text-2xl font-semibold text-ink tracking-tight">
              {copy.productDetail.statusTitle}
            </h2>

            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {product.statusDetail.summary}
            </p>

            <div className="pt-4 border-t border-line space-y-1.5">
              <p className="font-mono text-[11px] tracking-[0.08em] text-ink uppercase">
                {copy.productDetail.availabilityLabel}
              </p>
              <p className="text-sm text-ink-muted">
                {product.statusDetail.availability}
              </p>
            </div>

            {product.disclaimer && (
              <div className="pt-4 border-t border-warn/30 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-warn shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-ink/90 leading-relaxed">
                  {product.disclaimer}
                </p>
              </div>
            )}
          </div>

          {/* Technology / Product Approach */}
          <div className="lg:col-span-6 surface-card rounded-lg p-7 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
                  {copy.productDetail.techEyebrow}
                </p>
                <span className="w-8 h-8 rounded-md bg-accent-soft text-accent flex items-center justify-center">
                  <Cpu className="w-4 h-4" />
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-semibold text-ink tracking-tight">
                {copy.productDetail.techTitle}
              </h2>

              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {product.technologyApproach.summary}
              </p>
            </div>

            <div className="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs text-ink-subtle">
                {product.technologyApproach.relatedCapabilityLabel}
              </span>
              <Link
                href="/technology"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline underline-offset-4"
              >
                <span>{copy.productDetail.exploreTechCta.replace(/\s*→$/, '')}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Product Context within Fivers Corp (bg-band) */}
      <section className="border-b border-line bg-band py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs tracking-[0.14em] text-accent uppercase">
              {copy.productDetail.contextEyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
              {copy.productDetail.contextTitle}
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {product.productContext}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-line">
            {copy.productDetail.contextFlow.map((step, idx) => (
              <div
                key={step}
                className={`py-6 border-b border-line flex items-center justify-between gap-3 ${
                  idx % 2 === 1 ? 'pl-5 border-l lg:border-l' : 'pr-5'
                } ${idx >= 2 ? 'lg:pl-5 lg:border-l' : ''} ${
                  idx === 1 ? 'lg:pr-5' : ''
                }`}
              >
                <span className="text-xs sm:text-sm font-medium text-ink">
                  {step}
                </span>
                <span className="font-mono text-xs text-accent shrink-0">
                  {idx < copy.productDetail.contextFlow.length - 1 ? '→' : '·'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Related Products (bg-canvas) */}
      <section className="border-b border-line bg-canvas py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono text-xs tracking-[0.14em] text-accent uppercase">
                {copy.productDetail.relatedEyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
                {copy.productDetail.relatedTitle}
              </h2>
            </div>

            <Link
              href="/products"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline underline-offset-4"
            >
              <span>{copy.home.productsViewAll.replace(/\s*→$/, '')}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {relatedProducts.map((related) => (
              <ProductCard key={related.id} product={related} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        headline={copy.productDetail.ctaHeadline}
        primaryLabel={copy.productDetail.ctaPrimary}
        primaryTo="/contact"
        secondaryLabel={copy.productDetail.ctaSecondary}
        secondaryTo="/products"
      />
    </div>
  );
}
