'use client';

import React, { useEffect, useRef, useState } from 'react';
import { LocaleLink as Link } from '@/components/LocaleLink';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { TRANSLATIONS } from '@/data/i18n';
import { AppRoute } from '@/types';
import { stripLocale } from '@/utils/locale';
import { FiversLogo } from './FiversLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  const pathname = stripLocale(usePathname() || '/');
  const { language } = useLanguage();
  const copy = TRANSLATIONS[language];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const openButtonRef = useRef<HTMLButtonElement | null>(null);

  const primaryNavLinks: { label: string; to: AppRoute }[] = [
    { label: copy.nav.home, to: '/' },
    { label: copy.nav.company, to: '/company' },
    { label: copy.nav.technology, to: '/technology' },
    { label: copy.nav.products, to: '/products' },
    { label: copy.nav.businesses, to: '/businesses' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        openButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleCloseDrawer = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 nav-glass border-b transition-colors duration-200 ${
          scrolled ? 'border-line-strong' : 'border-line'
        }`}
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Clean single-element wordmark */}
          <Link
            href="/"
            aria-label="Fivers Corp Home"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm shrink-0"
          >
            <FiversLogo />
          </Link>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8"
          >
            {primaryNavLinks.map((item) => {
              const isActive =
                item.to === '/'
                  ? pathname === '/'
                  : pathname === item.to || pathname.startsWith(`${item.to}/`);
              return (
                <Link
                  key={item.to}
                  href={item.to}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group relative py-2 text-[13px] lg:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm ${
                    isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[1.5px] transition-transform duration-200 origin-left ${
                      isActive
                        ? 'bg-accent scale-x-100'
                        : 'bg-ink/35 scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Language + Theme + Primary Contact Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden md:flex items-center gap-2">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>

            <Link
              href="/contact"
              aria-current={pathname === '/contact' ? 'page' : undefined}
              className={`hidden md:inline-flex items-center justify-center px-4 lg:px-5 py-2 text-[13px] lg:text-sm font-semibold rounded-md whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                pathname === '/contact'
                  ? 'bg-accent text-accent-ink'
                  : 'bg-ink text-canvas hover:bg-accent hover:text-accent-ink'
              }`}
            >
              {copy.nav.contact}
            </Link>

            <button
              ref={openButtonRef}
              type="button"
              aria-label={mobileOpen ? copy.nav.closeMenu : copy.nav.openMenu}
              aria-expanded={mobileOpen}
              aria-controls="mobile-slide-drawer"
              onClick={() => setMobileOpen(true)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-line bg-surface text-ink hover:border-line-strong transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer Menu */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-200 ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          onClick={handleCloseDrawer}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        <aside
          id="mobile-slide-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`absolute top-0 right-0 h-dvh w-[min(86vw,340px)] bg-canvas border-l border-line shadow-2xl flex flex-col justify-between transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="px-5 h-16 border-b border-line flex items-center justify-between gap-4 shrink-0">
            <Link
              href="/"
              onClick={handleCloseDrawer}
              aria-label="Fivers Corp Home"
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded-sm"
            >
              <FiversLogo />
            </Link>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleCloseDrawer}
              aria-label={copy.nav.closeMenu}
              className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-line bg-surface text-ink hover:border-line-strong transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6">
            <nav aria-label="Mobile links" className="divide-y divide-line">
              {primaryNavLinks.map((item) => {
                const isActive =
                  item.to === '/'
                    ? pathname === '/'
                    : pathname === item.to || pathname.startsWith(`${item.to}/`);
                return (
                  <Link
                    key={item.to}
                    href={item.to}
                    onClick={handleCloseDrawer}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between min-h-[52px] px-1 text-base font-medium transition-colors ${
                      isActive ? 'text-accent' : 'text-ink hover:text-accent'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-[1px] bg-accent" aria-hidden="true" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="pt-5 border-t border-line flex items-center justify-between gap-4">
              <span className="text-xs font-mono tracking-[0.06em] text-ink-muted">
                {copy.nav.languageLabel}
              </span>
              <div className="flex items-center gap-2">
                <LanguageSwitcher />
                <ThemeToggle />
              </div>
            </div>
          </div>

          <div className="p-5 border-t border-line shrink-0">
            <Link
              href="/contact"
              onClick={handleCloseDrawer}
              className="btn-primary flex items-center justify-center min-h-[48px] w-full px-5 py-3 rounded-md text-base font-semibold"
            >
              {copy.nav.contact}
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
