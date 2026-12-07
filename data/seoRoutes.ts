import { Language } from '@/context/LanguageContext';
import { AppRoute } from '@/types';
import { FIVERS_IMAGES } from './fiversData';
import { TRANSLATIONS } from './i18n';
import { SeoBreadcrumb, SeoSchemaKind } from '@/utils/seoSchema';

export interface StaticRouteSeoEntry {
  route: AppRoute;
  title: string;
  description: string;
  ogImagePath: string;
  ogImageAlt: string;
  schemaKind: SeoSchemaKind;
  entityName?: string;
  entityCategory?: string;
  breadcrumbs: SeoBreadcrumb[];
  changefreq: 'weekly' | 'monthly';
  priority: string;
}

export function getLocalizedStaticRouteSeo(
  route: '/' | '/company' | '/technology' | '/products' | '/businesses' | '/contact',
  language: Language
): StaticRouteSeoEntry {
  const copy = TRANSLATIONS[language];
  const seo = copy.seo[route];

  switch (route) {
    case '/':
      return {
        route,
        title: seo.title,
        description: seo.description,
        ogImagePath: FIVERS_IMAGES.heroShowcase,
        ogImageAlt: copy.home.heroImageAlt,
        schemaKind: 'page',
        breadcrumbs: [{ label: copy.nav.home, route: '/' }],
        changefreq: 'weekly',
        priority: '1.0',
      };
    case '/company':
      return {
        route,
        title: seo.title,
        description: seo.description,
        ogImagePath: FIVERS_IMAGES.founderPortrait,
        ogImageAlt:
          language === 'id'
            ? 'Profil Afif Firmansyah dan Fivers Corp di Brebes'
            : 'Afif Firmansyah and Fivers Corp studio profile',
        schemaKind: 'page',
        breadcrumbs: [
          { label: copy.nav.home, route: '/' },
          { label: copy.nav.company, route: '/company' },
        ],
        changefreq: 'monthly',
        priority: '0.8',
      };
    case '/technology':
      return {
        route,
        title: seo.title,
        description: seo.description,
        ogImagePath: FIVERS_IMAGES.digitalOffice,
        ogImageAlt:
          language === 'id'
            ? 'Ruang kerja arsitektur perangkat lunak Fivers Digital Office'
            : 'Fivers Digital Office software studio interior',
        schemaKind: 'page',
        breadcrumbs: [
          { label: copy.nav.home, route: '/' },
          { label: copy.nav.technology, route: '/technology' },
        ],
        changefreq: 'monthly',
        priority: '0.8',
      };
    case '/products':
      return {
        route,
        title: seo.title,
        description: seo.description,
        ogImagePath: FIVERS_IMAGES.heroShowcase,
        ogImageAlt:
          language === 'id'
            ? 'Daftar produk digital Fivers Corp'
            : 'Fivers Corp digital products portfolio',
        schemaKind: 'page',
        breadcrumbs: [
          { label: copy.nav.home, route: '/' },
          { label: copy.nav.products, route: '/products' },
        ],
        changefreq: 'weekly',
        priority: '0.9',
      };
    case '/businesses':
      return {
        route,
        title: seo.title,
        description: seo.description,
        ogImagePath: FIVERS_IMAGES.layerChicken,
        ogImageAlt:
          language === 'id'
            ? 'Usaha pertanian dan ayam petelur di Brebes, Jawa Tengah'
            : 'Agriculture and layer poultry operations in Brebes, Central Java',
        schemaKind: 'page',
        breadcrumbs: [
          { label: copy.nav.home, route: '/' },
          { label: copy.nav.businesses, route: '/businesses' },
        ],
        changefreq: 'monthly',
        priority: '0.8',
      };
    case '/contact':
      return {
        route,
        title: seo.title,
        description: seo.description,
        ogImagePath: FIVERS_IMAGES.heroShowcase,
        ogImageAlt:
          language === 'id' ? 'Hubungi Fivers Corp' : 'Contact Fivers Corp',
        schemaKind: 'page',
        breadcrumbs: [
          { label: copy.nav.home, route: '/' },
          { label: copy.nav.contact, route: '/contact' },
        ],
        changefreq: 'monthly',
        priority: '0.7',
      };
  }
}

export const STATIC_SEO_ROUTES: StaticRouteSeoEntry[] = [
  getLocalizedStaticRouteSeo('/', 'en'),
  getLocalizedStaticRouteSeo('/company', 'en'),
  getLocalizedStaticRouteSeo('/technology', 'en'),
  getLocalizedStaticRouteSeo('/products', 'en'),
  getLocalizedStaticRouteSeo('/businesses', 'en'),
  getLocalizedStaticRouteSeo('/contact', 'en'),
];
