'use client';

import React from 'react';
import Image from 'next/image';
import { LocaleLink as Link } from '@/components/LocaleLink';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Building2,
  CalendarHeart,
  Film,
  Gamepad2,
  Globe,
  LineChart,
  Shirt,
  User,
  Wallet,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { TRANSLATIONS } from '@/data/i18n';
import { ProductIconKey, ProductItem } from '@/types';
import { StatusBadge } from './StatusBadge';

export const PRODUCT_ICON_MAP: Record<
  ProductIconKey,
  React.ComponentType<{ className?: string }>
> = {
  veluna: CalendarHeart,
  finance: Wallet,
  office: Building2,
  lingua: BookOpen,
  clip: Film,
  forex: BarChart3,
  labs: Gamepad2,
  fitmatch: Shirt,
  social: LineChart,
  corp: Globe,
  portfolio: User,
};

interface ProductCardProps {
  product: ProductItem;
  featured?: boolean;
  previewImage?: string;
}

export function ProductCard({
  product,
  featured = false,
  previewImage,
}: ProductCardProps) {
  const { language } = useLanguage();
  const copy = TRANSLATIONS[language];
  const Icon = PRODUCT_ICON_MAP[product.icon];
  const isLive = product.status === 'LIVE';
  const viewLabel = copy.common.viewProduct.replace(/\s*→$/, '');

  return (
    <article
      className={`group relative flex flex-col justify-between rounded-lg overflow-hidden surface-card ${
        isLive ? 'surface-card-accent' : 'surface-card-interactive'
      }`}
    >
      <div>
        {previewImage && (
          <Link
            href={product.route}
            tabIndex={-1}
            aria-hidden="true"
            className="block border-b border-line bg-band overflow-hidden"
          >
            <div className="h-6 px-3 flex items-center gap-1.5 border-b border-line bg-canvas/80">
              <span className="w-1.5 h-1.5 rounded-full bg-ink-subtle/35" />
              <span className="w-1.5 h-1.5 rounded-full bg-ink-subtle/25" />
              <span className="w-1.5 h-1.5 rounded-full bg-ink-subtle/15" />
              {product.url && (
                <span className="ml-2 text-[10px] font-mono text-ink-subtle truncate">
                  {product.url.replace(/^https?:\/\//i, '').replace(/\/+$/, '')}
                </span>
              )}
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-band">
              <Image
                src={previewImage}
                alt={`${product.name} preview`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 420px"
                className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
            </div>
          </Link>
        )}

        <div className={featured ? 'p-6 sm:p-7 space-y-5' : 'p-5 sm:p-6 space-y-4'}>
          <div className="flex items-center justify-between gap-3">
            <div
              className={`w-9 h-9 rounded-md flex items-center justify-center shrink-0 transition-colors duration-150 ${
                isLive
                  ? 'bg-accent-soft text-accent'
                  : 'bg-band text-ink-muted group-hover:text-ink'
              }`}
            >
              <Icon className="w-[18px] h-[18px]" />
            </div>

            <StatusBadge status={product.status} />
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-ink-subtle">
              <span>{product.category}</span>
              {product.hosting && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-[11px]">{product.hosting}</span>
                </>
              )}
            </div>

            <div className="space-y-1">
              <h3
                className={`font-semibold text-ink tracking-[-0.02em] leading-snug ${
                  featured ? 'text-xl sm:text-[22px]' : 'text-lg sm:text-xl'
                }`}
              >
                <Link
                  href={product.route}
                  className="hover:text-accent transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
                >
                  {product.name}
                </Link>
              </h3>

              {product.disclaimer && (
                <p className="font-mono text-[11px] font-medium tracking-[0.04em] text-warn">
                  {copy.products.notInvestmentAdviceBadge}
                </p>
              )}
            </div>

            <p className="text-sm text-ink-muted leading-relaxed">
              {product.description}
            </p>

            {product.disclaimer && (
              <p className="pt-2.5 text-xs text-ink-subtle leading-relaxed border-t border-line">
                {copy.products.forexShortDisclaimer}
              </p>
            )}
          </div>
        </div>
      </div>

      <div
        className={`flex items-center justify-between gap-4 border-t border-line ${
          featured ? 'px-6 sm:px-7 py-4' : 'px-5 sm:px-6 py-3.5'
        }`}
      >
        <Link
          href={product.route}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink group-hover:text-accent transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
        >
          <span>{viewLabel}</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
        </Link>

        {product.url && (
          <a
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <span>{product.visitLabel || copy.common.visitProduct}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </article>
  );
}
