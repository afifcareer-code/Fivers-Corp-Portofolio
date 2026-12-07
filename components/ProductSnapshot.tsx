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
    <section className="border-b border-[#F5F7F4]/10 bg-[#0D120F] py-12 sm:py-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Header & Work-in-Progress Notice */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="font-mono text-xs tracking-[0.12em] text-[#C5F03C]">
                {copy.productDetail.snapshotsEyebrow}
              </p>

              {isPreviewWorkInProgress ? (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-sm border border-[#F2B84B]/35 bg-[#F2B84B]/10 font-mono text-[11px] font-medium tracking-[0.06em] text-[#F2B84B]">
                  {copy.productDetail.snapshotsPreviewBadge}
                </span>
              ) : (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-sm border border-[#C5F03C]/30 bg-[#C5F03C]/10 font-mono text-[11px] font-medium tracking-[0.06em] text-[#C5F03C]">
                  {desktopAvailable || mobileAvailable
                    ? copy.productDetail.snapshotsLiveLabel
                    : copy.productDetail.snapshotsIllustrationLabel}
                </span>
              )}
            </div>

            <h2 className="text-2xl sm:text-3xl font-semibold text-[#F5F7F4] tracking-tight">
              {copy.productDetail.snapshotsTitle}
            </h2>

            <p className="text-sm sm:text-base text-[#A7B3A9] leading-relaxed">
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
              className="inline-flex items-center gap-1 p-1 rounded-md border border-[#F5F7F4]/12 bg-[#151C17]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeDeviceTab === 'desktop'}
                onClick={() => setActiveDeviceTab('desktop')}
                className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-sm text-xs font-medium transition-colors cursor-pointer ${
                  activeDeviceTab === 'desktop'
                    ? 'bg-[#C5F03C] text-[#0D120F]'
                    : 'text-[#A7B3A9] hover:text-[#F5F7F4]'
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
                    ? 'bg-[#C5F03C] text-[#0D120F]'
                    : 'text-[#A7B3A9] hover:text-[#F5F7F4]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>{copy.productDetail.snapshotsMobileTab}</span>
              </button>
            </div>

            <span className="font-mono text-xs text-[#A7B3A9] tabular-nums">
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
            className={`lg:col-span-8 ${
              activeDeviceTab === 'desktop' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="rounded-md border border-[#F5F7F4]/15 bg-[#151C17] overflow-hidden">
              {/* Simple Browser Top Bar: Window Dots + Address Bar (no clock / system icons) */}
              <div className="h-9 sm:h-10 px-3.5 border-b border-[#F5F7F4]/10 bg-[#0D120F] flex items-center gap-3">
                <div className="flex items-center gap-1.5 shrink-0 text-[#A7B3A9]" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-current opacity-45" />
                  <span className="w-2.5 h-2.5 rounded-full bg-current opacity-30" />
                  <span className="w-2.5 h-2.5 rounded-full bg-current opacity-20" />
                </div>

                <div className="flex-1 min-w-0 max-w-md mx-auto h-6 px-2.5 rounded-sm border border-[#F5F7F4]/10 bg-[#151C17] flex items-center justify-center gap-1.5 text-[11px] font-mono text-[#A7B3A9]">
                  <Lock className="w-3 h-3 text-[#C5F03C] shrink-0" aria-hidden="true" />
                  <span className="truncate">{displayAddress}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxDevice('desktop')}
                  aria-label={copy.productDetail.snapshotsZoomHint}
                  title={copy.productDetail.snapshotsZoomHint}
                  className="p-1 rounded-sm text-[#A7B3A9] hover:text-[#C5F03C] transition-colors cursor-pointer shrink-0"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Desktop Viewport */}
              <button
                type="button"
                onClick={() => setLightboxDevice('desktop')}
                aria-label={`${productName} ${copy.productDetail.snapshotsDesktopTab} — ${copy.productDetail.snapshotsZoomHint}`}
                className="group relative block w-full aspect-[16/10] bg-[#0D120F] overflow-hidden text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5F03C]"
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
                    className={`w-full h-full flex flex-col items-center justify-center gap-2 p-6 bg-[#151C17] transition-opacity duration-200 motion-reduce:transition-none ${
                      isFading ? 'opacity-65' : 'opacity-100'
                    }`}
                  >
                    <span className="px-2 py-0.5 rounded-sm border border-[#F2B84B]/35 bg-[#F2B84B]/10 font-mono text-[10px] tracking-[0.06em] text-[#F2B84B]">
                      {copy.productDetail.snapshotsIllustrationLabel}
                    </span>
                    <Monitor className="w-6 h-6 text-[#A7B3A9]/70" />
                    <p className="font-mono text-xs sm:text-sm text-[#A7B3A9] text-center">
                      [screenshot: {productName} desktop]
                    </p>
                    {activeDesktop && (
                      <p className="text-xs text-[#A7B3A9]/80 text-center max-w-md">
                        {getCaption(activeDesktop)}
                      </p>
                    )}
                  </div>
                )}

                <span className="pointer-events-none absolute bottom-3 right-3 px-2.5 py-1 rounded-sm bg-[#151C17] border border-[#F5F7F4]/20 text-[11px] font-mono text-[#F5F7F4] opacity-0 group-hover:opacity-100 transition-opacity duration-150 hidden sm:inline-flex items-center gap-1.5 shadow-sm">
                  <Maximize2 className="w-3 h-3 text-[#C5F03C]" />
                  <span>{copy.productDetail.snapshotsZoomHint}</span>
                </span>
              </button>
            </div>
          </div>

          {/* Mobile Phone Frame (9:19.5) */}
          <div
            className={`lg:col-span-4 ${
              activeDeviceTab === 'mobile' ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="mx-auto w-full max-w-[260px] sm:max-w-[275px] rounded-[26px] border-2 border-[#F5F7F4]/20 bg-[#151C17] p-2.5 space-y-2">
              {/* Simple Phone Speaker Bar (no clock / battery / signal icons) */}
              <div className="flex justify-center pt-0.5 text-[#A7B3A9]" aria-hidden="true">
                <span className="w-12 h-1 rounded-full bg-current opacity-40" />
              </div>

              <button
                type="button"
                onClick={() => setLightboxDevice('mobile')}
                aria-label={`${productName} ${copy.productDetail.snapshotsMobileTab} — ${copy.productDetail.snapshotsZoomHint}`}
                className="group relative block w-full aspect-[9/19.5] rounded-[18px] border border-[#F5F7F4]/10 bg-[#0D120F] overflow-hidden text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5F03C]"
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
                    className={`w-full h-full flex flex-col items-center justify-center gap-2 p-4 bg-[#151C17] transition-opacity duration-200 motion-reduce:transition-none ${
                      isFading ? 'opacity-65' : 'opacity-100'
                    }`}
                  >
                    <span className="px-2 py-0.5 rounded-sm border border-[#F2B84B]/35 bg-[#F2B84B]/10 font-mono text-[10px] tracking-[0.06em] text-[#F2B84B]">
                      {copy.productDetail.snapshotsIllustrationLabel}
                    </span>
                    <Smartphone className="w-5 h-5 text-[#A7B3A9]/70" />
                    <p className="font-mono text-xs text-[#A7B3A9] text-center">
                      [screenshot: {productName} mobile]
                    </p>
                    {activeMobile && (
                      <p className="text-[11px] text-[#A7B3A9]/80 text-center">
                        {getCaption(activeMobile)}
                      </p>
                    )}
                  </div>
                )}
              </button>

              <div className="flex justify-center pb-0.5 text-[#A7B3A9]" aria-hidden="true">
                <span className="w-16 h-1 rounded-full bg-current opacity-30" />
              </div>
            </div>
          </div>
        </div>

        {/* Active Caption + Mobile Dot Carousel Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#F5F7F4]/10">
          <div className="space-y-0.5">
            <p className="text-sm sm:text-base font-medium text-[#F5F7F4]">
              {activeCaption}
            </p>
            <p className="text-xs font-mono text-[#A7B3A9] tabular-nums">
              {safeIndex + 1} / {totalSlides} · {copy.productDetail.snapshotsZoomHint}
            </p>
          </div>

          {totalSlides > 1 && (
            <div className="flex items-center justify-between sm:justify-end gap-3">
              <button
                type="button"
                onClick={() => selectSlide(safeIndex - 1)}
                aria-label={copy.productDetail.snapshotsPrevious}
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-[#F5F7F4]/15 bg-[#151C17] text-[#A7B3A9] hover:text-[#F5F7F4] hover:border-[#C5F03C]/50 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Dot indicators (carousel dots on mobile, helpful indicators on all screens) */}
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
                          ? 'w-5 bg-[#C5F03C]'
                          : 'w-2 bg-[#A7B3A9]/45 hover:bg-[#A7B3A9]/80'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => selectSlide(safeIndex + 1)}
                aria-label={copy.productDetail.snapshotsNext}
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-[#F5F7F4]/15 bg-[#151C17] text-[#A7B3A9] hover:text-[#F5F7F4] hover:border-[#C5F03C]/50 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Thumbnail Strip (hidden on very small mobile where swipe carousel + dots are primary) */}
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
                  className={`group text-left rounded-md border overflow-hidden transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5F03C] ${
                    isSelected
                      ? 'border-[#C5F03C] bg-[#151C17]'
                      : 'border-[#F5F7F4]/12 bg-[#151C17]/70 hover:border-[#F5F7F4]/30'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full bg-[#0D120F] overflow-hidden">
                    {thumbOk && thumb ? (
                      <Image
                        src={thumb.src}
                        alt={`${productName} — ${caption}`}
                        fill
                        sizes="(max-width: 768px) 33vw, 240px"
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        onError={() => markFailed(thumb.src)}
                        className="object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-1 p-2 bg-[#151C17]">
                        <span className="font-mono text-[10px] text-[#F2B84B]">
                          {copy.productDetail.snapshotsIllustrationLabel}
                        </span>
                        <span className="font-mono text-[10px] text-[#A7B3A9] text-center">
                          [screenshot: {productName} desktop]
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="px-3 py-2 border-t border-[#F5F7F4]/10 flex items-center gap-2">
                    <span
                      className={`font-mono text-[11px] tabular-nums shrink-0 ${
                        isSelected ? 'text-[#C5F03C]' : 'text-[#A7B3A9]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-xs text-[#F5F7F4]/90 truncate">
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
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm p-3 sm:p-6 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl rounded-md border border-[#F5F7F4]/15 bg-[#151C17] p-4 sm:p-6 flex flex-col items-center gap-4 max-h-[92vh]"
          >
            <div className="w-full flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="font-mono text-xs text-[#C5F03C]">
                  {productName} ·{' '}
                  {lightboxDevice === 'mobile'
                    ? copy.productDetail.snapshotsMobileTab
                    : copy.productDetail.snapshotsDesktopTab}{' '}
                  ({safeIndex + 1}/{totalSlides})
                </p>
                <p className="text-sm sm:text-base font-medium text-[#F5F7F4] truncate">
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
                      className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-[#F5F7F4]/20 bg-[#0D120F] text-[#F5F7F4] hover:border-[#C5F03C]/60 hover:text-[#C5F03C] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => selectSlide(safeIndex + 1)}
                      aria-label={copy.productDetail.snapshotsNext}
                      className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-[#F5F7F4]/20 bg-[#0D120F] text-[#F5F7F4] hover:border-[#C5F03C]/60 hover:text-[#C5F03C] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setLightboxDevice(null)}
                  aria-label={copy.productDetail.snapshotsCloseLightbox}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-[#F5F7F4]/20 bg-[#0D120F] text-[#F5F7F4] hover:border-[#C5F03C]/60 hover:text-[#C5F03C] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              className={`relative rounded-md border border-[#F5F7F4]/15 bg-[#0D120F] overflow-hidden ${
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
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6">
                  <span className="px-2 py-0.5 rounded-sm border border-[#F2B84B]/35 bg-[#F2B84B]/10 font-mono text-[11px] tracking-[0.06em] text-[#F2B84B]">
                    {copy.productDetail.snapshotsIllustrationLabel}
                  </span>
                  <p className="font-mono text-sm text-[#A7B3A9] text-center">
                    [screenshot: {productName}{' '}
                    {lightboxDevice === 'mobile' ? 'mobile' : 'desktop'}]
                  </p>
                  <p className="text-xs text-[#A7B3A9]/80 text-center">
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
