'use client';

import React from 'react';
import { CapabilityCard } from '@/components/CapabilityCard';
import { CTASection } from '@/components/CTASection';
import { Hero } from '@/components/Hero';
import { MediaFrame } from '@/components/MediaFrame';
import { SectionHeader } from '@/components/SectionHeader';
import { useLanguage } from '@/context/LanguageContext';
import { FIVERS_IMAGES } from '@/data/fiversData';
import { TRANSLATIONS } from '@/data/i18n';

export function CompanyPage() {
  const { language } = useLanguage();
  const copy = TRANSLATIONS[language];

  return (
    <div>
      <Hero
        eyebrow={copy.company.eyebrow}
        title={copy.company.title}
        subtitle={copy.company.subtitle}
        compact
      />

      {/* Who We Are & Open Hairline Metrics */}
      <section className="border-b border-line bg-canvas py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <SectionHeader
                index={copy.company.whoIndex}
                eyebrow={copy.company.whoEyebrow}
                title={copy.company.whoTitle}
              />
            </div>

            <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-ink-muted leading-relaxed">
              {copy.company.whoParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? 'text-ink font-medium text-lg sm:text-xl leading-snug' : ''}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Item bertanda isPlaceholder di i18n.ts tidak ditampilkan sampai angkanya diisi */}
          <div className="space-y-6 pt-10 border-t border-line">
            <p className="font-mono text-xs tracking-[0.14em] text-ink-subtle uppercase">
              {copy.company.metricsEyebrow}
            </p>
            <div className="grid grid-cols-1 md:grid-flow-col md:auto-cols-fr divide-y md:divide-y-0 md:divide-x divide-line">
              {copy.company.metricsItems.filter((metric) => !metric.isPlaceholder).map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`py-6 md:py-2 space-y-2 ${
                    idx === 0 ? 'md:pr-8' : idx === 1 ? 'md:px-8' : 'md:pl-8'
                  }`}
                >
                  <p className="font-mono text-[11px] tracking-[0.08em] text-ink-subtle uppercase">
                    {metric.label}
                  </p>
                  <p
                    className={`text-2xl sm:text-3xl font-semibold tracking-tight tabular-nums ${
                      metric.isPlaceholder ? 'text-warn' : 'text-ink'
                    }`}
                  >
                    {metric.value}
                  </p>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {metric.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Focus vs Field Context Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
            <div className="lg:col-span-6 surface-card surface-card-accent rounded-lg p-7 sm:p-9 space-y-4 relative overflow-hidden">
              <div className="h-0.5 w-12 bg-accent" aria-hidden="true" />
              <p className="font-mono text-xs tracking-[0.12em] text-accent uppercase">
                {copy.company.coreLabel}
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-ink tracking-tight">
                {copy.company.coreTitle}
              </h3>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {copy.company.coreDesc}
              </p>
            </div>

            <div className="lg:col-span-6 surface-card surface-card-warn rounded-lg p-7 sm:p-9 space-y-4 relative overflow-hidden">
              <div className="h-0.5 w-12 bg-warn" aria-hidden="true" />
              <p className="font-mono text-xs tracking-[0.12em] text-warn uppercase">
                {copy.company.extLabel}
              </p>
              <h3 className="text-xl sm:text-2xl font-semibold text-ink tracking-tight">
                {copy.company.extTitle}
              </h3>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {copy.company.extDesc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work — Open Hairline Grid */}
      <section className="border-b border-line bg-band py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <SectionHeader
              index={copy.company.howIndex}
              eyebrow={copy.company.howEyebrow}
              title={copy.company.howTitle}
              subtitle={copy.company.howSubtitle}
            />

            <p className="text-sm font-medium text-ink lg:border-l lg:border-accent lg:pl-4 self-start lg:self-end shrink-0 max-w-xs">
              {copy.company.howMantraLead}{' '}
              <span className="text-accent font-semibold">{copy.company.howMantraAccent}</span>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-line">
            {copy.company.workflowSteps.map((item, idx) => (
              <div
                key={item.step}
                className={`group relative py-7 sm:py-8 border-b border-line flex flex-col gap-3 transition-colors ${
                  idx % 3 !== 0 ? 'lg:pl-8' : ''
                } ${idx % 3 !== 2 ? 'lg:pr-8 lg:border-r' : ''} ${
                  idx % 2 === 1 ? 'sm:pl-6 lg:pl-8 sm:border-l lg:border-l-0' : 'sm:pr-6'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-16"
                />
                <span className="font-mono text-xs text-accent tabular-nums tracking-[0.08em]">
                  {item.step}
                </span>
                <h3 className="text-lg font-semibold text-ink tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Behind Fivers */}
      <section className="border-b border-line bg-canvas py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
          <SectionHeader
            index={copy.company.capIndex}
            eyebrow={copy.company.capEyebrow}
            title={copy.company.capTitle}
            subtitle={copy.company.capSubtitle}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {copy.company.capabilities.map((capability, idx) => (
              <div
                key={capability.number}
                className={idx === 6 ? 'md:col-span-2 lg:col-span-3' : ''}
              >
                <CapabilityCard capability={capability} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="border-b border-line bg-band py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          <SectionHeader
            index={copy.company.founderIndex}
            eyebrow={copy.company.founderEyebrow}
            title={copy.company.founderTitle}
          />

          <div className="surface-card rounded-lg overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="md:col-span-4 aspect-[3/4] md:aspect-auto md:min-h-[380px] border-b md:border-b-0 md:border-r border-line">
                <MediaFrame
                  src={FIVERS_IMAGES.founderPortrait}
                  alt="Afif Firmansyah, Founder of Fivers Corp"
                  fallbackLabel="Afif Firmansyah"
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="w-full h-full"
                  imgClassName="object-top"
                />
              </div>

              <div className="md:col-span-8 p-7 sm:p-10 lg:p-14 flex flex-col justify-between gap-8">
                <div className="space-y-5">
                  <div>
                    {/* PLACEHOLDER: isi nama tim & jabatan tambahan bila ada */}
                    <p className="font-mono text-xs text-accent tracking-[0.12em] uppercase">
                      {copy.company.founderRole}
                    </p>
                    <h3 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tight mt-2">
                      Afif Firmansyah
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-2xl">
                    {copy.company.founderP1}
                  </p>
                  <p className="text-sm sm:text-base text-ink-muted leading-relaxed max-w-2xl">
                    {copy.company.founderP2}
                  </p>
                </div>

                <div className="pt-5 border-t border-line flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-ink-subtle">
                  <span>Fivers Corp</span>
                  <span>
                    {copy.footer.region} · {copy.footer.country}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        headline={copy.company.ctaHeadline}
        primaryLabel={copy.company.ctaPrimary}
        primaryTo="/technology"
        secondaryLabel={copy.company.ctaSecondary}
        secondaryTo="/products"
      />
    </div>
  );
}
