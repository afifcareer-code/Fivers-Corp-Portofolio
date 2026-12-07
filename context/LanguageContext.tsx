'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type Language = 'en' | 'id';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

const STORAGE_KEY = 'fivers_corp_language';
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function persistLanguage(lang: Language) {
  document.documentElement.lang = lang;
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }
  try {
    document.cookie = `${STORAGE_KEY}=${lang}; path=/; max-age=${COOKIE_MAX_AGE}; SameSite=Lax`;
  } catch {
    // Ignore cookie errors
  }
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  setLanguage: () => {},
  toggleLanguage: () => {},
});

export function LanguageProvider({
  children,
  initialLanguage = 'en',
}: {
  children: React.ReactNode;
  initialLanguage?: Language;
}) {
  const [language, setLanguageState] = useState<Language>(initialLanguage);

  useEffect(() => {
    try {
      const hasCookie = document.cookie
        .split(';')
        .some((c) => c.trim().startsWith(`${STORAGE_KEY}=`));
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!hasCookie && (saved === 'id' || saved === 'en')) {
        setLanguageState(saved);
        persistLanguage(saved);
      } else {
        document.documentElement.lang = language;
      }
    } catch {
      document.documentElement.lang = language;
    }
    // Run once on mount to reconcile pre-cookie localStorage preference
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    persistLanguage(lang);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => {
      const next = prev === 'en' ? 'id' : 'en';
      persistLanguage(next);
      return next;
    });
  }, []);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
