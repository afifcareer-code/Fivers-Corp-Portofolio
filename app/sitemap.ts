import type { MetadataRoute } from 'next';
import { PUBLIC_ROUTES, resolveSitemapOrigin } from '@/utils/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = resolveSitemapOrigin();
  const now = new Date();

  return PUBLIC_ROUTES.map((route) => {
    const isHome = route === '/';
    const isProductsIndex = route === '/products';
    const isTopSection =
      route === '/company' ||
      route === '/technology' ||
      route === '/businesses';

    return {
      url: route === '/' ? `${origin}/` : `${origin}${route}`,
      lastModified: now,
      changeFrequency: isHome || isProductsIndex ? 'weekly' : 'monthly',
      priority: isHome ? 1.0 : isProductsIndex ? 0.9 : isTopSection ? 0.8 : 0.7,
    };
  });
}
