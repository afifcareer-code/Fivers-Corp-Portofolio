import React from 'react';
import { LocaleLink as Link } from '@/components/LocaleLink';
import { ChevronRight } from 'lucide-react';
import { AppRoute } from '@/types';

export interface BreadcrumbItem {
  label: string;
  to?: AppRoute;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-7">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-ink-subtle">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className="w-3.5 h-3.5 text-ink-subtle/60 shrink-0"
                  aria-hidden="true"
                />
              )}
              {isLast || !item.to ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className="text-ink tracking-[0.03em]"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.to}
                  className="hover:text-accent transition-colors tracking-[0.03em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent rounded-sm"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
