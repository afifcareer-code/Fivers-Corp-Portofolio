import React from 'react';

interface SectionHeaderProps {
  index?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  action?: React.ReactNode;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  align = 'left',
  action,
}: SectionHeaderProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={`flex flex-col gap-5 ${
        isCentered
          ? 'items-center text-center mx-auto max-w-2xl'
          : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className={isCentered ? 'space-y-3' : 'space-y-3 max-w-2xl'}>
        {(index || eyebrow) && (
          <div
            className={`flex items-center gap-2 text-xs font-mono tracking-[0.08em] text-ink-subtle ${
              isCentered ? 'justify-center' : ''
            }`}
          >
            {index && <span className="text-accent tabular-nums">{index}</span>}
            {index && eyebrow && <span aria-hidden="true">/</span>}
            {eyebrow && <span>{eyebrow}</span>}
          </div>
        )}
        <h2 className="text-[clamp(1.65rem,3vw,2.5rem)] font-semibold text-ink tracking-[-0.025em] leading-[1.12] text-balance">
          {title}
        </h2>
        {subtitle && (
          <p className="text-base text-ink-muted leading-relaxed max-w-xl">
            {subtitle}
          </p>
        )}
      </div>

      {action && !isCentered && <div className="shrink-0">{action}</div>}
    </div>
  );
}
