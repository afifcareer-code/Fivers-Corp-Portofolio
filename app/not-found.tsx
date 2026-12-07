import React from 'react';
import type { Metadata } from 'next';
import { NotFoundPage } from '@/components/pages/NotFoundPage';

export const metadata: Metadata = {
  title: 'Page Not Found (404) | Fivers Corp',
  description: 'The requested page could not be found on the Fivers Corp website.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return <NotFoundPage />;
}
