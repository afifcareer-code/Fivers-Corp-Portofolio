'use client';

import React from 'react';
import { LocaleLink as Link } from '@/components/LocaleLink';
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Layers,
  Sprout,
} from 'lucide-react';
import { BusinessCard } from '@/components/BusinessCard';
import { CTASection } from '@/components/CTASection';
import { MediaFrame } from '@/components/MediaFrame';
import { PRODUCT_ICON_MAP, ProductCard } from '@/components/ProductCard';
import { SectionHeader } from '@/components/SectionHeader';
import { StatusBadge } from '@/components/StatusBadge';
import { useLanguage } from '@/context/LanguageContext';
import { FIVERS_IMAGES } from '@/data/fiversData';
import { TRANSLATIONS } from '@/data/i18n';
import { ProductSlug } from '@/types';

const FEATURED_PREVIEWS: Partial<Record<ProductSlug, string>> = {
  veluna: '/images/products/veluna/desktop-1.webp',
  'financial-tracker': '/images/products/financial-tracker/desktop-1.webp',
  'fivers-digital-office': FIVERS_IMAGES.digitalOffice,
};

const SPOTLIGHT_SLUGS: ProductSlug[] = [
  'veluna',
  'financial-tracker',
  'fivers-digital-office',
];

export function HomePage() {
  const { language } = useLanguage();
  const copy = TRANSLATIONS[language];

  const liveCount = copy.products.items.filter((p) => p.status === 'LIVE').length;
  const totalCount = copy.products.items.length;

  const spotlightProducts = SPOTLIGHT_SLUGS.map((slug) =>
    copy.products.items.find((p) => p.slug === slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const indexProducts = copy.products.items.filter(
    (p) => !SPOTLIGHT_SLUGS.includes(p.slug)
  );

  const primaryCtaLabel = copy.home.heroPrimaryCta.replace(/\s*→$/, '');
  const secondaryCtaLabel = copy.home.heroSecondaryCta.replace(/\s*→$/, '');

  return (
    <div>
      {/* 1. FLAGSHIP HERO */}
      <section className="relative border-b border-line bg-canvas hero-radial overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 editorial-grid-bg opacity-60 [mask-image:radial-gradient(ellipse_75%_70%_at_70%_25%,black_15%,transparent_80%)]"
        />

        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-12 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6 animate-enter">
              <p className="font-mono text-xs tracking-[0.14em] text-accent">
                {copy.home.heroEyebrow}
              </p>

              <h1 className="text-[clamp(2.25rem,4.7vw,4rem)] font-semibold text-ink leading-[1.05] tracking-[-0.03em] text-balance">
                {copy.home.heroTitleLead}{' '}
                <span className="text-ink-muted">
                  {copy.home.heroTitleAccent}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl">
                {copy.home.heroSubtitle}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                <Link
                  href="/technology"
                  className="btn-primary group inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-md text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span>{primaryCtaLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>

                <Link
                  href="/products"
                  className="btn-secondary inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-md text-sm font-medium whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  {secondaryCtaLabel}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 animate-enter animate-enter-delay-1">
              <div className="relative rounded-xl border border-line-strong bg-surface overflow-hidden shadow-2xl shadow-black/20">
                <div className="aspect-[16/10] w-full">
                  <MediaFrame
                    src={FIVERS_IMAGES.heroShowcase}
                    alt={copy.home.heroImageAlt}
                    fallbackLabel="Fivers Corp — Ilustrasi"
                    sizes="(max-width: 1024px) 100vw, 620px"
                    priority
                    className="w-full h-full"
                    imgClassName="object-center"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"
                    />
                    <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-[4px] bg-black/72 border border-white/20 font-mono text-[11px] tracking-[0.06em] text-white/95 backdrop-blur-xs">
                      Ilustrasi
                    </span>
                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-2 text-xs text-white/95">
                      <span>{copy.home.heroCaptionLeft}</span>
                    </div>
                  </MediaFrame>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width hairline key facts strip */}
          <div className="mt-14 sm:mt-16 pt-8 border-t border-line grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 animate-enter animate-enter-delay-2">
            <div className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-ink tabular-nums tracking-tight">
                {liveCount}
              </p>
              <p className="text-xs sm:text-sm text-ink-muted">
                {language === 'id' ? 'Produk web aktif' : 'Live web products'}
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-ink tabular-nums tracking-tight">
                {totalCount}
              </p>
              <p className="text-xs sm:text-sm text-ink-muted">
                {language === 'id' ? 'Total proyek katalog' : 'Cataloged projects'}
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-display text-lg sm:text-xl font-semibold text-ink pt-1">
                SkyCloud · Vercel
              </p>
              <p className="text-xs sm:text-sm text-ink-muted">
                {language === 'id' ? 'Infrastruktur rilis' : 'Deployment stack'}
              </p>
            </div>
            <div className="space-y-1">
              <p className="font-display text-lg sm:text-xl font-semibold text-ink pt-1">
                Brebes, ID
              </p>
              <p className="text-xs sm:text-sm text-ink-muted">
                {language === 'id' ? 'Studio & konteks lapangan' : 'Studio & field context'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW — ASYMMETRIC BENTO (Tonal Band) */}
      <section className="border-b border-line bg-band py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            index={copy.home.overviewIndex}
            eyebrow={copy.home.overviewEyebrow}
            title={copy.home.overviewTitle}
            subtitle={copy.home.overviewSubtitle}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
            {/* Technology — Commanding wide bento card */}
            <article className="group lg:col-span-7 flex flex-col justify-between p-7 sm:p-10 rounded-lg surface-card surface-card-accent space-y-10">
              <div className="space-y-5 max-w-xl">
                <div className="w-10 h-10 rounded-md bg-accent-soft text-accent flex items-center justify-center">
                  <Cpu className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl sm:text-3xl font-semibold text-ink tracking-[-0.025em]">
                    {copy.home.overviewCards.technology.title}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-accent">
                    {copy.home.overviewCards.technology.lead}
                  </p>
                </div>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  {copy.home.overviewCards.technology.desc}
                </p>
              </div>
              <div className="pt-5 border-t border-line">
                <Link
                  href="/technology"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink group-hover:text-accent transition-colors"
                >
                  <span>{copy.home.overviewCards.technology.cta.replace(/\s*→$/, '')}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>

            {/* Products — Focused right bento card */}
            <article className="group lg:col-span-5 flex flex-col justify-between p-7 sm:p-10 rounded-lg surface-card surface-card-interactive space-y-10">
              <div className="space-y-5">
                <div className="w-10 h-10 rounded-md bg-band text-ink flex items-center justify-center">
                  <Layers className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl sm:text-3xl font-semibold text-ink tracking-[-0.025em]">
                    {copy.home.overviewCards.products.title}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-ink/90">
                    {copy.home.overviewCards.products.lead}
                  </p>
                </div>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                  {copy.home.overviewCards.products.desc}
                </p>
              </div>
              <div className="pt-5 border-t border-line">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink group-hover:text-accent transition-colors"
                >
                  <span>{copy.home.overviewCards.products.cta.replace(/\s*→$/, '')}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>

            {/* Businesses — Full-width editorial feature strip */}
            <article className="group lg:col-span-12 rounded-lg overflow-hidden surface-card surface-card-warn">
              <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                <div className="md:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-8">
                  <div className="space-y-4 max-w-xl">
                    <div className="w-10 h-10 rounded-md bg-warn-soft text-warn flex items-center justify-center">
                      <Sprout className="w-5 h-5" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl sm:text-3xl font-semibold text-ink tracking-[-0.025em]">
                        {copy.home.overviewCards.businesses.title}
                      </h3>
                      <p className="text-sm sm:text-base font-medium text-warn">
                        {copy.home.overviewCards.businesses.lead}
                      </p>
                    </div>
                    <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                      {copy.home.overviewCards.businesses.desc}
                    </p>
                  </div>
                  <div className="pt-5 border-t border-line">
                    <Link
                      href="/businesses"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-ink group-hover:text-warn transition-colors"
                    >
                      <span>{copy.home.overviewCards.businesses.cta.replace(/\s*→$/, '')}</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>

                <div className="md:col-span-5 relative aspect-[16/10] md:aspect-auto min-h-[220px]">
                  <MediaFrame
                    src={FIVERS_IMAGES.onionBrebes}
                    alt={copy.businesses.items[0]?.imageAlt || 'Brebes agriculture'}
                    fallbackLabel="Brebes, Central Java"
                    sizes="(max-width: 768px) 100vw, 480px"
                    className="w-full h-full"
                    imgClassName="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. PHILOSOPHY — OPEN EDITORIAL PROCESS RAIL (Canvas Band) */}
      <section className="border-b border-line bg-canvas py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            <div className="lg:col-span-6 space-y-3">
              <p className="font-mono text-xs tracking-[0.12em] text-accent">
                {copy.home.philosophyEyebrow}
              </p>
              <h2 className="text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold text-ink tracking-[-0.025em] leading-[1.1] text-balance">
                {copy.home.philosophyTitle}
              </h2>
            </div>

            <div className="lg:col-span-6">
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-xl">
                {copy.home.philosophySubtitle}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-line">
            {copy.home.leverageFlow.map((step, idx) => (
              <div
                key={step.verb}
                className="group relative pt-6 pb-8 lg:pr-6 space-y-3 border-b lg:border-b-0 border-line transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="hidden lg:block absolute top-[-1px] left-0 right-6 h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-accent tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.08em] text-ink-subtle">
                    {step.verb}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-ink leading-snug tracking-[-0.015em]">
                  {step.subject}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRODUCTS SHOWCASE — FEATURED TRIO + EDITORIAL INDEX LEDGER (Tonal Band) */}
      <section className="border-b border-line bg-band py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
          <SectionHeader
            index={copy.home.productsIndex}
            eyebrow={copy.home.productsEyebrow}
            title={copy.home.productsTitle}
            subtitle={copy.home.productsSubtitle}
            action={
              <Link
                href="/products"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                <span>{copy.home.productsViewAll.replace(/\s*→$/, '')}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
            }
          />

          {/* Featured Visual Trio with Real Screenshots */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {spotlightProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                featured
                previewImage={FEATURED_PREVIEWS[product.slug]}
              />
            ))}
          </div>

          {/* Complete Editorial Product Index Ledger */}
          <div className="space-y-4 pt-4">
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-line-strong">
              <h3 className="font-mono text-xs tracking-[0.08em] text-ink-subtle">
                {language === 'id'
                  ? 'Indeks proyek & eksperimen lainnya'
                  : 'More deployed projects & experiments'}
              </h3>
              <span className="font-mono text-xs text-ink-subtle tabular-nums">
                {indexProducts.length}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-12 divide-y divide-line lg:divide-y-0">
              {indexProducts.map((product) => {
                const Icon = PRODUCT_ICON_MAP[product.icon];
                return (
                  <div
                    key={product.id}
                    className="group py-5 lg:border-b border-line flex items-start justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span className="mt-0.5 w-9 h-9 rounded-md bg-surface border border-line text-ink-muted group-hover:text-accent group-hover:border-accent/40 flex items-center justify-center shrink-0 transition-colors duration-150">
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <Link
                            href={product.route}
                            className="text-base font-semibold text-ink hover:text-accent transition-colors tracking-[-0.01em]"
                          >
                            {product.name}
                          </Link>
                          <StatusBadge status={product.status} />
                          {product.hosting && (
                            <span className="font-mono text-[11px] text-ink-subtle">
                              {product.hosting}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-ink-muted leading-snug line-clamp-2">
                          {product.description}
                        </p>
                        {product.disclaimer && (
                          <p className="font-mono text-[11px] text-warn">
                            {copy.products.notInvestmentAdviceBadge}
                          </p>
                        )}
                      </div>
                    </div>

                    {product.url && (
                      <a
                        href={product.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${product.visitLabel || copy.common.visitProduct} — ${product.name}`}
                        title={product.visitLabel || copy.common.visitProduct}
                        className="mt-1 inline-flex items-center justify-center w-9 h-9 rounded-md border border-line bg-surface text-ink-muted hover:text-accent hover:border-accent transition-colors shrink-0"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. REAL-WORLD BUSINESSES (Canvas Band) */}
      <section className="bg-canvas py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            <div className="lg:col-span-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono tracking-[0.08em] text-ink-subtle">
                <span className="text-warn tabular-nums">
                  {copy.home.businessIndex}
                </span>
                <span aria-hidden="true">/</span>
                <span>{copy.home.businessEyebrow}</span>
              </div>
              <h2 className="text-[clamp(1.65rem,3vw,2.5rem)] font-semibold text-ink tracking-[-0.025em] leading-[1.12] text-balance">
                {copy.home.businessTitle}
              </h2>
            </div>

            <div className="lg:col-span-6 space-y-2.5">
              <p className="text-base text-ink-muted leading-relaxed">
                {copy.home.businessP1}
              </p>
              <p className="text-sm text-ink-subtle leading-relaxed">
                {copy.home.businessP2}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {copy.businesses.items.map((business) => (
              <BusinessCard
                key={business.id}
                business={business}
                ctaTo={business.route}
                ctaLabel={copy.common.viewBusiness}
                showOpportunities
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. CLOSING CTA */}
      <CTASection
        headline={copy.home.closingHeadline}
        subtext={copy.home.closingSubtext}
        primaryLabel={copy.home.closingPrimaryCta}
        primaryTo="/contact"
        secondaryLabel={copy.home.closingSecondaryCta}
        secondaryTo="/company"
      />
    </div>
  );
}
