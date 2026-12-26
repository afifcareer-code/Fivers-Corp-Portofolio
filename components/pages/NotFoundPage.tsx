'use client';

import React from 'react';
import { LocaleLink as Link } from '@/components/LocaleLink';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export function NotFoundPage() {
  const { language } = useLanguage();
  const isId = language === 'id';

  return (
    <section className="relative bg-canvas py-24 sm:py-32 lg:py-40 border-b border-line overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grid-bg opacity-60 [mask-image:radial-gradient(ellipse_60%_60%_at_25%_30%,black,transparent)]"
      />
      <div className="pointer-events-none absolute inset-0 hero-radial" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-6">
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-warn">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-warn" aria-hidden="true" />
            <span>404 · {isId ? 'HALAMAN TIDAK DITEMUKAN' : 'PAGE NOT FOUND'}</span>
          </div>

          <h1 className="text-[clamp(2.1rem,4.8vw,3.75rem)] font-semibold text-ink leading-[1.06] tracking-[-0.03em]">
            {isId
              ? 'Halaman yang Anda cari tidak tersedia.'
              : 'The page you are looking for does not exist.'}
          </h1>

          <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
            {isId
              ? 'Alamat URL mungkin telah berubah atau belum tersedia di situs Fivers Corp. Gunakan tautan di bawah ini untuk kembali menjelajahi halaman utama kami.'
              : 'The URL may have changed or is not part of the Fivers Corp website. Use the links below to return to our main sections.'}
          </p>

          <div className="pt-3 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <Link
              href="/"
              className="group btn-primary inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-md text-sm font-semibold whitespace-nowrap shrink-0"
            >
              <span>{isId ? 'Kembali ke Beranda' : 'Return to Home'}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="/products"
              className="btn-secondary inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-md text-sm font-medium whitespace-nowrap shrink-0"
            >
              {isId ? 'Jelajahi Produk' : 'Explore Products'}
            </Link>

            <Link
              href="/businesses"
              className="btn-secondary inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-md text-sm font-medium whitespace-nowrap shrink-0"
            >
              {isId ? 'Jelajahi Bisnis' : 'Explore Businesses'}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
