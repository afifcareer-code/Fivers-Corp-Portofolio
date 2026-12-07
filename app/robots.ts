import type { MetadataRoute } from 'next';
import { resolveSitemapOrigin } from '@/utils/seo';

export default function robots(): MetadataRoute.Robots {
  const origin = resolveSitemapOrigin();

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    sitemap: `${origin}/sitemap.xml`,
  };
}
