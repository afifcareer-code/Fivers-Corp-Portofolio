'use client';

import React from 'react';
import { LocaleLink as Link } from '@/components/LocaleLink';
import { Activity, ArrowLeft, ArrowRight, Database, Globe, MapPin, TrendingUp } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CTASection } from '@/components/CTASection';
import { MediaFrame } from '@/components/MediaFrame';
import { useLanguage } from '@/context/LanguageContext';
import { TRANSLATIONS } from '@/data/i18n';
import { BusinessSlug } from '@/types';

const APP_ICONS = [Globe, Database, Activity, TrendingUp];

interface BusinessDetailPageProps {
  slug: BusinessSlug;
}

export function BusinessDetailPage({ slug }: BusinessDetailPageProps) {
  const { language } = useLanguage();
  const copy = TRANSLATIONS[language];

  const business =
    copy.businesses.items.find((item) => item.slug === slug) ??
    copy.businesses.items[0];
  const otherBusiness = copy.businesses.items.find(
    (item) => item.slug !== business.slug
  );

  return (
    <div>
      {/* 1. Business Hero & Breadcrumbs */}
      <section className="relative border-b border-line bg-canvas overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 editorial-grid-bg opacity-45 [mask-image:radial-gradient(ellipse_60%_55%_at_80%_20%,black,transparent)]"
        />

        <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24">
          <Breadcrumbs
            items={[
              { label: copy.nav.home, to: '/' },
              { label: copy.nav.businesses, to: '/businesses' },
              { label: business.title },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mt-2">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.1em] text-warn uppercase">
                <MapPin className="w-3.5 h-3.5" />
                <span>{business.location}</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-[clamp(2.1rem,4.6vw,3.6rem)] font-semibold text-ink leading-[1.06] tracking-[-0.03em]">
                  {business.title}
                </h1>
                <p className="text-base sm:text-lg font-medium text-ink/90">
                  {business.subtitle}
                </p>
                <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-xl">
                  {business.description}
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <Link
                  href="/contact"
                  className="btn-primary inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-md text-sm font-semibold whitespace-nowrap shrink-0"
                >
                  {copy.businessDetail.ctaPrimary}
                </Link>

                <Link
                  href="/businesses"
                  className="btn-secondary inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-md text-sm font-medium whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{copy.common.backToBusinesses}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="surface-card rounded-lg overflow-hidden">
                <div className="aspect-[4/3] w-full">
                  <MediaFrame
                    src={business.image}
                    alt={business.imageAlt}
                    fallbackLabel={business.title}
                    sizes="(max-width: 1024px) 100vw, 600px"
                    priority
                    className="w-full h-full"
                  />
                </div>
                <div className="px-5 py-3 border-t border-line flex items-center justify-between text-xs font-mono text-ink-subtle">
                  <span>{copy.businesses.cardFooter}</span>
                  <span className="text-warn">{business.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Business Overview & Current Activities — Open Hairline Split */}
      <section className="border-b border-line bg-band py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-6 space-y-4 lg:pr-10 lg:border-r lg:border-line">
            <p className="font-mono text-xs tracking-[0.14em] text-warn uppercase">
              {copy.businessDetail.overviewEyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
              {copy.businessDetail.overviewTitle}
            </h2>
            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {business.overview}
            </p>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-xs tracking-[0.14em] text-warn uppercase">
                {copy.businessDetail.currentEyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
                {copy.businessDetail.currentTitle}
              </h2>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {business.currentActivitiesSummary}
              </p>
            </div>

            <ul className="pt-5 border-t border-line space-y-3">
              {business.operationalFocus.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-ink/90"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-warn shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Real-World Context Statement */}
      <section className="border-b border-line bg-canvas py-14 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="border-l-2 border-warn pl-6 sm:pl-8 space-y-4 max-w-4xl">
            <div className="space-y-1.5">
              <p className="font-mono text-xs tracking-[0.14em] text-warn uppercase">
                {copy.businessDetail.contextEyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
                {copy.businessDetail.contextTitle}
              </h2>
            </div>

            <p className="text-base sm:text-lg text-ink/90 leading-relaxed">
              {business.realWorldContext}
            </p>

            <p className="pt-3 border-t border-line text-xs sm:text-sm text-ink-muted leading-relaxed">
              {copy.businessDetail.contextNote}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Planned Development Opportunities */}
      <section className="border-b border-line bg-band py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-mono text-xs tracking-[0.14em] text-accent uppercase">
                  {copy.businessDetail.opportunitiesEyebrow}
                </p>
                <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-accent uppercase border-b border-accent/50 pb-0.5">
                  {copy.businessDetail.opportunitiesBadge}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
                {copy.businessDetail.opportunitiesTitle}
              </h2>
            </div>

            <Link
              href="/technology"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>{copy.productDetail.exploreTechCta.replace(/\s*→$/, '')}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {business.potentialApplications.map((app, idx) => {
              const AppIcon = APP_ICONS[idx % APP_ICONS.length];
              return (
                <article
                  key={app.area}
                  className="animate-enter surface-card surface-card-accent rounded-lg p-7 sm:p-8 space-y-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-9 h-9 rounded-md bg-accent-soft text-accent flex items-center justify-center shrink-0">
                      <AppIcon className="w-4 h-4" />
                    </span>
                    <span className="font-mono text-xs text-ink-subtle tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-ink tracking-tight">
                    {app.area}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {app.note}
                  </p>
                </article>
              );
            })}
          </div>

          <p className="text-xs sm:text-sm text-ink-subtle leading-relaxed max-w-4xl">
            {copy.businessDetail.opportunitiesDisclaimer}
          </p>
        </div>
      </section>

      {/* 5. Other Real-World Business */}
      {otherBusiness && (
        <section className="border-b border-line bg-canvas py-16 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="font-mono text-xs tracking-[0.14em] text-ink-subtle uppercase">
              {copy.businessDetail.otherBusinessTitle}
            </h2>

            <Link
              href={otherBusiness.route}
              className="group surface-card surface-card-warn block rounded-lg p-7 sm:p-9"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-2">
                  <p className="font-mono text-xs text-warn tracking-[0.08em] uppercase">
                    {otherBusiness.location}
                  </p>
                  <h3 className="text-xl sm:text-2xl font-semibold text-ink group-hover:text-accent transition-colors tracking-tight">
                    {otherBusiness.title} — {otherBusiness.subtitle}
                  </h3>
                  <p className="text-sm text-ink-muted max-w-2xl leading-relaxed">
                    {otherBusiness.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-2 text-sm font-medium text-accent whitespace-nowrap shrink-0">
                  <span>{(otherBusiness.ctaLabel || copy.common.viewBusiness).replace(/\s*→$/, '')}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      <CTASection
        headline={copy.businessDetail.ctaHeadline}
        primaryLabel={copy.businessDetail.ctaPrimary}
        primaryTo="/contact"
        secondaryLabel={copy.businessDetail.ctaSecondary}
        secondaryTo="/businesses"
      />
    </div>
  );
}
