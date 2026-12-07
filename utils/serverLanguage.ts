import { cookies, headers } from 'next/headers';
import { Language } from '@/context/LanguageContext';

export const LANGUAGE_COOKIE_NAME = 'fivers_corp_language';

export async function getServerLanguage(): Promise<Language> {
  try {
    const cookieStore = await cookies();
    const cookieValue = cookieStore.get(LANGUAGE_COOKIE_NAME)?.value;
    if (cookieValue === 'id' || cookieValue === 'en') {
      return cookieValue;
    }

    const headerStore = await headers();
    const acceptLang = headerStore.get('accept-language')?.toLowerCase() ?? '';
    if (acceptLang.startsWith('id')) {
      return 'id';
    }
  } catch {
    // Fallback cleanly during static build contexts without request cookies/headers
  }
  return 'en';
}
