'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Lock, Maximize2, Monitor, Smartphone, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { TRANSLATIONS } from '@/data/i18n';
import { ProductSnapshotItem, ProductStatus } from '@/types';

export interface ProductSnapshotProps {
  productName: string;
  slug: string;
  status: ProductStatus;
  productUrl?: string;
  snapshots: ProductSnapshotItem[];
  availableSrcs?: string[];
}

interface SnapshotPair {
  index: number;
  desktop?: ProductSnapshotItem;
  mobile?: ProductSnapshotItem;
}

export function ProductSnapshot({
  productName,
  slug,
  status,
  productUrl,
  snapshots,
  availableSrcs,
}: ProductSnapshotProps) {
  const { language } = useLanguage();
  const copy = TRANSLATIONS[language];

  const [activeIndex, setActiveIndex] = useState(0);
  const [activeDeviceTab, setActiveDeviceTab] = useState<'desktop' | 'mobile'>('desktop');
  const [lightboxDevice, setLightboxDevice] = useState<'desktop' | 'mobile' | null>(null);
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [isFading, setIsFading] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const fadeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const pairs = useMemo<SnapshotPair[]>(() => {
    const desktops = snapshots.filter((item) => item.type === 'desktop');
    const mobiles = snapshots.filter((item) => item.type === 'mobile');
    const count = Math.max(desktops.length, mobiles.length);
    const result: SnapshotPair[] = [];
    for (let i = 0; i < count; i += 1) {
      result.push({
        index: i,
        desktop: desktops[i],
        mobile: mobiles[i],
      });
    }
    return result;
  }, [snapshots]);

  const availableSet = useMemo(() => {
    return availableSrcs ? new Set(availableSrcs) : null;
  }, [availableSrcs]);

  const totalSlides = pairs.length;
  const safeIndex = totalSlides > 0 ? Math.min(activeIndex, totalSlides - 1) : 0;
  const activePair = pairs[safeIndex];

  const isPreviewWorkInProgress = status !== 'LIVE';
  const displayAddress = productUrl
    ? productUrl.replace(/^https?:\/\//i, '').replace(/\/+$/, '')
    : `fiverscorp.site/products/${slug}`;

  const getCaption = useCallback(
    (item?: ProductSnapshotItem) => {
      if (!item) return '';
      return language === 'id' ? item.captionId : item.caption;
    },
    [language]
  );

  const isSrcRenderable = useCallback(
    (src?: string) => {
      if (!src) return false;
      if (failedSrcs[src]) return false;
      if (availableSet && !availableSet.has(src)) return false;
      return true;
    },
    [availableSet, failedSrcs]
  );

  const markFailed = useCallback((src: string) => {
    setFailedSrcs((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  }, []);

  const selectSlide = useCallback(
    (nextIndex: number) => {
      if (totalSlides <= 0) return;
      const wrapped = ((nextIndex % totalSlides) + totalSlides) % totalSlides;
      if (wrapped === safeIndex) return;

      if (fadeTimer.current) {
        clearTimeout(fadeTimer.current);
      }
      setIsFading(true);
      setActiveIndex(wrapped);
      fadeTimer.current = setTimeout(() => {
        setIsFading(false);
      }, 200);
    },
    [safeIndex, totalSlides]
  );

  useEffect(() => {
    return () => {
      if (fadeTimer.current) {
        clearTimeout(fadeTimer.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!lightboxDevice) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxDevice(null);
      } else if (event.key === 'ArrowRight') {
        selectSlide(safeIndex + 1);
      } else if (event.key === 'ArrowLeft') {
        selectSlide(safeIndex - 1);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxDevice, safeIndex, selectSlide]);

  if (totalSlides === 0 || !activePair) {
    return null;
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta > 0) {
        selectSlide(safeIndex + 1);
      } else {
        selectSlide(safeIndex - 1);
      }
    }
  };

  const activeDesktop = activePair.desktop;
  const activeMobile = activePair.mobile;
  const desktopAvailable = isSrcRenderable(activeDesktop?.src);
  const mobileAvailable = isSrcRenderable(activeMobile?.src);

  const activeCaption =
    activeDeviceTab === 'mobile' && activeMobile
      ? getCaption(activeMobile)
      : getCaption(activeDesktop) || getCaption(activeMobile);

  const lightboxItem =
    lightboxDevice === 'mobile' ? activeMobile ?? activeDesktop : activeDesktop ?? activeMobile;
  const lightboxAvailable = isSrcRenderable(lightboxItem?.src);

  return (
    <section className="border-b border-line bg-band py-14 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Header & Work-in-Progress Notice */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-mono text-xs tracking-[0.14em] text-accent uppercase">
                {copy.productDetail.snapshotsEyebrow}
              </p>

              {isPreviewWorkInProgress ? (
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.06em] text-warn uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-warn" aria-hidden="true" />
                  {copy.productDetail.snapshotsPreviewBadge}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-[0.06em] text-accent uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
                  {desktopAvailable || mobileAvailable
                    ? copy.productDetail.snapshotsLiveLabel
                    : copy.productDetail.snapshotsIllustrationLabel}
                </span>
              )}
            </div>

            <h2 className="text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
              {copy.productDetail.snapshotsTitle}
            </h2>

            <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
              {isPreviewWorkInProgress
                ? copy.productDetail.snapshotsPreviewNote
                : copy.productDetail.snapshotsSubtitle}
            </p>
          </div>

          {/* Mobile / Tablet Device Toggle (default Desktop) */}
          <div className="flex items-center justify-between sm:justify-end gap-3 lg:hidden">
            <div
              role="tablist"
              aria-label="Preview device mode"
              className={`${activeMobile ? 'inline-flex' : 'hidden'} items-center gap-1 p-1 rounded-md border border-line bg-surface`}
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeDeviceTab === 'desktop'}
                onClick={() => setActiveDeviceTab('desktop')}
                className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-sm text-xs font-medium transition-colors cursor-pointer ${
                  activeDeviceTab === 'desktop'
                    ? 'bg-accent text-accent-ink'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>{copy.productDetail.snapshotsDesktopTab}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeDeviceTab === 'mobile'}
                onClick={() => setActiveDeviceTab('mobile')}
                className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-sm text-xs font-medium transition-colors cursor-pointer ${
                  activeDeviceTab === 'mobile'
                    ? 'bg-accent text-accent-ink'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>{copy.productDetail.snapshotsMobileTab}</span>
              </button>
            </div>

            <span className="font-mono text-xs text-ink-subtle tabular-nums">
              {safeIndex + 1} / {totalSlides}
            </span>
          </div>
        </div>

        {/* Main Showcase: Desktop Browser Frame + Mobile 9:19.5 Frame */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
        >
          {/* Desktop Browser Frame */}
          <div
            className={`${activeMobile ? 'lg:col-span-8' : 'lg:col-span-12'} ${
              activeDeviceTab === 'desktop' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="surface-card rounded-lg overflow-hidden">
              {/* Thin-bezel Browser Top Bar */}
              <div className="h-9 sm:h-10 px-3.5 border-b border-line bg-canvas flex items-center gap-3">
                <div className="flex items-center gap-1.5 shrink-0 text-ink-subtle" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-current opacity-40" />
                  <span className="w-2.5 h-2.5 rounded-full bg-current opacity-25" />
                  <span className="w-2.5 h-2.5 rounded-full bg-current opacity-15" />
                </div>

                <div className="flex-1 min-w-0 max-w-md mx-auto h-6 px-2.5 rounded-sm border border-line bg-surface flex items-center justify-center gap-1.5 text-[11px] font-mono text-ink-muted">
                  <Lock className="w-3 h-3 text-accent shrink-0" aria-hidden="true" />
                  <span className="truncate">{displayAddress}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxDevice('desktop')}
                  aria-label={copy.productDetail.snapshotsZoomHint}
                  title={copy.productDetail.snapshotsZoomHint}
                  className="p-1 rounded-sm text-ink-subtle hover:text-accent transition-colors cursor-pointer shrink-0"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Desktop Viewport */}
              <button
                type="button"
                onClick={() => setLightboxDevice('desktop')}
                aria-label={`${productName} ${copy.productDetail.snapshotsDesktopTab} — ${copy.productDetail.snapshotsZoomHint}`}
                className="group relative block w-full aspect-[16/10] bg-canvas overflow-hidden text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {desktopAvailable && activeDesktop ? (
                  <Image
                    src={activeDesktop.src}
                    alt={`${productName} ${copy.productDetail.snapshotsDesktopTab} — ${getCaption(activeDesktop)}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 840px"
                    priority={safeIndex === 0}
                    loading={safeIndex === 0 ? undefined : 'lazy'}
                    onError={() => markFailed(activeDesktop.src)}
                    className={`object-cover object-top transition-opacity duration-200 motion-reduce:transition-none ${
                      isFading ? 'opacity-65' : 'opacity-100'
                    }`}
                  />
                ) : (
                  <div
                    className={`w-full h-full flex flex-col items-center justify-center gap-2.5 p-6 bg-canvas editorial-grid-bg transition-opacity duration-200 motion-reduce:transition-none ${
                      isFading ? 'opacity-65' : 'opacity-100'
                    }`}
                  >
                    <span className="font-mono text-[10px] tracking-[0.08em] text-warn uppercase">
                      {copy.productDetail.snapshotsIllustrationLabel}
                    </span>
                    <Monitor className="w-6 h-6 text-ink-subtle" />
                    <p className="font-mono text-xs sm:text-sm text-ink-muted text-center">
                      [screenshot: {productName} desktop]
                    </p>
                    {activeDesktop && (
                      <p className="text-xs text-ink-subtle text-center max-w-md">
                        {getCaption(activeDesktop)}
                      </p>
                    )}
                  </div>
                )}

                <span className="pointer-events-none absolute bottom-3 right-3 px-2.5 py-1 rounded-sm bg-surface/95 border border-line-strong text-[11px] font-mono text-ink opacity-0 group-hover:opacity-100 transition-opacity duration-150 hidden sm:inline-flex items-center gap-1.5 shadow-sm backdrop-blur-sm">
                  <Maximize2 className="w-3 h-3 text-accent" />
                  <span>{copy.productDetail.snapshotsZoomHint}</span>
                </span>
              </button>
            </div>
          </div>

          {/* Mobile Phone Frame (9:19.5) */}
          {activeMobile && (
          <div
            className={`lg:col-span-4 ${
              activeDeviceTab === 'mobile' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="mx-auto w-full max-w-[260px] sm:max-w-[275px] rounded-[28px] border border-line-strong bg-surface p-2.5 space-y-2 shadow-[var(--card-shadow)]">
              <div className="flex justify-center pt-0.5 text-ink-subtle" aria-hidden="true">
                <span className="w-12 h-1 rounded-full bg-current opacity-35" />
              </div>

              <button
                type="button"
                onClick={() => setLightboxDevice('mobile')}
                aria-label={`${productName} ${copy.productDetail.snapshotsMobileTab} — ${copy.productDetail.snapshotsZoomHint}`}
                className="group relative block w-full aspect-[9/19.5] rounded-[20px] border border-line bg-canvas overflow-hidden text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {mobileAvailable && activeMobile ? (
                  <Image
                    src={activeMobile.src}
                    alt={`${productName} ${copy.productDetail.snapshotsMobileTab} — ${getCaption(activeMobile)}`}
                    fill
                    sizes="280px"
                    priority={safeIndex === 0}
                    loading={safeIndex === 0 ? undefined : 'lazy'}
                    onError={() => markFailed(activeMobile.src)}
                    className={`object-cover object-top transition-opacity duration-200 motion-reduce:transition-none ${
                      isFading ? 'opacity-65' : 'opacity-100'
                    }`}
                  />
                ) : (
                  <div
                    className={`w-full h-full flex flex-col items-center justify-center gap-2 p-4 bg-canvas editorial-grid-bg transition-opacity duration-200 motion-reduce:transition-none ${
                      isFading ? 'opacity-65' : 'opacity-100'
                    }`}
                  >
                    <span className="font-mono text-[10px] tracking-[0.08em] text-warn uppercase">
                      {copy.productDetail.snapshotsIllustrationLabel}
                    </span>
                    <Smartphone className="w-5 h-5 text-ink-subtle" />
                    <p className="font-mono text-xs text-ink-muted text-center">
                      [screenshot: {productName} mobile]
                    </p>
                    {activeMobile && (
                      <p className="text-[11px] text-ink-subtle text-center">
                        {getCaption(activeMobile)}
                      </p>
                    )}
                  </div>
                )}
              </button>

              <div className="flex justify-center pb-0.5 text-ink-subtle" aria-hidden="true">
                <span className="w-16 h-1 rounded-full bg-current opacity-25" />
              </div>
            </div>
          </div>
          )}
        </div>

        {/* Active Caption + Carousel Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-line">
          <div className="space-y-0.5">
            <p className="text-sm sm:text-base font-medium text-ink">
              {activeCaption}
            </p>
            <p className="text-xs font-mono text-ink-subtle tabular-nums">
              {safeIndex + 1} / {totalSlides} · {copy.productDetail.snapshotsZoomHint}
            </p>
          </div>

          {totalSlides > 1 && (
            <div className="flex items-center justify-between sm:justify-end gap-3">
              <button
                type="button"
                onClick={() => selectSlide(safeIndex - 1)}
                aria-label={copy.productDetail.snapshotsPrevious}
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-line-strong bg-surface text-ink-muted hover:text-ink hover:border-accent transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Snapshot slides">
                {pairs.map((pair, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={pair.index}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`${idx + 1}: ${getCaption(pair.desktop) || getCaption(pair.mobile)}`}
                      onClick={() => selectSlide(idx)}
                      className={`h-2 rounded-full transition-all duration-150 cursor-pointer ${
                        isActive
                          ? 'w-5 bg-accent'
                          : 'w-2 bg-line-strong hover:bg-ink-subtle'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => selectSlide(safeIndex + 1)}
                aria-label={copy.productDetail.snapshotsNext}
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-line-strong bg-surface text-ink-muted hover:text-ink hover:border-accent transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Thumbnail Strip */}
        {totalSlides > 1 && (
          <div className="hidden sm:grid sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {pairs.map((pair, idx) => {
              const thumb = pair.desktop ?? pair.mobile;
              const thumbOk = isSrcRenderable(thumb?.src);
              const isSelected = idx === safeIndex;
              const caption = getCaption(thumb);

              return (
                <button
                  key={pair.index}
                  type="button"
                  onClick={() => selectSlide(idx)}
                  className={`group text-left rounded-md border overflow-hidden transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    isSelected
                      ? 'border-accent bg-surface shadow-[var(--card-shadow)]'
                      : 'border-line bg-surface/70 hover:border-line-strong'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full bg-canvas overflow-hidden">
                    {thumbOk && thumb ? (
                      <Image
                        src={thumb.src}
                        alt={`${productName} — ${caption}`}
                        fill
                        sizes="(max-width: 768px) 33vw, 240px"
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        onError={() => markFailed(thumb.src)}
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-1 p-2 bg-canvas editorial-grid-bg">
                        <span className="font-mono text-[10px] text-warn uppercase">
                          {copy.productDetail.snapshotsIllustrationLabel}
                        </span>
                        <span className="font-mono text-[10px] text-ink-subtle text-center">
                          [screenshot: {productName} desktop]
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="px-3 py-2 border-t border-line flex items-center gap-2">
                    <span
                      className={`font-mono text-[11px] tabular-nums shrink-0 ${
                        isSelected ? 'text-accent font-medium' : 'text-ink-subtle'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-xs text-ink truncate">
                      {caption}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Modal (Esc to close) */}
      {lightboxDevice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} — ${getCaption(lightboxItem)}`}
          onClick={() => setLightboxDevice(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md p-3 sm:p-6 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl rounded-lg border border-line-strong bg-surface p-4 sm:p-6 flex flex-col items-center gap-4 max-h-[92vh] shadow-2xl"
          >
            <div className="w-full flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-xs text-accent">
                  {productName} ·{' '}
                  {lightboxDevice === 'mobile'
                    ? copy.productDetail.snapshotsMobileTab
                    : copy.productDetail.snapshotsDesktopTab}{' '}
                  ({safeIndex + 1}/{totalSlides})
                </p>
                <p className="text-sm sm:text-base font-medium text-ink truncate">
                  {getCaption(lightboxItem)}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {totalSlides > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => selectSlide(safeIndex - 1)}
                      aria-label={copy.productDetail.snapshotsPrevious}
                      className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-line-strong bg-canvas text-ink hover:border-accent hover:text-accent transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => selectSlide(safeIndex + 1)}
                      aria-label={copy.productDetail.snapshotsNext}
                      className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-line-strong bg-canvas text-ink hover:border-accent hover:text-accent transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setLightboxDevice(null)}
                  aria-label={copy.productDetail.snapshotsCloseLightbox}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-line-strong bg-canvas text-ink hover:border-accent hover:text-accent transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              className={`relative rounded-md border border-line bg-canvas overflow-hidden ${
                lightboxDevice === 'mobile'
                  ? 'w-full max-w-[330px] aspect-[9/19.5] max-h-[72vh]'
                  : 'w-full aspect-[16/10] max-h-[72vh]'
              }`}
            >
              {lightboxAvailable && lightboxItem ? (
                <Image
                  src={lightboxItem.src}
                  alt={`${productName} — ${getCaption(lightboxItem)}`}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 editorial-grid-bg">
                  <span className="font-mono text-[11px] tracking-[0.08em] text-warn uppercase">
                    {copy.productDetail.snapshotsIllustrationLabel}
                  </span>
                  <p className="font-mono text-sm text-ink-muted text-center">
                    [screenshot: {productName}{' '}
                    {lightboxDevice === 'mobile' ? 'mobile' : 'desktop'}]
                  </p>
                  <p className="text-xs text-ink-subtle text-center">
                    {getCaption(lightboxItem)}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
