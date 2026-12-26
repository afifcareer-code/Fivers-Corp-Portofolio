import React from 'react';
import { LocaleLink as Link } from '@/components/LocaleLink';
import { ArrowRight } from 'lucide-react';
import { AppRoute } from '@/types';

interface CTASectionProps {
  statements?: string[];
  headline: string;
  subtext?: string;
  primaryLabel?: string;
  primaryTo?: AppRoute;
  secondaryLabel?: string;
  secondaryTo?: AppRoute;
}

export function CTASection({
  statements,
  headline,
  subtext,
  primaryLabel = 'Get in Touch',
  primaryTo = '/contact',
  secondaryLabel,
  secondaryTo,
}: CTASectionProps) {
  const cleanPrimary = primaryLabel.replace(/\s*→$/, '');

  return (
    <section className="relative border-t border-line bg-canvas hero-radial overflow-hidden py-20 sm:py-28">
      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-6 sm:space-y-7">
          {statements && statements.length > 0 && (
            <div className="space-y-2 text-base sm:text-xl text-ink-muted leading-relaxed">
              {statements.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          )}

          <h2 className="text-[clamp(1.85rem,3.6vw,3rem)] font-semibold text-ink tracking-[-0.03em] leading-[1.08] text-balance">
            {headline}
          </h2>

          {subtext && (
            <p className="text-sm sm:text-base text-ink-muted max-w-xl mx-auto leading-relaxed">
              {subtext}
            </p>
          )}

          <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3">
            <Link
              href={primaryTo}
              className="btn-primary group inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-md text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>{cleanPrimary}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>

            {secondaryLabel && secondaryTo && (
              <Link
                href={secondaryTo}
                className="btn-secondary inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-md text-sm font-medium whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
