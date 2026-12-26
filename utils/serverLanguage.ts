import { headers } from 'next/headers';
import { Language } from '@/context/LanguageContext';
import { LANGUAGE_HEADER_NAME } from './languageKeys';

/** Language of the current URL, as resolved by proxy.ts. */
export async function getServerLanguage(): Promise<Language> {
  const headerStore = await headers();
  return headerStore.get(LANGUAGE_HEADER_NAME) === 'id' ? 'id' : 'en';
}
