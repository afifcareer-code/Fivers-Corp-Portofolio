'use client';

import React from 'react';
import { LocaleLink as Link } from '@/components/LocaleLink';
import { useLanguage } from '@/context/LanguageContext';
import { TRANSLATIONS } from '@/data/i18n';
import { AppRoute } from '@/types';
import { FiversLogo } from './FiversLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';

export function Footer() {
  const { language } = useLanguage();
  const copy = TRANSLATIONS[language];

  const footerLinks: { label: string; to: AppRoute }[] = [
    { label: copy.nav.home, to: '/' },
    { label: copy.nav.company, to: '/company' },
    { label: copy.nav.technology, to: '/technology' },
    { label: copy.nav.products, to: '/products' },
    { label: copy.nav.businesses, to: '/businesses' },
    { label: copy.nav.contact, to: '/contact' },
  ];

  return (
    <footer className="border-t border-line bg-band">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-line">
          <div className="sm:col-span-2 md:col-span-6 space-y-5">
            <Link href="/" aria-label="Fivers Corp Home" className="inline-block">
              <FiversLogo showCorp />
            </Link>
            <div className="space-y-1 text-sm sm:text-base text-ink-muted leading-relaxed max-w-sm">
              <p className="text-ink font-medium">{copy.footer.line1}</p>
              <p>{copy.footer.line2}</p>
            </div>
            <div className="pt-1 flex items-center gap-2">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h2 className="text-xs font-mono tracking-[0.08em] text-ink-subtle">
              {copy.footer.navigationTitle}
            </h2>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2.5">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    href={link.to}
                    className="inline-block py-0.5 text-sm text-ink-muted hover:text-ink transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h2 className="text-xs font-mono tracking-[0.08em] text-ink-subtle">
              {copy.footer.locationTitle}
            </h2>
            <div className="space-y-1.5 text-sm">
              <p className="text-ink font-medium">{copy.footer.region}</p>
              <p className="text-ink-muted">{copy.footer.country}</p>
            </div>
          </div>
        </div>

        <div className="pt-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-ink-muted">
            <p>{copy.footer.copyright}</p>
            <p className="text-ink-subtle">{copy.footer.tags}</p>
          </div>
          <p className="text-[11px] text-ink-subtle leading-relaxed max-w-4xl">
            {copy.footer.disclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
