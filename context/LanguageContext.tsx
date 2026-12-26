'use client';

import React, { createContext, useContext, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { languageFromPath } from '@/utils/locale';
import { LANGUAGE_COOKIE_NAME } from '@/utils/languageKeys';

export type Language = 'en' | 'id';

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/** Remembers the visitor's choice, so proxy.ts opens the same language next time. */
export function rememberLanguage(lang: Language) {
  try {
    document.cookie = `${LANGUAGE_COOKIE_NAME}=${lang}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`;
  } catch {
    // Ignore cookie errors
  }
}

const LanguageContext = createContext<{ language: Language }>({
  language: 'en',
});

/** The language always follows the URL (/id/... is Indonesian). */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = languageFromPath(usePathname() || '/');

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
