'use client';

import React from 'react';
import { LocaleLink as Link } from '@/components/LocaleLink';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { TRANSLATIONS } from '@/data/i18n';
import { AppRoute, RealBusiness } from '@/types';
import { MediaFrame } from './MediaFrame';

interface BusinessCardProps {
  business: RealBusiness;
  ctaTo?: AppRoute;
  ctaLabel?: string;
  showOpportunities?: boolean;
}

export function BusinessCard({
  business,
  ctaTo,
  ctaLabel,
  showOpportunities = true,
}: BusinessCardProps) {
  const { language } = useLanguage();
  const copy = TRANSLATIONS[language];
  const resolvedTo = ctaTo ?? business.route;
  const rawCta = business.ctaLabel ?? ctaLabel ?? copy.common.viewBusiness;
  const cleanCta = rawCta.replace(/\s*→$/, '');

  return (
    <article className="group flex flex-col rounded-lg overflow-hidden surface-card surface-card-warn">
      <Link
        href={resolvedTo}
        className="relative aspect-[16/10] w-full overflow-hidden block"
      >
        <MediaFrame
          src={business.image}
          alt={business.imageAlt}
          fallbackLabel={business.title}
          sizes="(max-width: 768px) 100vw, 580px"
          className="w-full h-full"
          imgClassName="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
          />
          <div className="absolute bottom-4 left-5 right-5 sm:bottom-5 sm:left-6 sm:right-6">
            <p className="text-[11px] font-mono text-[#F0B44A] tracking-[0.06em]">
              {business.location}
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-white mt-1 tracking-[-0.02em]">
              {business.title}
            </h3>
          </div>
        </MediaFrame>
      </Link>

      <div className="flex-1 flex flex-col justify-between p-6 sm:p-7 space-y-6">
        <div className="space-y-5">
          <div className="space-y-2">
            <p className="text-sm font-medium text-ink">{business.subtitle}</p>
            <p className="text-sm text-ink-muted leading-relaxed">
              {business.description}
            </p>
          </div>

          {showOpportunities && (
            <div className="space-y-5 pt-5 border-t border-line">
              <div className="space-y-2.5">
                <p className="text-xs font-mono tracking-[0.06em] text-warn">
                  {copy.businesses.currentFocusLabel}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2">
                  {business.operationalFocus.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-ink/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1 h-1 rounded-[1px] bg-warn shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-line space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-mono tracking-[0.06em] text-accent">
                    {copy.businesses.futureOpsLabel}
                  </p>
                  <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-accent">
                    {copy.businesses.planBadge}
                  </span>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2">
                  {business.futureOpportunities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1 h-1 rounded-[1px] bg-accent shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {resolvedTo && (
          <div className="pt-4 border-t border-line">
            <Link
              href={resolvedTo}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline underline-offset-4"
            >
              <span>{cleanCta}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
