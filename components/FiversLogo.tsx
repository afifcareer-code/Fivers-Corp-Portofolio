import React from 'react';

interface FiversLogoProps {
  showCorp?: boolean;
  iconOnly?: boolean;
  className?: string;
}

export function FiversLogo({
  showCorp = false,
  iconOnly = false,
  className = '',
}: FiversLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}>
      <svg
        width="26"
        height="26"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M5 6H25V10.5H10V15.5H20V20H10V26H5V6Z"
          style={{ fill: 'var(--ink)' }}
        />
        <rect x="21" y="15.5" width="5" height="4.5" style={{ fill: 'var(--accent)' }} />
        <rect
          x="14"
          y="22.5"
          width="12"
          height="3.5"
          style={{ fill: 'var(--accent)', fillOpacity: 0.34 }}
        />
      </svg>

      {!iconOnly && (
        <span className="inline-flex items-baseline gap-1.5 font-display tracking-tight">
          <span className="text-[17px] font-bold tracking-[0.04em] text-ink">
            FIVERS
          </span>
          {showCorp && (
            <span className="text-[11px] font-medium tracking-[0.14em] text-ink-muted">
              CORP
            </span>
          )}
        </span>
      )}
    </span>
  );
}
