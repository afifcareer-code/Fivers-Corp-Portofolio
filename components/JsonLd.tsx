import React from 'react';
import { resolveSiteOrigin } from '@/utils/seo';
import { buildSeoGraph, BuildSeoGraphOptions } from '@/utils/seoSchema';

type JsonLdProps = Omit<BuildSeoGraphOptions, 'origin'>;

export function JsonLd(props: JsonLdProps) {
  const origin = resolveSiteOrigin();
  const data = buildSeoGraph({
    ...props,
    origin,
  });

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
