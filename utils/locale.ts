import type { Language } from '@/context/LanguageContext';

/** Indonesian pages live under /id; English keeps the original URLs. */
export const ID_PREFIX = '/id';

export function languageFromPath(pathname: string): Language {
  return pathname === ID_PREFIX || pathname.startsWith(`${ID_PREFIX}/`)
    ? 'id'
    : 'en';
}

/** "/id/company" -> "/company", "/id" -> "/", anything else unchanged. */
export function stripLocale(pathname: string): string {
  if (languageFromPath(pathname) !== 'id') {
    return pathname;
  }
  return pathname.slice(ID_PREFIX.length) || '/';
}

/** URL of a site page in the given language. External links are returned unchanged. */
export function localizePath(path: string, language: Language): string {
  if (!path.startsWith('/') || path.startsWith('//')) {
    return path;
  }
  const base = stripLocale(path);
  if (language === 'en') {
    return base;
  }
  return base === '/' ? ID_PREFIX : `${ID_PREFIX}${base}`;
}
