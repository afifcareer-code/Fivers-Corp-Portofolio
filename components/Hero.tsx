import React from 'react';
import { LocaleLink as Link } from '@/components/LocaleLink';
import { ArrowRight } from 'lucide-react';
import { AppRoute } from '@/types';

interface HeroAction {
  label: string;
  to: AppRoute;
  variant?: 'primary' | 'secondary';
}

interface HeroProps {
  eyebrow?: string;
  title: string;
  secondaryTitle?: string;
  subtitle: string;
  actions?: HeroAction[];
  aside?: React.ReactNode;
  compact?: boolean;
}

export function Hero({
  eyebrow,
  title,
  secondaryTitle,
  subtitle,
  actions,
  aside,
  compact = false,
}: HeroProps) {
  return (
    <section
      className={`relative border-b border-line bg-canvas hero-radial overflow-hidden ${
        compact ? 'py-14 sm:py-20 lg:py-24' : 'py-16 sm:py-24 lg:py-28'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grid-bg opacity-55 [mask-image:radial-gradient(ellipse_70%_70%_at_75%_25%,black_10%,transparent_75%)]"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div
          className={
            aside
              ? 'grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center'
              : 'max-w-3xl'
          }
        >
          <div
            className={`${aside ? 'lg:col-span-7' : ''} space-y-5 sm:space-y-6 animate-enter`}
          >
            {eyebrow && (
              <p className="font-mono text-xs tracking-[0.12em] text-accent">
                {eyebrow}
              </p>
            )}

            <div className="space-y-2">
              <h1 className="text-[clamp(2.15rem,4.6vw,3.9rem)] font-semibold text-ink leading-[1.06] tracking-[-0.03em] text-balance">
                {title}
              </h1>
              {secondaryTitle && (
                <p className="text-[clamp(1.5rem,3.4vw,2.75rem)] font-semibold text-ink-muted leading-[1.12] tracking-[-0.025em] text-balance">
                  {secondaryTitle}
                </p>
              )}
            </div>

            <p className="text-base sm:text-lg text-ink-muted leading-relaxed max-w-2xl">
              {subtitle}
            </p>

            {actions && actions.length > 0 && (
              <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                {actions.map((action) => {
                  const isPrimary = action.variant !== 'secondary';
                  const cleanLabel = action.label.replace(/\s*→$/, '');
                  return (
                    <Link
                      key={action.label}
                      href={action.to}
                      className={`group inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm font-semibold rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                        isPrimary ? 'btn-primary' : 'btn-secondary'
                      }`}
                    >
                      <span>{cleanLabel}</span>
                      {action.label.includes('→') && (
                        <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                      )}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {aside && <div className="lg:col-span-5 animate-enter animate-enter-delay-1">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
