import type { MetadataRoute } from 'next';
import {
  alternateLanguages,
  pageUrl,
  PUBLIC_ROUTES,
  resolveSitemapOrigin,
} from '@/utils/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = resolveSitemapOrigin();
  const now = new Date();

  return PUBLIC_ROUTES.flatMap((route) => {
    const isHome = route === '/';
    const isProductsIndex = route === '/products';
    const isTopSection =
      route === '/company' ||
      route === '/technology' ||
      route === '/businesses';

    // Every page is listed in both languages, each entry naming its twin.
    return (['en', 'id'] as const).map((language) => ({
      url: pageUrl(origin, route, language),
      lastModified: now,
      changeFrequency:
        isHome || isProductsIndex ? ('weekly' as const) : ('monthly' as const),
      priority: isHome ? 1.0 : isProductsIndex ? 0.9 : isTopSection ? 0.8 : 0.7,
      alternates: { languages: alternateLanguages(origin, route) },
    }));
  });
}
