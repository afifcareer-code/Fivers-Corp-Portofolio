import { NextResponse, type NextRequest } from 'next/server';
import { languageFromPath, localizePath } from '@/utils/locale';
import { LANGUAGE_COOKIE_NAME, LANGUAGE_HEADER_NAME } from '@/utils/languageKeys';

/**
 * The URL decides the language: /id/... is Indonesian, everything else English.
 * Visitors who chose Indonesian, or whose browser asks for it, are sent from an English URL
 * to its Indonesian twin. Googlebot sends neither, so it can read both versions.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const language = languageFromPath(pathname);

  if (language === 'en') {
    const chosen = request.cookies.get(LANGUAGE_COOKIE_NAME)?.value;
    const browser = request.headers.get('accept-language')?.toLowerCase() ?? '';
    if (chosen === 'id' || (chosen !== 'en' && browser.startsWith('id'))) {
      const url = request.nextUrl.clone();
      url.pathname = localizePath(pathname, 'id');
      const response = NextResponse.redirect(url, 307);
      response.headers.set('Vary', 'Accept-Language, Cookie');
      response.headers.set('Cache-Control', 'private, no-store');
      return response;
    }
  }

  const headers = new Headers(request.headers);
  headers.set(LANGUAGE_HEADER_NAME, language);
  return NextResponse.next({ request: { headers } });
}

// Pages only: API routes, Next.js assets and files with an extension are left alone.
export const config = {
  matcher: ['/((?!api/|_next/|.*\\..*).*)'],
};
