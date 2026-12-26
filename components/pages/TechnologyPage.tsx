'use client';

import React from 'react';
import { LocaleLink as Link } from '@/components/LocaleLink';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CTASection } from '@/components/CTASection';
import { Hero } from '@/components/Hero';
import { MediaFrame } from '@/components/MediaFrame';
import { SectionHeader } from '@/components/SectionHeader';
import { StatusBadge } from '@/components/StatusBadge';
import { TechnologyCard } from '@/components/TechnologyCard';
import { useLanguage } from '@/context/LanguageContext';
import { FIVERS_IMAGES } from '@/data/fiversData';
import { TRANSLATIONS } from '@/data/i18n';

export function TechnologyPage() {
  const { language } = useLanguage();
  const copy = TRANSLATIONS[language];

  return (
    <div>
      <Hero
        eyebrow={copy.technology.eyebrow}
        title={copy.technology.title}
        subtitle={copy.technology.subtitle}
        compact
      />

      {/* Core Technology Areas */}
      <section className="border-b border-line bg-canvas py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
          <SectionHeader
            index={copy.technology.coreIndex}
            eyebrow={copy.technology.coreEyebrow}
            title={copy.technology.coreTitle}
            subtitle={copy.technology.coreSubtitle}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {copy.technology.areas.map((area) => (
              <TechnologyCard
                key={area.number}
                area={area}
                exampleLabel={copy.technology.exampleLabel}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Fivers Digital Office */}
      <section className="border-b border-line bg-band py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          <SectionHeader
            index={copy.technology.officeIndex}
            eyebrow={copy.technology.officeEyebrow}
            title={copy.technology.officeTitle}
            subtitle={copy.technology.officeSubtitle}
          />

          <div className="surface-card rounded-lg overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 p-7 sm:p-10 lg:p-14 flex flex-col justify-between gap-8">
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-xs text-accent tracking-[0.12em] uppercase">
                      {copy.technology.officeTag}
                    </span>
                    <StatusBadge status="LIVE" />
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
                    {copy.technology.officeHeading}
                  </h3>

                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                    {copy.technology.officeP1}
                  </p>

                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                    {copy.technology.officeP2}
                  </p>
                </div>

                <div className="pt-5 border-t border-line flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-mono text-ink-subtle">
                    {copy.technology.officeFooter}
                  </span>
                  <div className="flex flex-wrap items-center gap-5">
                    <Link
                      href="/products/fivers-digital-office"
                      className="group inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline underline-offset-4"
                    >
                      <span>{copy.common.viewProduct.replace(/\s*→$/, '')}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </Link>
                    <a
                      href="https://office.fiverscorp.site/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-ink hover:text-accent hover:underline underline-offset-4 transition-colors"
                    >
                      <span>{copy.technology.officeVisitLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[400px] border-t lg:border-t-0 lg:border-l border-line">
                <MediaFrame
                  src={FIVERS_IMAGES.digitalOffice}
                  alt="Ruang kerja arsitektur perangkat lunak Fivers Digital Office"
                  fallbackLabel="Fivers Digital Office"
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        headline={copy.technology.ctaHeadline}
        primaryLabel={copy.technology.ctaPrimary}
        primaryTo="/products"
        secondaryLabel={copy.technology.ctaSecondary}
        secondaryTo="/contact"
      />
    </div>
  );
}
