'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { localizePath } from '@/utils/locale';

type LocaleLinkProps = Omit<React.ComponentProps<typeof Link>, 'href'> & {
  href: string;
};

/** next/link that keeps visitors in the language they are reading. */
export function LocaleLink({ href, ...props }: LocaleLinkProps) {
  const { language } = useLanguage();
  return <Link href={localizePath(href, language)} {...props} />;
}
