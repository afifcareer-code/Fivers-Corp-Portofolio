'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { TRANSLATIONS } from '@/data/i18n';
import { AppRoute } from '@/types';
import { stripLocale } from '@/utils/locale';

export function ClientMetaSync() {
  const pathname = stripLocale(usePathname() || '/');
  const { language } = useLanguage();

  useEffect(() => {
    const copy = TRANSLATIONS[language];
    const normalized =
      pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';

    const matchedProduct = copy.products.items.find(
      (item) => item.route === normalized
    );
    const matchedBusiness = copy.businesses.items.find(
      (item) => item.route === normalized
    );
    const staticSeo = copy.seo[normalized as AppRoute];

    const targetSeo = matchedProduct?.seo ?? matchedBusiness?.seo ?? staticSeo;
    if (!targetSeo) {
      return;
    }

    document.title = targetSeo.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', targetSeo.description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', targetSeo.title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', targetSeo.description);
    }
  }, [pathname, language]);

  return null;
}
