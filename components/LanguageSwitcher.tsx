'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Language, rememberLanguage, useLanguage } from '@/context/LanguageContext';
import { localizePath } from '@/utils/locale';

interface LanguageSwitcherProps {
  compact?: boolean;
}

export function LanguageSwitcher({ compact = false }: LanguageSwitcherProps) {
  const { language } = useLanguage();
  const pathname = usePathname() || '/';

  const options: { code: Language; label: string; fullLabel: string }[] = [
    { code: 'en', label: 'EN', fullLabel: 'English' },
    { code: 'id', label: 'ID', fullLabel: 'Indonesia' },
  ];

  return (
    <div
      role="group"
      aria-label="Language selector"
      className="inline-flex items-center p-0.5 rounded-md border border-line bg-band shrink-0"
    >
      {options.map((opt) => {
        const active = language === opt.code;
        return (
          <Link
            key={opt.code}
            href={localizePath(pathname, opt.code)}
            hrefLang={opt.code}
            // Not prefetched: the remembered choice has to be saved before the page is requested.
            prefetch={false}
            scroll={false}
            onClick={() => rememberLanguage(opt.code)}
            aria-current={active ? 'true' : undefined}
            aria-label={`Switch language to ${opt.fullLabel}`}
            className={`inline-flex items-center justify-center rounded-[4px] font-mono text-[11px] font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              compact ? 'min-h-[30px] px-2 py-0.5' : 'min-h-[30px] px-2.5 py-0.5'
            } ${
              active
                ? 'bg-surface text-ink border border-line shadow-xs'
                : 'text-ink-muted hover:text-ink border border-transparent'
            }`}
          >
            {opt.label}
          </Link>
        );
      })}
    </div>
  );
}
