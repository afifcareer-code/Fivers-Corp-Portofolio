'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { TRANSLATIONS } from '@/data/i18n';
import { ProductStatus } from '@/types';

interface StatusBadgeProps {
  status: ProductStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const { language } = useLanguage();
  const label = TRANSLATIONS[language].statusLabels[status];

  const styles: Record<ProductStatus, { text: string; marker: string }> = {
    LIVE: {
      text: 'text-accent',
      marker: 'bg-accent',
    },
    'IN DEVELOPMENT': {
      text: 'text-warn',
      marker: 'bg-warn',
    },
    EXPERIMENT: {
      text: 'text-ink-muted',
      marker: 'bg-ink-subtle',
    },
  };

  const config = styles[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.06em] font-mono whitespace-nowrap shrink-0 ${config.text}`}
    >
      <span className={`w-1.5 h-1.5 rounded-[1px] shrink-0 ${config.marker}`} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
