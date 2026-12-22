'use client';

import React from 'react';
import { BusinessCard } from '@/components/BusinessCard';
import { CTASection } from '@/components/CTASection';
import { Hero } from '@/components/Hero';
import { useLanguage } from '@/context/LanguageContext';
import { TRANSLATIONS } from '@/data/i18n';

export function BusinessesPage() {
  const { language } = useLanguage();
  const copy = TRANSLATIONS[language];

  return (
    <div>
      <Hero
        eyebrow={copy.businesses.eyebrow}
        title={copy.businesses.title}
        subtitle={copy.businesses.subtitle}
        compact
      />

      {/* Context Statement — Clean Accent Hairline */}
      <section className="border-b border-line bg-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="border-l-2 border-warn pl-5 sm:pl-7 py-1 max-w-4xl">
            <p className="text-base sm:text-xl text-ink font-medium leading-relaxed">
              {copy.businesses.contextCallout}
            </p>
          </div>
        </div>
      </section>

      {/* Agriculture & Layer Poultry Index */}
      <section className="border-b border-line bg-band py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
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

      <CTASection
        headline={copy.businesses.ctaHeadline}
        primaryLabel={copy.businesses.ctaPrimary}
        primaryTo="/contact"
        secondaryLabel={copy.businesses.ctaSecondary}
        secondaryTo="/company"
      />
    </div>
  );
}
